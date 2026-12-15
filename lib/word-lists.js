import { calculateProgress } from './progress.js';
import { createQueryAdapter } from './postgres.js';

export function createWordLists(pool, userId, studyLanguage = 'pt-PT') {
  if (!/^[0-9a-f-]{36}$/i.test(userId || '')) throw new Error('Account required');
  const validId = (id) => { if (!Number.isSafeInteger(id) || id < 1) throw new Error('Invalid ID'); };
  const db = createQueryAdapter(pool);
  async function getList(id) {
    validId(id);
    const { rows } = await pool.query('SELECT id, name, study_language FROM vocpt.word_lists WHERE id=$1 AND user_id=$2', [id, userId]);
    if (!rows[0]) return null;
    const words = await pool.query(`SELECT w.id, w.term AS portuguese, w.english, w.ukrainian, w.level FROM vocpt.study_words w
      JOIN vocpt.word_list_words lw ON lw.word_id=w.id JOIN vocpt.word_lists l ON l.id=lw.list_id
      WHERE l.id=$1 AND l.user_id=$2 ORDER BY w.term, w.id`, [id, userId]);
    return { ...rows[0], words: words.rows };
  }
  return {
    getList,
    async saveSelection(id, name, wordIds) {
      if (id !== null) validId(id);
      else if (typeof name !== 'string' || !name.trim() || name.trim().length > 80) throw new Error('Invalid list name');
      if (!wordIds.length || wordIds.length > 200) throw new Error('Invalid selection');
      wordIds.forEach(validId);
      const ids = [...new Set(wordIds)];
      return db.transaction(async () => {
        const list = id === null
          ? await db.get('INSERT INTO vocpt.word_lists (user_id,name,study_language) VALUES (?,?,?) RETURNING id', userId, name.trim(), studyLanguage)
          : await db.get('SELECT id FROM vocpt.word_lists WHERE id=? AND user_id=? AND study_language=? FOR UPDATE', id, userId, studyLanguage);
        if (!list) throw new Error('List not found');
        const words = await db.all('SELECT id FROM vocpt.study_words WHERE study_language=? AND id=ANY(?::bigint[])', studyLanguage, ids);
        if (words.length !== ids.length) throw new Error('Unavailable word');
        await db.run('INSERT INTO vocpt.word_list_words (list_id,word_id) SELECT ?, unnest(?::bigint[]) ON CONFLICT DO NOTHING', list.id, ids);
        return list.id;
      })();
    },
    async getLists() {
      return db.transaction(async () => {
        const lists = await db.all(`SELECT l.id, l.name, COUNT(lw.word_id)::integer AS total FROM vocpt.word_lists l
          LEFT JOIN vocpt.word_list_words lw ON lw.list_id=l.id WHERE l.user_id=? AND l.study_language=?
          GROUP BY l.id ORDER BY l.created_at DESC, l.id DESC`, userId, studyLanguage);
        if (!lists.length) return [];
        const memberships = await db.all(`SELECT lw.list_id, lw.word_id FROM vocpt.word_list_words lw
          JOIN vocpt.word_lists l ON l.id=lw.list_id WHERE l.user_id=? AND l.study_language=?`, userId,studyLanguage);
        const answers = await db.all(`SELECT a.id,a.word_id,a.known,a.revealed,a.created_at
          FROM vocpt.answers a JOIN vocpt.sessions s ON s.id=a.session_id WHERE s.user_id=? AND s.study_language=?
          AND EXISTS (SELECT 1 FROM vocpt.word_list_words lw JOIN vocpt.word_lists l ON l.id=lw.list_id
            WHERE l.user_id=? AND lw.word_id=a.word_id) ORDER BY a.created_at,a.id`, userId,studyLanguage,userId);
        const wordsByList = new Map(lists.map(list => [list.id, []]));
        for (const membership of memberships) wordsByList.get(membership.list_id).push(membership.word_id);
        return lists.map(list => ({ ...list, progress: calculateProgress(wordsByList.get(list.id), answers) }));
      }, { snapshot: true })();
    },
    async createList(name) {
      if (typeof name !== 'string' || !name.trim() || name.trim().length > 80) throw new Error('Enter a list name (1–80 characters).');
      return (await pool.query('INSERT INTO vocpt.word_lists (user_id,name,study_language) VALUES ($1,$2,$3) RETURNING id', [userId, name.trim(), studyLanguage])).rows[0].id;
    },
    async addWord(id, wordId) {
      validId(id); validId(wordId);
      if (!await getList(id)) throw new Error('List not found');
      await pool.query(`INSERT INTO vocpt.word_list_words (list_id,word_id)
        SELECT l.id,w.id FROM vocpt.word_lists l CROSS JOIN vocpt.words w
        WHERE l.id=$1 AND l.user_id=$2 AND w.study_language=l.study_language AND w.id=$3 ON CONFLICT DO NOTHING`, [id,userId,wordId]);
    },
    async addWords(id, input) {
      validId(id);
      if (typeof input !== 'string' || input.length > 10000) throw new Error('Invalid word list');
      const terms = [...new Map(input.split(',').map(word => word.trim().normalize('NFC')).filter(Boolean)
        .map(word => [word.toLowerCase(), word])).values()];
      if (!terms.length) throw new Error('Enter words');
      const list = await getList(id);
      if (!list) throw new Error('List not found');
      const { rows } = await pool.query(`WITH requested AS (
          SELECT term, position FROM unnest($3::text[]) WITH ORDINALITY AS input(term, position)
        ), matched AS (
          SELECT r.term, r.position, w.id FROM requested r
          LEFT JOIN vocpt.study_words w ON w.study_language=$4 AND lower(w.term)=lower(r.term)
        ), inserted AS (
          INSERT INTO vocpt.word_list_words (list_id,word_id)
          SELECT DISTINCT l.id,m.id FROM vocpt.word_lists l CROSS JOIN matched m
          WHERE l.id=$1 AND l.user_id=$2 AND m.id IS NOT NULL
          ON CONFLICT DO NOTHING RETURNING word_id
        ) SELECT m.term, m.id, EXISTS (SELECT 1 FROM inserted i WHERE i.word_id=m.id) AS added
          FROM matched m ORDER BY m.position, m.id`, [id,userId,terms,list.study_language]);
      return {
        added: new Set(rows.filter(row => row.added).map(row => row.id)).size,
        missing: rows.filter(row => row.id === null).map(row => row.term),
      };
    },
    async renameList(id, name) {
      validId(id);
      if (typeof name !== 'string' || !name.trim() || name.trim().length > 80) throw new Error('Invalid list name');
      const { rows } = await pool.query('UPDATE vocpt.word_lists SET name=$3 WHERE id=$1 AND user_id=$2 RETURNING id', [id,userId,name.trim()]);
      if (!rows.length) throw new Error('List not found');
    },
    async removeWord(id, wordId) {
      validId(id); validId(wordId);
      if (!await getList(id)) throw new Error('List not found');
      await pool.query(`DELETE FROM vocpt.word_list_words lw USING vocpt.word_lists l
        WHERE lw.list_id=l.id AND l.id=$1 AND l.user_id=$2 AND lw.word_id=$3`, [id,userId,wordId]);
    },
    async searchWords(id, query) {
      const list = await getList(id);
      if (!list) throw new Error('List not found');
      if (typeof query !== 'string' || !query.trim()) return [];
      const term = query.trim().slice(0,80).toLocaleLowerCase();
      return (await pool.query(`SELECT w.id,w.term AS portuguese,w.english,w.ukrainian FROM vocpt.study_words w
        WHERE w.study_language=$3 AND (strpos(lower(w.term),$1)>0 OR strpos(lower(w.english),$1)>0 OR strpos(lower(COALESCE(w.ukrainian,'')),$1)>0)
        AND NOT EXISTS (SELECT 1 FROM vocpt.word_list_words lw WHERE lw.list_id=$2 AND lw.word_id=w.id)
        ORDER BY CASE WHEN lower(w.term)=$1 THEN 0 ELSE 1 END,w.term,w.id LIMIT 12`, [term,id,list.study_language])).rows;
    },
  };
}

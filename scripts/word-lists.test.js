import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { createWordLists } from '../lib/word-lists.js';
import { createPostgresDatabase } from '../lib/database-postgres.js';

test('personal lists isolate owners, search existing words, prevent duplicates, and scope every practice mode', async () => {
  const engine = new PGlite();
  const owner = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  const other = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
  try {
    await engine.exec(`CREATE SCHEMA auth; CREATE TABLE auth.users (id UUID PRIMARY KEY);
      INSERT INTO auth.users VALUES ('${owner}'),('${other}');`);
    for (const name of ['202610090001_vocabulary','202610090002_account_progress','202610100001_practice_modes','202610130001_word_lists','202610140001_list_practice_source','202611240001_study_languages','202611240002_account_languages']) {
      await engine.exec(readFileSync(new URL(`../supabase/migrations/${name}.sql`, import.meta.url),'utf8'));
    }
    await engine.exec(`INSERT INTO vocpt.words (portuguese,english,ukrainian) VALUES
      ('obrigado','thank you','дякую'),('café','coffee','кава'),('água','water','вода');`);
    const query = async (sql, values=[]) => { const r=await engine.query(sql,values); return {rows:r.rows,rowCount:r.affectedRows}; };
    const pool = { query, async connect() {return {query,release(){}};} };
    const first = createWordLists(pool,owner), second = createWordLists(pool,other);
    await assert.rejects(first.createList('   '));
    await assert.rejects(first.createList('x'.repeat(81)));
    await assert.rejects(first.saveSelection(null, 'Invalid', [9999]));
    assert.deepEqual(await first.getLists(), []);
    const reading = await second.saveSelection(null, 'Reading', [2,2]);
    await second.saveSelection(reading, null, [2,3]);
    assert.equal((await second.getList(reading)).words.length, 2);
    await assert.rejects(first.saveSelection(reading, null, [1]));
    await assert.rejects(createWordLists(pool, other, 'es-ES').saveSelection(reading, null, [1]));
    await assert.rejects(createWordLists(pool, other, 'es-ES').saveSelection(null, 'Spanish', [1]));
    const id = await first.createList(' My café words ');
    assert.equal((await first.getList(id)).name,'My café words');
    await first.renameList(id,'  Everyday words  ');
    assert.equal((await first.getList(id)).name,'Everyday words');
    await assert.rejects(second.renameList(id,'Not mine'));
    await assert.rejects(first.renameList(id,'  '));
    await assert.rejects(first.renameList(id,'x'.repeat(81)));
    assert.equal(await second.getList(id),null);
    assert.deepEqual((await second.getLists()).map(list => list.id), [reading]);
    await assert.rejects(second.addWord(id,1));
    await assert.rejects(second.searchWords(id,'coffee'));
    assert.equal((await first.searchWords(id,'coffee'))[0].portuguese,'café');
    assert.equal((await first.searchWords(id,'кава'))[0].portuguese,'café');
    assert.deepEqual(await first.searchWords(id,'%'),[]);
    await first.addWord(id,1); await first.addWord(id,1); await first.addWord(id,2);
    assert.equal((await first.getLists())[0].total,2);
    assert.equal((await first.getLists())[0].progress.new,2);
    assert.deepEqual(await first.searchWords(id,'coffee'),[]);
    await assert.rejects(second.removeWord(id,1));
    const database = createPostgresDatabase(pool,{userId:owner});
    const outsider = createPostgresDatabase(pool,{userId:other});
    for (const mode of ['self-assessment','multiple-choice','matching']) {
      const sessionId = await database.startPractice(10,mode,id);
      const session = await database.getPractice(sessionId);
      assert.equal(session.mode,mode);
      assert.equal(session.listId,id);
      assert.deepEqual(session.words.map(w=>w.id).sort(),[1,2]);
      assert.equal(await outsider.getPractice(sessionId),null);
      for (const word of session.words) await database.recordPracticeAnswer(sessionId,word.id,word.id === 1,false);
    }
    const progress = (await first.getLists())[0].progress;
    assert.equal(progress.mastered,1);
    assert.equal(progress.learning,1);
    assert.equal(progress.new,0);
    const otherList = await second.createList('Other account');
    await second.addWord(otherList,1);
    assert.equal((await second.getLists())[0].progress.new,1);
    await assert.rejects(outsider.startPractice(10,'matching',id));
    await first.removeWord(id,1); await first.removeWord(id,2);
    assert.equal((await first.getLists())[0].progress.total,0);
    assert.equal((await first.getLists())[0].progress.mastered,0);
    await assert.rejects(database.startPractice(10,'self-assessment',id));
    assert.equal((await database.getPractice(await database.startPractice(10))).words.length,3);

    const batchList = await first.createList('Pasted words');
    await first.addWord(batchList, 2);
    await engine.exec("INSERT INTO vocpt.words (portuguese,english) VALUES ('bom dia','good morning');");
    await assert.rejects(second.addWords(batchList, 'água, obrigado'));
    assert.equal((await first.getList(batchList)).words.length, 1);
    const batch = await first.addWords(batchList, ' CAFÉ, água, OBRIGADO, água, , bom dia, inexistente, cafézinho, coffee, ,');
    assert.deepEqual(batch, { added: 3, missing: ['inexistente', 'cafézinho', 'coffee'] });
    assert.deepEqual((await first.getList(batchList)).words.map(word => word.portuguese).sort(), ['bom dia', 'café', 'obrigado', 'água'].sort());
    assert.deepEqual(await first.addWords(batchList, 'cafe\u0301, ÁGUA, obrigado, bom dia'), { added: 0, missing: [] });
    assert.deepEqual(await first.addWords(batchList, 'missing, MISSING, %'), { added: 0, missing: ['MISSING', '%'] });
    assert.deepEqual(await first.addWords(batchList, 'obrigado'), { added: 0, missing: [] });
    for (const input of [null, [], '', ' , , ', 'x'.repeat(10001)]) {
      await assert.rejects(first.addWords(batchList, input));
    }
    await assert.rejects(first.addWords(-1, 'água'));
    await assert.rejects(first.addWords(999999, 'água'));
    assert.equal((await second.getList(otherList)).words.length, 1);
  } finally { await engine.close(); }
});

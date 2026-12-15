import Navigation from '../components/navigation';
import { Text } from '../components/language';
import { requireUser } from '../../lib/auth';
import { getAccountLanguage } from '../../lib/app-database';
import { getPostgresPool } from '../../lib/postgres';
import { matchWords, readingTerms } from '../../lib/readings';
import Reader from './reader';

export default async function ReadingPage() {
  const user = await requireUser();
  const course = await getAccountLanguage(user.id);
  if (course !== 'pt-PT') return <main>
    <Navigation current="/reading" />
    <h1><Text>Reading</Text></h1>
    <p><Text>Choose Portuguese in the header to read these stories.</Text></p>
  </main>;

  const pool = getPostgresPool();
  const [words, lists] = await Promise.all([
    pool.query('SELECT id, term, ukrainian FROM vocpt.study_words WHERE study_language=$1 AND lower(term)=ANY($2::text[]) ORDER BY id', [course, readingTerms]),
    pool.query('SELECT id, name FROM vocpt.word_lists WHERE user_id=$1 AND study_language=$2 ORDER BY id DESC', [user.id, course]),
  ]);
  return <main>
    <Navigation current="/reading" />
    <Reader dictionary={matchWords(words.rows)} lists={lists.rows} />
  </main>;
}

import { Text } from '../components/language';
import 'server-only';
import Link from 'next/link';
import { getAccountLanguage, getVocabulary } from '../../lib/app-database';
import { requireUser } from '../../lib/auth';
import { getPortugueseVerb } from '../../lib/portuguese-conjugations';
import VocabularyList from './vocabulary-list';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export default async function VocabularyPage() {
  const user = await requireUser();
  const [words, studyLanguage] = await Promise.all([getVocabulary(), getAccountLanguage(user.id)]);
  const vocabulary = studyLanguage === 'pt-PT'
    ? words.map(word => ({ ...word, conjugation: getPortugueseVerb(word.portuguese) }))
    : words;
  return <main>
    <nav className="navigation" aria-label="Main navigation"><Link href="/"><Text>Home</Text></Link><Link href="/vocabulary" aria-current="page"><Text>Vocabulary</Text></Link><Link href="/word-lists"><Text>My words lists</Text></Link><Link href="/settings"><Text>Settings</Text></Link></nav>
    <header><h1><Text>Total vocabulary</Text></h1>
      <p><Text>Explore your words and practise one topic at a time.</Text></p></header>
    <VocabularyList words={vocabulary} />
  </main>;
}

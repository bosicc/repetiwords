import Navigation from '../components/navigation';
import { Text } from '../components/language';
import 'server-only';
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
    <Navigation current="/vocabulary" />
    <header><h1><Text>Total vocabulary</Text></h1>
      <p><Text>Explore your words and practise one topic at a time.</Text></p></header>
    <VocabularyList words={vocabulary} />
  </main>;
}

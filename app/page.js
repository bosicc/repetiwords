import Navigation from './components/navigation';
import { Text } from './components/language';
import 'server-only';
import { getStatistics, getWordProgress, getSessionHistory } from '../lib/app-database';
import WordProgress from './components/word-progress';
import SessionHistory from './components/session-history';
import { getCurrentUser } from '../lib/auth';
import LandingPage from './components/landing-page';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export default async function Home() {
  if (!await getCurrentUser()) return <LandingPage />;
  const [stats, progress, sessions] = await Promise.all([getStatistics(), getWordProgress(), getSessionHistory()]);
  return <main>
    <Navigation current="/" />
    <section className="stats" aria-label="Learning statistics">
      <div><strong>{stats.answers}</strong><span><Text>Words reviewed</Text></span></div>
      <div><strong>{stats.answers ? Math.round(100 * stats.known / stats.answers) : 0}%</strong><span><Text>Success rate</Text></span></div>
    </section>
    <WordProgress progress={progress} />
    <SessionHistory sessions={sessions} />
  </main>;
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Text } from '../../../components/language';
import { requireUser } from '../../../../lib/auth';
import { getPortugueseConjugation } from '../../../../lib/portuguese-conjugations';
import ConjugationTable from './conjugation-table';
import styles from './conjugation.module.css';

export default async function ConjugationPage({ params }) {
  await requireUser();
  const { verb } = await params;
  const conjugation = getPortugueseConjugation(verb);
  if (!conjugation) notFound();

  return <main className={styles.page}>
    <Link href="/vocabulary" className={styles.back}>
      <span aria-hidden="true">←</span> <Text>Back to vocabulary</Text>
    </Link>
    <header className={styles.heading}>
      <p><Text>Verb conjugation</Text></p>
      <h1>
        <span lang="pt-PT">{conjugation.verb}</span>
        {conjugation.irregular && <> <span className={styles.irregular}><Text>(irregular)</Text></span></>}
      </h1>
    </header>
    <ConjugationTable {...conjugation} />
  </main>;
}

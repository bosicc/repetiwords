import Navigation from '../components/navigation';
import Link from 'next/link';
import { accountWordLists } from '../../lib/account-word-lists';
import { Text } from '../components/language';
import CreateListForm from './create-list-form';
import ListProgress from './list-progress';

export default async function WordListsPage() {
  const lists = await (await accountWordLists()).getLists();
  return <main>
    <Navigation current="/word-lists" />
    <div className="word-lists-heading"><h1><Text>My words lists</Text></h1><CreateListForm /></div>
    {lists.length ? <div className="word-lists-grid">{lists.map((list) => <Link className="word-list-link" key={list.id} href={`/word-lists/${list.id}`}><strong>{list.name}</strong><ListProgress progress={list.progress} /><span>{list.total} <Text>words</Text> <span aria-hidden="true">→</span></span></Link>)}</div> : <p><Text>Create your first list to get started.</Text></p>}
  </main>;
}

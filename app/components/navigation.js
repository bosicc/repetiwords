import Link from 'next/link';
import { Text } from './language';

const links = [
  ['/', 'Home'], ['/vocabulary', 'Vocabulary'], ['/reading', 'Reading'],
  ['/word-lists', 'My words lists'], ['/settings', 'Settings'],
];

export default function Navigation({ current }) {
  return <nav className="navigation" aria-label="Main navigation">
    {links.map(([href, label]) => <Link key={href} href={href} aria-current={current === href ? 'page' : undefined}>
      <Text>{label}</Text>
    </Link>)}
  </nav>;
}

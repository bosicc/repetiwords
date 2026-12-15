'use client';

import { useActionState, useRef, useState } from 'react';
import { useLanguage } from '../components/language';
import { topics, levels, stories, meanings, passage, wordCount } from '../../lib/readings';
import { saveReadingWords } from './actions';
import styles from './reading.module.css';

function Review({ words, lists, title, back, translate }) {
  const { t } = useLanguage();
  const [state, submit, pending] = useActionState(saveReadingWords, null);
  const [destination, setDestination] = useState('');
  const [selected, setSelected] = useState(words.filter(w => w.entry).map(w => w.word));
  return <form action={submit}>
    <button type="button" onClick={back} disabled={pending}>← {t('Back to reading')}</button>
    <h2>{t('Review your words')}</h2>
    <p>{title}</p>
    {!words.length && <p>{t('Tap a word in the story to mark it.')}</p>}
    {words.map(item => {
      const { word, entry } = item;
      return <label className={styles.row} key={word}>
        <input type="checkbox" name="word" value={entry?.id ?? ''} disabled={!entry}
          checked={selected.includes(word)} onChange={event => setSelected(event.target.checked
            ? [...selected, word] : selected.filter(w => w !== word))} />
        <span><strong lang="pt-PT">{word}</strong> · {translate(word)}
          {!entry ? <small>{t('Translation only')}</small> : entry.term !== word && <small>→ {entry.term}</small>}
        </span>
      </label>;
    })}
    {words.some(item => item.entry) && <>
      <label>{t('Add to')}
        <select name="list" value={destination} onChange={event => setDestination(event.target.value)}>
          <option value="">{t('Create list')}</option>
          {lists.map(list => <option key={list.id} value={list.id}>{list.name}</option>)}
        </select>
      </label>
      {!destination && <label>{t('List name')}<input name="name" required pattern=".*\S.*" maxLength={80} defaultValue={title} /></label>}
      <button className={styles.primary} disabled={pending || !selected.length}>{t(pending ? 'Adding…' : 'Add words')}</button>
      {state?.error && <p role="alert">{t('Could not save the list. Please try again.')}</p>}
    </>}
  </form>;
}

export default function Reader({ dictionary, lists }) {
  const { t, language } = useLanguage();
  const [topic, setTopic] = useState('All topics');
  const [story, setStory] = useState(null);
  const [level, setLevel] = useState('A1');
  const [choices, setChoices] = useState({});
  const [drafts, setDrafts] = useState({});
  const [active, setActive] = useState('');
  const [review, setReview] = useState(false);
  const sheet = useRef(null);
  function openStory(next) {
    setStory(next);
    window.scrollTo(0, 0);
  }

  if (!story) {
    const visible = stories.filter(item => item.level === level && (topic === 'All topics' || item.topic === topic));
    return <section className={styles.library}>
      <h1>{t('Reading')}</h1>
      <div className={styles.toolbar}>
        <label>{t('Topic')}
          <select value={topic} onChange={event => setTopic(event.target.value)}>
            {['All topics', ...topics].map(option => <option key={option} value={option}>{t(option)}</option>)}
          </select>
        </label>
        <div>{t('Level')}
          <div className={styles.levels} role="group" aria-label={t('Level')}>
            {levels.map(value => <button key={value} aria-pressed={level === value} onClick={() => setLevel(value)}>{value}</button>)}
          </div>
        </div>
      </div>
      <ul className={styles.collection}>
        {visible.map(item => {
          const preview = passage(item, choices[item.title]);
          const count = drafts[item.title]?.length;
          return <li key={item.title}>
            <button className={styles.story} onClick={() => openStory(item)}>
              <span className={styles.book} aria-hidden="true">{item.icon}</span>
              <span className={styles.description}>
                <span className={styles.meta}>{t(item.topic)} · {item.level} · {wordCount(preview)} {t('words')}</span>
                <strong lang="pt-PT">{item.title}</strong>
                <span className={styles.preview} lang="pt-PT">{preview.split('\n')[0]}</span>
                {count > 0 && <span className={styles.marked}>{t('Marked')} · {count}</span>}
              </span>
              <span className={styles.arrow} aria-hidden="true">→</span>
            </button>
          </li>;
        })}
      </ul>
    </section>;
  }

  const key = story.title;
  const marked = drafts[key] || [];
  const selected = choices[key] || story.choices.map(options => options[1]);
  const text = passage(story, selected);
  const translate = word => {
    if (language === 'uk' && dictionary[word]?.ukrainian) return dictionary[word].ukrainian;
    if (word === 'os' && story.title !== 'Um bolo para dois') return 'the';
    if (word === 'doce') return 'sweet (arroz doce · rice pudding)';
    return meanings[word];
  };
  function lookup(word) {
    setActive(word);
    if (!marked.includes(word)) setDrafts({ ...drafts, [key]: [...marked, word] });
    sheet.current.showModal();
  }
  function showReview(value) {
    setReview(value);
    window.scrollTo(0, 0);
  }
  return <section className={styles.reader}>
    {review ? <Review words={marked.map(word => ({ word, entry: dictionary[word] }))} lists={lists}
      title={story.title + ' · ' + level} back={() => showReview(false)} translate={translate} /> : <>
      <div className={styles.topline}>
        <button onClick={() => openStory(null)}>← {t('Back to stories')}</button>
        <span>{t(story.topic)} · {level}</span>
      </div>
      <h1 lang="pt-PT">{story.title}</h1>
      <small>{wordCount(text)} {t('words')} · {t('Tap to translate and mark words.')}</small>
      <details>
        <summary>{t('Personalize with words I know')}</summary>
        <div className={styles.filters}>
          {story.choices.map(([label, ...options], i) => <label key={label}>{t(label)}
            <select value={selected[i]} onChange={event => setChoices({ ...choices, [key]: selected.with(i, event.target.value) })}>
              {options.map(word => <option key={word} value={word}>{word} · {translate(word)}</option>)}
            </select>
          </label>)}
        </div>
      </details>
      <article lang="pt-PT">
        {text.split('\n').map((line, i) => <p key={i}>{line.split(/([\p{L}-]+)/u).map((token, j) => {
          if (!(j % 2)) return token;
          const word = token.toLowerCase();
          return <button key={j} aria-pressed={marked.includes(word)} onClick={() => lookup(word)}>{token}</button>;
        })}</p>)}
      </article>
      <footer>
        <span aria-live="polite">{t('Marked')} · {marked.length}</span>
        <button className={styles.primary} onClick={() => showReview(true)}>{t('Finish reading')} →</button>
      </footer>
      <dialog ref={sheet} aria-labelledby="lookup">
        <h2 id="lookup" lang="pt-PT">{active}</h2>
        <p>{translate(active)}</p>
        {!dictionary[active] && <small>{t('Translation only')}</small>}
        <div className={styles.filters}>
          <button onClick={() => {
            setDrafts({ ...drafts, [key]: marked.filter(word => word !== active) });
            sheet.current.close();
          }}>{t('Remove mark')}</button>
          <button className={styles.primary} onClick={() => sheet.current.close()}>{t('Done')}</button>
        </div>
      </dialog>
    </>}
  </section>;
}

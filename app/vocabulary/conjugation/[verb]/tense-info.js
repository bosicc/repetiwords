'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Text, useLanguage } from '../../../components/language';
import styles from './conjugation.module.css';

const TenseInfoContext = createContext(null);
const ruleHash = id => `#regra-${id}`;

export function TenseInfoButton({ id, label }) {
  const open = useContext(TenseInfoContext);
  const { t } = useLanguage();
  return <button type="button" className={styles.infoButton} aria-haspopup="dialog"
    aria-label={`${t('How to form')} · ${label}`} onClick={() => open(id)}>
    <span aria-hidden="true">i</span>
  </button>;
}

export default function TenseInfo({ verb, irregular, cards, children }) {
  const { t, language } = useLanguage();
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);
  const [copyStatus, setCopyStatus] = useState('');
  const card = cards[selected];

  useEffect(() => {
    function openFromHash() {
      const id = window.location.hash.slice('#regra-'.length);
      setSelected(Object.hasOwn(cards, id) && window.location.hash === ruleHash(id) ? id : null);
      setCopyStatus('');
    }
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, [cards]);

  useEffect(() => {
    const element = dialog.current;
    if (card && !element.open) element.showModal();
    if (!card && element.open) element.close();
  }, [card]);

  function open(id) {
    window.history.replaceState(window.history.state, '', ruleHash(id));
    setCopyStatus('');
    setSelected(id);
  }

  function close() {
    const url = new URL(window.location.href);
    if (url.hash === ruleHash(selected)) {
      url.hash = '';
      window.history.replaceState(window.history.state, '', url);
    }
    setSelected(null);
    setCopyStatus('');
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('manual');
    }
  }

  return <TenseInfoContext.Provider value={open}>
    {children}
    <dialog ref={dialog} className={styles.ruleDialog} aria-labelledby="tense-rule-title" onClose={close}
      onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
      {card && <article className={styles.ruleCard}>
        <header className={styles.ruleHeader}>
          <div>
            <p lang="pt-PT">{verb}</p>
            <h2 id="tense-rule-title" lang="pt-PT">{card.label}</h2>
          </div>
          <button type="button" autoFocus className={styles.closeRule} aria-label={t('Close')}
            onClick={() => dialog.current.close()}>
            <span aria-hidden="true">×</span>
          </button>
        </header>
        <p className={styles.ruleText}>{card.rule[language] ?? card.rule.en}</p>
        <div className={styles.ruleTable}>
          <table lang="pt-PT" aria-label={t(card.compound ? 'Forms of ter' : 'Regular endings')}>
            <thead><tr>
              {card.rule.rows[0].subject && <th scope="col">Pessoa</th>}
              {card.compound
                ? <th scope="col">ter · {card.rule.auxiliaryLabel}</th>
                : ['-ar', '-er', '-ir'].map(ending => <th scope="col" key={ending}>{ending}</th>)}
            </tr></thead>
            <tbody>{card.rule.rows.map(({ subject, values }) => <tr key={subject ?? 'impersonal'}>
              {subject && <th scope="row">{subject}</th>}
              {values.map((value, index) => <td key={index}>{value}</td>)}
            </tr>)}</tbody>
          </table>
        </div>
        {card.rule.base === 'infinitive' && card.rule.rows.some(row => row.values.includes('—')) &&
          <p className={styles.ruleNote}><Text>— means no ending is added.</Text></p>}
        <div className={styles.ruleExample}>
          <h3><Text>Worked example</Text></h3>
          <p lang="pt-PT">{card.rule.example}</p>
        </div>
        <section className={styles.verbRuleForms} aria-labelledby="verb-rule-forms-title">
          <h3 id="verb-rule-forms-title" lang="pt-PT">{verb}{irregular && <> <span lang={language}><Text>(irregular)</Text></span></>}</h3>
          {irregular && <p><Text>Learn the forms of this irregular verb from the examples below.</Text></p>}
          <ul lang="pt-PT">
            {card.rows.map(({ pronoun, form }) => <li key={pronoun ?? form}>
              {pronoun && <span>{pronoun} </span>}<strong>{form}</strong>
            </li>)}
          </ul>
        </section>
        <footer className={styles.ruleFooter}>
          <button type="button" onClick={copyLink}><Text>Copy link</Text></button>
          <span role="status">{copyStatus === 'copied' ? t('Link copied!') : copyStatus === 'manual' ? t('Copy the link below.') : ''}</span>
          {copyStatus === 'manual' && <input value={window.location.href} readOnly
            aria-label={t('Link to this card')} onFocus={event => event.currentTarget.select()} />}
        </footer>
      </article>}
    </dialog>
  </TenseInfoContext.Provider>;
}

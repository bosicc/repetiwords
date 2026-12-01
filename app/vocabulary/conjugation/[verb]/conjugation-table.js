import { getPortugueseEndingParts, getPortugueseTenseRule } from '../../../../lib/portuguese-conjugations';
import TenseInfo, { TenseInfoButton } from './tense-info';
import styles from './conjugation.module.css';

function ConjugatedForm({ verb, form, compound, irregular, base }) {
  if (irregular) return form;
  return getPortugueseEndingParts(verb, form, compound, base).map(({ text, ending }, index) =>
    ending ? <strong key={index} className={styles.ending}>{text}</strong> : text);
}

export default function ConjugationTable({ verb, groups, irregular }) {
  const cards = Object.fromEntries(groups.flatMap(({ tenses, compound }) =>
    tenses.map(tense => [tense.id, { ...tense, compound, rule: getPortugueseTenseRule(tense.id) }])));

  return <TenseInfo verb={verb} irregular={irregular} cards={cards}><div lang="pt-PT">
    {groups.filter(group => group.tenses.length).map(({ label, tenses, compound }, index) => (
      <section key={label} className={styles.group} aria-labelledby={`tense-group-${index}`}>
        <h2 id={`tense-group-${index}`}>{label}</h2>
        <div className={styles.grid}>
          {tenses.map(tense => <div key={tense.id} className={styles.tense}>
            <div className={styles.tenseHeader}>
              <h3>{tense.label}</h3>
              <TenseInfoButton id={tense.id} label={tense.label} />
            </div>
            {tense.rows[0].pronoun
              ? <dl className={styles.forms}>
                {tense.rows.map(({ pronoun, form }) => <div key={pronoun}>
                  <dt>{pronoun}</dt>
                  <dd><ConjugatedForm verb={verb} form={form} compound={compound} irregular={irregular}
                    base={cards[tense.id].rule.base} /></dd>
                </div>)}
              </dl>
              : <p className={styles.singleForm}>
                <ConjugatedForm verb={verb} form={tense.rows[0].form} compound={compound} irregular={irregular}
                  base={cards[tense.id].rule.base} />
              </p>}
          </div>)}
        </div>
      </section>
    ))}
  </div></TenseInfo>;
}

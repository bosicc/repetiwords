import { getPortugueseEndingParts } from '../../../../lib/portuguese-conjugations';
import styles from './conjugation.module.css';

function ConjugatedForm({ verb, form, compound, irregular }) {
  if (!irregular) return form;
  return getPortugueseEndingParts(verb, form, compound).map(({ text, ending }, index) =>
    ending ? <strong key={index} className={styles.ending}>{text}</strong> : text);
}

export default function ConjugationTable({ verb, groups, irregular }) {
  return <div lang="pt-PT">
    {groups.filter(group => group.tenses.length).map(({ label, tenses, compound }, index) => (
      <section key={label} className={styles.group} aria-labelledby={`tense-group-${index}`}>
        <h2 id={`tense-group-${index}`}>{label}</h2>
        <div className={styles.grid}>
          {tenses.map(tense => <div key={tense.label} className={styles.tense}>
            <h3>{tense.label}</h3>
            {tense.rows[0].pronoun
              ? <dl className={styles.forms}>
                {tense.rows.map(({ pronoun, form }) => <div key={pronoun}>
                  <dt>{pronoun}</dt>
                  <dd><ConjugatedForm verb={verb} form={form} compound={compound} irregular={irregular} /></dd>
                </div>)}
              </dl>
              : <p className={styles.singleForm}>
                <ConjugatedForm verb={verb} form={tense.rows[0].form} compound={compound} irregular={irregular} />
              </p>}
          </div>)}
        </div>
      </section>
    ))}
  </div>;
}

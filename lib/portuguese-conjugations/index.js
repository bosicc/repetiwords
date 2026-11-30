import formsByVerb from './forms.json' with { type: 'json' };
import irregularVerbs from './irregular-verbs.json' with { type: 'json' };

// These indexes follow the simple forms exported from VerbosPT.
const infinitive = 0;
const personalInfinitive = 1;
const gerund = 2;
const participle = 3;
const present = 4;
const preterite = 5;
const imperfect = 6;
const pluperfect = 7;
const future = 8;
const conditional = 9;
const subjunctive = 10;
const pastSubjunctive = 11;
const futureSubjunctive = 12;
const imperative = 13;
const negativeImperative = 14;

const simpleTenses = [
  [present, 'Indicativo · Presente'],
  [preterite, 'Indicativo · Pretérito perfeito'],
  [imperfect, 'Indicativo · Pretérito imperfeito'],
  [future, 'Indicativo · Futuro'],
  [pluperfect, 'Indicativo · Pretérito mais-que-perfeito'],
  [conditional, 'Condicional'],
  [subjunctive, 'Conjuntivo · Presente', 'que'],
  [pastSubjunctive, 'Conjuntivo · Pretérito imperfeito', 'se'],
  [futureSubjunctive, 'Conjuntivo · Futuro', 'quando'],
  [imperative, 'Imperativo · Afirmativo'],
  [negativeImperative, 'Imperativo · Negativo'],
  [personalInfinitive, 'Infinitivo pessoal'],
  [infinitive, 'Infinitivo impessoal'],
  [gerund, 'Gerúndio'],
  [participle, 'Particípio passado'],
];

const compoundTenses = [
  [present, 'Indicativo · Pretérito perfeito composto'],
  [imperfect, 'Indicativo · Pretérito mais-que-perfeito composto'],
  [future, 'Indicativo · Futuro composto'],
  [conditional, 'Condicional composto'],
  [subjunctive, 'Conjuntivo · Pretérito perfeito composto', 'que'],
  [pastSubjunctive, 'Conjuntivo · Pretérito mais-que-perfeito composto', 'se'],
  [futureSubjunctive, 'Conjuntivo · Futuro composto', 'quando'],
  [personalInfinitive, 'Infinitivo pessoal composto'],
  [infinitive, 'Infinitivo impessoal composto'],
  [gerund, 'Gerúndio composto'],
];

const pronouns = ['eu', 'tu', 'ele / ela / você', 'nós', 'vós', 'eles / elas / vocês'];

export function getPortugueseVerb(term) {
  const verb = term.trim().toLocaleLowerCase('pt-PT').normalize('NFC');
  return Object.hasOwn(formsByVerb, verb) ? verb : null;
}

export function getPortugueseEndingParts(verb, form, compound = false) {
  const stem = verb.slice(0, -2);
  return form.split(/(\p{L}+)/u).flatMap((part, index) => {
    if (!part) return [];
    if (index % 2 === 0 || part === 'não') return [{ text: part }];

    const reference = compound && index === 1 ? 't' : stem;
    let shared = 0;
    while (shared < reference.length && reference[shared] === part[shared]) shared++;

    // A short or irregular form may have no visible ending after the shared stem.
    if (shared === 0 || shared === part.length) return [{ text: part, ending: true }];
    return [{ text: part.slice(0, shared) }, { text: part.slice(shared), ending: true }];
  });
}

export function getPortugueseConjugation(term) {
  const verb = getPortugueseVerb(term);
  if (!verb) return null;

  const forms = formsByVerb[verb];
  const pastParticiple = forms[participle][0];

  function makeTense([index, label, prefix], compound) {
    const personal = forms[index].length === pronouns.length;
    const values = compound
      ? formsByVerb.ter[index].map((auxiliary, person) =>
        forms[index][person] && pastParticiple ? `${auxiliary} ${pastParticiple}` : null)
      : forms[index];

    if (!personal) {
      const form = values.filter(Boolean).join(' / ');
      return { label, rows: form ? [{ form }] : [] };
    }

    const rows = values.flatMap((form, person) => form ? [{
      pronoun: prefix ? `${prefix} ${pronouns[person]}` : pronouns[person],
      form: index === negativeImperative ? `não ${form}` : form,
    }] : []);
    return { label, rows };
  }

  return {
    verb,
    irregular: irregularVerbs.includes(verb),
    groups: [
      { label: 'Tempos simples', compound: false, tenses: simpleTenses.map(tense => makeTense(tense, false)) },
      { label: 'Tempos compostos', compound: true, tenses: compoundTenses.map(tense => makeTense(tense, true)) },
    ].map(group => ({
      ...group,
      tenses: group.tenses.filter(tense => tense.rows.length),
    })),
  };
}

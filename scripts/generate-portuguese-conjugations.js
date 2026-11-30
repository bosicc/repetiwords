import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Run with the extracted VerbosPT source directory as the only argument.
// Use the revision recorded in lib/portuguese-conjugations/LICENSE.
const [source] = process.argv.slice(2);
if (!source) throw new Error('Provide the extracted VerbosPT source directory.');

const { mKv, getAltParticples, getPrefix } = await import(pathToFileURL(resolve(source, 'known-verbs.js')));
const { getConjugatedVerbTenses, loadTerConjucations } = await import(pathToFileURL(resolve(source, 'formed-verbs.js')));

// Additional infinitives found in the app's vocabulary.
for (const verb of 'adotar aspirar assar brindar chumbar contornar cozinhar despachar divorciar embrulhar engordar escovar exagerar grelhar soletrar'.split(' ')) {
  mKv.set(verb, { R: 'ar' });
}
for (const [verb, rule] of Object.entries({
  calçar: 'çar', descalçar: 'çar', descarregar: 'gar', regar: 'gar',
  cozer: 'er', emagrecer: 'cer', planear: 'ear',
})) {
  mKv.set(verb, { R: rule });
}
mKv.set('despir', { R: 'ir', M: 2 });

// Spelling adjustments and missing person forms alone do not make a verb irregular.
const regularRules = new Set([
  'ar', 'er', 'ir', 'car', 'çar', 'cer', 'gar', 'ger', 'gir', 'guer', 'guir',
  '.acontecer', '.amanhecer', '.anoitecer', '.chover', '.exibir', '.unir',
]);

loadTerConjucations();
const entries = [];
const irregularVerbs = [];
for (const verb of [...mKv.keys()].sort()) {
  if (verb === 'por') continue; // Upstream uses this unaccented entry for compounds of pôr.
  const base = mKv.get(verb.slice(getPrefix(verb).length));
  if (base.M || !regularRules.has(base.R)) irregularVerbs.push(verb);
  const forms = getConjugatedVerbTenses(verb).slice(1, 16)
    .map(tense => tense.map(form => form === '-❌' ? null : form.slice(1)));

  // Correct legacy spellings and plural preterites in the source.
  forms.forEach(tense => tense.forEach((form, person) => {
    if (form?.endsWith('dêem')) tense[person] = form.replace(/dêem$/, 'deem');
  }));
  const preterite = forms[5];
  if (preterite[4] && preterite[4] === preterite[1] && preterite[4].endsWith('ste')) {
    preterite[4] += 's';
  }
  const alternateParticiple = getAltParticples(verb);
  if (alternateParticiple) forms[3].push(...alternateParticiple.split(', '));
  entries.push(`  ${JSON.stringify(verb)}: ${JSON.stringify(forms)}`);
}

await writeFile(new URL('../lib/portuguese-conjugations/forms.json', import.meta.url), `{\n${entries.join(',\n')}\n}\n`);
await writeFile(new URL('../lib/portuguese-conjugations/irregular-verbs.json', import.meta.url), `${JSON.stringify(irregularVerbs, null, 2)}\n`);

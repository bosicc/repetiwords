import assert from 'node:assert/strict';
import test from 'node:test';
import { getPortugueseConjugation, getPortugueseEndingParts, getPortugueseVerb } from '../lib/portuguese-conjugations/index.js';

function getRows(verb, label) {
  const conjugation = getPortugueseConjugation(verb);
  return conjugation.groups.flatMap(group => group.tenses).find(tense => tense.label === label).rows;
}

test('shows European Portuguese present, past, and future forms for supported infinitives', () => {
  assert.equal(getPortugueseVerb('  PO\u0302R  '), 'pôr');
  assert.equal(getPortugueseVerb('por'), null);
  assert.equal(getPortugueseConjugation('constructor'), null);
  assert.equal(getPortugueseConjugation('mulher'), null);
  assert.deepEqual(getRows('comer', 'Indicativo · Presente').map(row => row.form),
    ['como', 'comes', 'come', 'comemos', 'comeis', 'comem']);
  assert.equal(getRows('falar', 'Indicativo · Pretérito perfeito')[3].form, 'falámos');
  assert.equal(getRows('fazer', 'Indicativo · Futuro')[0].form, 'farei');
  assert.equal(getRows('ter', 'Indicativo · Pretérito perfeito')[4].form, 'tivestes');
});

test('compound, subjunctive and imperative forms retain their grammatical context', () => {
  assert.equal(getRows('manter', 'Indicativo · Pretérito perfeito composto')[0].form, 'tenho mantido');
  assert.equal(getRows('comer', 'Gerúndio composto')[0].form, 'tendo comido');
  assert.deepEqual(getRows('chover', 'Indicativo · Pretérito perfeito composto'),
    [{ pronoun: 'ele / ela / você', form: 'tem chovido' }]);
  assert.deepEqual(getRows('comer', 'Conjuntivo · Futuro')[0], { pronoun: 'quando eu', form: 'comer' });
  assert.deepEqual(getRows('ser', 'Imperativo · Negativo')[0], { pronoun: 'tu', form: 'não sejas' });
});

test('highlights regular endings, irregular changes, and both verbs in compound forms', () => {
  assert.deepEqual(getPortugueseEndingParts('comer', 'comíamos'), [
    { text: 'com' }, { text: 'íamos', ending: true },
  ]);
  assert.deepEqual(getPortugueseEndingParts('ir', 'fui'), [{ text: 'fui', ending: true }]);
  assert.deepEqual(getPortugueseEndingParts('comer', 'tenho comido', true), [
    { text: 't' }, { text: 'enho', ending: true }, { text: ' ' },
    { text: 'com' }, { text: 'ido', ending: true },
  ]);
  assert.deepEqual(getPortugueseEndingParts('comer', 'não comas'), [
    { text: 'não' }, { text: ' ' }, { text: 'com' }, { text: 'as', ending: true },
  ]);
  assert.deepEqual(getPortugueseEndingParts('aceitar', 'aceitado / aceite'), [
    { text: 'aceit' }, { text: 'ado', ending: true }, { text: ' / ' },
    { text: 'aceit' }, { text: 'e', ending: true },
  ]);
});

test('classifies irregular verbs, including inherited and stem-changing patterns', () => {
  for (const verb of ['fazer', 'ser', 'abrir', 'pôr', 'manter', 'desfazer', 'seguir', 'despir']) {
    assert.equal(getPortugueseConjugation(verb).irregular, true, verb);
  }
  for (const verb of ['comer', 'falar', 'partir', 'chegar', 'começar', 'dirigir', 'chover']) {
    assert.equal(getPortugueseConjugation(verb).irregular, false, verb);
  }
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { topics, levels, stories, passage, meanings, matchWords } from '../lib/readings.js';

test('each topic has three distinct stories per level', () => {
  assert.equal(new Set(stories.map(s => s.title)).size, 18);
  for (const topic of topics) {
    for (const level of levels) {
      assert.equal(stories.filter(s => s.topic === topic && s.level === level).length, 3);
    }
  }
});

test('each personalized variant has translations for every word', () => {
  for (const story of stories) {
    for (const first of story.choices[0].slice(1)) {
      for (const second of story.choices[1].slice(1)) {
        const text = passage(story, [first, second]);
        assert.ok(text.includes(first) && text.includes(second));
        assert.doesNotMatch(text, /[@#]/);
        for (const word of text.toLowerCase().match(/[\p{L}-]+/gu)) assert.ok(meanings[word], word);
      }
    }
  }
});

test('dictionary matches prefer the surface form, then the base form', () => {
  const infinitive = { term: 'comprar', id: 1 };
  const exact = { term: 'comprei', id: 2 };
  assert.equal(matchWords([infinitive, exact]).comprei, exact);
  assert.equal(matchWords([infinitive]).comprei, infinitive);
  assert.equal(matchWords([]).comprei, null);
});

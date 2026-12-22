import test from 'node:test';
import assert from 'node:assert/strict';
import { clean, summarize } from './logic.js';

const names = ['A', 'B', 'C'];
const ans = (me, tag) => clean(Object.fromEntries([0, 1, 2].map(i => [i, { d: [` ${tag}${i} `, 'x'], why: 'w' }])), me, 3);

test('clean keeps only others, trims, rejects empty/long', () => {
  const a = ans(1, 'z');
  assert.deepEqual(Object.keys(a), ['0', '2']);
  assert.equal(a[0].d[0], 'z0');
  assert.throws(() => clean({ 0: { d: ['a', ''], why: 'w' }, 2: { d: ['a', 'b'], why: 'w' } }, 1, 3), /бөглөнө/);
  assert.throws(() => clean({ 0: { d: ['a'.repeat(41), 'b'], why: 'w' }, 2: { d: ['a', 'b'], why: 'w' } }, 1, 3), /урт/);
  assert.throws(() => clean(null, 0, 3), /бөглөнө/);
});

test('summarize hides results until everyone is done', () => {
  const subs = [ans(0, 'a'), null, ans(2, 'c')];
  assert.deepEqual(summarize(subs, names), { total: 3, done: ['A', 'C'] });
  subs[1] = ans(1, 'b');
  const r = summarize(subs, names);
  assert.equal(r.results.length, 3);
  assert.deepEqual(r.results[1].items.map(x => x.d[0]), ['a1', 'c1']);
  assert.ok(r.results.every(p => p.items.length === 2));
});

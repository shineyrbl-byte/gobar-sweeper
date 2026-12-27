import test from 'node:test'; import assert from 'node:assert/strict'; import * as L from './logic.js';
const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

test('the first step is clean and opens a space', () => { for (let s = 1; s < 60; s++) { const g = L.step(L.field(s % 3, rng(s)), s % 60); assert.equal(g.over === 'gobar', false); assert.ok(g.open.size >= 4); assert.equal(g.bad.size, g.n); } });
test('the hint is always right', () => { let used = 0, won = 0; for (let s = 1; s <= 60; s++) { const g = L.step(L.field(s % 3, rng(s)), 27); for (let h; !g.over && (h = L.know(g)); used++) { if (h[0] === 'bad') { assert.ok(g.bad.has(h[1])); L.mark(g, h[1]); } else { assert.ok(!g.bad.has(h[1])); L.step(g, h[1]); } } won += g.over === 'won'; assert.notEqual(g.over, 'gobar'); } assert.ok(used > 600 && won > 5, used + ' ' + won); });

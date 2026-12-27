import test from 'node:test'; import assert from 'node:assert/strict'; import * as L from './logic.js';
const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

test('every puzzle has exactly one answer', () => { const r = rng(3); for (let n = 0; n < 9; n++) { const p = L.make(n % 3, r), a = L.solve(p.start, 2); assert.equal(a.length, 1); assert.deepEqual(a[0], p.full); assert.ok(L.done(p.full)); assert.ok(p.start.filter(Boolean).length <= [43, 36, 33][n % 3], p.start.filter(Boolean).length + ''); } });
test('hints are true', () => { const r = rng(8); let n = 0; for (let k = 0; k < 6; k++) { const p = L.make(k % 3, r), g = [...p.start]; for (let h; (h = L.hint(g)); n++) { assert.equal(h.v, p.full[h.i]); g[h.i] = h.v; } } assert.ok(n > 120, n + ''); });
test('two of the same are seen', () => { const g = Array(81).fill(0); g[0] = g[8] = 5; assert.deepEqual([...L.clash(g)], [0, 8]); assert.equal(L.done(g), false); });

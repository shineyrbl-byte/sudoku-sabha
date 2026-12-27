// Sudoku Sabha: nine ministers, nine rows, and nobody wants to sit next to himself.
const UNITS = []; for (let i = 0; i < 9; i++) { UNITS.push([...Array(9).keys()].map((j) => i * 9 + j), [...Array(9).keys()].map((j) => j * 9 + i), [...Array(9).keys()].map((j) => Math.floor(i / 3) * 27 + (i % 3) * 3 + Math.floor(j / 3) * 9 + (j % 3))); }
export const PEERS = Array.from({ length: 81 }, (_, i) => [...new Set(UNITS.filter((u) => u.includes(i)).flat())].filter((j) => j !== i));
export const LEVELS = [{ name: 'Village council', clues: 42 }, { name: 'State assembly', clues: 33 }, { name: 'Parliament', clues: 27 }];
export const can = (g, i) => { let m = 1022; for (const j of PEERS[i]) if (g[j]) m &= ~(1 << g[j]); return m; };
const bits = (m) => { let n = 0; for (; m; m &= m - 1) n++; return n; };
// Counts solutions, but never more than `most`. Always works on the seat with the fewest choices.
export function solve(g, most = 2, r = null) { const b = [...g], out = []; const go = () => { let at = -1, bm = 0, bn = 10; for (let i = 0; i < 81; i++) if (!b[i]) { const m = can(b, i), n = bits(m); if (n < bn) { bn = n; bm = m; at = i; if (n < 2) break; } } if (at < 0) { out.push([...b]); return out.length >= most; } let l = []; for (let v = 1; v < 10; v++) if (bm & (1 << v)) l.push(v); if (r) l = l.map((v) => [r(), v]).sort((p, q) => p[0] - q[0]).map((q) => q[1]); for (const v of l) { b[at] = v; if (go()) return true; } b[at] = 0; return false; }; go(); return out; }
export function make(k, r = Math.random) { const full = solve(Array(81).fill(0), 1, r)[0], g = [...full], l = [...Array(41).keys()].map((v) => [r(), v]).sort((a, b) => a[0] - b[0]).map((q) => q[1]); let n = 81; for (const i of l) { const j = 80 - i, a = g[i], b = g[j], c = i === j ? 1 : 2; if (n - c < LEVELS[k].clues) continue; g[i] = g[j] = 0; if (solve(g, 2).length > 1) { g[i] = a; g[j] = b; } else n -= c; } return { start: g, full, k }; }
export const clash = (g) => new Set(g.flatMap((v, i) => (v && PEERS[i].some((j) => g[j] === v) ? [i] : [])));
export const done = (g) => g.every(Boolean) && !clash(g).size;
// The easiest seat that can be known, and the reason.
export function hint(g) { for (let i = 0; i < 81; i++) if (!g[i] && bits(can(g, i)) === 1) return { i, v: Math.log2(can(g, i)), why: 'only' }; for (const u of UNITS) for (let v = 1; v < 10; v++) { if (u.some((i) => g[i] === v)) continue; const l = u.filter((i) => !g[i] && can(g, i) & (1 << v)); if (l.length === 1) return { i: l[0], v, why: 'place' }; } return null; }

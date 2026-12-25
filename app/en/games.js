// Erzeugt aus ../games.js. Nicht von Hand ändern, sondern i18n/build.mjs laufen lassen
// Denkspiele mit zehn Stufen. run(host, bar, done, stufe), am Ende done({ r: 0..10, extra, wrong }).
// Jede erzeugte Aufgabe wird geprüft: Es gibt genau eine Antwort, die zu den Regeln passt.
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], von = (a, b) => a + rnd(b - a + 1);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mmss = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
let alive = 0;   // steigt, wenn ein Spiel endet: alte Zeitgeber laufen ins Leere
const later = (ms, fn) => { const me = alive; setTimeout(() => me === alive && fn(), ms); };
const klemm = (v, a, b) => Math.max(a, Math.min(b, v)), zahl = n => String(n).replace('-', '−');
const leiter = (st, n = 10) => Array.from({ length: n }, (_, i) => klemm(st + (i < n * .2 ? -1 : i >= n * .8 ? 1 : 0), 1, 10));
// Aus Lösung und Ködern vier (oder mehr) verschiedene Antworten machen
function antworten(ans, koeder, n = 4) { const o = new Set([ans]); for (const k of koeder) if (o.size < n && Number.isInteger(k) && (k >= 0 || ans < 0)) o.add(k); for (let d = 1; o.size < n; d++) { o.add(ans + d); if (o.size < n && (ans - d >= 0 || ans < 0)) o.add(ans - d); } const l = shuffle([...o]); return { opts: l.map(zahl), right: l.indexOf(ans) }; }

/* ---------- Zahlenreihen: je Schwierigkeit mehrere Bauarten, [Reihe mit Lösung am Ende, Regel] ---------- */
const reihe = (n, f, a = []) => { const v = [...a]; for (let i = v.length; i < n; i++) v.push(f(i, v)); return v; };
const PRIM = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37], quer = n => String(Math.abs(n)).split('').reduce((s, d) => s + +d, 0);
const SERIES = [
  [ () => { const a = von(2, 12), d = von(3, 12); return [reihe(6, i => a + i * d), `always + ${d}`]; },
    () => { const a = von(70, 99), d = von(4, 12); return [reihe(6, i => a - i * d), `always − ${d}`]; },
    () => { const a = von(1, 5), q = von(2, 3); return [reihe(6, i => a * q ** i), `always × ${q}`]; },
    () => { const s = von(1, 5); return [reihe(6, (i, v) => v[i - 1] + s + i - 1, [von(1, 9)]), `the gap grows by 1 each time`]; },
    () => { const p = von(5, 11), m = von(2, 4); return [reihe(7, (i, v) => v[i - 1] + (i % 2 ? p : -m), [von(3, 10)]), `alternately + ${p} and − ${m}`]; } ],
  [ () => { const c = von(-3, 6), s = von(1, 4); return [reihe(6, i => (i + s) ** 2 + c), c ? `square numbers ${c < 0 ? '− ' + -c : '+ ' + c}` : "square numbers"]; },
    () => [reihe(7, (i, v) => v[i - 1] + v[i - 2], [von(1, 5), von(2, 7)]), "each number is the sum of the two before"],
    () => { const p = von(1, 6); return [reihe(7, (i, v) => (i % 2 ? v[i - 1] * 2 : v[i - 1] + p), [von(2, 6)]), `alternately × 2 and + ${p}`]; },
    () => { const a = von(2, 8), b = von(40, 60), p = von(3, 7), q = von(3, 8); return [reihe(8, i => (i % 2 ? b - (i - 1) / 2 * q : a + i / 2 * p)), `two alternating series: + ${p} and − ${q}`]; },
    () => { const c = von(-3, 5) || 1, q = von(2, 3); return [reihe(6, (i, v) => v[i - 1] * q + c, [von(3, 6)]), `always × ${q}, then ${c < 0 ? '− ' + -c : '+ ' + c}`]; } ],
  [ () => { const s = von(2, 5); return [reihe(7, (i, v) => v[i - 1] + s * 2 ** (i - 1), [von(1, 9)]), `the gap doubles: + ${s}, + ${s * 2}, + ${s * 4} …`]; },
    () => { const o = von(0, 2); return [reihe(7, (i, v) => v[i - 1] + PRIM[i - 1 + o], [von(1, 12)]), `the gaps are prime numbers: ${PRIM.slice(o, o + 3).join(', ')} …`]; },
    () => { const c = von(-2, 5); return [reihe(6, i => (i + 1) ** 3 + c), c ? `cube numbers ${c < 0 ? '− ' + -c : '+ ' + c}` : "cube numbers"]; },
    () => { const a = von(2, 7), b = von(2, 3), c = von(1, 6); return [reihe(8, (i, v) => (i % 3 === 1 ? v[i - 1] + a : i % 3 === 2 ? v[i - 1] * b : v[i - 1] - c), [von(2, 6)]), `in threes: + ${a}, × ${b}, − ${c}`]; },
    () => [reihe(6, (i, v) => v[i - 1] * i, [von(2, 5)]), "first × 1, then × 2, × 3, × 4 …"],
    () => { const p = von(3, 6), q = von(2, 3); return [reihe(8, (i, v) => (i % 2 ? (i === 1 ? von(1, 3) : v[i - 2] * q) : v[i - 2] + p), [von(4, 9)]), `two alternating series: + ${p} and × ${q}`]; } ],
  [ () => { const k = von(1, 6); return [reihe(7, (i, v) => v[i - 1] + v[i - 2] + k, [von(1, 5), von(2, 6)]), `sum of the two before, then + ${k}`]; },
    () => { const o = von(1, 2); return [reihe(7, (i, v) => v[i - 1] + (i - 1 + o) ** 2, [von(1, 12)]), "the gaps are square numbers"]; },
    () => { const k = von(2, 5), s = von(1, 3); return [reihe(6, i => (i + s) ** 2 + k * (i + s)), `n² + ${k} × n, starting at n = ${s}`]; },
    () => { const q = von(2, 3); return [reihe(7, (i, v) => (i % 2 ? v[i - 1] * q : v[i - 1] - i / 2 - 1), [von(4, 7)]), `alternately × ${q} and minus 2, 3, 4 …`]; },
    () => { const c = von(1, 4); return [reihe(6, (i, v) => v[i - 1] * 2 + (i % 2 ? c : -c), [von(4, 8)]), `always × 2, then alternately + ${c} and − ${c}`]; },
    () => { const s = von(2, 4); return [reihe(7, i => PRIM[i + s - 2] ** 2), "squares of the prime numbers"]; } ],
  [ () => [reihe(7, (i, v) => 2 * v[i - 1] + v[i - 2], [von(1, 3), von(2, 4)]), "twice the last number plus the one before"],
    () => [reihe(8, (i, v) => v[i - 1] + v[i - 2] + v[i - 3], [von(1, 3), von(1, 4), von(2, 5)]), "sum of the three numbers before"],
    () => [reihe(7, (i, v) => v[i - 1] * 2 + i, [von(1, 5)]), "always × 2, then + 1, + 2, + 3 …"],
    () => [reihe(7, (i, v) => v[i - 1] + quer(v[i - 1]), [von(13, 48)]), "plus its own digit sum"],
    () => { const f = [1, 1, 2, 3, 5, 8, 13], k = von(2, 4); return [reihe(8, (i, v) => v[i - 1] + k * f[i - 1], [von(2, 15)]), `the gaps are ${k} × 1, 1, 2, 3, 5, 8 …`]; },
    () => { const s = von(1, 2); return [reihe(6, i => (i + s) ** 3 - (i + s) ** 2), 'n³ − n²']; },
    () => { const a = von(1, 3); return [reihe(7, (i, v) => v[i - 1] * v[i - 2] - 1, [a + 1, a + 2]).slice(0, 6), "product of the two before, then − 1"]; } ]
];
function seriesTask(st) {
  for (;;) {
    const [v, rule] = pick(SERIES[klemm(Math.ceil(st / 2) - (Math.random() < .2 ? 1 : 0), 1, 5) - 1])(), ans = v.at(-1), row = v.slice(0, -1); if (Math.abs(ans) > 9999 || new Set(row.slice(-3)).size < 2) continue;
    const d = row.at(-1) - row.at(-2), e = row.at(-2) - row.at(-3);
    return { kind: 'zahl', html: `<p class="mid num reihe">${row.map(n => `<span>${zahl(n)}</span>`).join('')}<span>?</span></p>`, ...antworten(ans, shuffle([row.at(-1) + d, row.at(-1) + 2 * d - e, ans + 1, ans - 1, ans + 2, ans - 2, ans + 10, row.at(-1) + row.at(-2)]).slice(0, 8)), rule: "Rule: " + rule };
  }
}

/* ---------- Zahlenmatrix: in jeder Zeile gilt dieselbe Rechnung ---------- */
const RECHNUNG = [
  [1, (a, b) => a + b, () => "1st + 2nd number"], [1, (a, b) => a - b, () => "1st − 2nd number"], [2, (a, b) => a * b, () => "1st × 2nd number"],
  [3, (a, b, k) => a + b + k, k => `1st + 2nd number + ${k}`, 1], [3, (a, b, k) => k * a - b, k => `${k} × 1st − 2nd number`, 1], [4, (a, b, k) => k * a + b, k => `${k} × 1st + 2nd number`, 1], [4, (a, b, k) => k * (a + b), k => `${k} × sum`, 1],
  [5, (a, b, k) => a * b + k, k => `1st × 2nd number + ${k}`, 1], [5, (a, b, k) => a * b - k, k => `1st × 2nd number − ${k}`, 1], [6, (a, b, k) => k * (a - b), k => `${k} × difference`, 1], [6, (a, b) => a * b - a, () => "1st × 2nd number − 1st number"],
  [7, (a, b) => a * a - b, () => "1st number squared − 2nd number"], [7, (a, b) => a * a + b, () => "1st number squared + 2nd number"], [8, (a, b) => a * b + a + b, () => "product + sum"], [8, (a, b) => a * a - b * b, () => "difference of the squares"],
  [9, (a, b) => a * a + b * b, () => "sum of the squares"], [9, (a, b) => a * b - a - b, () => "product − sum"], [10, (a, b) => quer(a) * quer(b), () => "digit sum × digit sum"], [10, (a, b) => a * b + quer(a * b), () => "product + its digit sum"]
];
function zahlTask(st) {
  for (;;) {
    const [t, f, txt, hatK] = pick(RECHNUNG.filter(r => r[0] <= st && r[0] >= st - 3)), k = hatK ? von(2, 5) : 0, gross = t <= 1 ? 40 : t <= 4 ? 18 : t === 10 && txt(0)[0] === 'Q' ? 89 : 12;
    const g = Array.from({ length: 3 }, () => { const a = von(3, gross), b = von(2, gross); return [a, b, f(a, b, k)]; }), pos = st < 5 ? 2 : rnd(3); if (g.some(r => r[2] < 1 || r[2] > 400 || r[0] === r[1]) || new Set(g.map(r => r.join())).size < 3) continue;
    // Alle Rechnungen, die zu den vollen Zeilen (oder Spalten) passen, müssen dieselbe Lösung liefern
    const ans = g[2][pos], los = new Set(), sp = [0, 1, 2].filter(c => c !== pos);
    for (const [, h, , hk] of RECHNUNG) for (let q = 1; q <= (hk ? 9 : 1); q++) {
      if (g[0][2] === h(g[0][0], g[0][1], q) && g[1][2] === h(g[1][0], g[1][1], q)) for (let x = 1; x <= 400; x++) { const r = [...g[2]]; r[pos] = x; if (r[2] === h(r[0], r[1], q)) los.add(x); }
      if (sp.every(c => g[2][c] === h(g[0][c], g[1][c], q))) los.add(h(g[0][pos], g[1][pos], q));
    }
    if (los.size !== 1 || !los.has(ans)) continue;
    return { kind: 'zahl', html: `<div class="mat zahlen">${g.flat().map((n, i) => (i === 6 + pos ? '<div class="q">?</div>' : `<div>${n}</div>`)).join('')}</div>`, ...antworten(ans, shuffle([ans + 1, ans - 1, ans + 2, ans - 2, ans + k, ans - k, ans + 10, g[2][0] + g[2][1]])), rule: `In each row: 3rd number = ${txt(k)}` };
  }
}

/* ---------- Matrizen aus Schichten: Form, Striche, wandernder Punkt ---------- */
const SHAPES = [s => `<circle r="${s}"/>`, s => `<rect x="${-s * .88}" y="${-s * .88}" width="${s * 1.76}" height="${s * 1.76}" rx="1.500"/>`, s => `<path d="M0 ${-s * 1.1}L${s * 1.05} ${s * .8}H${-s * 1.05}Z"/>`, s => `<path d="M0 ${-s * 1.2}L${s} 0 0 ${s * 1.2} ${-s} 0Z"/>`, s => `<path d="M${-s * .35} ${-s}h${s * .7}v${s * .65}h${s * .65}v${s * .7}h${-s * .65}v${s * .65}h${-s * .7}v${-s * .65}h${-s * .65}v${-s * .7}h${s * .65}z"/>`];
const PROP = { s: "Shape", n: "Number", f: "Fill", z: "Size" };
function formSchicht(moving, st, allein) {
  const fn = {}, rule = [];
  for (const k of ['s', 'n', 'f', 'z']) {
    const v = k === 's' ? shuffle([0, 1, 2, 3, 4]).slice(0, 3) : [0, 1, 2]; if (!moving.includes(k)) { const c = k === 's' ? v[0] : k === 'n' ? (allein ? rnd(3) : 0) : k === 'f' ? rnd(3) : 1; fn[k] = () => c; continue; }
    const kind = st < 2 ? pick(['col', 'row']) : st < 4 ? pick(['col', 'row', 'lat', 'lat2']) : pick(['lat', 'lat2']), w = shuffle(v);
    fn[k] = { col: (r, c) => w[c], row: r => w[r], lat: (r, c) => w[(r + c) % 3], lat2: (r, c) => w[(2 * r + c) % 3] }[kind]; rule.push(PROP[k] + ': ' + ({ col: "stays the same in each column", row: "stays the same in each row" }[kind] || "each row and column contains all three"));
  }
  const at = (r, c) => ({ s: fn.s(r, c), n: fn.n(r, c), f: fn.f(r, c), z: fn.z(r, c) }), a = at(2, 2), formen = [...new Set([0, 1, 2].flatMap(i => [fn.s(2, i), fn.s(i, 2)]))];
  return { at, rule: rule.join('. '), alt: weit => { const d = { ...a }; for (const k of shuffle(weit ? ['s', 'f', 'z'] : moving.length ? moving : ['f']).slice(0, 1 + rnd(2))) d[k] = pick(k === 's' ? (formen.length > 1 ? formen : [0, 1, 2, 3, 4]) : [0, 1, 2]); return d; },
    draw: c => { const pos = [[[50, 50]], [[31, 50], [69, 50]], [[50, 31], [31, 67], [69, 67]]][c.n], s = (allein ? [7, 11.5, 16] : [6, 9, 12.5])[c.z]; return `<g stroke="var(--ink)" stroke-width="3" stroke-linejoin="round" fill="${['none', 'color-mix(in srgb,var(--ink) 34%,transparent)', 'var(--ink)'][c.f]}">${pos.map(([x, y]) => `<g transform="translate(${x} ${y})">${SHAPES[c.s](s)}</g>`).join('')}</g>`; } };
}
const OPS = { oder: (a, b) => a | b, und: (a, b) => a & b, xor: (a, b) => a ^ b, minus: (a, b) => a & ~b, rueck: (a, b) => b & ~a }, bits = n => { let k = 0; for (; n; n &= n - 1) k++; return k; };
const OPTXT = { oder: "The third field contains all lines of the first two", und: "The third field contains only lines that appear in both", xor: "The third field contains only lines that appear exactly once", minus: "The lines of the second field are removed from the first" };
function strichSchicht(rahmen, st) {
  for (;;) {
    const op = st < 6 ? pick(['oder', 'minus', 'und']) : pick(['xor', 'xor', 'minus', 'und']), g = Array.from({ length: 3 }, () => { const a = rnd(256), b = rnd(256); return [a, b, OPS[op](a, b)]; });
    if (g.some(r => bits(r[0]) < 2 || bits(r[0]) > 5 || bits(r[1]) < 2 || bits(r[1]) > 5 || bits(r[2]) < 1 || bits(r[2]) > 6 || !(r[0] & r[1]) || r[0] === r[1]) || new Set(g.flat()).size < 8) continue;
    const ans = g[2][2], z = Object.values(OPS).filter(o => o(g[0][0], g[0][1]) === g[0][2] && o(g[1][0], g[1][1]) === g[1][2]).map(o => o(g[2][0], g[2][1])), s = Object.values(OPS).filter(o => o(g[0][0], g[1][0]) === g[2][0] && o(g[0][1], g[1][1]) === g[2][1]).map(o => o(g[0][2], g[1][2])); if ([...z, ...s].some(x => x !== ans)) continue;
    const L = rahmen ? ['M12 12H46', 'M54 12H88', 'M88 12V46', 'M88 54V88', 'M88 88H54', 'M46 88H12', 'M12 88V54', 'M12 46V12'] : ['M18 18H82', 'M82 18V82', 'M82 82H18', 'M18 82V18', 'M18 18L82 82', 'M82 18L18 82', 'M50 18V82', 'M18 50H82'];
    return { at: (r, c) => g[r][c], rule: OPTXT[op], alt: () => pick([...Object.values(OPS).map(o => o(g[2][0], g[2][1])), ans ^ (1 << rnd(8)), ans ^ (1 << rnd(8)), ans ^ (1 << rnd(8)) ^ (1 << rnd(8))]) || ans ^ 1, draw: v => `<g stroke="var(--ink)" stroke-width="4" stroke-linecap="round" fill="none">${L.filter((_, i) => v >> i & 1).map(d => `<path d="${d}"/>`).join('')}</g>` };
  }
}
function punktSchicht() {
  const b = rnd(8), dr = pick([1, 2, 3, -1, -2, -3]), dc = pick([1, 2, 3, -1, -2, -3]), at = (r, c) => ((b + r * dr + c * dc) % 8 + 8) % 8, w = d => `${Math.abs(d) * 45}° ${d > 0 ? "clockwise" : "anticlockwise"}`;
  return { at, rule: `The dot moves ${w(dc)} to the right and ${w(dr)} downwards`, alt: () => (at(2, 2) + pick([1, 2, 3, 4, 5, 6, 7])) % 8, draw: v => { const a = v * Math.PI / 4; return `<circle cx="${(50 + 29 * Math.sin(a)).toFixed(1)}" cy="${(50 - 29 * Math.cos(a)).toFixed(1)}" r="5.500" fill="var(--acline)"/>`; } };
}
function matrixTask(st) {
  const two = () => shuffle(['s', 'f']), L = { 1: () => [formSchicht([pick(['s', 'f', 'n'])], 1, true)], 2: () => [formSchicht(shuffle(['s', 'n', 'f', 'z']).slice(0, 2), 2, true)], 3: () => [formSchicht(shuffle(['s', 'n', 'f', 'z']).slice(0, 3), 3, true)], 4: () => [strichSchicht(false, 4)], 5: () => [formSchicht(['s', 'n', 'f', 'z'], 5, true)], 6: () => [formSchicht(two(), 6), punktSchicht()], 7: () => [strichSchicht(false, 7)], 8: () => [strichSchicht(true, 7), formSchicht(two(), 8)], 9: () => [strichSchicht(true, 8), formSchicht([pick(['s', 'f'])], 9), punktSchicht()], 10: () => [strichSchicht(true, 9), formSchicht(['s', 'f', 'z'], 10), punktSchicht()] }[st]();
  const at = (r, c) => L.map(l => l.at(r, c)), ans = at(2, 2), key = v => JSON.stringify(v), o = new Map([[key(ans), ans]]), svg_ = v => `<svg viewBox="0 0 100 100" aria-hidden="true">${v.map((x, i) => L[i].draw(x)).join('')}</svg>`;
  for (let i = 0; o.size < 6 && i < 900; i++) { const d = [...ans]; for (const k of shuffle(L.map((_, j) => j)).slice(0, i > 300 ? L.length : 1 + rnd(Math.min(2, L.length)))) d[k] = L[k].alt(i > 300); o.set(key(d), d); }
  const opts = shuffle([...o.values()]);
  return { kind: 'bild', html: `<div class="mat">${Array.from({ length: 9 }, (_, i) => (i === 8 ? '<div class="q">?</div>' : `<div>${svg_(at(Math.floor(i / 3), i % 3))}</div>`)).join('')}</div>`, opts: opts.map(svg_), right: opts.findIndex(v => key(v) === key(ans)), rule: L.map(l => l.rule).filter(Boolean).join('. ') };
}

/* ---------- Schlüsse: Kreise im Kopf. Geprüft wird über alle möglichen Fälle ---------- */
const VOLK = ["Wuppers", "Tarkins", "Lonnets", "Zebbins", "Pintels", "Gosslings", "Rallets", "Dulbers", "Fermins", "Morrets", "Sinkers", "Kappers"];
function schlussTask(st) {
  const n = st < 7 ? 3 : 4, R = 2 ** n - 1, maske = f => { let m = 0; for (let r = 1; r <= R; r++) if (f(r)) m |= 1 << (r - 1); return m; }, hat = (r, i) => r >> i & 1;
  const satz = (t, x, y) => ({ t, x, y, m: t === 'alle' || t === 'nicht' ? maske(r => hat(r, x) && !hat(r, y)) : maske(r => hat(r, x) && hat(r, y)) }), wahr = (s, M) => ((M & s.m) === 0) === (s.t === 'alle' || s.t === 'kein'), da = Array.from({ length: n }, (_, i) => maske(r => hat(r, i)));
  for (;;) {
    const N = shuffle(VOLK).slice(0, n), arten = st < 3 ? ['alle', 'alle', 'kein'] : ['alle', 'alle', 'kein', 'einige', 'nicht'], P = Array.from({ length: n - 1 }, (_, i) => (Math.random() < .5 ? satz(pick(arten), i, i + 1) : satz(pick(arten), i + 1, i)));
    const W = []; for (let M = 1; M < 1 << R; M++) if (da.every(d => M & d) && P.every(p => wahr(p, M))) W.push(M); if (!W.length) continue;
    const K = [], seen = new Set(); for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) if (Math.abs(x - y) > 1) for (const t of ['alle', 'kein', 'einige', 'nicht']) { const s = satz(t, x, y), k = ['alle', 'kein'].includes(t) + ':' + s.m; if (!seen.has(k)) { seen.add(k); K.push(s); } }
    const gilt = K.filter(s => W.every(M => wahr(s, M))), nicht = K.filter(s => !gilt.includes(s)), leer = Math.random() < .28; if (leer ? gilt.length || nicht.length < 3 : !gilt.length || nicht.length < 2) continue;
    const T = s => ({ alle: `All ${N[s.x]} are ${N[s.y]}.`, kein: `No ${N[s.x]} are ${N[s.y]}.`, einige: `Some ${N[s.x]} are ${N[s.y]}.`, nicht: `Some ${N[s.x]} are not ${N[s.y]}.` })[s.t];
    const ok = leer ? null : pick(gilt), o = shuffle([...(ok ? [ok] : []), ...shuffle(nicht).slice(0, ok ? 2 : 3)]);
    return { kind: 'text', html: `<div class="vorgabe">${shuffle(P).map(p => `<p>${T(p)}</p>`).join('')}</div><p class="soft">Every group has members. What necessarily follows?</p>`, opts: [...o.map(T), "None of these necessarily follows."], right: ok ? o.indexOf(ok) : o.length, rule: ok ? `“${T(ok)}” holds in every possible case. There are counterexamples for the other statements` : "For each statement there is a case in which it is false even though the premises are true" };
  }
}

/* ---------- Reihenfolge-Rätsel: so wenige Hinweise wie möglich, genau eine Lösung ---------- */
const LEUTE = ['Ben', 'Cem', 'Dana', 'Eva', 'Finn', 'Gül', 'Hadi', 'Ida', 'Jonas', 'Lina', 'Omar', 'Sara', 'Tom', 'Zoe'], PERM = {};
const perm = n => PERM[n] || (PERM[n] = (function p(a) { return a.length < 2 ? [a] : a.flatMap((x, i) => p([...a.slice(0, i), ...a.slice(i + 1)]).map(r => [x, ...r])); })(Array.from({ length: n }, (_, i) => i)));
function raetselTask(st) {
  const n = st < 3 ? 4 : st < 7 ? 5 : 6, N = shuffle(LEUTE).slice(0, n), alle = perm(n), los = pick(alle);   // los[i] = Platz von Person i, ab 0
  const H = []; const h = (w, t, f) => { if (f(los)) H.push({ w, t, f }); }, z = ["nobody", "exactly one person", "exactly two people", "exactly three people"];
  for (let a = 0; a < n; a++) {
    for (const p of [0, n - 1]) h(2, `${N[a]} is not in place ${p + 1}.`, l => l[a] !== p); h(1, `${N[a]} is neither in place 1 nor in place ${n}.`, l => l[a] > 0 && l[a] < n - 1); h(1, `${N[a]} is in an even-numbered place.`, l => l[a] % 2 === 1);
    for (let b = 0; b < n; b++) if (a !== b) {
      h(st < 4 ? 3 : 1, `${N[a]} is ahead of ${N[b]}.`, l => l[a] < l[b]); if (st < 6) h(2, `${N[a]} is directly behind ${N[b]}.`, l => l[a] === l[b] + 1);
      if (a < b) { h(2, `${N[a]} and ${N[b]} are not next to each other.`, l => Math.abs(l[a] - l[b]) > 1); h(1, `${N[a]} and ${N[b]} are next to each other.`, l => Math.abs(l[a] - l[b]) === 1); for (const k of [1, 2, 3]) h(2, `The gap between ${N[a]} and ${N[b]} is ${z[k]}.`.replace(/liegt (genau (?:zwei|drei))/, 'liegen $1'), l => Math.abs(l[a] - l[b]) === k + 1); }
      for (let c = 0; c < n; c++) if (st > 4 && c !== a && c !== b) h(.4, `${N[a]} is ahead of ${N[b]} but behind ${N[c]}.`, l => l[a] < l[b] && l[a] > l[c]);
    }
  }
  const misch = H.map(x => [Math.random() ** (1 / x.w), x]).sort((a, b) => b[0] - a[0]).map(x => x[1]); let rest = alle, wahl = [];
  for (const x of misch) { const r = rest.filter(x.f); if (r.length < rest.length) { rest = r; wahl.push(x); } if (rest.length === 1) break; }
  for (const x of [...wahl]) { const o = wahl.filter(y => y !== x); if (alle.filter(l => o.every(y => y.f(l))).length === 1) wahl = o; }
  if (rest.length !== 1 || wahl.length > 6) return raetselTask(st);
  const p = rnd(n), wer = los.indexOf(p), o = n > 4 ? shuffle([wer, ...shuffle(N.map((_, i) => i).filter(i => i !== wer)).slice(0, 3)]) : shuffle(N.map((_, i) => i));
  return { kind: 'zahl', html: `<p class="soft">${['', '', '', '', "Four", "Five", "Six"][n]} people are in places 1 to ${n}: ${N.slice(0, -1).join(', ')} and ${N.at(-1)}.</p><div class="vorgabe">${shuffle(wahl).map(x => `<p>${x.t}</p>`).join('')}</div><p><strong>Who is in place ${p + 1}?</strong></p>`, opts: o.map(i => N[i]), right: o.indexOf(wer), rule: "The order is " + Array.from({ length: n }, (_, i) => N[los.indexOf(i)]).join(', ') };
}

/* ---------- Raumfiguren: aus Würfeln, gedreht oder gespiegelt ---------- */
const DREH = (() => { const o = [], ps = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]; for (const p of ps) for (let s = 0; s < 8; s++) { const v = [s & 1 ? -1 : 1, s & 2 ? -1 : 1, s & 4 ? -1 : 1], par = (p[0] > p[1]) + (p[0] > p[2]) + (p[1] > p[2]); if (v[0] * v[1] * v[2] * (par % 2 ? -1 : 1) === 1) o.push(c => [c[p[0]] * v[0], c[p[1]] * v[1], c[p[2]] * v[2]]); } return o; })();
const norm = f => { const m = [0, 1, 2].map(i => Math.min(...f.map(c => c[i]))); return f.map(c => c.map((x, i) => x - m[i])).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]); };
const canon = f => DREH.map(d => norm(f.map(d)).join('|')).sort()[0], BLICK = [.62, .5, .6];
function sichtbar(f) {   // jeder Würfel muss mit mindestens einer ganzen Fläche zu sehen sein
  const S_ = new Set(f.map(c => c.join())); return f.every(c => [0, 1, 2].some(a => { const p = c.map((x, i) => x + (i === a ? 1.01 : .5)); for (let t = 0; t < 14; t += .12) if (S_.has(p.map((x, i) => Math.floor(x + BLICK[i] * t)).join())) return false; return true; }));
}
function figur(f) {
  const P = ([x, y, z]) => [(x - y) * .866 + (x + y) * .06, (x + y) * .46 - z], flaeche = [[[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1], '16%'], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1], '46%'], [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1], '74%']], q = f.flatMap(c => [P(c), P(c.map(x => x + 1)), P([c[0] + 1, c[1], c[2]]), P([c[0], c[1] + 1, c[2]]), P([c[0], c[1], c[2] + 1]), P([c[0] + 1, c[1] + 1, c[2]])]), x0 = Math.min(...q.map(p => p[0])), x1 = Math.max(...q.map(p => p[0])), y0 = Math.min(...q.map(p => p[1])), y1 = Math.max(...q.map(p => p[1])), s = Math.min(88 / (x1 - x0), 88 / (y1 - y0), 17), tx = 50 - (x0 + x1) / 2 * s, ty = 50 - (y0 + y1) / 2 * s, S_ = new Set(f.map(c => c.join()));
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="var(--card)" stroke-width=".9" stroke-linejoin="round">${[...f].sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2]).map(c => flaeche.map(([a, b, d, e, m], i) => (S_.has([c[0] + (i === 1), c[1] + (i === 2), c[2] + (i === 0)].join()) ? '' : `<path d="M${[a, b, d, e].map(o => { const [x, y] = P(c.map((v, k) => v + o[k])); return (x * s + tx).toFixed(1) + ' ' + (y * s + ty).toFixed(1); }).join('L')}Z" fill="color-mix(in srgb,var(--ink),var(--card) ${m})"/>`)).join('')).join('')}</g></svg>`;
}
function raumTask(st) {
  const knicke = st < 3 ? 2 : st < 7 ? 3 : 4, viele = st < 5 ? 4 : 6;
  for (let v = 0; ; v++) {
    const f = [[0, 0, 0]], achsen = []; let d = null; for (let i = 0; i <= knicke; i++) { const a = pick([0, 1, 2].filter(x => x !== d?.[0])); d = [a, pick([1, -1])]; achsen.push(a); for (let k = von(i === 0 || i === knicke ? 1 : 2, st < 3 ? 2 : 3); k > 0; k--) { const l = [...f.at(-1)]; l[d[0]] += d[1]; f.push(l); } }
    if (new Set(f.map(c => c.join())).size < f.length || new Set(achsen).size < 3 || f.length > 10) continue;
    const g = canon(f), sp = f.map(c => [-c[0], c[1], c[2]]); if (canon(sp) === g) continue;   // nur Figuren, die sich von ihrem Spiegelbild unterscheiden
    const lagen = x => [...new Map(shuffle(DREH).map(r => norm(x.map(r))).map(l => [l.join('|'), l])).values()].filter(sichtbar), A = lagen(f), B = lagen(sp); if (A.length < 2 || B.length < 3) continue;
    const C = []; for (let i = 0; i < 12 && C.length < 2; i++) { const e = f.slice(0, -1), l = [...e.at(-1)], a = rnd(3); l[a] += pick([1, -1]); const w = [...e, l]; if (new Set(w.map(c => c.join())).size === w.length && ![g, canon(sp)].includes(canon(w))) { const z = lagen(w)[0]; if (z) C.push(z); } }
    const falsch = [...B.slice(0, viele === 4 ? 2 : 3), ...C].slice(0, viele - 1); if (falsch.length < viele - 1) continue;
    const o = shuffle([A[1], ...falsch]); if (new Set([A[0], ...o].map(figur)).size <= o.length) continue;
    return { kind: 'bild', html: `<div class="raum">${figur(A[0])}</div><p class="soft">Which one is the same figure, just rotated?</p>`, opts: o.map(figur), right: o.indexOf(A[1]), rule: "The other figures are mirrored or built differently" };
  }
}

/* ---------- Sprachlogik: Schwierigkeit | A | B | C | richtig | falsch × 3 | Zusammenhang, oder „-“ | fünf Wörter, das erste passt nicht | Grund ---------- */
const SPRACHE = `1|bird|nest|bee|hive|honey|blossom|wing|animal and home
1|doctor|patient|lawyer|client|judge|court|verdict|profession and who is served
1|chapter|book|act|play|stage|actor|curtain|part and whole
1|puppy|dog|foal|horse|cow|rider|stable|young animal and animal
1|fish|school|wolf|pack|forest|herd|cub|animal and group
1|baker|bread|carpenter|furniture|wood|saw|workshop|trade and product
1|city|mayor|ship|captain|sailor|harbour|anchor|place and who leads it
1|thirst|drink|tiredness|sleep|yawn|bed|night|need and what satisfies it
1|smoke|fire|puddle|rain|water|street|boots|effect and cause
1|thread|fabric|cell|tissue|nucleus|blood|microscope|building block and what it forms
1|compass|direction|thermometer|temperature|weather|fever|mercury|instrument and what it measures
1|prefix|suffix|foreword|afterword|chapter|title|footnote|beginning and end
2|ohm|resistance|ampere|current|voltage|power|battery|unit and quantity
2|script|director|score|conductor|orchestra|concert|note|text and who brings it to life
2|greed|generosity|arrogance|humility|pride|envy|courage|opposites
2|interest|capital|rent|property|landlord|contract|deposit|income and what it comes from
2|synonym|same|antonym|opposite|similar|ambiguous|unknown|term and relation between the words
2|botanist|plants|ornithologist|birds|insects|fossils|fish|field and subject
2|square|cube|circle|sphere|cylinder|radius|ellipse|flat and solid shape
2|ebb|flow|recession|boom|inflation|crisis|stock market|opposite phases
2|plumb line|vertical|spirit level|horizontal|heavy|exact|liquid|tool and the position it checks
2|denial|claim|veto|decision|vote|parliament|approval|objection and what it is aimed at
2|catalyst|reaction|fertiliser|growth|soil|harvest|nitrogen|substance and what it speeds up
2|metronome|tempo|tuning fork|pitch|volume|rhythm|piano|device and what it sets
2|embargo|trade|censorship|publication|newspaper|authority|printer|ban and what it prevents
2|sextant|angle|barometer|air pressure|weather|altitude|rain|instrument and what it measures
2|cubic metre|volume|joule|energy|force|power|speed|unit and quantity
2|stalagmite|floor|stalactite|ceiling|wall|water|cave|dripstone and where it grows from
2|hypothesis|theory|draft|final version|sketch|paper|idea|provisional and worked out
2|algorithm|problem|recipe|dish|ingredient|cook|kitchen|instructions and what they accomplish
2|archipelago|island|forest|tree|leaf|ranger|wood|group and single member
2|placebo|medicine|dummy|original|forgery|shop window|model|ineffective copy and the real thing
3|euphemism|soften|hyperbole|exaggerate|negate|compare|shorten|figure of speech and effect
3|deduction|the general|induction|the particular|proof|law|contradiction|kind of reasoning and its starting point
3|latency|delay|redundancy|duplication|error|speed|shortage|technical term and meaning
3|altruistic|selfish|laconic|long-winded|taciturn|sad|witty|opposites
3|palaeontologist|fossils|numismatist|coins|numbers|stamps|deeds|field and subject
3|entropy|disorder|viscosity|thickness|density|temperature|pressure|quantity and what it describes
3|quotient|division|difference|subtraction|distinction|addition|multiplication|result and operation
3|causality|cause|finality|purpose|ending|time|chance|way of explaining and what it asks for
3|patron|artist|investor|company|money|return|bank|who gives money and who receives it
3|equator|latitude|prime meridian|longitude|altitude|time|pole|reference line and coordinate
3|philanthropist|people|bibliophile|books|languages|stationery|museums|lover and what is loved
3|oxymoron|contradiction|tautology|repetition|contrast|exaggeration|question|figure of speech and core
3|homogeneous|uniform|obsolete|outdated|forbidden|rare|invisible|learned word and meaning
3|amplitude|loudness|frequency|pitch|timbre|tempo|echo|property of the wave and what you hear
3|erosion|mountains|inflation|purchasing power|price|central bank|banknote|process and what it wears away
3|sample|population|taste|dish|cook|flavour|spoon|excerpt and whole
3|apathy|indifference|empathy|understanding|dislike|enthusiasm|pity|learned word and meaning
3|concave|convex|valley|peak|slope|river|plain|curved inwards and outwards
3|sporadic|occasional|marginal|slight|essential|sideways|sudden|learned word and meaning
3|premise|conclusion|clue|suspicion|exhibit|culprit|court|starting point and what is derived from it
1|-|flute|violin|cello|viola|double bass|is not a string instrument
1|-|triangle|square|rhombus|rectangle|trapezium|does not have four corners
1|-|9|2|3|5|11|is not a prime number
1|-|shark|dolphin|whale|seal|otter|is not a mammal
1|-|Lake Garda|Danube|Rhine|Thames|Seine|is not a river
1|-|share|dollar|euro|yen|pound|is not a currency
1|-|Canada|Peru|Chile|Brazil|Colombia|is not in South America
2|-|spider|ant|beetle|bee|fly|is not an insect
2|-|48|16|25|36|64|is not a square number
2|-|bronze|copper|iron|gold|zinc|is an alloy, not an element
2|-|sonata|waltz|tango|rumba|foxtrot|is not a dance
2|-|proof|hypothesis|conjecture|assumption|thesis|is established, not just claimed
2|-|meniscus|biceps|triceps|quadriceps|deltoid|is not a muscle
3|-|litre|metre|second|kilogram|ampere|is not an SI base unit
3|-|sonnet|novella|novel|fable|short story|is a poem, not a tale
3|-|carrot|tomato|cucumber|pumpkin|pepper|is a root, not a fruit
3|-|81|8|27|64|125|is not a cube number
3|-|motor|radar|rotor|level|kayak|does not read the same backwards`.split('\n').map(l => l.split('|'));
let gesehen = [];
function wortTask(st) {
  const t = st < 4 ? 1 : st < 7 ? 2 : 3, frei = SPRACHE.map((_, i) => i).filter(i => (+SPRACHE[i][0] === t || (st % 3 === 1 && +SPRACHE[i][0] === t - 1)) && !gesehen.includes(i)), i = pick(frei.length ? frei : SPRACHE.map((_, j) => j)); gesehen = [...gesehen, i].slice(-28);
  const [, a, b, c, r, x, y, z, why] = SPRACHE[i];
  if (a === '-') { const [, , w, ...k] = SPRACHE[i], g = k.pop(), o = shuffle([w, ...k]); return { kind: 'zahl', html: "<p class=\"mid\">Which one doesn't belong?</p>", opts: o, right: o.indexOf(w), rule: `${w} ${g}` }; }
  const o = shuffle([r, x, y, z]); return { kind: 'zahl', html: `<p class="mid wort">${a} is to ${b}<br>as ${c} is to …</p>`, opts: o, right: o.indexOf(r), rule: `${r}: ${why}` };
}

/* ---------- Ablauf ---------- */
function quiz(host, bar, done, tasks, { feedback = true, limit = 0 } = {}) {
  const wrong = [], t0 = Date.now(); let i = 0, right = 0;
  const clock = limit ? setInterval(() => { const el = $('#clock'); if (!el) return; const left = limit - (Date.now() - t0) / 1000; el.textContent = mmss(left); if (left <= 0) end(); }, 500) : 0;
  const me = alive;
  const end = () => { clearInterval(clock); if (me !== alive) return; done({ right, r: Math.round(right / tasks.length * 10), wrong, sec: Math.round((Date.now() - t0) / 1000) }); };
  const show = () => {
    if (me !== alive) return clearInterval(clock);
    if (i >= tasks.length) return end();
    const t = typeof tasks[i] === 'function' ? tasks[i]() : tasks[i]; bar(i / tasks.length);
    host.innerHTML = `<p class="soft num">Task ${i + 1} of ${tasks.length}${limit ? `, time left <span id="clock">${mmss(limit - (Date.now() - t0) / 1000)}</span>` : ''}</p>${t.html}<div class="${{ bild: 'choices', text: 'opts one', zahl: 'opts' }[t.kind]} ${t.opts.length === 4 ? 'vier' : ''}">${t.opts.map((o, j) => `<button data-j="${j}" ${t.kind === 'bild' ? `aria-label="Answer ${j + 1}"` : ''}>${o}</button>`).join('')}</div><div class="fb"></div>`; host.scrollTop = 0;
    host.querySelectorAll('[data-j]').forEach(b => (b.onclick = () => {
      const ok = +b.dataset.j === t.right; if (ok) right++; else wrong.push(t);
      host.querySelectorAll('[data-j]').forEach(x => (x.disabled = true)); i++;
      if (!feedback) return show();
      b.classList.add(ok ? 'ok' : 'no'); host.querySelector(`[data-j="${t.right}"]`).classList.add('ok');
      if (ok) later(650, show); else { host.querySelector('.fb').innerHTML = `<p class="small">${esc(t.rule)}.</p><button class="btn">Continue</button>`; host.querySelector('.fb .btn').onclick = show; }
    }));
  };
  show();
}
const serie10 = (f, st) => leiter(st).map(s => () => f(s));

// Spiel gegen die Uhr. ziel: so viele richtige Antworten ergeben 10 von 10
function sprint(host, bar, done, sec, ziel, next) {
  const t0 = Date.now(), me = alive; let ok = 0, bad = 0;
  const iv = setInterval(() => { if (me !== alive) return clearInterval(iv); const p = (Date.now() - t0) / 1000 / sec; bar(Math.min(1, p)); if (p >= 1) { clearInterval(iv); done({ r: klemm(Math.round((ok - bad) / ziel * 10), 0, 10), extra: `${ok} right, ${bad} wrong. You need ${ziel} for 10 points` }); } }, 200);
  const step = () => { if (me === alive) next(host, r => { r ? ok++ : bad++; step(); }); };
  step();
}
const ggt = (a, b) => (b ? ggt(b, a % b) : a);
function kopfTask(st) {   // [Aufgabe, Lösung]
  const plus_ = m => { const a = von(m / 5, m), b = von(m / 5, m); return Math.random() < .5 ? [`${a} + ${b}`, a + b] : [`${a + b} − ${a}`, b]; }, mal = (a0, a1, b0, b1) => { const a = von(a0, a1), b = von(b0, b1); return [`${a} × ${b}`, a * b]; }, geteilt = (a0, a1, b0, b1) => { const a = von(a0, a1), b = von(b0, b1); return [`${a * b} ÷ ${a}`, b]; };
  const B = [
    [() => plus_(30), () => mal(2, 9, 3, 9)], [() => plus_(80), () => mal(3, 9, 6, 12), () => geteilt(3, 9, 4, 10)], [() => plus_(200), () => mal(6, 9, 11, 19), () => geteilt(4, 9, 11, 20)],
    [() => plus_(400), () => mal(3, 9, 21, 60), () => { const a = von(11, 20); return [`${a}²`, a * a]; }], [() => plus_(900), () => mal(4, 9, 35, 95), () => geteilt(6, 9, 21, 60), () => { const p = pick([10, 20, 25, 50]), b = von(3, 20) * 20; return [`${p}% of ${b}`, p * b / 100]; }],
    [() => mal(11, 15, 11, 25), () => { const p = pick([5, 15, 30, 35, 40, 60, 75]), b = von(3, 20) * 20; return [`${p}% of ${b}`, p * b / 100]; }, () => { const a = von(12, 40), b = von(12, 40), c = von(3, 8); return [`(${a} + ${b}) × ${c}`, (a + b) * c]; }],
    [() => { const a = von(6, 19), b = von(12, 35); return [`${a} × ? = ${a * b}`, b]; }, () => { const n = pick([3, 5, 7, 8]), z = von(2, n - 1), b = von(6, 30) * n; return [`${z}/${n} of ${b}`, z * b / n]; }, () => { const a = von(21, 35); return [`${a}²`, a * a]; }],
    [() => mal(16, 39, 16, 39), () => { const a = von(6, 19), b = von(6, 19), c = von(20, 99); return [`${a} × ${b} − ${c}`, a * b - c]; }, () => { const a = von(4, 9), x = von(6, 25), c = von(5, 60); return [`${a} × ? + ${c} = ${a * x + c}`, x]; }],
    [() => mal(24, 69, 24, 69), () => { const a = von(12, 25), b = von(6, 12); return [`${a}² − ${b}²`, a * a - b * b]; }, () => { const p = pick([12, 18, 24, 45, 65, 85]), b = von(4, 18) * 50; return [`${p}% of ${b}`, p * b / 100]; }],
    [() => mal(41, 98, 41, 98), () => { const a = von(12, 29), b = von(12, 29), c = von(6, 19), d = von(6, 19); return [`${a} × ${b} + ${c} × ${d}`, a * b + c * d]; }, () => { const n = pick([12, 15, 16, 18]), z = pick([5, 7, 11]), b = von(5, 20) * n; return [`${z}/${n} of ${b}`, z * b / n]; }]
  ];
  for (;;) { const [q, a] = pick(B[klemm(st - (Math.random() < .25 ? 1 : 0), 1, 10) - 1])(); if (Number.isInteger(a) && a >= 0) return [q, a]; }
}
const kopfAntworten = a => antworten(a, shuffle(a > 60 ? [a + 10, a - 10, a + 20, a - 20, a + 100, a - 100, a + 2, a - 2] : [a + 1, a - 1, a + 2, a - 2, a + 10, a - 10]));

const best = id => Math.max(0, ...[...S.days.values()].map(x => x.g?.[id]?.b || 0));
const GAMES = [
  { id: 'matrix', art: "Logic", n: "Matrices", how: "Which field is missing at the bottom right? Watch the shapes, lines and the moving dot. Each property follows its own rule.", run: (h, b, d, st) => quiz(h, b, d, serie10(matrixTask, st)) },
  { id: 'schluss', art: "Logic", n: "Conclusions", how: "You get statements about made-up groups. Every group has at least one member. What must be true in any case?", run: (h, b, d, st) => quiz(h, b, d, serie10(schlussTask, st)) },
  { id: 'raetsel', art: "Logic", n: "Riddles", how: "Who is in which place? Combine the clues until only one order remains. Paper is allowed.", run: (h, b, d, st) => quiz(h, b, d, serie10(raetselTask, st).slice(0, 5)) },
  { id: 'series', art: "Numbers", n: "Number series", how: "Which number comes next? Two series can also be interwoven.", run: (h, b, d, st) => quiz(h, b, d, serie10(seriesTask, st)) },
  { id: 'zahlen', art: "Numbers", n: "Number matrix", how: "In every row the third number comes from the first two in the same way. Which number is missing?", run: (h, b, d, st) => quiz(h, b, d, serie10(zahlTask, st)) },
  { id: 'math', art: "Numbers", n: "Mental arithmetic", how: "90 seconds, as many tasks as you can. Mistakes cost a point.", run: (h, b, d, st) => sprint(h, b, d, 90, st < 4 ? 22 : st < 7 ? 14 : 9, (host, ans) => { const [q, a] = kopfTask(st), o = kopfAntworten(a); host.innerHTML = `<p class="huge ${q.length > 8 ? 'lang' : ''}">${q}</p><div class="opts">${o.opts.map((n, i) => `<button data-n="${i}">${n}</button>`).join('')}</div>`; host.querySelectorAll('[data-n]').forEach(el => (el.onclick = () => ans(+el.dataset.n === o.right))); }) },
  { id: 'kette', art: "Numbers", n: "Number chain", how: "Remember the starting number and do every step in your head. At the end, type in the result.", run: kettenSpiel },
  { id: 'wort', art: "Language and space", n: "Word logic", how: "Work out how two words are related and apply it to a new pair. Sometimes you look for the word that doesn't belong.", run: (h, b, d, st) => quiz(h, b, d, serie10(wortTask, st)) },
  { id: 'raum', art: "Language and space", n: "Spatial figures", how: "Rotate the figure in your mind. Only one of the answers is the same, the others are mirrored or built differently.", run: (h, b, d, st) => quiz(h, b, d, serie10(raumTask, st)) },
  { id: 'span', art: "Memory", n: "Digit span", how: "Remember the digits. From level 4 you also enter them backwards or in order of size. Five rounds.", run: spannenSpiel },
  { id: 'nback', art: "Memory", n: "N-back", how: "A field lights up. Tap if it is the same as a few steps before. From level 4 you also remember a number.", run: rueckSpiel },
  { id: 'stroop', art: "Memory", n: "Colour or word", how: "60 seconds. Tap the colour of the text, not the word. From level 4 the rule changes in the middle of the game.", run: (h, b, d, st) => {
    const C = [["Red", 'red'], ["Blue", 'blue'], ["Green", 'green'], ["Purple", 'purple']]; let regel = 0, k = 0;
    sprint(h, b, d, 60, 22 + st * 2, (host, ans) => { if (st > 3 && k++ > 0 && Math.random() < (st > 7 ? .5 : .3)) regel = 1 - regel; const ink = rnd(4), w = Math.random() < .82 ? (ink + 1 + rnd(3)) % 4 : ink, soll = regel ? w : ink; host.innerHTML = `<p class="regel">${regel ? "What does it say?" : "What colour is the text?"}</p><p class="huge" style="color:var(--${C[ink][1]})">${C[w][0]}</p><div class="opts">${(st > 5 ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3]).map(i => `<button data-n="${i}">${C[i][0]}</button>`).join('')}</div>`; host.querySelectorAll('[data-n]').forEach(el => (el.onclick = () => ans(+el.dataset.n === soll))); }); } }
];
const TESTPLAN = [matrixTask, seriesTask, schlussTask, zahlTask, raumTask, matrixTask, raetselTask, wortTask, seriesTask, matrixTask];
const TEST = { id: 'test2', n: "Thinking test", how: "20 tasks across all areas, from medium to very hard. You have 25 minutes. At the end you see the solutions to your mistakes.", run: (h, b, d) => quiz(h, b, d, Array.from({ length: 20 }, (_, i) => () => TESTPLAN[i % 10](klemm(Math.round(2.5 + i * .4), 1, 10))), { feedback: false, limit: 1500 }) };
const gameOf = id => (id === TEST.id ? TEST : GAMES.find(g => g.id === id));

// Ziffernblock. fertig(text) bei Eingabe von len Ziffern oder mit OK
function ziffern(host, titel, len, fertig) {
  let got = ''; host.innerHTML = `<p class="mid">${titel}</p><p class="mid num" id="got" style="min-height:1.300em;letter-spacing:.12em">&nbsp;</p><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, len ? '' : 'OK'].map(n => (n === '' ? '<span></span>' : `<button data-n="${n}" ${n === '⌫' ? "aria-label=\"Delete\"" : ''}>${n}</button>`)).join('')}</div>`; let zu = false;
  const ende = () => { zu = true; const ok = fertig(got); $('#got').style.color = `var(--${ok === true ? 'green' : 'red'})`; if (ok !== true) $('#got').insertAdjacentHTML('afterend', `<p class="soft">The answer was ${ok}</p>`); };
  host.querySelectorAll('[data-n]').forEach(b => (b.onclick = () => { if (zu) return; const n = b.dataset.n; if (n === 'OK') { if (got) ende(); return; } got = n === '⌫' ? got.slice(0, -1) : (got + n).slice(0, len || 6); $('#got').textContent = got || '\u00a0'; if (len && got.length === len) ende(); }));
}
const SPANNE = [[4, 0], [5, 0], [6, 0], [5, 1], [7, 0], [6, 1], [6, 2], [7, 1], [8, 2], [8, 1]];
function spannenSpiel(host, bar, done, st) {
  const [len, art] = SPANNE[st - 1], me = alive; let runde = 0, ok = 0;
  const next = () => {
    if (me !== alive) return; bar(runde / 5); if (runde++ >= 5) return done({ r: ok * 2, extra: `${ok} of 5 rounds with ${len} digits${['', " backwards", " sorted"][art]}` });
    const seq = []; while (seq.length < len) { const n = rnd(10); if (n !== seq.at(-1)) seq.push(n); }
    const soll = (art === 1 ? [...seq].reverse() : art === 2 ? [...seq].sort((a, b) => a - b) : seq).join('');
    host.innerHTML = `<p class="soft">${["Same order", "Then enter them backwards", "Then enter them in order of size"][art]}</p><p class="huge" id="dig">&nbsp;</p>`; const el = $('#dig');
    seq.forEach((n, i) => { later(900 + i * 950, () => (el.textContent = n)); later(900 + i * 950 + 700, () => (el.innerHTML = '&nbsp;')); });
    later(1000 + len * 950, () => ziffern(host, ["Now you", "Now backwards", "Now from small to large"][art], len, got => { const gut = got === soll; if (gut) ok++; later(gut ? 700 : 2200, next); return gut || soll; }));
  };
  next();
}
function kettenAufgabe(st) {
  const n = 3 + Math.ceil(st / 2), O = [];
  for (;;) {
    let v = von(4, 20); const start = v, s = [];
    for (let i = 0; i < n; i++) {
      const w = [() => { const d = von(2, 9 + st * 4); return ['+ ' + d, v + d]; }, () => { const d = von(2, 9 + st * 4); return ['− ' + d, v - d]; }, () => { const d = von(2, st > 5 ? 9 : 4); return ['× ' + d, v * d]; }, () => { const t = [2, 3, 4, 5, 6, 7, 8, 9].filter(x => v % x === 0); return t.length ? ['÷ ' + (O.t = pick(t)), v / O.t] : null; }, () => (st > 6 && v % 20 === 0 ? ["of that " + (O.p = pick([25, 50, 75])) + '%', v * O.p / 100] : null), () => (st > 6 && v < 16 ? ["squared", v * v] : null)];
      const x = pick(st < 3 ? w.slice(0, 3) : w)(); if (!x || x[1] < 1 || x[1] > (st < 4 ? 100 : st < 8 ? 300 : 700) || !Number.isInteger(x[1])) { s.length = 0; break; } s.push(x[0]); v = x[1];
    }
    if (s.length === n && s.some(x => /[×÷%Q]/.test(x))) return { start, s, v };
  }
}
function kettenSpiel(host, bar, done, st) {
  const me = alive, takt = 3000 - st * 130; let runde = 0, ok = 0;
  const next = () => {
    if (me !== alive) return; bar(runde / 5); if (runde++ >= 5) return done({ r: ok * 2, extra: `${ok} of 5 chains correct` });
    const { start, s, v } = kettenAufgabe(st); host.innerHTML = `<p class="soft">Chain ${runde} of 5</p><p class="huge lang" id="dig">${start}</p>`; const el = $('#dig');
    s.forEach((x, i) => { later((i + 1) * takt - 150, () => (el.innerHTML = '&nbsp;')); later((i + 1) * takt, () => (el.textContent = x)); });
    later((s.length + 1) * takt, () => ziffern(host, "Result?", 0, got => { const gut = +got === v; if (gut) ok++; later(gut ? 700 : 2400, next); return gut || `${v}. Step by step: ${start} ${s.join(', ')}`; }));
  };
  next();
}
const RUECK = [[2, 0, 2500], [2, 0, 2000], [3, 0, 2400], [2, 1, 2800], [3, 0, 1900], [3, 1, 2800], [4, 0, 2400], [3, 1, 2300], [4, 1, 2700], [5, 1, 2700]];
function rueckSpiel(host, bar, done, st) {
  const [N, dual, takt] = RUECK[st - 1], total = 20 + N, me = alive;
  const folge = m => { const s = []; for (let i = 0; i < total; i++) { if (i >= N && Math.random() < .32) s.push(s[i - N]); else { let c; do c = rnd(m); while (i >= N && c === s[i - N]); s.push(c); } } if (!s.some((c, i) => i >= N && c === s[i - N])) s[total - 1] = s[total - 1 - N]; return s; };
  const seq = [folge(9), dual ? folge(8) : null].filter(Boolean); let hit = 0, bad = 0, goal = 0, i = -1, said = [];
  host.innerHTML = `<p class="mid">Same as ${N} steps ago?</p><div class="grid9">${'<i></i>'.repeat(9)}</div><div class="${dual ? 'opts' : ''}">${dual ? "<button data-w=\"0\">Same field</button><button data-w=\"1\">Same number</button>" : "<button class=\"btn\" data-w=\"0\" style=\"min-height:64px;width:100%;font-size:20px\">Same</button>"}</div><p class="soft" id="fb" style="min-height:1.500em"></p>`;
  const cells = host.querySelectorAll('.grid9 i');
  host.querySelectorAll('[data-w]').forEach(b => (b.onclick = () => { const w = +b.dataset.w; if (said[w] || i < N) return; said[w] = true; const ok = seq[w][i] === seq[w][i - N]; ok ? hit++ : bad++; $('#fb').textContent = ok ? "Correct" : "That was different"; }));
  const step = () => {
    if (me !== alive) return; i++; bar(i / total); said = [];
    if (i >= total) return done({ r: klemm(Math.round((hit - bad) / goal * 10), 0, 10), extra: `${N}-back: ${hit} of ${goal} spotted, ${bad} false alarms` });
    seq.forEach(s => { if (i >= N && s[i] === s[i - N]) goal++; }); $('#fb').textContent = i < N ? "Just memorise for now" : ''; const c = cells[seq[0][i]]; c.classList.add('on'); if (dual) c.textContent = seq[1][i] + 1; later(takt * .45, () => { c.classList.remove('on'); c.textContent = ''; }); later(takt, step);
  };
  later(900, step);
}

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
  [ () => { const a = von(2, 12), d = von(3, 12); return [reihe(6, i => a + i * d), `immer + ${d}`]; },
    () => { const a = von(70, 99), d = von(4, 12); return [reihe(6, i => a - i * d), `immer − ${d}`]; },
    () => { const a = von(1, 5), q = von(2, 3); return [reihe(6, i => a * q ** i), `immer × ${q}`]; },
    () => { const s = von(1, 5); return [reihe(6, (i, v) => v[i - 1] + s + i - 1, [von(1, 9)]), `der Abstand wächst jedes Mal um 1`]; },
    () => { const p = von(5, 11), m = von(2, 4); return [reihe(7, (i, v) => v[i - 1] + (i % 2 ? p : -m), [von(3, 10)]), `abwechselnd + ${p} und − ${m}`]; } ],
  [ () => { const c = von(-3, 6), s = von(1, 4); return [reihe(6, i => (i + s) ** 2 + c), c ? `Quadratzahlen ${c < 0 ? '− ' + -c : '+ ' + c}` : 'Quadratzahlen']; },
    () => [reihe(7, (i, v) => v[i - 1] + v[i - 2], [von(1, 5), von(2, 7)]), 'jede Zahl ist die Summe der beiden davor'],
    () => { const p = von(1, 6); return [reihe(7, (i, v) => (i % 2 ? v[i - 1] * 2 : v[i - 1] + p), [von(2, 6)]), `abwechselnd × 2 und + ${p}`]; },
    () => { const a = von(2, 8), b = von(40, 60), p = von(3, 7), q = von(3, 8); return [reihe(8, i => (i % 2 ? b - (i - 1) / 2 * q : a + i / 2 * p)), `zwei Reihen im Wechsel: + ${p} und − ${q}`]; },
    () => { const c = von(-3, 5) || 1, q = von(2, 3); return [reihe(6, (i, v) => v[i - 1] * q + c, [von(3, 6)]), `immer × ${q}, dann ${c < 0 ? '− ' + -c : '+ ' + c}`]; } ],
  [ () => { const s = von(2, 5); return [reihe(7, (i, v) => v[i - 1] + s * 2 ** (i - 1), [von(1, 9)]), `der Abstand verdoppelt sich: + ${s}, + ${s * 2}, + ${s * 4} …`]; },
    () => { const o = von(0, 2); return [reihe(7, (i, v) => v[i - 1] + PRIM[i - 1 + o], [von(1, 12)]), `die Abstände sind Primzahlen: ${PRIM.slice(o, o + 3).join(', ')} …`]; },
    () => { const c = von(-2, 5); return [reihe(6, i => (i + 1) ** 3 + c), c ? `Kubikzahlen ${c < 0 ? '− ' + -c : '+ ' + c}` : 'Kubikzahlen']; },
    () => { const a = von(2, 7), b = von(2, 3), c = von(1, 6); return [reihe(8, (i, v) => (i % 3 === 1 ? v[i - 1] + a : i % 3 === 2 ? v[i - 1] * b : v[i - 1] - c), [von(2, 6)]), `im Dreierschritt: + ${a}, × ${b}, − ${c}`]; },
    () => [reihe(6, (i, v) => v[i - 1] * i, [von(2, 5)]), 'erst × 1, dann × 2, × 3, × 4 …'],
    () => { const p = von(3, 6), q = von(2, 3); return [reihe(8, (i, v) => (i % 2 ? (i === 1 ? von(1, 3) : v[i - 2] * q) : v[i - 2] + p), [von(4, 9)]), `zwei Reihen im Wechsel: + ${p} und × ${q}`]; } ],
  [ () => { const k = von(1, 6); return [reihe(7, (i, v) => v[i - 1] + v[i - 2] + k, [von(1, 5), von(2, 6)]), `Summe der beiden davor, dann + ${k}`]; },
    () => { const o = von(1, 2); return [reihe(7, (i, v) => v[i - 1] + (i - 1 + o) ** 2, [von(1, 12)]), 'die Abstände sind Quadratzahlen']; },
    () => { const k = von(2, 5), s = von(1, 3); return [reihe(6, i => (i + s) ** 2 + k * (i + s)), `n² + ${k} × n, beginnend bei n = ${s}`]; },
    () => { const q = von(2, 3); return [reihe(7, (i, v) => (i % 2 ? v[i - 1] * q : v[i - 1] - i / 2 - 1), [von(4, 7)]), `abwechselnd × ${q} und minus 2, 3, 4 …`]; },
    () => { const c = von(1, 4); return [reihe(6, (i, v) => v[i - 1] * 2 + (i % 2 ? c : -c), [von(4, 8)]), `immer × 2, dann abwechselnd + ${c} und − ${c}`]; },
    () => { const s = von(2, 4); return [reihe(7, i => PRIM[i + s - 2] ** 2), 'Quadrate der Primzahlen']; } ],
  [ () => [reihe(7, (i, v) => 2 * v[i - 1] + v[i - 2], [von(1, 3), von(2, 4)]), 'zweimal die letzte Zahl plus die vorletzte'],
    () => [reihe(8, (i, v) => v[i - 1] + v[i - 2] + v[i - 3], [von(1, 3), von(1, 4), von(2, 5)]), 'Summe der drei Zahlen davor'],
    () => [reihe(7, (i, v) => v[i - 1] * 2 + i, [von(1, 5)]), 'immer × 2, dann + 1, + 2, + 3 …'],
    () => [reihe(7, (i, v) => v[i - 1] + quer(v[i - 1]), [von(13, 48)]), 'plus die eigene Quersumme'],
    () => { const f = [1, 1, 2, 3, 5, 8, 13], k = von(2, 4); return [reihe(8, (i, v) => v[i - 1] + k * f[i - 1], [von(2, 15)]), `die Abstände sind ${k} × 1, 1, 2, 3, 5, 8 …`]; },
    () => { const s = von(1, 2); return [reihe(6, i => (i + s) ** 3 - (i + s) ** 2), 'n³ − n²']; },
    () => { const a = von(1, 3); return [reihe(7, (i, v) => v[i - 1] * v[i - 2] - 1, [a + 1, a + 2]).slice(0, 6), 'Produkt der beiden davor, dann − 1']; } ]
];
function seriesTask(st) {
  for (;;) {
    const [v, rule] = pick(SERIES[klemm(Math.ceil(st / 2) - (Math.random() < .2 ? 1 : 0), 1, 5) - 1])(), ans = v.at(-1), row = v.slice(0, -1); if (Math.abs(ans) > 9999 || new Set(row.slice(-3)).size < 2) continue;
    const d = row.at(-1) - row.at(-2), e = row.at(-2) - row.at(-3);
    return { kind: 'zahl', html: `<p class="mid num reihe">${row.map(n => `<span>${zahl(n)}</span>`).join('')}<span>?</span></p>`, ...antworten(ans, shuffle([row.at(-1) + d, row.at(-1) + 2 * d - e, ans + 1, ans - 1, ans + 2, ans - 2, ans + 10, row.at(-1) + row.at(-2)]).slice(0, 8)), rule: 'Regel: ' + rule };
  }
}

/* ---------- Zahlenmatrix: in jeder Zeile gilt dieselbe Rechnung ---------- */
const RECHNUNG = [
  [1, (a, b) => a + b, () => '1. + 2. Zahl'], [1, (a, b) => a - b, () => '1. − 2. Zahl'], [2, (a, b) => a * b, () => '1. × 2. Zahl'],
  [3, (a, b, k) => a + b + k, k => `1. + 2. Zahl + ${k}`, 1], [3, (a, b, k) => k * a - b, k => `${k} × 1. − 2. Zahl`, 1], [4, (a, b, k) => k * a + b, k => `${k} × 1. + 2. Zahl`, 1], [4, (a, b, k) => k * (a + b), k => `${k} × Summe`, 1],
  [5, (a, b, k) => a * b + k, k => `1. × 2. Zahl + ${k}`, 1], [5, (a, b, k) => a * b - k, k => `1. × 2. Zahl − ${k}`, 1], [6, (a, b, k) => k * (a - b), k => `${k} × Unterschied`, 1], [6, (a, b) => a * b - a, () => '1. × 2. Zahl − 1. Zahl'],
  [7, (a, b) => a * a - b, () => '1. Zahl im Quadrat − 2. Zahl'], [7, (a, b) => a * a + b, () => '1. Zahl im Quadrat + 2. Zahl'], [8, (a, b) => a * b + a + b, () => 'Produkt + Summe'], [8, (a, b) => a * a - b * b, () => 'Unterschied der Quadrate'],
  [9, (a, b) => a * a + b * b, () => 'Summe der Quadrate'], [9, (a, b) => a * b - a - b, () => 'Produkt − Summe'], [10, (a, b) => quer(a) * quer(b), () => 'Quersumme × Quersumme'], [10, (a, b) => a * b + quer(a * b), () => 'Produkt + seine Quersumme']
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
    return { kind: 'zahl', html: `<div class="mat zahlen">${g.flat().map((n, i) => (i === 6 + pos ? '<div class="q">?</div>' : `<div>${n}</div>`)).join('')}</div>`, ...antworten(ans, shuffle([ans + 1, ans - 1, ans + 2, ans - 2, ans + k, ans - k, ans + 10, g[2][0] + g[2][1]])), rule: `In jeder Zeile: 3. Zahl = ${txt(k)}` };
  }
}

/* ---------- Matrizen aus Schichten: Form, Striche, wandernder Punkt ---------- */
const SHAPES = [s => `<circle r="${s}"/>`, s => `<rect x="${-s * .88}" y="${-s * .88}" width="${s * 1.76}" height="${s * 1.76}" rx="1.500"/>`, s => `<path d="M0 ${-s * 1.1}L${s * 1.05} ${s * .8}H${-s * 1.05}Z"/>`, s => `<path d="M0 ${-s * 1.2}L${s} 0 0 ${s * 1.2} ${-s} 0Z"/>`, s => `<path d="M${-s * .35} ${-s}h${s * .7}v${s * .65}h${s * .65}v${s * .7}h${-s * .65}v${s * .65}h${-s * .7}v${-s * .65}h${-s * .65}v${-s * .7}h${s * .65}z"/>`];
const PROP = { s: 'Form', n: 'Anzahl', f: 'Füllung', z: 'Größe' };
function formSchicht(moving, st, allein) {
  const fn = {}, rule = [];
  for (const k of ['s', 'n', 'f', 'z']) {
    const v = k === 's' ? shuffle([0, 1, 2, 3, 4]).slice(0, 3) : [0, 1, 2]; if (!moving.includes(k)) { const c = k === 's' ? v[0] : k === 'n' ? (allein ? rnd(3) : 0) : k === 'f' ? rnd(3) : 1; fn[k] = () => c; continue; }
    const kind = st < 2 ? pick(['col', 'row']) : st < 4 ? pick(['col', 'row', 'lat', 'lat2']) : pick(['lat', 'lat2']), w = shuffle(v);
    fn[k] = { col: (r, c) => w[c], row: r => w[r], lat: (r, c) => w[(r + c) % 3], lat2: (r, c) => w[(2 * r + c) % 3] }[kind]; rule.push(PROP[k] + ': ' + ({ col: 'jede Spalte bleibt gleich', row: 'jede Zeile bleibt gleich' }[kind] || 'jede Zeile und Spalte enthält alle drei'));
  }
  const at = (r, c) => ({ s: fn.s(r, c), n: fn.n(r, c), f: fn.f(r, c), z: fn.z(r, c) }), a = at(2, 2), formen = [...new Set([0, 1, 2].flatMap(i => [fn.s(2, i), fn.s(i, 2)]))];
  return { at, rule: rule.join('. '), alt: weit => { const d = { ...a }; for (const k of shuffle(weit ? ['s', 'f', 'z'] : moving.length ? moving : ['f']).slice(0, 1 + rnd(2))) d[k] = pick(k === 's' ? (formen.length > 1 ? formen : [0, 1, 2, 3, 4]) : [0, 1, 2]); return d; },
    draw: c => { const pos = [[[50, 50]], [[31, 50], [69, 50]], [[50, 31], [31, 67], [69, 67]]][c.n], s = (allein ? [7, 11.5, 16] : [6, 9, 12.5])[c.z]; return `<g stroke="var(--ink)" stroke-width="3" stroke-linejoin="round" fill="${['none', 'color-mix(in srgb,var(--ink) 34%,transparent)', 'var(--ink)'][c.f]}">${pos.map(([x, y]) => `<g transform="translate(${x} ${y})">${SHAPES[c.s](s)}</g>`).join('')}</g>`; } };
}
const OPS = { oder: (a, b) => a | b, und: (a, b) => a & b, xor: (a, b) => a ^ b, minus: (a, b) => a & ~b, rueck: (a, b) => b & ~a }, bits = n => { let k = 0; for (; n; n &= n - 1) k++; return k; };
const OPTXT = { oder: 'Das dritte Feld enthält alle Striche der ersten beiden', und: 'Das dritte Feld enthält nur Striche, die in beiden vorkommen', xor: 'Das dritte Feld enthält nur Striche, die genau einmal vorkommen', minus: 'Vom ersten Feld werden die Striche des zweiten abgezogen' };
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
  const b = rnd(8), dr = pick([1, 2, 3, -1, -2, -3]), dc = pick([1, 2, 3, -1, -2, -3]), at = (r, c) => ((b + r * dr + c * dc) % 8 + 8) % 8, w = d => `${Math.abs(d) * 45}° ${d > 0 ? 'im' : 'gegen den'} Uhrzeigersinn`;
  return { at, rule: `Der Punkt wandert nach rechts um ${w(dc)}, nach unten um ${w(dr)}`, alt: () => (at(2, 2) + pick([1, 2, 3, 4, 5, 6, 7])) % 8, draw: v => { const a = v * Math.PI / 4; return `<circle cx="${(50 + 29 * Math.sin(a)).toFixed(1)}" cy="${(50 - 29 * Math.cos(a)).toFixed(1)}" r="5.500" fill="var(--acline)"/>`; } };
}
function matrixTask(st) {
  const two = () => shuffle(['s', 'f']), L = { 1: () => [formSchicht([pick(['s', 'f', 'n'])], 1, true)], 2: () => [formSchicht(shuffle(['s', 'n', 'f', 'z']).slice(0, 2), 2, true)], 3: () => [formSchicht(shuffle(['s', 'n', 'f', 'z']).slice(0, 3), 3, true)], 4: () => [strichSchicht(false, 4)], 5: () => [formSchicht(['s', 'n', 'f', 'z'], 5, true)], 6: () => [formSchicht(two(), 6), punktSchicht()], 7: () => [strichSchicht(false, 7)], 8: () => [strichSchicht(true, 7), formSchicht(two(), 8)], 9: () => [strichSchicht(true, 8), formSchicht([pick(['s', 'f'])], 9), punktSchicht()], 10: () => [strichSchicht(true, 9), formSchicht(['s', 'f', 'z'], 10), punktSchicht()] }[st]();
  const at = (r, c) => L.map(l => l.at(r, c)), ans = at(2, 2), key = v => JSON.stringify(v), o = new Map([[key(ans), ans]]), svg_ = v => `<svg viewBox="0 0 100 100" aria-hidden="true">${v.map((x, i) => L[i].draw(x)).join('')}</svg>`;
  for (let i = 0; o.size < 6 && i < 900; i++) { const d = [...ans]; for (const k of shuffle(L.map((_, j) => j)).slice(0, i > 300 ? L.length : 1 + rnd(Math.min(2, L.length)))) d[k] = L[k].alt(i > 300); o.set(key(d), d); }
  const opts = shuffle([...o.values()]);
  return { kind: 'bild', html: `<div class="mat">${Array.from({ length: 9 }, (_, i) => (i === 8 ? '<div class="q">?</div>' : `<div>${svg_(at(Math.floor(i / 3), i % 3))}</div>`)).join('')}</div>`, opts: opts.map(svg_), right: opts.findIndex(v => key(v) === key(ans)), rule: L.map(l => l.rule).filter(Boolean).join('. ') };
}

/* ---------- Schlüsse: Kreise im Kopf. Geprüft wird über alle möglichen Fälle ---------- */
const VOLK = ['Wuppen', 'Tarken', 'Lonen', 'Zebben', 'Pinten', 'Gossen', 'Rallen', 'Dulben', 'Fermen', 'Morren', 'Sinken', 'Kappen'];
function schlussTask(st) {
  const n = st < 7 ? 3 : 4, R = 2 ** n - 1, maske = f => { let m = 0; for (let r = 1; r <= R; r++) if (f(r)) m |= 1 << (r - 1); return m; }, hat = (r, i) => r >> i & 1;
  const satz = (t, x, y) => ({ t, x, y, m: t === 'alle' || t === 'nicht' ? maske(r => hat(r, x) && !hat(r, y)) : maske(r => hat(r, x) && hat(r, y)) }), wahr = (s, M) => ((M & s.m) === 0) === (s.t === 'alle' || s.t === 'kein'), da = Array.from({ length: n }, (_, i) => maske(r => hat(r, i)));
  for (;;) {
    const N = shuffle(VOLK).slice(0, n), arten = st < 3 ? ['alle', 'alle', 'kein'] : ['alle', 'alle', 'kein', 'einige', 'nicht'], P = Array.from({ length: n - 1 }, (_, i) => (Math.random() < .5 ? satz(pick(arten), i, i + 1) : satz(pick(arten), i + 1, i)));
    const W = []; for (let M = 1; M < 1 << R; M++) if (da.every(d => M & d) && P.every(p => wahr(p, M))) W.push(M); if (!W.length) continue;
    const K = [], seen = new Set(); for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) if (Math.abs(x - y) > 1) for (const t of ['alle', 'kein', 'einige', 'nicht']) { const s = satz(t, x, y), k = ['alle', 'kein'].includes(t) + ':' + s.m; if (!seen.has(k)) { seen.add(k); K.push(s); } }
    const gilt = K.filter(s => W.every(M => wahr(s, M))), nicht = K.filter(s => !gilt.includes(s)), leer = Math.random() < .28; if (leer ? gilt.length || nicht.length < 3 : !gilt.length || nicht.length < 2) continue;
    const T = s => ({ alle: `Alle ${N[s.x]} sind ${N[s.y]}.`, kein: `Unter den ${N[s.x]} gibt es keine ${N[s.y]}.`, einige: `Einige ${N[s.x]} sind ${N[s.y]}.`, nicht: `Einige ${N[s.x]} sind keine ${N[s.y]}.` })[s.t];
    const ok = leer ? null : pick(gilt), o = shuffle([...(ok ? [ok] : []), ...shuffle(nicht).slice(0, ok ? 2 : 3)]);
    return { kind: 'text', html: `<div class="vorgabe">${shuffle(P).map(p => `<p>${T(p)}</p>`).join('')}</div><p class="soft">In jeder Gruppe gibt es jemanden. Was folgt zwingend?</p>`, opts: [...o.map(T), 'Nichts davon folgt zwingend.'], right: ok ? o.indexOf(ok) : o.length, rule: ok ? `„${T(ok)}“ gilt in jedem denkbaren Fall. Für die anderen Aussagen gibt es Gegenbeispiele` : 'Für jede der Aussagen lässt sich ein Fall finden, in dem sie falsch ist, obwohl die Vorgaben stimmen' };
  }
}

/* ---------- Reihenfolge-Rätsel: so wenige Hinweise wie möglich, genau eine Lösung ---------- */
const LEUTE = ['Ben', 'Cem', 'Dana', 'Eva', 'Finn', 'Gül', 'Hadi', 'Ida', 'Jonas', 'Lina', 'Omar', 'Sara', 'Tom', 'Zoe'], PERM = {};
const perm = n => PERM[n] || (PERM[n] = (function p(a) { return a.length < 2 ? [a] : a.flatMap((x, i) => p([...a.slice(0, i), ...a.slice(i + 1)]).map(r => [x, ...r])); })(Array.from({ length: n }, (_, i) => i)));
function raetselTask(st) {
  const n = st < 3 ? 4 : st < 7 ? 5 : 6, N = shuffle(LEUTE).slice(0, n), alle = perm(n), los = pick(alle);   // los[i] = Platz von Person i, ab 0
  const H = []; const h = (w, t, f) => { if (f(los)) H.push({ w, t, f }); }, z = ['keine Person', 'genau eine Person', 'genau zwei Personen', 'genau drei Personen'];
  for (let a = 0; a < n; a++) {
    for (const p of [0, n - 1]) h(2, `${N[a]} liegt nicht auf Platz ${p + 1}.`, l => l[a] !== p); h(1, `${N[a]} liegt weder auf Platz 1 noch auf Platz ${n}.`, l => l[a] > 0 && l[a] < n - 1); h(1, `${N[a]} liegt auf einem geraden Platz.`, l => l[a] % 2 === 1);
    for (let b = 0; b < n; b++) if (a !== b) {
      h(st < 4 ? 3 : 1, `${N[a]} liegt vor ${N[b]}.`, l => l[a] < l[b]); if (st < 6) h(2, `${N[a]} liegt direkt hinter ${N[b]}.`, l => l[a] === l[b] + 1);
      if (a < b) { h(2, `${N[a]} und ${N[b]} liegen nicht nebeneinander.`, l => Math.abs(l[a] - l[b]) > 1); h(1, `${N[a]} und ${N[b]} liegen nebeneinander.`, l => Math.abs(l[a] - l[b]) === 1); for (const k of [1, 2, 3]) h(2, `Zwischen ${N[a]} und ${N[b]} liegt ${z[k]}.`.replace(/liegt (genau (?:zwei|drei))/, 'liegen $1'), l => Math.abs(l[a] - l[b]) === k + 1); }
      for (let c = 0; c < n; c++) if (st > 4 && c !== a && c !== b) h(.4, `${N[a]} liegt vor ${N[b]}, aber hinter ${N[c]}.`, l => l[a] < l[b] && l[a] > l[c]);
    }
  }
  const misch = H.map(x => [Math.random() ** (1 / x.w), x]).sort((a, b) => b[0] - a[0]).map(x => x[1]); let rest = alle, wahl = [];
  for (const x of misch) { const r = rest.filter(x.f); if (r.length < rest.length) { rest = r; wahl.push(x); } if (rest.length === 1) break; }
  for (const x of [...wahl]) { const o = wahl.filter(y => y !== x); if (alle.filter(l => o.every(y => y.f(l))).length === 1) wahl = o; }
  if (rest.length !== 1 || wahl.length > 6) return raetselTask(st);
  const p = rnd(n), wer = los.indexOf(p), o = n > 4 ? shuffle([wer, ...shuffle(N.map((_, i) => i).filter(i => i !== wer)).slice(0, 3)]) : shuffle(N.map((_, i) => i));
  return { kind: 'zahl', html: `<p class="soft">${['', '', '', '', 'Vier', 'Fünf', 'Sechs'][n]} Personen liegen auf den Plätzen 1 bis ${n}: ${N.slice(0, -1).join(', ')} und ${N.at(-1)}.</p><div class="vorgabe">${shuffle(wahl).map(x => `<p>${x.t}</p>`).join('')}</div><p><strong>Wer liegt auf Platz ${p + 1}?</strong></p>`, opts: o.map(i => N[i]), right: o.indexOf(wer), rule: 'Die Reihenfolge ist ' + Array.from({ length: n }, (_, i) => N[los.indexOf(i)]).join(', ') };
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
    return { kind: 'bild', html: `<div class="raum">${figur(A[0])}</div><p class="soft">Welche ist dieselbe Figur, nur gedreht?</p>`, opts: o.map(figur), right: o.indexOf(A[1]), rule: 'Die übrigen Figuren sind gespiegelt oder anders gebaut' };
  }
}

/* ---------- Sprachlogik: Schwierigkeit | A | B | C | richtig | falsch × 3 | Zusammenhang, oder „-“ | fünf Wörter, das erste passt nicht | Grund ---------- */
const SPRACHE = `1|Vogel|Nest|Biene|Bienenstock|Honig|Blüte|Wabe|Tier und Behausung
1|Arzt|Patient|Anwalt|Mandant|Richter|Gericht|Urteil|Beruf und wer betreut wird
1|Kapitel|Buch|Akt|Theaterstück|Bühne|Schauspieler|Vorhang|Teil und Ganzes
1|Welpe|Hund|Fohlen|Pferd|Kuh|Reiter|Stall|Jungtier und Tier
1|Fisch|Schwarm|Wolf|Rudel|Wald|Herde|Welpe|Tier und Gruppe
1|Bäcker|Brot|Tischler|Möbel|Holz|Säge|Werkstatt|Beruf und Erzeugnis
1|Stadt|Bürgermeister|Schiff|Kapitän|Matrose|Hafen|Anker|Ort und wer ihn führt
1|Durst|trinken|Müdigkeit|schlafen|gähnen|Bett|Nacht|Bedürfnis und was es stillt
1|Rauch|Feuer|Pfütze|Regen|Wasser|Straße|Gummistiefel|Folge und Ursache
1|Faden|Stoff|Zelle|Gewebe|Kern|Blut|Mikroskop|Baustein und was daraus entsteht
1|Kompass|Richtung|Thermometer|Temperatur|Wetter|Fieber|Quecksilber|Gerät und Messgröße
1|Präfix|Suffix|Vorwort|Nachwort|Kapitel|Titel|Fußnote|Anfang und Ende
2|Ohm|Widerstand|Ampere|Stromstärke|Spannung|Leistung|Batterie|Einheit und Größe
2|Drehbuch|Regisseur|Partitur|Dirigent|Orchester|Konzert|Note|Vorlage und wer sie umsetzt
2|Geiz|Großzügigkeit|Hochmut|Demut|Stolz|Neid|Mut|Gegensätze
2|Zins|Kapital|Miete|Immobilie|Vermieter|Vertrag|Kaution|Ertrag und woraus er entsteht
2|Synonym|gleich|Antonym|gegensätzlich|ähnlich|mehrdeutig|unbekannt|Begriff und Verhältnis der Wörter
2|Botaniker|Pflanzen|Ornithologe|Vögel|Insekten|Fossilien|Fische|Fach und Gegenstand
2|Quadrat|Würfel|Kreis|Kugel|Zylinder|Radius|Ellipse|flache und räumliche Form
2|Ebbe|Flut|Rezession|Aufschwung|Inflation|Krise|Börse|gegenläufige Phasen
2|Lot|senkrecht|Wasserwaage|waagerecht|schwer|genau|flüssig|Werkzeug und Lage, die es prüft
2|Dementi|Behauptung|Veto|Beschluss|Abstimmung|Parlament|Zustimmung|Einspruch und wogegen er sich richtet
2|Katalysator|Reaktion|Dünger|Wachstum|Erde|Ernte|Stickstoff|Mittel und was es beschleunigt
2|Metronom|Tempo|Stimmgabel|Tonhöhe|Lautstärke|Rhythmus|Klavier|Gerät und was es vorgibt
2|Embargo|Handel|Zensur|Veröffentlichung|Zeitung|Behörde|Druckerei|Verbot und was es unterbindet
2|Sextant|Winkel|Barometer|Luftdruck|Wetter|Höhe|Regen|Gerät und Messgröße
2|Kubikmeter|Volumen|Joule|Energie|Kraft|Leistung|Geschwindigkeit|Einheit und Größe
2|Stalagmit|Boden|Stalaktit|Decke|Wand|Wasser|Höhle|Tropfstein und wo er ansetzt
2|Hypothese|Theorie|Entwurf|Endfassung|Skizze|Papier|Einfall|vorläufig und ausgearbeitet
2|Algorithmus|Problem|Rezept|Gericht|Zutat|Koch|Küche|Anleitung und was sie zustande bringt
2|Archipel|Insel|Wald|Baum|Blatt|Förster|Holz|Verbund und Einzelnes
2|Placebo|Medikament|Attrappe|Original|Fälschung|Schaufenster|Modell|wirkungsloses Abbild und Echtes
3|Euphemismus|beschönigen|Hyperbel|übertreiben|verneinen|vergleichen|verkürzen|Stilmittel und Wirkung
3|Deduktion|Allgemeines|Induktion|Einzelfall|Beweis|Gesetz|Widerspruch|Schlussweise und ihr Ausgangspunkt
3|Latenz|Verzögerung|Redundanz|Mehrfachheit|Fehler|Geschwindigkeit|Mangel|Fachwort und Bedeutung
3|altruistisch|eigennützig|lakonisch|weitschweifig|wortkarg|traurig|witzig|Gegensätze
3|Paläontologe|Fossilien|Numismatiker|Münzen|Zahlen|Briefmarken|Urkunden|Fach und Gegenstand
3|Entropie|Unordnung|Viskosität|Zähflüssigkeit|Dichte|Temperatur|Druck|Größe und was sie beschreibt
3|Quotient|Division|Differenz|Subtraktion|Unterschied|Addition|Multiplikation|Ergebnis und Rechenart
3|Kausalität|Ursache|Finalität|Zweck|Ende|Zeit|Zufall|Erklärungsweise und wonach sie fragt
3|Mäzen|Künstler|Investor|Unternehmen|Geld|Rendite|Bank|Geldgeber und wer es erhält
3|Äquator|Breite|Nullmeridian|Länge|Höhe|Zeit|Pol|Bezugslinie und Koordinate
3|Philanthrop|Menschen|Bibliophiler|Bücher|Sprachen|Schreibwaren|Museen|wer liebt und was er liebt
3|Oxymoron|Widerspruch|Tautologie|Wiederholung|Gegensatz|Übertreibung|Frage|Stilmittel und Kern
3|homogen|gleichartig|obsolet|veraltet|verboten|selten|unsichtbar|Fremdwort und Bedeutung
3|Amplitude|Lautstärke|Frequenz|Tonhöhe|Klangfarbe|Tempo|Echo|Eigenschaft der Welle und was man hört
3|Erosion|Gebirge|Inflation|Kaufkraft|Preis|Zentralbank|Geldschein|Vorgang und was er abträgt
3|Stichprobe|Grundgesamtheit|Kostprobe|Gericht|Koch|Geschmack|Löffel|Auszug und Ganzes
3|Apathie|Teilnahmslosigkeit|Empathie|Einfühlungsvermögen|Abneigung|Begeisterung|Mitleid|Fremdwort und Bedeutung
3|konkav|konvex|Tal|Gipfel|Hang|Fluss|Ebene|nach innen und nach außen gewölbt
3|sporadisch|vereinzelt|marginal|geringfügig|wesentlich|seitlich|plötzlich|Fremdwort und Bedeutung
3|Prämisse|Schlussfolgerung|Indiz|Verdacht|Beweisstück|Täter|Gericht|Ausgangspunkt und was daraus abgeleitet wird
1|-|Flöte|Geige|Cello|Bratsche|Kontrabass|kein Streichinstrument
1|-|Dreieck|Quadrat|Raute|Rechteck|Trapez|hat keine vier Ecken
1|-|9|2|3|5|11|ist keine Primzahl
1|-|Hai|Delfin|Wal|Robbe|Otter|ist kein Säugetier
1|-|Bodensee|Donau|Rhein|Elbe|Weser|ist kein Fluss
1|-|Aktie|Dollar|Euro|Yen|Pfund|ist keine Währung
1|-|Kanada|Peru|Chile|Brasilien|Kolumbien|liegt nicht in Südamerika
2|-|Spinne|Ameise|Käfer|Biene|Fliege|ist kein Insekt
2|-|48|16|25|36|64|ist keine Quadratzahl
2|-|Bronze|Kupfer|Eisen|Gold|Zink|ist eine Legierung, kein Element
2|-|Sonate|Walzer|Tango|Rumba|Foxtrott|ist kein Tanz
2|-|Beweis|Hypothese|Vermutung|Annahme|These|ist gesichert, nicht nur behauptet
2|-|Meniskus|Bizeps|Trizeps|Quadrizeps|Deltamuskel|ist kein Muskel
3|-|Liter|Meter|Sekunde|Kilogramm|Ampere|ist keine SI-Basiseinheit
3|-|Sonett|Novelle|Roman|Fabel|Kurzgeschichte|ist ein Gedicht, keine Erzählung
3|-|Möhre|Tomate|Gurke|Kürbis|Paprika|ist eine Wurzel, keine Frucht
3|-|81|8|27|64|125|ist keine Kubikzahl
3|-|Lager|Radar|Rotor|Rentner|Reittier|liest sich rückwärts nicht gleich`.split('\n').map(l => l.split('|'));
let gesehen = [];
function wortTask(st) {
  const t = st < 4 ? 1 : st < 7 ? 2 : 3, frei = SPRACHE.map((_, i) => i).filter(i => (+SPRACHE[i][0] === t || (st % 3 === 1 && +SPRACHE[i][0] === t - 1)) && !gesehen.includes(i)), i = pick(frei.length ? frei : SPRACHE.map((_, j) => j)); gesehen = [...gesehen, i].slice(-28);
  const [, a, b, c, r, x, y, z, why] = SPRACHE[i];
  if (a === '-') { const [, , w, ...k] = SPRACHE[i], g = k.pop(), o = shuffle([w, ...k]); return { kind: 'zahl', html: '<p class="mid">Was passt nicht dazu?</p>', opts: o, right: o.indexOf(w), rule: `${w} ${g}` }; }
  const o = shuffle([r, x, y, z]); return { kind: 'zahl', html: `<p class="mid wort">${a} zu ${b}<br>wie ${c} zu …</p>`, opts: o, right: o.indexOf(r), rule: `${r}: ${why}` };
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
    host.innerHTML = `<p class="soft num">Aufgabe ${i + 1} von ${tasks.length}${limit ? `, noch <span id="clock">${mmss(limit - (Date.now() - t0) / 1000)}</span>` : ''}</p>${t.html}<div class="${{ bild: 'choices', text: 'opts one', zahl: 'opts' }[t.kind]} ${t.opts.length === 4 ? 'vier' : ''}">${t.opts.map((o, j) => `<button data-j="${j}" ${t.kind === 'bild' ? `aria-label="Antwort ${j + 1}"` : ''}>${o}</button>`).join('')}</div><div class="fb"></div>`; host.scrollTop = 0;
    host.querySelectorAll('[data-j]').forEach(b => (b.onclick = () => {
      const ok = +b.dataset.j === t.right; if (ok) right++; else wrong.push(t);
      host.querySelectorAll('[data-j]').forEach(x => (x.disabled = true)); i++;
      if (!feedback) return show();
      b.classList.add(ok ? 'ok' : 'no'); host.querySelector(`[data-j="${t.right}"]`).classList.add('ok');
      if (ok) later(650, show); else { host.querySelector('.fb').innerHTML = `<p class="small">${esc(t.rule)}.</p><button class="btn">Weiter</button>`; host.querySelector('.fb .btn').onclick = show; }
    }));
  };
  show();
}
const serie10 = (f, st) => leiter(st).map(s => () => f(s));

// Spiel gegen die Uhr. ziel: so viele richtige Antworten ergeben 10 von 10
function sprint(host, bar, done, sec, ziel, next) {
  const t0 = Date.now(), me = alive; let ok = 0, bad = 0;
  const iv = setInterval(() => { if (me !== alive) return clearInterval(iv); const p = (Date.now() - t0) / 1000 / sec; bar(Math.min(1, p)); if (p >= 1) { clearInterval(iv); done({ r: klemm(Math.round((ok - bad) / ziel * 10), 0, 10), extra: `${ok} richtig, ${bad} falsch. Für 10 Punkte brauchst du ${ziel}` }); } }, 200);
  const step = () => { if (me === alive) next(host, r => { r ? ok++ : bad++; step(); }); };
  step();
}
const ggt = (a, b) => (b ? ggt(b, a % b) : a);
function kopfTask(st) {   // [Aufgabe, Lösung]
  const plus_ = m => { const a = von(m / 5, m), b = von(m / 5, m); return Math.random() < .5 ? [`${a} + ${b}`, a + b] : [`${a + b} − ${a}`, b]; }, mal = (a0, a1, b0, b1) => { const a = von(a0, a1), b = von(b0, b1); return [`${a} × ${b}`, a * b]; }, geteilt = (a0, a1, b0, b1) => { const a = von(a0, a1), b = von(b0, b1); return [`${a * b} ÷ ${a}`, b]; };
  const B = [
    [() => plus_(30), () => mal(2, 9, 3, 9)], [() => plus_(80), () => mal(3, 9, 6, 12), () => geteilt(3, 9, 4, 10)], [() => plus_(200), () => mal(6, 9, 11, 19), () => geteilt(4, 9, 11, 20)],
    [() => plus_(400), () => mal(3, 9, 21, 60), () => { const a = von(11, 20); return [`${a}²`, a * a]; }], [() => plus_(900), () => mal(4, 9, 35, 95), () => geteilt(6, 9, 21, 60), () => { const p = pick([10, 20, 25, 50]), b = von(3, 20) * 20; return [`${p} % von ${b}`, p * b / 100]; }],
    [() => mal(11, 15, 11, 25), () => { const p = pick([5, 15, 30, 35, 40, 60, 75]), b = von(3, 20) * 20; return [`${p} % von ${b}`, p * b / 100]; }, () => { const a = von(12, 40), b = von(12, 40), c = von(3, 8); return [`(${a} + ${b}) × ${c}`, (a + b) * c]; }],
    [() => { const a = von(6, 19), b = von(12, 35); return [`${a} × ? = ${a * b}`, b]; }, () => { const n = pick([3, 5, 7, 8]), z = von(2, n - 1), b = von(6, 30) * n; return [`${z}/${n} von ${b}`, z * b / n]; }, () => { const a = von(21, 35); return [`${a}²`, a * a]; }],
    [() => mal(16, 39, 16, 39), () => { const a = von(6, 19), b = von(6, 19), c = von(20, 99); return [`${a} × ${b} − ${c}`, a * b - c]; }, () => { const a = von(4, 9), x = von(6, 25), c = von(5, 60); return [`${a} × ? + ${c} = ${a * x + c}`, x]; }],
    [() => mal(24, 69, 24, 69), () => { const a = von(12, 25), b = von(6, 12); return [`${a}² − ${b}²`, a * a - b * b]; }, () => { const p = pick([12, 18, 24, 45, 65, 85]), b = von(4, 18) * 50; return [`${p} % von ${b}`, p * b / 100]; }],
    [() => mal(41, 98, 41, 98), () => { const a = von(12, 29), b = von(12, 29), c = von(6, 19), d = von(6, 19); return [`${a} × ${b} + ${c} × ${d}`, a * b + c * d]; }, () => { const n = pick([12, 15, 16, 18]), z = pick([5, 7, 11]), b = von(5, 20) * n; return [`${z}/${n} von ${b}`, z * b / n]; }]
  ];
  for (;;) { const [q, a] = pick(B[klemm(st - (Math.random() < .25 ? 1 : 0), 1, 10) - 1])(); if (Number.isInteger(a) && a >= 0) return [q, a]; }
}
const kopfAntworten = a => antworten(a, shuffle(a > 60 ? [a + 10, a - 10, a + 20, a - 20, a + 100, a - 100, a + 2, a - 2] : [a + 1, a - 1, a + 2, a - 2, a + 10, a - 10]));

const best = id => Math.max(0, ...[...S.days.values()].map(x => x.g?.[id]?.b || 0));
const GAMES = [
  { id: 'matrix', art: 'Logik', n: 'Matrizen', how: 'Welches Feld fehlt unten rechts? Achte auf Formen, Striche und den wandernden Punkt. Jede Eigenschaft folgt einer eigenen Regel.', run: (h, b, d, st) => quiz(h, b, d, serie10(matrixTask, st)) },
  { id: 'schluss', art: 'Logik', n: 'Schlüsse', how: 'Du bekommst Aussagen über erfundene Gruppen. Jede Gruppe hat mindestens ein Mitglied. Was muss dann auf jeden Fall stimmen?', run: (h, b, d, st) => quiz(h, b, d, serie10(schlussTask, st)) },
  { id: 'raetsel', art: 'Logik', n: 'Rätsel', how: 'Wer liegt auf welchem Platz? Kombiniere die Hinweise, bis nur eine Reihenfolge übrig bleibt. Papier ist erlaubt.', run: (h, b, d, st) => quiz(h, b, d, serie10(raetselTask, st).slice(0, 5)) },
  { id: 'series', art: 'Zahlen', n: 'Zahlenreihen', how: 'Welche Zahl kommt als Nächstes? Es können auch zwei Reihen ineinander stecken.', run: (h, b, d, st) => quiz(h, b, d, serie10(seriesTask, st)) },
  { id: 'zahlen', art: 'Zahlen', n: 'Zahlenmatrix', how: 'In jeder Zeile entsteht die dritte Zahl auf dieselbe Weise aus den ersten beiden. Welche Zahl fehlt?', run: (h, b, d, st) => quiz(h, b, d, serie10(zahlTask, st)) },
  { id: 'math', art: 'Zahlen', n: 'Kopfrechnen', how: '90 Sekunden, so viele Aufgaben wie möglich. Fehler ziehen einen Punkt ab.', run: (h, b, d, st) => sprint(h, b, d, 90, st < 4 ? 22 : st < 7 ? 14 : 9, (host, ans) => { const [q, a] = kopfTask(st), o = kopfAntworten(a); host.innerHTML = `<p class="huge ${q.length > 8 ? 'lang' : ''}">${q}</p><div class="opts">${o.opts.map((n, i) => `<button data-n="${i}">${n}</button>`).join('')}</div>`; host.querySelectorAll('[data-n]').forEach(el => (el.onclick = () => ans(+el.dataset.n === o.right))); }) },
  { id: 'kette', art: 'Zahlen', n: 'Rechenkette', how: 'Merk dir die Startzahl und rechne jeden Schritt im Kopf mit. Am Ende tippst du das Ergebnis ein.', run: kettenSpiel },
  { id: 'wort', art: 'Sprache und Raum', n: 'Sprachlogik', how: 'Erkenne, wie zwei Wörter zusammenhängen, und übertrag es auf ein neues Paar. Manchmal suchst du das Wort, das nicht passt.', run: (h, b, d, st) => quiz(h, b, d, serie10(wortTask, st)) },
  { id: 'raum', art: 'Sprache und Raum', n: 'Raumfiguren', how: 'Dreh die Figur im Kopf. Nur eine der Antworten ist dieselbe, die anderen sind gespiegelt oder anders gebaut.', run: (h, b, d, st) => quiz(h, b, d, serie10(raumTask, st)) },
  { id: 'span', art: 'Gedächtnis', n: 'Zahlenspanne', how: 'Merk dir die Ziffern. Ab Stufe 4 gibst du sie auch rückwärts oder der Größe nach ein. Fünf Runden.', run: spannenSpiel },
  { id: 'nback', art: 'Gedächtnis', n: 'N-zurück', how: 'Ein Feld leuchtet auf. Tippe, wenn es dasselbe ist wie einige Schritte zuvor. Ab Stufe 4 merkst du dir zusätzlich eine Zahl.', run: rueckSpiel },
  { id: 'stroop', art: 'Gedächtnis', n: 'Farbe oder Wort', how: '60 Sekunden. Tippe auf die Farbe der Schrift, nicht auf das Wort. Ab Stufe 4 wechselt die Regel mitten im Spiel.', run: (h, b, d, st) => {
    const C = [['Rot', 'red'], ['Blau', 'blue'], ['Grün', 'green'], ['Lila', 'purple']]; let regel = 0, k = 0;
    sprint(h, b, d, 60, 22 + st * 2, (host, ans) => { if (st > 3 && k++ > 0 && Math.random() < (st > 7 ? .5 : .3)) regel = 1 - regel; const ink = rnd(4), w = Math.random() < .82 ? (ink + 1 + rnd(3)) % 4 : ink, soll = regel ? w : ink; host.innerHTML = `<p class="regel">${regel ? 'Was steht da?' : 'Welche Farbe hat die Schrift?'}</p><p class="huge" style="color:var(--${C[ink][1]})">${C[w][0]}</p><div class="opts">${(st > 5 ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3]).map(i => `<button data-n="${i}">${C[i][0]}</button>`).join('')}</div>`; host.querySelectorAll('[data-n]').forEach(el => (el.onclick = () => ans(+el.dataset.n === soll))); }); } }
];
const TESTPLAN = [matrixTask, seriesTask, schlussTask, zahlTask, raumTask, matrixTask, raetselTask, wortTask, seriesTask, matrixTask];
const TEST = { id: 'test2', n: 'Denktest', how: '20 Aufgaben quer durch alle Bereiche, von mittel bis sehr schwer. Du hast 25 Minuten. Am Ende siehst du die Lösungen zu deinen Fehlern.', run: (h, b, d) => quiz(h, b, d, Array.from({ length: 20 }, (_, i) => () => TESTPLAN[i % 10](klemm(Math.round(2.5 + i * .4), 1, 10))), { feedback: false, limit: 1500 }) };
const gameOf = id => (id === TEST.id ? TEST : GAMES.find(g => g.id === id));

// Ziffernblock. fertig(text) bei Eingabe von len Ziffern oder mit OK
function ziffern(host, titel, len, fertig) {
  let got = ''; host.innerHTML = `<p class="mid">${titel}</p><p class="mid num" id="got" style="min-height:1.300em;letter-spacing:.12em">&nbsp;</p><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, len ? '' : 'OK'].map(n => (n === '' ? '<span></span>' : `<button data-n="${n}" ${n === '⌫' ? 'aria-label="Löschen"' : ''}>${n}</button>`)).join('')}</div>`; let zu = false;
  const ende = () => { zu = true; const ok = fertig(got); $('#got').style.color = `var(--${ok === true ? 'green' : 'red'})`; if (ok !== true) $('#got').insertAdjacentHTML('afterend', `<p class="soft">Richtig war ${ok}</p>`); };
  host.querySelectorAll('[data-n]').forEach(b => (b.onclick = () => { if (zu) return; const n = b.dataset.n; if (n === 'OK') { if (got) ende(); return; } got = n === '⌫' ? got.slice(0, -1) : (got + n).slice(0, len || 6); $('#got').textContent = got || '\u00a0'; if (len && got.length === len) ende(); }));
}
const SPANNE = [[4, 0], [5, 0], [6, 0], [5, 1], [7, 0], [6, 1], [6, 2], [7, 1], [8, 2], [8, 1]];
function spannenSpiel(host, bar, done, st) {
  const [len, art] = SPANNE[st - 1], me = alive; let runde = 0, ok = 0;
  const next = () => {
    if (me !== alive) return; bar(runde / 5); if (runde++ >= 5) return done({ r: ok * 2, extra: `${ok} von 5 Runden mit ${len} Ziffern${['', ' rückwärts', ' sortiert'][art]}` });
    const seq = []; while (seq.length < len) { const n = rnd(10); if (n !== seq.at(-1)) seq.push(n); }
    const soll = (art === 1 ? [...seq].reverse() : art === 2 ? [...seq].sort((a, b) => a - b) : seq).join('');
    host.innerHTML = `<p class="soft">${['Gleiche Reihenfolge', 'Danach rückwärts eingeben', 'Danach der Größe nach eingeben'][art]}</p><p class="huge" id="dig">&nbsp;</p>`; const el = $('#dig');
    seq.forEach((n, i) => { later(900 + i * 950, () => (el.textContent = n)); later(900 + i * 950 + 700, () => (el.innerHTML = '&nbsp;')); });
    later(1000 + len * 950, () => ziffern(host, ['Und jetzt du', 'Jetzt rückwärts', 'Jetzt von klein nach groß'][art], len, got => { const gut = got === soll; if (gut) ok++; later(gut ? 700 : 2200, next); return gut || soll; }));
  };
  next();
}
function kettenAufgabe(st) {
  const n = 3 + Math.ceil(st / 2), O = [];
  for (;;) {
    let v = von(4, 20); const start = v, s = [];
    for (let i = 0; i < n; i++) {
      const w = [() => { const d = von(2, 9 + st * 4); return ['+ ' + d, v + d]; }, () => { const d = von(2, 9 + st * 4); return ['− ' + d, v - d]; }, () => { const d = von(2, st > 5 ? 9 : 4); return ['× ' + d, v * d]; }, () => { const t = [2, 3, 4, 5, 6, 7, 8, 9].filter(x => v % x === 0); return t.length ? ['÷ ' + (O.t = pick(t)), v / O.t] : null; }, () => (st > 6 && v % 20 === 0 ? ['davon ' + (O.p = pick([25, 50, 75])) + ' %', v * O.p / 100] : null), () => (st > 6 && v < 16 ? ['im Quadrat', v * v] : null)];
      const x = pick(st < 3 ? w.slice(0, 3) : w)(); if (!x || x[1] < 1 || x[1] > (st < 4 ? 100 : st < 8 ? 300 : 700) || !Number.isInteger(x[1])) { s.length = 0; break; } s.push(x[0]); v = x[1];
    }
    if (s.length === n && s.some(x => /[×÷%Q]/.test(x))) return { start, s, v };
  }
}
function kettenSpiel(host, bar, done, st) {
  const me = alive, takt = 3000 - st * 130; let runde = 0, ok = 0;
  const next = () => {
    if (me !== alive) return; bar(runde / 5); if (runde++ >= 5) return done({ r: ok * 2, extra: `${ok} von 5 Ketten richtig` });
    const { start, s, v } = kettenAufgabe(st); host.innerHTML = `<p class="soft">Kette ${runde} von 5</p><p class="huge lang" id="dig">${start}</p>`; const el = $('#dig');
    s.forEach((x, i) => { later((i + 1) * takt - 150, () => (el.innerHTML = '&nbsp;')); later((i + 1) * takt, () => (el.textContent = x)); });
    later((s.length + 1) * takt, () => ziffern(host, 'Ergebnis?', 0, got => { const gut = +got === v; if (gut) ok++; later(gut ? 700 : 2400, next); return gut || `${v}. Der Reihe nach: ${start} ${s.join(', ')}`; }));
  };
  next();
}
const RUECK = [[2, 0, 2500], [2, 0, 2000], [3, 0, 2400], [2, 1, 2800], [3, 0, 1900], [3, 1, 2800], [4, 0, 2400], [3, 1, 2300], [4, 1, 2700], [5, 1, 2700]];
function rueckSpiel(host, bar, done, st) {
  const [N, dual, takt] = RUECK[st - 1], total = 20 + N, me = alive;
  const folge = m => { const s = []; for (let i = 0; i < total; i++) { if (i >= N && Math.random() < .32) s.push(s[i - N]); else { let c; do c = rnd(m); while (i >= N && c === s[i - N]); s.push(c); } } if (!s.some((c, i) => i >= N && c === s[i - N])) s[total - 1] = s[total - 1 - N]; return s; };
  const seq = [folge(9), dual ? folge(8) : null].filter(Boolean); let hit = 0, bad = 0, goal = 0, i = -1, said = [];
  host.innerHTML = `<p class="mid">Gleich wie vor ${N} Schritten?</p><div class="grid9">${'<i></i>'.repeat(9)}</div><div class="${dual ? 'opts' : ''}">${dual ? '<button data-w="0">Feld gleich</button><button data-w="1">Zahl gleich</button>' : '<button class="btn" data-w="0" style="min-height:64px;width:100%;font-size:20px">Gleich</button>'}</div><p class="soft" id="fb" style="min-height:1.500em"></p>`;
  const cells = host.querySelectorAll('.grid9 i');
  host.querySelectorAll('[data-w]').forEach(b => (b.onclick = () => { const w = +b.dataset.w; if (said[w] || i < N) return; said[w] = true; const ok = seq[w][i] === seq[w][i - N]; ok ? hit++ : bad++; $('#fb').textContent = ok ? 'Richtig' : 'Das war anders'; }));
  const step = () => {
    if (me !== alive) return; i++; bar(i / total); said = [];
    if (i >= total) return done({ r: klemm(Math.round((hit - bad) / goal * 10), 0, 10), extra: `${N}-zurück: ${hit} von ${goal} erkannt, ${bad} Fehlalarme` });
    seq.forEach(s => { if (i >= N && s[i] === s[i - N]) goal++; }); $('#fb').textContent = i < N ? 'Erst einmal nur merken' : ''; const c = cells[seq[0][i]]; c.classList.add('on'); if (dual) c.textContent = seq[1][i] + 1; later(takt * .45, () => { c.classList.remove('on'); c.textContent = ''; }); later(takt, step);
  };
  later(900, step);
}

// Erzeugt aus ../level.js. Nicht von Hand ändern, sondern i18n/build.mjs laufen lassen
// Tagesfelder, Jahr, Serie, Punkte. Alles wird aus den Tagen berechnet, nichts extra gezählt.
// Ein Tag ist ein Feld. Fünf Stufen, ab 80 % volles Orange. x heißt: noch nicht dran oder vor dem Start.
const stufe = s => (s == null ? 'x' : s <= 0 ? 0 : s < .3 ? 1 : s < .55 ? 2 : s < HIT ? 3 : 4);
const firstDay = () => [...S.days.keys()].filter(d => day(d).sc > 0 || d === today()).sort()[0] || today();
const DAYNO = d => Math.round((asDate(d) - asDate(d.slice(0, 4) + '-01-01')) / 864e5) + 1;
const wert = (d, a) => (d > today() || d < a ? null : score(d));
// Das Jahr als Feld: Spalten sind Wochen, Zeilen Montag bis Sonntag. m1..m2: Monate, labels: Monatsnamen darüber
function jahr(m1 = 0, m2 = 11, w = 354, labels = false) {
  const y = new Date().getFullYear(), a = iso(new Date(y, m1, 1)), b = iso(new Date(y, m2 + 1, 0)), off = wday(a), n = DAYNO(b) - DAYNO(a) + 1, cols = labels ? 27 : Math.ceil((off + n) / 7), p = w / cols, r = p * .8, top = labels ? 20 : 0, f = firstDay(), t = today(); let o = '', d = a;
  for (let i = 0; i < n; i++, d = plus(d, 1)) { const k = i + off, x = Math.floor(k / 7) * p, yy = (k % 7) * p + top; if (labels && d.endsWith('-01')) o += `<text x="${(x + (k % 7 > 3 ? p : 0)).toFixed(1)}" y="12">${say(d, { month: 'short' }).replace('.', '')}</text>`; o += `<rect class="f${stufe(wert(d, f))}${d === t ? " today" : ''}" x="${x.toFixed(1)}" y="${yy.toFixed(1)}" width="${r.toFixed(1)}" height="${r.toFixed(1)}" rx="${(r * .24).toFixed(1)}"/>`; }
  return `<svg class="jahr" viewBox="-.8 -.8 ${w + 1.6} ${(7 * p + top + 1).toFixed(1)}" aria-hidden="true">${o}</svg>`;
}
// Das Zeichen der App: Tagesfelder bilden das T
const zeichen = (cls = '') => `<svg class="zeichen ${cls}" viewBox="0 0 48 48" aria-hidden="true">${[0, 1, 2].flatMap(r => [0, 1, 2].map(c => `<rect class="${r === 0 || c === 1 ? 'z' + (2 - r) : 'f0'}" style="animation-delay:${.15 + (r ? r + 2 : c) * .16}s" x="${c * 17}" y="${r * 17}" width="14" height="14" rx="3.500"/>`)).join('')}</svg>`;
// Symbol in einem Feld, gefüllt sobald etwas geschafft ist
const orb = (icon, c, p) => `<span class="orb ${p >= 1 ? 'full' : ''}" aria-hidden="true">${svg(icon)}</span>`;

/* Serie: ein Tag zählt, sobald du selbst etwas geschafft hast. Schritte und Schlaf laufen von allein und zählen dafür nicht.
   Alle 7 Tage Serie gibt es einen Schontag (höchstens 2). Er rettet die Serie, wenn du einen Tag aussetzt. */
const autoId = () => role('schritte')?.id || S.items.get(PLAY)?.auto;   // auch nach dem Löschen des Bereichs bekannt
function active(d, auto = autoId()) { const x = S.days.get(d); return !!x && (Object.values(x.done || {}).some(Boolean) || Object.values(x.gym || {}).some(s => s?.length) || Object.entries(x.v || {}).some(([k, v]) => v > 0 && k !== auto) || Object.values(x.g || {}).some(g => g?.n) || Object.values(x.pr || {}).some(Boolean) || x.cards > 0 || x.fok > 0); }
function serie() {
  const t = today(), auto = autoId(), first = [...S.days.keys()].filter(d => d <= t).sort()[0]; let run = 0, best = 0, save = 0, saved = '';
  for (let d = first || t; d <= t; d = plus(d, 1)) {
    if (active(d, auto)) { run++; if (run % 7 === 0) save = Math.min(2, save + 1); } else if (d !== t) { if (run && save) { save--; saved = d; } else { run = 0; save = 0; } }
    best = Math.max(best, run);
  }
  return { run, best, save, saved: saved === plus(t, -1) ? saved : '', now: active(t, auto) };
}
/* Punkte: jeder Tag so viele, wie er Prozent hat, ab 80 % dazu 25. Jede geschaffte Lektion 20. */
const dayXp = d => { const s = score(d); return Math.round(s * 100) + (s >= HIT ? 25 : 0); };
const xpAll = () => [...S.days.keys()].filter(d => d < today()).reduce((n, d) => n + dayXp(d), 0) + dayXp(today()) + allLessons().length * 20;
const xpFor = l => 60 * l * (l - 1);   // Punkte, ab denen Level l beginnt
function level() { const xp = xpAll(), l = Math.floor((1 + Math.sqrt(1 + xp / 15)) / 2), a = xpFor(l), b = xpFor(l + 1); return { xp, l, p: (xp - a) / (b - a), left: b - xp }; }
/* Rang: deine Form der letzten 30 Tage. Es zählen Tage mit mindestens 80 %. Er kann steigen und fallen, deshalb kommt jeder auch später noch nach oben. */
const RAENGE = [['Bronze', 5], ["Silver", 10], ['Gold', 16], ["Platinum", 22], ["Diamond", 27]];
function rang() { const g = range(today(), 30).filter(d => score(d) >= HIT).length; let i = -1; RAENGE.forEach(([, ab], k) => { if (g >= ab) i = k; }); const nx = RAENGE[i + 1]; return { i, g, n: i < 0 ? '' : RAENGE[i][0], next: nx?.[0] || '', left: nx ? nx[1] - g : 0, p: nx ? g / nx[1] : 1 }; }
const rangBild = (i, cls = '') => `<svg class="rang r${i} ${cls}" viewBox="0 0 64 64" aria-hidden="true"><rect class="rg" width="64" height="64" rx="16"/>${[0, 1, 2].flatMap(r => [0, 1, 2].map(c => `<rect class="${r === 0 || c === 1 ? 'an_' : 'aus_'}" x="${15 + c * 12}" y="${15 + r * 12}" width="10" height="10" rx="2.6"/>`)).join('')}</svg>`;
const rangSatz = r => (r.next ? `Reached 80% on ${r.g} of 30 days. ${r.left} more to ${r.next}.` : `Reached 80% on ${r.g} of 30 days. It doesn't get better than this.`);
const rangKarte = () => { const r = rang(), v = level(); return `<button class="card rangk" data-act="level">${rangBild(r.i)}<span class="grow"><span class="big">${r.n || "No rank yet"}</span><span class="soft small">${rangSatz(r)}</span><span class="bar" style="margin-top:10px"><i style="width:${r.p * 100}%"></i></span></span><span class="wert">Level ${v.l}</span></button>`; };
const BADGES = () => {
  const s = serie(), days = [...S.days.values()], gym = days.filter(x => Object.values(x.gym || {}).some(v => v?.length)).length, full = [...S.days.keys()].filter(d => score(d) >= .999).length, pages = role('lesen') ? days.reduce((n, x) => n + (+x.v?.[role('lesen').id] || 0), 0) : 0;
  return [["First week", "7 days in a row", s.best, 7], ["One month", "30 days in a row", s.best, 30], ["A hundred days", "100 days in a row", s.best, 100], ["Full day", "One day at 100%", full, 1], ["Arrived", "One big goal reached", all('aim').filter(a => a.doneOn).length, 1], ["Ten full days", "10 days at 100%", full, 10], ["Ironclad", "50 workouts", gym, 50], ["Followed through", "One programme completed", PROGS.filter(p => progDoc(p.id).fin || progSteps(p.id).length >= p.days.length).length, 1], ["Bookworm", "1,000 pages read", pages, 1000], ["In conversation", "16 language lessons", allLessons().length, 16], ["Going fluent", "A whole language course", Object.keys(SPRACHEN).filter(x => Object.keys(kursDone(x)).length >= kurs(x).length).length, 1]];
};
function sLevel() {
  const v = level(), s = serie();
  const r = rang();
  return `${shHead("Rank and level")}<div class="card" style="justify-items:center;text-align:center">${rangBild(r.i, 'gross')}<div><p class="big">${r.n || "No rank yet"}</p><p class="soft" style="margin-top:6px">${rangSatz(r)}</p></div><ol class="leiter">${RAENGE.map(([n, ab], i) => `<li class="${i <= r.i ? 'da' : ''}">${rangBild(i)}<span>${n}</span><small class="num">${ab}</small></li>`).join('')}</ol></div><p class="soft small">Your rank shows how consistent you were over the last 30 days. Only days on which you got at least 80% done count. It can fall again if you let up.</p>
  <div class="card"><div><p class="soft">Level</p><p class="pct" style="margin-top:6px">${v.l}</p></div><span class="bar"><i style="width:${v.p * 100}%"></i></span><p class="soft num">${nf(v.xp, 0)} points. ${nf(v.left, 0)} more to level ${v.l + 1}.</p></div>
  <div class="tiles"><div class="tile"><span class="n">Streak</span><span class="v">${s.run}<small>${s.run === 1 ? "day" : "days"}</small></span></div><div class="tile"><span class="n">Longest streak</span><span class="v">${s.best}<small>${s.best === 1 ? "day" : "days"}</small></span></div></div>
  <section><h3>Rest days: ${s.save} of 2</h3><p class="soft">You earn a rest day for every week of your streak. If you miss a day because you are ill or travelling, it saves your streak automatically.</p></section>
  <section><h3>Badges</h3><div class="list">${BADGES().map(([t, w, x, g]) => `<div class="row"><span class="tick ${x >= g ? 'voll' : ''}">${svg('check')}</span><span class="grow"><span class="t">${t}</span><span class="s num">${w}${x >= g ? '' : `, ${nf(Math.min(x, g), 0)} so far`}</span></span></div>`).join('')}</div></section>
  <section><h3>How you earn points</h3><p class="soft">Every day brings as many points as the percentage you reach. From 80% you get 25 extra. Every new language lesson brings 20. Just opening the app brings nothing: it should move you forward, not keep you on your phone.</p></section>`;
}
// Feiern, wenn ein neues Level erreicht ist. Beim allerersten Mal nur merken.
const PLAY = 'spiel';
function celebrate() {
  if (!S.ready || S.mode === 'dead' || $('#stage').open || $('#sheet').open) return;
  const v = level(), was = S.items.get(PLAY)?.lv; if (was === v.l || was > v.l) return neuerRang();
  put(PLAY, { k: 'game', lv: v.l }); if (was == null) return;
  buzz(); openStage("New level"); $('#stage').classList.add('party');
  $('#play').innerHTML = `${zeichen('an')}<h1>Level ${v.l}</h1><p class="lead">${nf(v.xp, 0)} points from ${(n => n + (n === 1 ? " day" : " days"))([...S.days.keys()].filter(d => score(d) > 0).length)}. ${nf(v.left, 0)} more to level ${v.l + 1}.</p><button class="btn" data-act="quit">Continue</button>`;
}
const buzz = () => { try { if (window.Native) Native.haptic?.(); else navigator.vibrate?.(12); } catch {} };
// Ein neuer Rang wird einmal gefeiert, beim ersten Mal nur gemerkt
function neuerRang() {
  const r = rang(), was = S.items.get(PLAY)?.rg; if (was != null && r.i + 1 <= was) return; if (was == null && r.i < 0) return put(PLAY, { k: 'game', rg: 0 });
  put(PLAY, { k: 'game', rg: r.i + 1 }); if (was == null || r.i < 0) return;
  buzz(); openStage("New rank"); $('#stage').classList.add('party');
  $('#play').innerHTML = `${rangBild(r.i, 'gross')}<h1>${r.n}</h1><p class="lead">On ${r.g} of the last 30 days you got at least 80% done.${r.next ? ` ${r.left} more to ${r.next}.` : ''}</p><button class="btn" data-act="quit">Continue</button>`;
}

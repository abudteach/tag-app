// Erzeugt aus ../uebersicht.js. Nicht von Hand ändern, sondern i18n/build.mjs laufen lassen
/* Übersicht: ein Blick auf alles, was zusammengekommen ist.
   Jeder Bereich hat eine Karte und dahinter eine eigene Seite. Gerechnet wird immer aus den Tagen, nichts wird extra gezählt. */
const ZEIT = [[7, "7 days"], [30, "30 days"], [90, "90 days"], [0, "All time"]];
const etwas = x => x.sc > 0 || x.w > 0 || x.sl?.m > 0 || x.soc > 0 || x.fok > 0;
const anfang = () => [...S.days].filter(([, x]) => etwas(x)).map(([d]) => d).sort()[0] || '';
const tageBis = (a, b) => range(b, Math.round((asDate(b) - asDate(a)) / 864e5) + 1);
// Gewählter Zeitraum und der gleich lange davor, aber nur, wenn es den schon ganz gab
function zeitraum() {
  const t = today(), n = U.span, a = anfang() || t, von = n && plus(t, 1 - n) > a ? plus(t, 1 - n) : a, vor = n ? plus(t, 1 - 2 * n) : '';
  return { n, tage: tageBis(von, t), davor: n && vor >= a ? range(plus(t, -n), n) : [] };
}
const zeitWahl = () => `<div class="seg viel">${ZEIT.map(([n, t]) => `<button data-act="span" data-n="${n}" aria-pressed="${n === U.span}">${t}</button>`).join('')}</div>`;
// Tage zu höchstens max Säulen bündeln, die letzte endet heute. Jede Säule ist der Schnitt pro Tag.
const eimer = (l, max) => { const g = Math.ceil(l.length / max) || 1, o = []; for (let i = l.length; i > 0; i -= g) o.unshift(l.slice(Math.max(0, i - g), i)); return o; };
const schnitt = (l, f) => l.reduce((s, d) => s + (+f(day(d)) || 0), 0) / (l.length || 1);
const zaehle = o => Object.values(o || {}).filter(Boolean).length, saetze = x => Object.values(x.gym || {}).reduce((n, s) => n + (s?.length || 0), 0);
const mitWert = (l, f) => l.filter(d => f(day(d)) > 0), mittel = (l, f) => { const m = mitWert(l, f); return m.length ? m.reduce((s, d) => s + f(day(d)), 0) / m.length : 0; };
const kurzH = m => hm(Math.round(m)).replace(' min', '');

/* Alle Bereiche: f liefert den Wert eines Tages. zeig(tage) gibt Zahl und Wort für die Karte. */
function bereiche() {
  const l = [], add = o => l.push(o), summe_ = f => t => t.reduce((s, d) => s + (+f(day(d)) || 0), 0);
  const td = x => zaehle(x.done); add({ id: 'todos', i: 'heute', n: 'To-dos', f: td, zeig: t => [nf(summe_(td)(t), 0), "ticked off"] });
  add({ id: 'gym', i: 'gym', n: 'Gym', f: saetze, wort: "sets", zeig: t => { const n = mitWert(t, saetze).length; return [n, n === 1 ? "workout" : "workouts"]; } });
  const lt = {}, lek = t => t.reduce((s, d) => s + (lt[d] || 0), 0); for (const d of allLessons()) lt[d] = (lt[d] || 0) + 1;
  const sprachen = (id, n, area) => ({ id, art: 'sprachen', i: 'arabisch', n, area, f: () => 0, je: d => lt[d] || 0, wort: "lessons", zeig: t => { const k = lek(t); return [k, k === 1 ? "Lesson" : "lessons"]; } });
  for (const a of all('area')) {
    const f = x => +x.v?.[a.id] || 0;
    if (a.role === 'arabisch' && allLessons().length && ![...S.days.values()].some(x => f(x) > 0)) add(sprachen(a.id, a.n, a));   // keine Minuten eingetragen: dann zählen die Lektionen
    else if (a.role === 'arabisch') add({ id: a.id, art: 'sprachen', i: 'arabisch', n: a.n, f, wort: a.unit, area: a, zeig: t => [nf(summe_(f)(t), 0), a.unit + (k => (k ? (k === 1 ? " and 1 lesson" : ` and ${k} lessons`) : ''))(lek(t))] });
    else if (a.role === 'schritte') add({ id: a.id, i: 'schritte', n: a.n, f, wort: a.unit, area: a, schnitt: true, zeig: t => [nf(mittel(t, f), 0), "a day on average"] });
    else add({ id: a.id, art: a.role === 'lesen' ? 'lesen' : '', i: iconOf(a), n: a.n, f, wort: a.unit, area: a, zeig: t => [nf(summe_(f)(t), 0), a.unit] });
  }
  if (!role('arabisch') && allLessons().length) add(sprachen('sprachen', "Languages"));
  const dk = x => Object.values(x.g || {}).reduce((s, g) => s + (g?.n || 0), 0); add({ id: 'denken', i: 'denken', n: "Think", f: dk, wort: "games", zeig: t => { const n = summe_(dk)(t); return [n, n === 1 ? "game" : "games"]; } });
  const sl = x => x.sl?.m || 0; add({ id: 'schlaf', i: 'schlaf', n: "Sleep", f: sl, schnitt: true, zeit: true, zeig: t => [kurzH(mittel(t, sl)), "on average"] });
  const fo = x => x.fok || 0; add({ id: 'fokus', i: 'fokus', n: "Focus", f: fo, zeit: true, zeig: t => [kurzH(summe_(fo)(t)), "without distraction"] });
  const pr = x => zaehle(x.pr); add({ id: 'programm', i: 'weg', n: "Programmes", f: pr, wort: "Steps", zeig: t => { const n = summe_(pr)(t); return [n, n === 1 ? "step" : "Steps"]; } });
  const so = x => x.soc || 0; add({ id: 'social', i: 'handy', n: 'Social Media', f: so, wort: "minutes", schnitt: true, minus: true, zeig: t => [nf(mittel(t, so), 0), "minutes a day"] });
  return l;
}
const wertVon = (b, d) => (b.je ? b.je(d) : b.f(day(d)));
const jeDa = b => (b.je ? true : [...S.days.values()].some(x => b.f(x) > 0));
const mini = (b, tage) => { const v = eimer(tage, 10).map(l => l.reduce((s, d) => s + (wertVon(b, d) || 0), 0) / l.length), top = Math.max(...v, .001); return `<span class="mini" aria-hidden="true">${v.map((x, i) => `<i class="${i === v.length - 1 ? 'jz' : ''}" style="height:${Math.max(6, x / top * 100).toFixed(0)}%"></i>`).join('')}</span>`; };
const kachel = (act, i, n, v, u, unten) => `<button class="kachel" ${act}><span class="kopf">${svg(i)}<span>${esc(n)}</span></span><span class="big">${esc(v)}</span><span class="soft small">${esc(u)}</span>${unten}</button>`;

function vVerlauf() {
  const w = ['todos', 'jahr'].includes(U.sicht) ? U.sicht : 'kurz';
  if (!anfang()) return `<h1>Overview</h1><section><h2>Your year</h2><div class="card">${jahr(0, 5, 314, true)}${jahr(6, 11, 314, true)}<p>Each field is a day. As soon as you get something done, the first one lights up.</p><button class="btn" data-act="tab" data-t="heute">Go to today</button></div></section>`;
  return `<h1>Overview</h1><div class="seg">${[['kurz', "Areas"], ['todos', 'To-dos'], ['jahr', "Year"]].map(([k, n]) => `<button data-act="sicht" data-v="${k}" aria-pressed="${w === k}">${n}</button>`).join('')}</div>${w === 'jahr' ? vJahr() : zeitWahl() + (w === 'todos' ? vTodos() : vAlles())}`;
}
// Das Dashboard: Schnitt, Rang, eine Karte je Bereich, die größten Veränderungen
function vAlles() {
  const { n, tage, davor } = zeitraum(), t = today(), ohneHeute = l => (l.length > 1 ? l.filter(d => d < t) : l), avg = l => Math.round(l.reduce((s, d) => s + score(d), 0) / (l.length || 1) * 100), a = avg(ohneHeute(tage)), diff = davor.length ? a - avg(davor) : null;
  const saeulen = eimer(tage, n === 7 ? 7 : n === 30 ? 30 : 26).map(l => l.reduce((s, d) => s + score(d), 0) / l.length), l = all('aim'), pk = l.flatMap(punkte), gw = weights(), gz = gw.filter(x => x.d >= tage[0]);
  const karten = bereiche().filter(b => jeDa(b) || (b.area?.goal > 0)).map(b => { const [v, u] = b.zeig(tage); return kachel(b.id === 'todos' ? 'data-act="sicht" data-v="todos"' : `data-act="bereich" data-id="${esc(b.id)}"`, b.i, b.n, v, u, mini(b, tage)); });
  if (gw.length) karten.push(kachel('data-act="weight"', 'waage', "Weight", kg(gw.at(-1).v), gz.length > 1 ? `${signed(Math.round((gz.at(-1).v - gz[0].v) * 10) / 10)} in this period` : `on ${say(gw.at(-1).d, { day: 'numeric', month: 'short' })}`, spark((gz.length > 1 ? gz : gw.slice(-12)).map(x => x.v), 'acline')));
  if (l.length) { const e = l.filter(x => x.doneOn).length, k = pk.filter(p => p.d).length; karten.push(kachel('data-act="aims"', 'ziel', "Goals", `${e} of ${l.length}`, pk.length ? `${k} of ${pk.length} bullet points` : "reached", `<span class="bar"><i style="width:${(pk.length ? k / pk.length : e / l.length) * 100}%"></i></span>`)); }
  const besser = veraendert(tage, davor);
  return `<div class="cock2"><section><p class="pct">${a}<small>%</small></p><p>${diff == null ? (n && anfang() < tage[0] ? `Your average over the last ${n} days.` : "Your average since you started.") : diff ? `Your average, <span class="up">${Math.abs(diff)} ${Math.abs(diff) === 1 ? "point" : "points"} ${diff > 0 ? "more" : "less"}</span> than in the ${n} days before.` : `Your average, the same as in the ${n} days before.`}</p>
    <div class="bars klein" role="img" aria-label="Daily values in the chosen period">${saeulen.map(v => `<i class="${!v ? 'nil' : v >= HIT ? 'full' : ''}" style="height:${v * 100}%"></i>`).join('')}</div></section>${rangKarte()}</div>
  <div class="dash">${karten.join('')}</div>
  ${besser.length ? `<section><h2>What has improved</h2><div class="list flat">${besser.map(([, x, w]) => `<div class="row"><span class="grow"><span class="t">${esc(x)}</span><span class="s num">${esc(w)}</span></span></div>`).join('')}</div></section>` : ''}
  <button class="btn quiet" data-act="export">Back up data</button>`;
}
function veraendert(tage, davor) {
  const neu = [], ab = davor[0] || tage[0], z = x => nf(x, x >= 100 ? 0 : 1);
  for (const e of aktiv()) { const l = gymLog(e.id).filter(x => x.d >= ab); if (l.length > 1 && topSet(l.at(-1).sets).kg) { const x = topSet(l[0].sets).kg, y = topSet(l.at(-1).sets).kg; if (x && y > x) neu.push([(y - x) / x, e.n, `${nf(x, 2)} to ${nf(y, 2)} kg`]); } }
  if (davor.length) for (const b of bereiche().filter(b => b.area || ['fokus', 'social'].includes(b.id))) { const x = schnitt(davor, b.f), y = schnitt(tage, b.f); if (x && y && z(x) !== z(y) && (y > x) !== !!b.minus) neu.push([Math.abs(y - x) / x, b.n, b.zeit ? `${hm(Math.round(x))} to ${hm(Math.round(y))} a day` : `${z(x)} to ${z(y)} ${b.n === b.wort ? '' : b.wort} a day`.replace('  ', ' ')]); }
  return neu.sort((p, q) => q[0] - p[0]).slice(0, 4);
}

/* Die Seite eines Bereichs */
function sBereich(id) {
  const b = bereiche().find(x => x.id === id); if (!b) return '';
  const { n, tage, davor } = zeitraum(), [v, u] = b.zeig(tage), w = d => wertVon(b, d) || 0, aktivT = tage.filter(d => w(d) > 0), pro = l => (b.schnitt ? mittel(l, b.f) : l.reduce((s, d) => s + w(d), 0) / l.length), x = davor.length ? pro(davor) : 0, y = pro(tage), pz = x ? Math.round((y / x - 1) * 100) : null;
  const gut = pz != null && (pz > 0) !== !!b.minus, best = aktivT.reduce((a, d) => (a && (b.minus ? w(a) <= w(d) : w(a) >= w(d)) ? a : d), ''), fmt = m => (b.zeit ? hm(Math.round(m)) : `${nf(m, m >= 100 ? 0 : 1)} ${b.wort || ''}`.trim());
  const spalten = eimer(tage, tage.length <= 31 ? 31 : 26), h = spalten.map(l => (b.schnitt ? (m => (m.length ? m.reduce((s, d) => s + w(d), 0) / m.length : 0))(l.filter(d => w(d) > 0)) : l.reduce((s, d) => s + w(d), 0) / l.length)), top = Math.max(...h, .001);
  const zeile_ = (a, c) => `<div class="row"><span class="grow">${a}</span><strong class="num">${esc(c)}</strong></div>`;
  return `${shHead(b.n)}${zeitWahl()}<div><p class="riesig num">${esc(v)}</p><p class="soft">${esc(u)}</p></div>${pz == null ? '' : `<p>${pz ? `<span class="${gut ? 'up' : 'down'}">${Math.abs(pz)}% ${pz > 0 ? "more" : "less"}</span> than in the ${n} days before.` : `As much as in the ${n} days before.`}</p>`}
  <div><div class="bars klein" role="img" aria-label="History in the chosen period">${h.map(z => `<i class="${z ? 'full' : 'nil'}" style="height:${z / top * 100}%"></i>`).join('')}</div><div class="ends" style="margin-top:6px"><span>${say(tage[0], { day: 'numeric', month: 'short' })}</span><span>today</span></div></div>
  <div class="list flat">${zeile_(b.schnitt ? "Days with an entry" : "Active days", `${aktivT.length} of ${tage.length}`)}${b.schnitt || b.id === 'gym' ? '' : zeile_("Average per day", fmt(y))}${best ? zeile_(b.minus ? "Lowest day" : "Best day", `${fmt(w(best))}, ${say(best, { day: 'numeric', month: 'short' })}`) : ''}${b.schnitt ? '' : zeile_("Since the start", fmt(tageBis(anfang(), today()).reduce((s, d) => s + w(d), 0)))}</div>${mehrVon(b, tage)}${b.area ? `<button class="btn two-tone" data-act="area" data-id="${esc(b.area.id)}">Change goal and name</button>` : ''}`;
}
// Was es nur in diesem Bereich gibt
function mehrVon(b, tage) {
  if (b.id === 'gym') { const kraft = aktiv().map(e => ({ e, l: gymLog(e.id).filter(x => x.d >= tage[0]) })).filter(x => x.l.length > 1 && topSet(x.l.at(-1).sets).kg), l = U.kraft ? kraft : kraft.slice(0, 6); return l.length ? `<section><h3>Strength</h3><div class="list flat">${l.map(({ e, l }) => `<button class="row" data-act="ex" data-id="${esc(e.id)}"><span class="grow"><span class="t">${esc(e.n)}</span><span class="s num">${nf(topSet(l[0].sets).kg, 2)} to ${nf(topSet(l.at(-1).sets).kg, 2)} kg</span></span>${spark(l.map(v => topSet(v.sets).kg), 'acline')}</button>`).join('')}</div>${kraft.length > 6 ? `<button class="btn quiet" data-act="kraft">${U.kraft ? "Show less" : `All ${kraft.length} exercises`}</button>` : ''}</section>` : ''; }
  if (b.art === 'lesen') { const l = all('book').sort((x, y) => String(y.doneOn || '9').localeCompare(String(x.doneOn || '9'))); return l.length ? `<section><h3>Books</h3><div class="list flat">${l.slice(0, 30).map(x => `<div class="row"><span class="grow"><span class="t">${esc(x.t)}</span><span class="s num">${x.doneOn ? `Finished on ${say(x.doneOn)}` : x.pages ? `Page ${x.at || 0} of ${x.pages}` : `Page ${x.at || 0}`}</span></span></div>`).join('')}</div></section>` : ''; }
  if (b.art === 'sprachen') { const l = Object.keys(SPRACHEN).map(s => [s, Object.keys(kursDone(s)).length, kurs(s).length]).filter(x => x[1]), k = all('card'); return `${l.length ? `<section><h3>Lessons</h3><div class="list flat">${l.map(([s, d, g]) => `<div class="row"><span class="grow"><span class="t">${SPRACHEN[s]}</span><span class="bar" style="margin-top:8px"><i style="width:${d / g * 100}%"></i></span></span><span class="wert num">${d} of ${g}</span></div>`).join('')}</div></section>` : ''}${k.length ? `<p class="soft">${k.length} words learned, ${k.filter(c => c.box >= 4).length} already stick.</p>` : ''}`; }
  if (b.id === 'denken') { const l = GAMES.filter(g => best(g.id)), t = trend(TEST.id); return `${l.length ? `<section><h3>Your levels</h3><div class="list flat">${l.map(g => `<div class="row"><span class="grow"><span class="t">${g.n}</span><span class="bar" style="margin-top:8px"><i style="width:${denkStufe(g.id) * 10}%"></i></span></span><span class="wert num">${denkStufe(g.id)} of 10</span></div>`).join('')}</div></section>` : ''}${t.length ? `<section><h3>Thinking test</h3><p class="soft">Last time ${t.at(-1).v} of 20, on ${say(t.at(-1).d)}</p>${lineChart(t, 'acline', "of 20")}</section>` : ''}`; }
  if (b.id === 'schlaf') { const q = tage.map(d => day(d).sl?.q).filter(Boolean), g = sleepGoal(), ok = tage.filter(d => (day(d).sl?.m || 0) >= g).length; return `<p class="soft">${g ? `You reached your goal of ${hm(g)} on ${ok} of ${mitWert(tage, b.f).length} nights.` : ''}${q.length ? ` Most nights your sleep was ${SQ[Math.round(q.reduce((x, y) => x + y, 0) / q.length) - 1].toLowerCase()}.` : ''}</p>`; }
  if (b.id === 'programm') return `<button class="btn two-tone" data-act="progs">All programmes</button>`;
  return '';
}

/* To-dos: wie oft jedes abgehakt wurde. Ein Tag zählt mit, sobald das To-do auf der Liste stand. Heute zählt erst, wenn es erledigt ist. */
const hakenAn = (d, id) => !!day(d).done?.[id];
const seit = id => [...S.days].filter(([, x]) => x.done?.[id] || x.u?.includes('t:' + id)).map(([d]) => d).sort()[0] || '';
function quote(id, tage, ab = seit(id)) { if (!ab) return { ja: 0, von: 0, ab }; const l = tage.filter(d => d >= ab && (d < today() || hakenAn(d, id))); return { ja: l.filter(d => hakenAn(d, id)).length, von: l.length, ab }; }
function vTodos() {
  const { tage } = zeitraum(), l = all('todo').filter(t => !t.once).map(t => ({ t, q: quote(t.id, tage) })), ja = l.reduce((s, x) => s + x.q.ja, 0), von = l.reduce((s, x) => s + x.q.von, 0), alt = all('weg').map(t => ({ t, q: quote(t.id.slice(4), tage) })).filter(x => x.q.ja), alle = tage.reduce((s, d) => s + zaehle(day(d).done), 0), ein = all('todo').filter(t => t.once && t.doneOn && t.doneOn >= tage[0]);
  const hk = eimer(tage, tage.length <= 31 ? 31 : 26).map(x => x.reduce((s, d) => s + zaehle(day(d).done), 0) / x.length), hm_ = Math.max(...hk, .001);
  const proz = q => (q.von ? Math.round(q.ja / q.von * 100) : 0);
  return `<div class="two"><section><p class="pct">${nf(alle, 0)}</p><p>times ticked off${von ? `, that is <span class="up">${Math.round(ja / von * 100)}%</span> of everything you planned for each day.` : '.'}</p><div class="bars klein" role="img" aria-label="History in the chosen period" style="margin-top:14px">${hk.map(v => `<i class="${v ? 'full' : 'nil'}" style="height:${v / hm_ * 100}%"></i>`).join('')}</div></section>
  <div class="stackv"><section><h2>Your daily to-dos</h2><div class="list flat">${l.sort((a, b) => proz(b.q) - proz(a.q)).map(({ t, q }) => `<button class="row" data-act="todoStat" data-id="${esc(t.id)}"><span class="grow"><span class="t">${esc(t.t)}</span><span class="bar" style="margin:8px 0 5px"><i style="width:${proz(q)}%"></i></span><span class="s num">${q.von ? `${q.ja} of ${q.von} days` : "New, counts from today"}</span></span>${svgNext()}</button>`).join('') || "<p class=\"row soft\">No daily to-dos yet</p>"}</div></section>
  ${ein.length ? `<section><h2>Done once</h2><div class="list flat">${ein.sort((a, b) => (a.doneOn < b.doneOn ? 1 : -1)).slice(0, 20).map(t => `<div class="row"><span class="grow t">${esc(t.t)}</span><span class="wert">${say(t.doneOn, { day: 'numeric', month: 'short' })}</span></div>`).join('')}</div></section>` : ''}
  ${alt.length ? `<section><h2>Earlier to-dos</h2><div class="list flat">${alt.sort((a, b) => b.q.ja - a.q.ja).map(({ t, q }) => `<div class="row"><span class="grow t">${esc(t.t)}</span><span class="wert num">${q.ja} times</span></div>`).join('')}</div></section>` : ''}</div></div>`;
}
// Ein To-do: die letzten 26 Wochen als Felder, Serie und der stärkste Wochentag
function sTodoStat(id) {
  const t = item(id); if (!t) return ''; const h = today(), ab = seit(id), alle = ab ? tageBis(ab, h) : [], q = quote(id, alle, ab); let lauf = 0, best = 0, jetzt = 0;
  for (const d of alle) { lauf = hakenAn(d, id) ? lauf + 1 : d === h ? lauf : 0; best = Math.max(best, lauf); } jetzt = lauf;
  const mo = plus(h, -wday(h) - 25 * 7), p = 354 / 26, r = p * .8, felder = Array.from({ length: 26 * 7 }, (_, i) => { const d = plus(mo, i), c = d > h || !ab || d < ab ? 'x' : hakenAn(d, id) ? 4 : 0; return `<rect class="f${c}${d === h ? " today" : ''}" x="${(Math.floor(i / 7) * p).toFixed(1)}" y="${((i % 7) * p).toFixed(1)}" width="${r.toFixed(1)}" height="${r.toFixed(1)}" rx="${(r * .24).toFixed(1)}"/>`; }).join('');
  const wt = WD.map((_, i) => quote(id, alle.filter(d => wday(d) === i), ab)).map(x => (x.von ? x.ja / x.von : 0)), stark = wt.indexOf(Math.max(...wt));
  return `${shHead(t.t)}<div><p class="riesig num">${q.ja}</p><p class="soft">times ticked off${ab ? `, since ${say(ab, { day: 'numeric', month: 'long' })}` : ''}</p></div>
  <div><svg class="jahr" viewBox="-.8 -.8 355.6 ${(7 * p + 1).toFixed(1)}" role="img" aria-label="done on ${q.ja} of ${q.von} days">${felder}</svg><div class="ends" style="margin-top:8px"><span>${say(mo, { day: 'numeric', month: 'short' })}</span><span>today</span></div></div>
  <div class="tiles"><div class="tile"><span class="n">In a row</span><span class="v">${jetzt}<small>${jetzt === 1 ? "day" : "days"}</small></span></div><div class="tile"><span class="n">Best streak</span><span class="v">${best}<small>${best === 1 ? "day" : "days"}</small></span></div></div>
  ${alle.length >= 21 && q.ja ? `<section><h3>By weekday</h3><div class="wt">${wt.map((v, i) => `<div><i><u class="${i === stark ? 'top' : ''}" style="height:${v * 100}%"></u></i><span>${WD[i]}</span></div>`).join('')}</div><p class="soft small">You are most consistent on ${say(plus('2026-01-05', stark), { weekday: 'long' })}s.</p></section>` : ''}
  <button class="btn two-tone" data-act="todo" data-id="${esc(id)}">Edit to-do</button>`;
}

/* Wochenrückblick: sieben ganze Tage, was gut lief und worauf es nächste Woche ankommt.
   Er kommt von selbst nach je sieben Tagen und lässt sich auf „Heute“ jederzeit öffnen. */
const gestern = () => plus(today(), -1);
function woche(ende = gestern()) {
  const a = anfang(), voll = range(ende, 7), tage = a ? voll.filter(d => d >= a) : [], vor = range(plus(ende, -7), 7), davor = a && a <= vor[0] ? vor : [];
  const avg = l => Math.round(l.reduce((s, d) => s + score(d), 0) / (l.length || 1) * 100), p = avg(tage);
  return { voll, tage, davor, p, diff: davor.length ? p - avg(davor) : null, besser: tage.length > 1 ? veraendert(tage, davor) : [] };
}
// Was an diesen Tagen auf dem Plan stand und wie oft es ganz geschafft wurde
function bilanz(tage) {
  const m = new Map();
  for (const d of tage) { const x = day(d), l = Array.isArray(x.u) ? x.u : defs(d), u = units(d); l.forEach((t, i) => { const [k, a, b] = String(t).split(':'), id = k === 't' || k === 'a' || k === 'p' ? k + ':' + a : k, o = m.get(id) || { k, a, von: 0, ja: 0, aus: [], sum: 0, ziel: 0 }; o.von++; if (u[i]?.p >= 1) o.ja++; else o.aus.push(d); if (k === 'a') { o.sum += val(d, a); o.ziel = +b; } m.set(id, o); }); }
  return [...m.values()].map(o => ({ ...o, n: { t: () => item(o.a)?.t, a: () => item(o.a)?.n, p: () => progOf(o.a)?.t, g: () => 'Gym', s: () => "Sleep", d: () => "Think" }[o.k]?.() || '' })).filter(o => o.n && !(o.k === 'a' && item(o.a)?.k !== 'area'));
}
// Ein Tipp, der zu dem passt, was gefehlt hat
function tipp(o) {
  const t = item(o.a), wochenende = o.aus.length > 1 && o.aus.every(d => wday(d) > 4);
  if (o.k === 't') return wochenende ? "You only missed it on the weekend. Give it a fixed time there, ideally first thing in the morning." : !t.cue ? "Attach it to something you do anyway, such as brushing your teeth. Then add when and where." : !t.mini ? "Set a smallest version that works even on bad days. What matters is not breaking the chain." : !t.top ? "Put it first and get it done before the day gets in the way." : "Cut it in half until you manage seven days in a row. Then build up again.";
  if (o.k === 'a' && o.sum / o.von < o.ziel * .4) return `You averaged ${nf(o.sum / o.von, 0)} of ${nf(o.ziel)}. Lower the goal for a week and raise it again once it sticks.`;
  if (o.k === 'a') return { lesen: "Put the book on your pillow. Ten minutes before you fall asleep are often enough.", arabisch: "Do the lesson first thing in the morning, before your phone distracts you.", schritte: "Go outside for ten minutes after a meal. That’s already about 1,000 steps." }[t.role] || "Set aside the same time for it every day. Things with a fixed place get skipped less often.";
  if (o.k === 'g') return "Pack your bag the night before and treat your workout like an appointment.";
  if (o.k === 's') return "Set an alarm for bedtime and put your phone away from then on.";
  if (o.k === 'd') return "One round takes only a few minutes. Play it while you’re waiting for something anyway.";
  return "Read the step in the morning. That makes it easier to find the right moment during the day.";
}
const zeitVon = l => `${say(l[0], { day: 'numeric', month: 'long' })} to ${say(l.at(-1), { day: 'numeric', month: 'long' })}`;
function sWoche(ende) {
  const w = woche(ende || gestern()), { p, diff } = w, b = bilanz(w.tage), f = anfang();
  const kopf = p >= 100 ? "Yo, you hit 100%!" : p >= 80 ? "Strong, this was your week" : p >= 50 ? "Good week, and there’s more in you" : p > 0 ? "You’ve made a start" : "New week, fresh start";
  const satz = diff >= 3 ? `That’s ${diff} points more than the week before.` : p >= 100 ? "Everything done, every single day. This is how big things get built." : p >= 80 ? "You did almost everything you set out to do. Keep up the pace." : p >= 50 ? "More than half is in place. One small change can turn that into a lot." : p > 0 ? "Plan less for the next few days and see it through every day." : "Pick one single thing and get it done today. That’s all it takes.";
  const gut = [...b.filter(o => o.von > 1 && o.ja === o.von).map(o => [o.n, "Done every time"]), ...w.besser.map(([, n, x]) => [n, x])].filter(([n], i, l) => l.findIndex(y => y[0] === n) === i).slice(0, 4);
  const offen = b.filter(o => o.von > 1 && o.ja / o.von < .75).sort((x, y) => x.ja / x.von - y.ja / y.von || (y.k === 't') - (x.k === 't')).slice(0, 3), act = o => (o.k === 't' ? `data-act="todo" data-id="${esc(o.a)}"` : o.k === 'a' ? `data-act="area" data-id="${esc(o.a)}"` : o.k === 'g' ? 'data-act="split"' : o.k === 's' ? 'data-act="sleep"' : '');
  const reihe = o => { const i = `<span class="grow"><span class="t">${esc(o.n)}</span><span class="s num">${`${o.ja} of ${o.von} days`}</span><span class="tipp">${esc(tipp(o))}</span></span>`; return act(o) ? `<button class="row" ${act(o)}>${i}${svgNext()}</button>` : `<div class="row">${i}</div>`; };
  return `${shHead("Your week in review")}<div class="wr"><p class="pct">${p}<small>%</small></p><p class="big">${kopf}</p><p class="soft">${satz}</p></div>
  <div><div class="wfeld">${w.voll.map(d => `<span class="f${stufe(wert(d, f || today()))}" role="img" aria-label="${esc(say(d, { weekday: 'long' }))}, ${Math.round(score(d) * 100)} percent">${WD[wday(d)]}</span>`).join('')}</div><p class="soft small" style="margin-top:8px">${zeitVon(w.voll)}</p></div>
  ${gut.length ? `<section><h3>What went well</h3><div class="list flat">${gut.map(([n, x]) => `<div class="row"><span class="tick voll">${svg('check')}</span><span class="grow"><span class="t">${esc(n)}</span><span class="s num">${esc(x)}</span></span></div>`).join('')}</div></section>` : ''}
  ${offen.length ? `<section><h3>What to focus on now</h3><div class="list flat">${offen.map(reihe).join('')}</div></section>` : ''}
  <div class="btns"><button class="btn" data-act="close">Keep going</button><button class="btn quiet" data-act="zurUebersicht">See everything in the overview</button></div>`;
}
// Auf „Heute“: der Stand der letzten Tage in einer Karte
function wochenKarte() {
  const w = woche(); if (!w.tage.length) return ''; const { p, diff } = w, b = w.besser[0];
  const s = diff ? `<span class="${diff > 0 ? 'up' : 'down'}">${Math.abs(diff)} ${Math.abs(diff) === 1 ? "point" : "points"} ${diff > 0 ? "more" : "less"}</span> than before` : diff === 0 ? "As strong as before" : "Your average so far";
  return `<button class="card wkarte" data-act="woche"><span class="ring" style="--p:${p}" aria-hidden="true"></span><span class="grow"><span class="t"><strong class="num">${p}%</strong> ${w.tage.length < 7 ? "since you started" : "over the last 7 days"}</span><span class="s">${b ? `<span class="up">Better:</span> ${esc(b[1])}, ${esc(b[2])}` : s}</span></span>${svgNext()}</button>`;
}
// Nach je sieben Tagen einmal zeigen
function wochenFeier() {
  if (S.mode === 'dead' || $('#stage').open || $('#sheet').open || U.tab !== 'heute' || document.activeElement?.matches?.('input,textarea')) return;
  const a = anfang(); if (!a) return; const n = Math.floor((Math.round((asDate(today()) - asDate(a)) / 864e5)) / 7); if (n < 1) return;
  const ende = plus(a, n * 7 - 1), was = S.items.get(PLAY)?.wo; if (was && was >= ende) return;
  put(PLAY, { k: 'game', wo: ende }); buzz(); openSheet('woche', ende);
}

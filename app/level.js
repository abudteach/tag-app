// Tagesfelder, Jahr, Serie, Punkte. Alles wird aus den Tagen berechnet, nichts extra gezählt.
// Ein Tag ist ein Feld. Fünf Stufen, ab 80 % volles Orange. x heißt: noch nicht dran oder vor dem Start.
const stufe = s => (s == null ? 'x' : s <= 0 ? 0 : s < .3 ? 1 : s < .55 ? 2 : s < HIT ? 3 : 4);
const firstDay = () => [...S.days.keys()].filter(d => day(d).sc > 0 || d === today()).sort()[0] || today();
const DAYNO = d => Math.round((asDate(d) - asDate(d.slice(0, 4) + '-01-01')) / 864e5) + 1;
const wert = (d, a) => (d > today() || d < a ? null : score(d));
// Das Jahr als Feld: Spalten sind Wochen, Zeilen Montag bis Sonntag. m1..m2: Monate, labels: Monatsnamen darüber
function jahr(m1 = 0, m2 = 11, w = 354, labels = false) {
  const y = new Date().getFullYear(), a = iso(new Date(y, m1, 1)), b = iso(new Date(y, m2 + 1, 0)), off = wday(a), n = DAYNO(b) - DAYNO(a) + 1, cols = labels ? 27 : Math.ceil((off + n) / 7), p = w / cols, r = p * .8, top = labels ? 20 : 0, f = firstDay(), t = today(); let o = '', d = a;
  for (let i = 0; i < n; i++, d = plus(d, 1)) { const k = i + off, x = Math.floor(k / 7) * p, yy = (k % 7) * p + top; if (labels && d.endsWith('-01')) o += `<text x="${(x + (k % 7 > 3 ? p : 0)).toFixed(1)}" y="12">${say(d, { month: 'short' }).replace('.', '')}</text>`; o += `<rect class="f${stufe(wert(d, f))}${d === t ? ' heute' : ''}" x="${x.toFixed(1)}" y="${yy.toFixed(1)}" width="${r.toFixed(1)}" height="${r.toFixed(1)}" rx="${(r * .24).toFixed(1)}"/>`; }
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
const RAENGE = [['Bronze', 5], ['Silber', 10], ['Gold', 16], ['Platin', 22], ['Diamant', 27]];
function rang() { const g = range(today(), 30).filter(d => score(d) >= HIT).length; let i = -1; RAENGE.forEach(([, ab], k) => { if (g >= ab) i = k; }); const nx = RAENGE[i + 1]; return { i, g, n: i < 0 ? '' : RAENGE[i][0], next: nx?.[0] || '', left: nx ? nx[1] - g : 0, p: nx ? g / nx[1] : 1 }; }
const rangBild = (i, cls = '') => `<svg class="rang r${i} ${cls}" viewBox="0 0 64 64" aria-hidden="true"><rect class="rg" width="64" height="64" rx="16"/>${[0, 1, 2].flatMap(r => [0, 1, 2].map(c => `<rect class="${r === 0 || c === 1 ? 'an_' : 'aus_'}" x="${15 + c * 12}" y="${15 + r * 12}" width="10" height="10" rx="2.6"/>`)).join('')}</svg>`;
const rangSatz = r => (r.next ? `An ${r.g} von 30 Tagen 80${'\u00a0%'} geschafft. Noch ${r.left} bis ${r.next}.` : `An ${r.g} von 30 Tagen 80${'\u00a0%'} geschafft. Mehr geht nicht.`);
const rangKarte = () => { const r = rang(), v = level(); return `<button class="card rangk" data-act="level">${rangBild(r.i)}<span class="grow"><span class="big">${r.n || 'Noch kein Rang'}</span><span class="soft small">${rangSatz(r)}</span><span class="bar" style="margin-top:10px"><i style="width:${r.p * 100}%"></i></span></span><span class="wert">Level ${v.l}</span></button>`; };
const BADGES = () => {
  const s = serie(), days = [...S.days.values()], gym = days.filter(x => Object.values(x.gym || {}).some(v => v?.length)).length, full = [...S.days.keys()].filter(d => score(d) >= .999).length, pages = role('lesen') ? days.reduce((n, x) => n + (+x.v?.[role('lesen').id] || 0), 0) : 0;
  return [['Erste Woche', '7 Tage in Folge', s.best, 7], ['Ein Monat', '30 Tage in Folge', s.best, 30], ['Hundert Tage', '100 Tage in Folge', s.best, 100], ['Voller Tag', 'Ein Tag mit 100 %', full, 1], ['Angekommen', 'Ein großes Ziel erreicht', all('aim').filter(a => a.doneOn).length, 1], ['Zehnmal voll', '10 Tage mit 100 %', full, 10], ['Eisern', '50 Trainings', gym, 50], ['Durchgezogen', 'Ein Programm abgeschlossen', PROGS.filter(p => progDoc(p.id).fin || progSteps(p.id).length >= p.days.length).length, 1], ['Leseratte', '1.000 Seiten gelesen', pages, 1000], ['Im Gespräch', '16 Sprachlektionen', allLessons().length, 16], ['Fließend dabei', 'Ein ganzer Sprachkurs', Object.keys(SPRACHEN).filter(x => Object.keys(kursDone(x)).length >= kurs(x).length).length, 1]];
};
function sLevel() {
  const v = level(), s = serie();
  const r = rang();
  return `${shHead('Rang und Level')}<div class="card" style="justify-items:center;text-align:center">${rangBild(r.i, 'gross')}<div><p class="big">${r.n || 'Noch kein Rang'}</p><p class="soft" style="margin-top:6px">${rangSatz(r)}</p></div><ol class="leiter">${RAENGE.map(([n, ab], i) => `<li class="${i <= r.i ? 'da' : ''}">${rangBild(i)}<span>${n}</span><small class="num">${ab}</small></li>`).join('')}</ol></div><p class="soft small">Dein Rang zeigt, wie zuverlässig du in den letzten 30 Tagen warst. Es zählen Tage, an denen du mindestens 80${'\u00a0%'} geschafft hast. Er kann auch wieder fallen, wenn du nachlässt.</p>
  <div class="card"><div><p class="soft">Level</p><p class="pct" style="margin-top:6px">${v.l}</p></div><span class="bar"><i style="width:${v.p * 100}%"></i></span><p class="soft num">${nf(v.xp, 0)} Punkte. Noch ${nf(v.left, 0)} bis Level ${v.l + 1}.</p></div>
  <div class="tiles"><div class="tile"><span class="n">Serie</span><span class="v">${s.run}<small>${s.run === 1 ? 'Tag' : 'Tage'}</small></span></div><div class="tile"><span class="n">Längste Serie</span><span class="v">${s.best}<small>${s.best === 1 ? 'Tag' : 'Tage'}</small></span></div></div>
  <section><h3>Schontage: ${s.save} von 2</h3><p class="soft">Für jede Woche Serie bekommst du einen Schontag. Setzt du einmal aus, weil du krank oder unterwegs bist, rettet er deine Serie von selbst.</p></section>
  <section><h3>Abzeichen</h3><div class="list">${BADGES().map(([t, w, x, g]) => `<div class="row"><span class="tick ${x >= g ? 'voll' : ''}">${svg('check')}</span><span class="grow"><span class="t">${t}</span><span class="s num">${w}${x >= g ? '' : `, bisher ${nf(Math.min(x, g), 0)}`}</span></span></div>`).join('')}</div></section>
  <section><h3>So bekommst du Punkte</h3><p class="soft">Jeder Tag bringt so viele Punkte, wie du Prozent schaffst. Ab 80 % kommen 25 dazu. Jede neue Sprachlektion bringt 20. Fürs bloße Öffnen gibt es nichts: Die App soll dich weiterbringen, nicht am Handy halten.</p></section>`;
}
// Feiern, wenn ein neues Level erreicht ist. Beim allerersten Mal nur merken.
const PLAY = 'spiel';
function celebrate() {
  if (!S.ready || S.mode === 'dead' || $('#stage').open || $('#sheet').open) return;
  const v = level(), was = S.items.get(PLAY)?.lv; if (was === v.l || was > v.l) return neuerRang();
  put(PLAY, { k: 'game', lv: v.l }); if (was == null) return;
  buzz(); openStage('Neues Level'); $('#stage').classList.add('party');
  $('#play').innerHTML = `${zeichen('an')}<h1>Level ${v.l}</h1><p class="lead">${nf(v.xp, 0)} Punkte aus ${(n => n + (n === 1 ? ' Tag' : ' Tagen'))([...S.days.keys()].filter(d => score(d) > 0).length)}. Bis Level ${v.l + 1} sind es noch ${nf(v.left, 0)}.</p><button class="btn" data-act="quit">Weiter</button>`;
}
const buzz = () => { try { if (window.Native) Native.haptic?.(); else navigator.vibrate?.(12); } catch {} };
// Ein neuer Rang wird einmal gefeiert, beim ersten Mal nur gemerkt
function neuerRang() {
  const r = rang(), was = S.items.get(PLAY)?.rg; if (was != null && r.i + 1 <= was) return; if (was == null && r.i < 0) return put(PLAY, { k: 'game', rg: 0 });
  put(PLAY, { k: 'game', rg: r.i + 1 }); if (was == null || r.i < 0) return;
  buzz(); openStage('Neuer Rang'); $('#stage').classList.add('party');
  $('#play').innerHTML = `${rangBild(r.i, 'gross')}<h1>${r.n}</h1><p class="lead">An ${r.g} der letzten 30 Tage hast du mindestens 80${'\u00a0%'} geschafft.${r.next ? ` Noch ${r.left} bis ${r.next}.` : ''}</p><button class="btn" data-act="quit">Weiter</button>`;
}

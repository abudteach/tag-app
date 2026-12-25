// Sprachkurse: Lektionen, Ton und Übungen. Dahinter: Schlaf
const SOUNDS = [['ḥ', 'ح', 'gehauchtes h tief aus der Kehle, wie beim Anhauchen einer Scheibe'], ['ʿ', 'ع', 'gepresster Kehllaut, den es im Deutschen nicht gibt'], ['kh', 'خ', 'wie ch in „Bach“'], ['gh', 'غ', 'wie ein deutsches Rachen-r'], ['ch', 'چ', 'wie tsch in „Tschüss“, typisch irakisch'], ['g', 'گ', 'wie in „Garten“, oft statt q'], ['q', 'ق', 'wie k, aber ganz hinten im Hals'], ['sh', 'ش', 'wie sch in „Schule“'], ['th', 'ث', 'wie in englisch „think“'], ['dh', 'ذ', 'wie in englisch „this“'], ['r', 'ر', 'mit der Zungenspitze gerollt'], ['ṣ ṭ ḍ', 'ص ط ض', 'wie s, t, d, aber dunkel und kräftig'], ['w', 'و', 'wie in englisch „water“'], ['aa ii uu ee oo', '', 'lang gesprochen']];

/* Sprachen. Item 'sprachen' = {on: gewählte Kürzel, act: die gerade offene}. Jeder Kurs merkt sich seinen Stand in einem eigenen Item */
const SPRACHEN = { ar: 'Arabisch', it: 'Italienisch', es: 'Spanisch', fr: 'Französisch', pt: 'Portugiesisch', en: 'Englisch', de: 'Deutsch' }, ARTEN = { ar: 'Irakische Umgangssprache', pt: 'Wie man es in Portugal spricht', es: 'Wie man es in Spanien spricht' };
const LKEY = 'sprachen', kursId = s => (s === 'ar' ? 'kurs-irakisch' : 'kurs-' + s), kursDone = s => item(kursId(s))?.done || {};
const sprachenAn = () => { const o = item(LKEY)?.on; return (Array.isArray(o) ? o : Object.keys(kursDone('ar')).length || all('card').length || role('arabisch')?.id === 'arabisch' ? o || ['ar'] : []).filter(x => SPRACHEN[x]); };
const sprache = () => { const o = sprachenAn(), a = item(LKEY)?.act; return o.includes(a) ? a : o[0]; };
// Erklärt wird in der Sprache der App. Lernt man genau diese, stehen die Bedeutungen in der anderen
const erklaert = s => (s === LANG ? (LANG === 'de' ? 'en' : 'de') : LANG), nurText = t => t.replace(/\s*\([^)]*\)/g, '').replace(/ ([?!:;])/g, '\u00a0$1');
const KURSE = {};
function kurs(s) {
  if (KURSE[s]) return KURSE[s];
  if (s === 'ar') {
    const en = KURS_AR_EN.split(/^#/m).slice(1).map(x => { const [k, a, b] = x.trim().split('\n'); return { k: k.split(' || '), a: a.split(' / '), b: b.replace(/^> /, '').split(' / ') }; }), g = LANG === 'en';
    return (KURSE.ar = KURS_AR.map(([n, tip, a, b], l) => {
      const it = a.split('\n').map(x => x.split('|')), W = new Map(it.map((x, i) => [x[2], en[l].a[i]])); let k = 0;
      const talk = b.split('\n').map(x => x.split('|')); for (const x of talk) if (!W.has(x[3])) W.set(x[3], en[l].b[k++]);
      const de = x => (g ? W.get(x) : x); return { n: g ? en[l].k[0] : n, tip: g ? en[l].k[1] : tip, items: it.map(([ar, tr, d], i) => ({ id: `irq-${l}-${i}`, ar, tr, de: de(d) })), talk: talk.map(([who, ar, tr, d]) => ({ who, ar, tr, de: de(d) })) };
    }));
  }
  const z = SPALTE[s], g = SPALTE[erklaert(s)], hier = LANG === 'en' ? 1 : 0;
  return (KURSE[s] = GRUND.replace(/^# /, '').split('\n# ').map((b, l) => {
    const [kopf, ...r] = b.split('\n'), zeile = x => { const c = x.split('|'); return { tr: nurText(c[z]), de: c[g] }; }, tip = TIPPS[s][l];
    return { n: kopf.split('|')[hier], tip: tip ? tip.split('|')[hier] : 'Acht neue Ausdrücke und danach ein kurzes Gespräch, in dem du sie wiedererkennst.', items: r.filter(x => !/^[AB]:/.test(x)).map((x, i) => ({ id: `${s}-${l}-${i}`, ...zeile(x) })), talk: r.filter(x => /^[AB]:/.test(x)).map(x => ({ who: x[0], ...zeile(x.slice(2)) })) };
  }));
}
const wortSprache = c => c.l || 'ar';
// Karten aus einer Lektion zeigen ihre Bedeutung immer in der Sprache der App
const karte = c => { if (c.les == null) return c; const x = kurs(wortSprache(c))[c.les]?.items.find(i => i.id === c.id); return x ? { ...c, de: x.de } : c; };
const nextLesson = (s = sprache()) => { if (!s) return -1; const d = kursDone(s); return kurs(s).findIndex((_, n) => !d[n]); };
const allLessons = () => Object.keys(SPRACHEN).flatMap(s => Object.values(kursDone(s)));

const STAGES = [['Grundlagen', 0], ['Alltag', 8], ['Gespräche', 16], ['Fortgeschritten', 24]], stageOf = n => (n >= 24 ? 3 : n >= 16 ? 2 : n >= 8 ? 1 : 0);
// Wie schwer geübt wird: Stufe der Lektion, dazu eins mehr oder weniger nach dem letzten Ergebnis
const hardness = (s, n) => { const l = item(kursId(s))?.last; return Math.max(0, Math.min(3, stageOf(n) + (l == null ? 0 : l >= 90 ? 1 : l < 60 ? -1 : 0))); };

/* Ton: jede Lektion hat eine Datei. CLIPS (Arabisch) und TON (die anderen) sagen, wo ein Wort oder Satz darin liegt */
const glatt = w => w.replace(/[?!.,:;¿¡\u00a0]/g, '');
const stelle = (s, k) => { if (s === 'ar') { const c = CLIPS[k]; return c && ['l' + c[0], c[1], c[2]]; } const T = TON[s]; return T && (T[k] || T[glatt(k).toLowerCase()]); };
const Ton = (() => {
  let ctx, now = []; const bufs = new Map();
  const load = n => { if (!bufs.has(n)) { if (bufs.size > 5) bufs.delete(bufs.keys().next().value); const p = fetch(`audio/${n}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => ctx.decodeAudioData(b)); p.catch(() => bufs.delete(n)); bufs.set(n, p); } return bufs.get(n); };
  const wake = () => { ctx ??= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state !== 'running') ctx.resume(); };
  const stop = () => { now.forEach(x => { try { x.stop(); } catch {} }); now = []; };
  let turn = 0;
  async function play(s, keys, gap = 0) {
    const me = ++turn; stop(); wake();
    try {
      const l = keys.map(k => stelle(s, k)).filter(Boolean), b = await Promise.all(l.map(c => load(c[0]))); if (me !== turn) return;
      let t = ctx.currentTime + .04; l.forEach((c, i) => { const s = ctx.createBufferSource(); s.buffer = b[i]; s.connect(ctx.destination); s.start(t, c[1], c[2]); now.push(s); t += c[2] + gap; });
    } catch { if (me === turn) toast('Der Ton lässt sich gerade nicht laden'); }
  }
  return { say: (s, k) => play(s, [k]), slow: (s, k) => play(s, k.split(' ').map(glatt).filter(Boolean), .28), ready: (s, n) => { try { wake(); load(s === 'ar' ? 'l' + n : s + n); } catch {} }, stop: () => { turn++; stop(); } };
})();
const wordsOf = (s, tr) => tr.split(' ').map(w => `<button class="w" data-l="${s}" data-say="${esc(glatt(w))}">${esc(w)}</button>`).join(' ');
const hear = (s, it) => (stelle(s, it.tr) ? `<div class="btns hear"><button class="btn two-tone" data-l="${s}" data-say="${esc(it.tr)}">Anhören</button>${it.tr.includes(' ') ? `<button class="btn two-tone" data-l="${s}" data-slow="${esc(it.tr)}">Langsam</button>` : ''}</div>` : '');
document.addEventListener('click', e => { const b = e.target.closest('[data-say],[data-slow]'); if (b) b.dataset.say ? Ton.say(b.dataset.l || 'ar', b.dataset.say) : Ton.slow(b.dataset.l || 'ar', b.dataset.slow); });

function lesson(n, l = sprache()) {
  const C = kurs(l), L = C[n]; if (!L) return; const pool = [...L.items, ...shuffle(C.slice(0, n).flatMap(x => x.items))], bare = glatt, ar = l === 'ar', satz = t => t.split(' ').map(bare).filter(Boolean);
  const hard = hardness(l, n); openStage('Lektion ' + (n + 1)); Ton.ready(l, n); const h = $('#play'); let spent = 0, at = Date.now(), tries = 0, right = 0, passed = 0;
  const beat = () => { spent += Math.min(60000, Date.now() - at); at = Date.now(); };   // Pausen zählen höchstens eine Minute
  const book = () => { beat(); const m = Math.round(spent / 60000), a = role('arabisch'); if (m && a && mins(a)) { addVal(a.id, m); return `${m} min bei ${a.n} eingetragen`; } return ''; };
  onLeave = () => { const t = book(); if (t) toast(t); };
  const warm = shuffle(all('card').filter(c => c.les != null && wortSprache(c) === l && (c.due || '') <= today())).slice(0, 6 + hard * 2).map((c, i) => ({ t: hard && i % 2 ? 'hear' : 'de', it: karte(c), warm: true }));
  const half = Math.ceil(L.items.length / 2), block = a => [...a.map(it => ({ t: 'new', it })), ...shuffle(a).map(it => ({ t: 'de', it })), ...shuffle(a).map(it => ({ t: 'ar', it })), ...shuffle(a).slice(0, 1 + hard).map(it => ({ t: 'hear', it }))];
  const words = L.items.filter(it => satz(it.tr).length > 2), q = [...warm, { t: 'tip' }, ...block(L.items.slice(0, half)), ...block(L.items.slice(half)), ...[...words, ...L.talk.filter(x => satz(x.tr).length > 2 && satz(x.tr).length < 7 + hard && !words.some(w => bare(w.tr) === bare(x.tr)))].slice(0, 4 + hard * 2).map(it => ({ t: 'build', it })), { t: 'talk0' }, ...L.talk.map((it, i) => ({ t: 'talk', it, i })), ...shuffle(L.items).map(it => ({ t: 'say', it }))];
  const total = q.length, next = () => { beat(); passed++; show(); };
  const both = (it, hide) => (ar ? `<button class="ar" lang="ar" data-say="${esc(it.tr)}">${esc(it.ar)}</button>${hide ? '<button class="soft trl hid">Lautschrift zeigen</button>' : `<span class="soft trl">${wordsOf(l, it.tr)}</span>`}` : `<span class="fremd" lang="${l}">${wordsOf(l, it.tr)}</span>`);
  const wahl = o => (ar ? `${esc(o.tr)} <span class="ar" lang="ar">${esc(o.ar)}</span>` : `<span lang="${l}">${esc(o.tr)}</span>`);
  const head = (small, body) => `<div class="cardface short"><span class="soft small">${small}</span>${body}</div>`;
  const cont = (label = 'Weiter') => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = label; b.onclick = next; h.append(b); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); };
  function judge(s, ok) {
    if (!s.again) { tries++; if (ok) right++; }
    if (s.warm && !s.again) { const c = item(s.it.id), box = ok ? Math.min(5, (c?.box || 0) + 1) : 0; if (c) put(c.id, { box, due: ok ? plus(today(), BOX[box]) : today() }); }
    if (!ok) q.splice(Math.min(4, q.length), 0, { ...s, again: true });
  }
  function choose(s, top, opts, isOk, label) {
    h.innerHTML = `${top}<div class="opts one">${opts.map((o, i) => `<button data-i="${i}">${label(o)}</button>`).join('')}</div>`; const me = alive, bs = [...h.querySelectorAll('[data-i]')];
    bs.forEach((b, i) => (b.onclick = () => { const ok = isOk(opts[i]); bs.forEach((x, k) => { x.disabled = true; if (isOk(opts[k])) x.classList.add('ok'); }); judge(s, ok); if (s.it.tr) Ton.say(l, s.it.tr); if (s.t === 'hear') h.querySelector('.cardface').innerHTML = both(s.it); if (ok) setTimeout(() => { if (me === alive) next(); }, s.t === 'talk' || s.t === 'hear' ? 1700 : 1100); else { b.classList.add('no'); cont(); } }));
  }
  function show() {
    setBar(Math.max(0, Math.min(1, 1 - q.length / total))); const s = q.shift(); if (!s) return end(); h.scrollTop = 0;
    const it = s.it;
    if (s.t === 'tip') { h.innerHTML = `<h1>${esc(L.n)}</h1><p class="lead">${esc(L.tip)}</p>`; cont('Los geht es'); }
    else if (s.t === 'new') { Ton.say(l, it.tr); h.innerHTML = `<div class="cardface"><span class="soft small">Neu</span>${both(it)}<span class="mid">${esc(it.de)}</span></div>${hear(l, it)}<p class="soft">Hör zu und sprich es zweimal laut nach. Tipp auf ein einzelnes Wort, um nur dieses zu hören.</p>`; cont(); }
    else if (s.t === 'de' || s.t === 'ar' || s.t === 'hear') {
      const other = [], src = s.warm ? shuffle(C.flatMap(x => x.items).filter(x => S.items.has(x.id) || L.items.includes(x))) : pool;
      for (const x of (s.warm ? src : [...shuffle(L.items), ...src])) if (other.length < 3 && x.de !== it.de && bare(x.tr) !== bare(it.tr) && !other.some(o => o.de === x.de || bare(o.tr) === bare(x.tr))) other.push(x);
      if (s.t === 'hear') Ton.say(l, it.tr);
      choose(s, s.t === 'hear' ? head('Hör zu: Was heißt das?', `<button class="play-big" data-l="${l}" data-say="${esc(it.tr)}" aria-label="Noch einmal anhören">${svg('ton')}</button>`) + hear(l, it) : s.t === 'de' ? head(s.warm ? 'Wiederholung: Was heißt das?' : 'Was heißt das?', both(it, hard > 1)) : head('Wie sagst du das?', `<span class="mid">${esc(it.de)}</span>`), shuffle([it, ...other]), o => o.de === it.de, o => (s.t !== 'ar' ? esc(o.de) : wahl(o)));
    }
    else if (s.t === 'talk0') { h.innerHTML = `<h1>Ein Gespräch</h1><p class="lead">Jetzt hörst du die Sätze im Zusammenhang. Finde bei jedem heraus, was gesagt wird.</p>`; cont(); }
    else if (s.t === 'talk') { Ton.say(l, it.tr); const o = shuffle([...new Set(L.talk.map(x => x.de))].filter(d => d !== it.de)).slice(0, 2); choose(s, `<div class="talk">${L.talk.slice(Math.max(0, s.i - 1), s.i + 1).map(x => `<div class="say ${x.who === 'B' ? 'b' : ''} ${x === it ? '' : 'old'}">${both(x)}${x === it ? '' : `<span class="small">${esc(x.de)}</span>`}</div>`).join('')}</div>`, shuffle([it.de, ...o]), d => d === it.de, esc); }
    else if (s.t === 'build') {
      const want = satz(it.tr), extra = hard > 1 ? shuffle([...new Set(pool.flatMap(x => satz(x.tr)))].filter(w => !want.includes(w))).slice(0, hard) : [], tiles = shuffle([...want, ...extra].map((w, i) => ({ w, i }))), got = [];
      const draw = () => {
        h.innerHTML = `${head('Bau den Satz', `<span class="mid">${esc(it.de)}</span>`)}<div class="line">${got.map(t => `<button data-out="${t.i}">${esc(t.w)}</button>`).join('') || '<span class="soft">Tipp die Wörter der Reihe nach an</span>'}</div><div class="line">${tiles.map(t => `<button data-in="${t.i}" ${got.includes(t) ? 'style="visibility:hidden"' : ''}>${esc(t.w)}</button>`).join('')}</div>`;
        h.querySelectorAll('[data-in]').forEach(b => (b.onclick = () => { const x = tiles.find(t => t.i === +b.dataset.in); got.push(x); Ton.say(l, x.w); draw(); if (got.length === want.length) check(); }));
        h.querySelectorAll('[data-out]').forEach(b => (b.onclick = () => { got.splice(got.findIndex(t => t.i === +b.dataset.out), 1); draw(); }));
      };
      const check = () => { const ok = got.map(t => t.w).join(' ') === want.join(' '); judge(s, ok); Ton.say(l, it.tr); h.innerHTML = `${head(ok ? 'Richtig' : 'So ist es richtig', `${both(it)}<span class="mid">${esc(it.de)}</span>`)}${hear(l, it)}`; cont(); };
      draw();
    }
    else {   // laut sagen und selbst bewerten
      h.innerHTML = `<div class="cardface" id="face"><span class="soft small">Sag es laut auf ${SPRACHEN[l]}</span><span class="mid">${esc(it.de)}</span><button class="btn two-tone" id="open">Aufdecken und anhören</button></div><div class="opts" id="rate" style="visibility:hidden"><button data-r="0">Noch einmal</button><button data-r="1">Gewusst</button></div>`;
      $('#open').onclick = () => { Ton.say(l, it.tr); $('#face').innerHTML = `${both(it)}<span class="mid">${esc(it.de)}</span>${hear(l, it)}`; $('#rate').style.visibility = 'visible'; };
      h.querySelectorAll('[data-r]').forEach(b => (b.onclick = () => { if (b.dataset.r === '0') q.splice(Math.min(3, q.length), 0, { ...s, again: true }); next(); }));
    }
  }
  function end() {
    onLeave = null; const t = book(), old = kursDone(l)[n], pc = tries ? Math.round(right / tries * 100) : 100;
    put(kursId(l), { k: 'course', done: { [n]: old || today() }, last: pc });
    L.items.forEach((it, i) => { if (!S.items.has(it.id)) put(it.id, { k: 'card', les: n, ...(ar ? { ar: it.ar } : { l }), tr: it.tr, de: it.de, box: 1, due: plus(today(), 1), ord: 1000 + n * 20 + i }); });
    result(`${pc} <small class="soft" style="font-size:.350em;letter-spacing:0">%</small>`, ['beim ersten Versuch richtig', t, old ? '' : 'Die neuen Wörter kommen morgen zur Wiederholung', pc >= 90 ? 'Stark, die nächste Lektion wird etwas schwerer' : pc < 60 ? 'Die nächste Lektion wird etwas leichter' : ''].filter(Boolean).join('. '), null);
  }
  h.onclick = e => { const b = e.target.closest('.hid'); if (b) { const k = b.previousElementSibling.dataset.say; b.outerHTML = `<span class="soft trl">${wordsOf(l, k)}</span>`; } };
  show();
}
function vKurs(zeit = '') {
  const s = sprache(), an = sprachenAn(); if (!s) return `<section><h2>Sprachen</h2><div class="card"><p>Sieben Sprachen, vom ersten Hallo bis zum echten Gespräch. Etwa zehn Minuten am Tag genügen.</p><button class="btn" data-act="sprachen">Sprache wählen</button></div>${zeit}</section>`;
  const C = kurs(s), n = nextLesson(s), d = Object.keys(kursDone(s)).length, L = C[n];
  return `<section><div class="head"><h2>Sprachen</h2><button class="btn pill" data-act="sprachen">Sprache wählen</button></div>${an.length > 1 ? `<div class="seg viel">${an.map(x => `<button data-act="sprache" data-id="${x}" aria-pressed="${x === s}">${SPRACHEN[x]}</button>`).join('')}</div>` : ''}<div class="card">${L ? `<div><p class="soft small">${an.length > 1 ? '' : SPRACHEN[s] + ', '}${STAGES[stageOf(n)][0]}</p><p class="big">${n + 1}. ${esc(L.n)}</p></div>` : `<p class="big">Alle ${C.length} Lektionen geschafft</p>`}<span class="bar" style="width:100%"><i style="width:${d / C.length * 100}%"></i></span>
  ${L ? `<button class="btn" data-act="lesson" data-n="${n}">Lektion starten</button>` : ''}<div class="btns"><button class="btn two-tone" data-act="lessons">Alle Lektionen</button><button class="btn two-tone" data-act="sounds">Aussprache</button></div></div>${zeit}</section>`;
}
function sSprachen() {
  const an = sprachenAn(), l = Object.keys(SPRACHEN).sort((a, b) => (a === LANG) - (b === LANG));
  return `${shHead('Sprache wählen')}<p class="soft">Du kannst mehrere gleichzeitig lernen. Jede behält ihren eigenen Stand.</p><div class="list flat">${l.map(x => { const d = Object.keys(kursDone(x)).length, C = kurs(x).length; return `<div class="row"><button class="grow inrow" data-act="sprache" data-id="${x}"><span class="grow"><span class="t">${SPRACHEN[x]}</span><span class="s">${d ? `${d} von ${C} Lektionen geschafft` : ARTEN[x] || (x === LANG ? 'Erklärt auf ' + SPRACHEN[erklaert(x)] : C + ' Lektionen')}</span></span></button>${an.includes(x) ? (an.length > 1 ? iconBtn('x', `${SPRACHEN[x]} ausblenden, der Stand bleibt`, `data-act="spracheWeg" data-id="${x}"`) : '<span class="tick voll">' + svg('check') + '</span>') : svgNext()}</div>`; }).join('')}</div>`;
}
function sLaute() {
  const s = sprache(); if (s === 'ar') return `${shHead('Aussprache')}<p class="soft">So liest du die Lautschrift im Kurs. Gelehrt wird die Umgangssprache von Bagdad.</p><div class="list flat">${SOUNDS.map(([l, a, t]) => `<div class="row"><strong style="width:92px;flex:none">${l}</strong><span class="grow">${esc(t)}</span><span class="ar" lang="ar">${a}</span></div>`).join('')}</div><p class="soft small">Die Stimme ist vom Computer erzeugt und liest genau diese Lautschrift. Sie kann einzelne Laute unsauber sprechen, vor allem ch, ee und oo.</p>`;
  return `${shHead('Aussprache')}<p class="soft">Was in ${SPRACHEN[s]} anders klingt, als man es liest.</p><div class="list flat">${LAUTE[s].split('\n').map(x => x.split('|')).map(x => `<div class="row"><strong style="width:104px;flex:none">${esc(LANG === 'en' ? x[0].replace('vor', 'before').replace('nach', 'after').replace('am Ende', 'at the end').replace('unbetontes e', 'unstressed e').replace('Endbuchstaben', 'final letters') : x[0])}</strong><span class="grow">${esc(x[LANG === 'en' ? 2 : 1])}</span></div>`).join('')}</div><p class="soft small">Die Stimme ist vom Computer erzeugt.</p>`;
}

/* ---------- Schlaf: day.sl = {m: Minuten, b, w: Uhrzeit, q: 1..5}, zählt für den Tag, an dem man aufwacht ---------- */
const SLEEP = 'schlaf', SQ = ['Sehr schlecht', 'Schlecht', 'Mittel', 'Gut', 'Sehr gut'];
const hm = m => `${Math.floor(m / 60)} h${m % 60 ? ' ' + m % 60 + ' min' : ''}`;
const clock = t => { const d = new Date(t); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
const sleepGoal = () => S.items.get(SLEEP)?.goal ?? 480;
const span = (b, w) => { const f = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; }; return (f(w) - f(b) + 1440) % 1440; };
function saveSleep(d, sl, woke) { const s = S.items.get(SLEEP) || {}; put(SLEEP, { k: 'sleep', ...(woke ? { at: null } : {}), goal: sleepGoal(), since: s.since && s.since < d ? s.since : d }); log(d, { sl }); }
const nights = r => r.filter(d => day(d).sl?.m).map(d => ({ d, v: day(d).sl.m / 60 }));
function zeileSchlaf(d) {
  const at = S.items.get(SLEEP)?.at, m = day(d).sl?.m || 0, now = d === today(), run = now && at;
  return zeile({ act: 'data-act="sleep"', i: 'schlaf', n: 'Schlaf', v: run ? 'läuft' : m ? hm(m).replace(' min', '') : '', p: m ? m / (sleepGoal() || m) : 0, b: now && (run || !m) ? `<button class="btn pill" data-act="${run ? 'wake' : 'bed'}">${run ? 'Wach' : 'Schlafen'}</button>` : '' });
}
function sSleep() {
  const d = U.day, sl = day(d).sl || {}, r = range(today(), 14), n = nights(r), m = Math.max(sleepGoal() / 60, ...n.map(x => x.v), 1), avg = n.length ? n.reduce((s, x) => s + x.v, 0) / n.length : 0;
  return `${shHead('Schlaf')}<form data-form="sleep"><p class="soft">Nacht auf ${esc(say(d, { weekday: 'long', day: 'numeric', month: 'long' }))}</p><div class="cols"><label>Eingeschlafen<input id="s-b" name="b" type="time" required value="${esc(sl.b || '')}"></label><label>Aufgewacht<input id="s-w" name="w" type="time" required value="${esc(sl.w || '')}"></label></div><label>Wie war der Schlaf?<select id="s-q" name="q"><option value="">Keine Angabe</option>${SQ.map((x, i) => `<option value="${i + 1}" ${sl.q === i + 1 ? 'selected' : ''}>${x}</option>`).join('')}</select></label><button class="btn">Speichern</button></form>
  ${n.length ? `<section><h3>Letzte 14 Nächte</h3><div class="bars" style="height:90px" role="img" aria-label="Schlafdauer der letzten 14 Nächte">${r.map(k => { const v = (day(k).sl?.m || 0) / 60; return `<i class="${v ? '' : 'nil'}" style="height:${v / m * 100}%"></i>`; }).join('')}</div><div class="ends"><span>vor 14 Tagen</span><span>heute</span></div><p>Im Schnitt ${hm(Math.round(avg * 60))}</p></section>` : ''}
  <form data-form="sleepgoal"><label>Dein Ziel in Stunden<input id="s-g" name="g" inputmode="decimal" value="${raw(sleepGoal() / 60)}"></label><button class="btn two-tone">Ziel speichern</button></form>${sl.m ? '<button class="btn bad" data-act="nosleep">Eintrag löschen</button>' : ''}`;
}

// Erzeugt aus ../app.js. Nicht von Hand ändern, sondern i18n/build.mjs laufen lassen
// Ansichten, Dialoge, Bedienung
let onLeave = null;   // läuft, wenn man eine Lektion abbricht
const TABS = [['heute', "Today"], ['gym', 'Gym'], ['lernen', "Learn"], ['denken', "Think"], ['verlauf', "Overview"]];
const U = { tab: 'heute', sicht: 'kurz', day: today(), plan: null, span: 30, sheet: null, vocab: false };
const START = [['كِتَاب', 'kitāb', "book"], ['قَلَم', 'qalam', "pen"], ['بَيْت', 'bayt', "house"], ['بَاب', 'bāb', "door"], ['مَاء', 'māʾ', "water"], ['خُبْز', 'khubz', "bread"], ['يَوْم', 'yawm', "day"], ['لَيْل', 'layl', "night"], ['شَمْس', 'shams', "sun"], ['قَمَر', 'qamar', "moon"], ['سَمَاء', 'samāʾ', "sky"], ['أَرْض', 'arḍ', "earth"], ['نَار', 'nār', "fire"], ['نُور', 'nūr', "light"], ['وَلَد', 'walad', "boy"], ['بِنْت', 'bint', "girl"], ['أَب', 'ab', "father"], ['أُمّ', 'umm', "mother"], ['أَخ', 'akh', "brother"], ['أُخْت', 'ukht', "sister"], ['رَجُل', 'rajul', "man"], ['اِمْرَأَة', 'imraʾa', "woman"], ['صَدِيق', 'ṣadīq', "friend"], ['مَدْرَسَة', 'madrasa', "school"], ['مَدِينَة', 'madīna', "city"], ['طَرِيق', 'ṭarīq', "way"], ['عِلْم', 'ʿilm', "knowledge"], ['قَلْب', 'qalb', "heart"], ['يَد', 'yad', "hand"], ['عَيْن', 'ʿayn', "eye"], ['كَبِير', 'kabīr', "big"], ['صَغِير', 'ṣaghīr', "small"], ['جَدِيد', 'jadīd', "new"], ['جَمِيل', 'jamīl', "beautiful"], ['ذَهَبَ', 'dhahaba', "he went"], ['كَتَبَ', 'kataba', "he wrote"], ['قَرَأَ', 'qaraʾa', "he read"], ['أَكَلَ', 'akala', "he ate"], ['شَرِبَ', 'shariba', "he drank"], ['عَلِمَ', 'ʿalima', "he knew"]];
const BOX = [0, 1, 3, 7, 16, 35];   // Tage bis zur nächsten Abfrage
const mins = a => /^min/i.test(a.unit);
const step = a => (mins(a) ? 5 : a.role === 'schritte' ? 500 : a.goal >= 100 ? 10 : 1);
const val = (d, id) => day(d).v?.[id] || 0;
const nice = d => (d === today() ? "Today" : d === plus(today(), -1) ? "Yesterday" : say(d, { weekday: 'long', day: 'numeric', month: 'long' }));
const addVal = (id, n, d = today()) => log(d, { v: { [id]: Math.max(0, Math.round((val(d, id) + n) * 10) / 10) } });
const role = r => all('area').find(a => a.role === r);

/* ---------- Heute ---------- */
const iconOf = a => (['lesen', 'arabisch', 'schritte'].includes(a.role) ? a.role : 'bereich');
// Was heute außer den To-dos noch zum vollen Tag fehlt, mit Namen
const fehlt = d => { const u = units(d); return defs(d).map((t, i) => { const [k, a] = t.split(':'); return u[i]?.p < 1 ? { g: 'Gym', s: "Sleep", d: "Think" }[k] || (k === 'a' ? item(a)?.n : '') : ''; }).filter(Boolean); };
function vHeute() {
  const d = U.day, us = units(d), ganz = Math.round((d === today() ? scoreNow(d) : us.length ? us.reduce((s, u) => s + u.p, 0) / us.length : 0) * 100), pct = us.some(u => u.p < 1) ? Math.min(99, ganz) : ganz, x = day(d), run = serie(), now = d === today(), start = firstDay(), mon = plus(d, -wday(d));
  const daily = all('todo').filter(t => !t.once).sort((a, b) => !!b.top - !!a.top), once = all('todo').filter(t => t.once && (!t.doneOn || t.doneOn === d)), pr = progRow(d), pa = now && progOn(), left = us.filter(u => u.p < 1).length;
  const todo = daily.filter(t => !x.done?.[t.id]).length + (pa && progAt(pa, d) && !progAt(pa, d).done ? 1 : 0), rest = now ? fehlt(d) : [], gym = gymUnit(d), names = plaene().filter(p => p.d?.includes(wday(d))).map(p => p.n).join(', '), games = Object.values(x.g || {}).some(g => g?.n);
  const word = !daily.length && now ? "Write down your first to-do" : !left ? "All done" : !now ? `${left} left open` : todo ? `${todo} ${todo === 1 ? 'to-do' : 'to-dos'} left` : "Still open: " + rest.slice(0, 2).join(', ') + (rest.length > 2 ? ` and ${rest.length - 2} more` : '');
  return `<header class="cock"><div class="head"><h1>${now ? "Today" : d === plus(today(), -1) ? "Yesterday" : say(d, { weekday: 'long' })}</h1><p class="soft">${esc(say(d, { day: 'numeric', month: 'long' }))}</p>${now ? iconBtn('gear', "Settings", 'data-act="settings"') : "<button class=\"btn pill\" data-act=\"day\" data-d=\"today\">Today</button>"}</div>
    <button class="jetzt" data-act="level" aria-label="${pct} percent done. ${word}. Go to rank and level"><span class="pct">${pct}<small>%</small></span><span><strong>${esc(word)}</strong>${now ? `<span class="soft">${run.run ? `${rang().n ? rang().n + ', ' : ''}${run.run} ${run.run === 1 ? "day" : "days"} in a row` : "Your streak starts today"}</span>` : ''}</span></button>
    <div class="week">${iconBtn('back', "Previous week", `data-act="day" data-d="${plus(d, -7)}"`)}${WD.map((w, i) => { const k = plus(mon, i), s = wert(k, start); return `<button class="f${stufe(s)}" data-act="day" data-d="${k}" aria-pressed="${k === d}" ${k > today() ? 'disabled' : ''} aria-label="${esc(nice(k))}, ${Math.round((s || 0) * 100)} percent">${w}</button>`; }).join('')}</div>${now ? wochenKarte() : ''}</header>
  <div class="two"><div class="stackv">
    <section><div class="head"><h2>To-dos</h2>${daily.length ? iconBtn('edit', "Edit to-dos", 'data-act="editTodos"') : ''}</div>
      <div class="list">${daily.map(t => `<button class="row" data-act="tick" data-id="${esc(t.id)}" aria-pressed="${!!x.done?.[t.id]}"><span class="tick">${svg('check')}</span><span class="grow"><span class="t strike">${esc(t.t)}</span>${todoSub(t, d)}</span></button>`).join('')}${pr}${addRow('todo', 'new-todo', "New to-do", 120)}</div>${daily.length ? '' : "<p class=\"soft small\">It comes back every day until you change it.</p>"}</section>
    ${once.length ? `<section><h2>One-off</h2><div class="list">${onceRows(once)}</div></section>` : ''}
    ${askBackup()}</div><div class="stackv"><section><h2>Areas</h2><div class="list">
      ${plaene().length ? zeile({ act: 'data-act="tab" data-t="gym"', i: 'gym', n: 'Gym' + (names ? ': ' + names : ''), v: gym?.of ? `${gym.n} of ${gym.of}` : gym ? "trained" : '', p: gym?.p || 0 }) : ''}
      ${all('area').map(a => { const v = val(d, a.id); return zeile({ act: `data-act="amount" data-id="${esc(a.id)}"`, i: iconOf(a), n: a.n, v: nf(v) + (a.goal ? " of " + nf(a.goal) : ''), p: a.goal ? v / a.goal : v ? 1 : 0, b: a.role === 'schritte' && window.Native ? (Native.stepState() === 'aus' ? "<button class=\"btn pill\" data-act=\"stepsOn\">Count</button>" : null) : iconBtn('plus', `add ${step(a)} ${a.unit} ${a.n}`, `data-act="plus" data-id="${esc(a.id)}"`, 'add1') }); }).join('')}
      ${zeileSchlaf(d)}
      ${S.items.get(PLAY)?.denk === false ? '' : zeile({ act: 'data-act="tab" data-t="denken"', i: 'denken', n: "Think", v: games ? "done" : '', p: games ? 1 : 0 })}
    </div></section>
    <div class="list">${zeile({ act: 'data-act="kompass"', i: 'idee', n: "Ideas, goals and programmes" })}${zeile({ act: 'data-act="focus"', i: 'fokus', n: getF() ? "Focus running" : "Start focus" })}${zeile({ act: 'data-act="einmal"', i: 'heute', n: "One-off task" })}</div>
  </div></div>`;
}
// Eine Zeile: Symbol, Name, höchstens ein Wert und ein Knopf. Das Symbol füllt sich, wenn das Ziel erreicht ist
const zeile = ({ act, i, n, v = '', p = 0, b }) => `<div class="row zeile"><button class="grow inrow" ${act}>${orb(i, '', p)}<span class="t">${esc(n)}</span><span class="wert num">${esc(v)}</span></button>${b === null ? '' : b || svgNext()}</div>`;
const onceRows = l => l.map(t => `<div class="row"><button class="grow inrow" data-act="once" data-id="${esc(t.id)}" aria-pressed="${!!t.doneOn}"><span class="tick">${svg('check')}</span><span class="t grow strike">${esc(t.t)}</span></button>${iconBtn('x', `Delete ${t.t}`, `data-act="del" data-id="${esc(t.id)}"`)}</div>`).join('');
// Eingabe als letzte Zeile einer Liste
const addRow = (form, id, ph, max, ziel = '') => `<form class="addrow" data-form="${form}" data-id="${esc(ziel)}"><button aria-label="Add">${svg('plus')}</button><input id="${id}" name="t" placeholder="${ph}" aria-label="${ph}" maxlength="${max}" ${form === 'ex' ? 'list="uebungen"' : ''} autocomplete="off" enterkeyhint="done"></form>`;
// Zusatz unter einem To-do: zuerst, wann und wo, und nach einem ausgelassenen Tag die kleinste Version
function todoSub(t, d) {
  const y = plus(d, -1), miss = d === today() && !day(d).done?.[t.id] && Array.isArray(day(y).u) && day(y).u.includes('t:' + t.id) && !day(y).done?.[t.id];
  const l = [t.top ? "First" : '', t.cue, miss ? "Skipped yesterday" + (t.mini ? ", today this is enough: " + t.mini : '') : ''].filter(Boolean); return l.length ? `<span class="s">${esc(l.join('. '))}</span>` : '';
}
const svgNext = () => `<span class="icon" style="width:24px" aria-hidden="true">${svg('next')}</span>`;

/* ---------- Gym ---------- */
const isMin = e => e?.u === 'min';
const setTxt = (s, e) => (isMin(e) ? nf(s.r) + '\u00a0min' : (s.kg ? nf(s.kg, 2) + '\u00a0kg × ' : '') + s.r);
const setsTxt = (ss, e) => { const a = ss[0], same = ss.every(s => s.kg === a.kg && s.r === a.r); return same ? (isMin(e) ? (ss.length > 1 ? ss.length + ' × ' : '') + nf(a.r) + '\u00a0min' : `${ss.length} × ${a.r}${a.kg ? ' × ' + nf(a.kg, 2) + '\u00a0kg' : ''}`) : ss.map(s => setTxt(s, e)).join(', '); };
const goalSets = e => (e.z ? Array.from({ length: e.z.s || 1 }, () => ({ kg: e.z.kg || 0, r: e.z.r })) : []);
const lastOn = p => Math.max(0, ...exOf(p.id).map(e => gymLog(e.id).at(-1)).filter(Boolean).map(l => asDate(l.d).getTime()));
function planNow() {   // gewählt, sonst heute dran, sonst am längsten her
  const l = plaene(); return l.find(p => p.id === U.plan) || l.find(p => trainedOn(p, today())) || l.find(p => p.d?.includes(wday(today()))) || [...l].sort((a, b) => lastOn(a) - lastOn(b))[0];
}
function vGym() {
  const t = today(), plans = plaene(), p = planNow(), list = p ? exOf(p.id) : [], loose = exOf(''), last = p && lastOn(p);
  const row = e => { const l = gymLog(e.id), now = day(t).gym?.[e.id], prev = l.at(-1), info = now?.length ? setsTxt(now, e) : prev ? setsTxt(prev.sets, e) : e.z ? setsTxt(goalSets(e), e) : "No set yet";
    return `<div class="row split"><button class="hit" data-act="quick" data-id="${esc(e.id)}" aria-pressed="${!!now?.length}" aria-label="${esc(e.n)}: ${now?.length ? "done, remove entry" : "enter same as last time"}"><span class="tick">${svg('check')}</span></button><button class="grow inrow" data-act="ex" data-id="${esc(e.id)}"><span class="grow"><span class="t">${esc(e.n)}</span><span class="s num">${esc(info)}${e.opt ? ', optional' : ''}</span></span>${svgNext()}</button></div>`; };
  const n = list.filter(e => day(t).gym?.[e.id]?.length).length;
  if (!plans.length) return `<h1>Gym</h1><section><h2>How do you train?</h2><p class="soft">Take a template or build your own split. Both can be changed completely later.</p>${einKnopf()}${splitListe()}</section>${fruehere()}${loose.length ? `<section><h2>No day</h2><div class="list">${loose.map(row).join('')}</div></section>` : ''}<section><h2>Body weight</h2>${weightCard()}</section>`;
  return `<div class="head"><h1>Gym</h1><button class="btn pill" data-act="split">Edit plan</button></div>${plans.length > 1 ? `<div class="seg ${plans.length > 3 ? 'viel' : ''}">${plans.map(x => `<button data-act="plan" data-id="${esc(x.id)}" aria-pressed="${x.id === p.id}">${esc(x.n)}</button>`).join('')}</div>` : ''}
  <div class="two"><section><p class="soft">${n ? `${n} of ${list.length} exercises today` : last ? "Last on " + say(iso(new Date(last))) : "Not trained yet"}</p>
    <div class="list">${list.map(row).join('')}${addRow('ex', 'new-ex', "Add exercise", 80, p.id)}</div>${list.length ? '' : "<p class=\"soft small\">For example “Bench press 3x6x100kg”.</p>"}
    ${loose.length ? `<h3>No day</h3><div class="list">${loose.map(row).join('')}</div>` : ''}</section>
  <section><h2>Body weight</h2>${weightCard()}</section></div>`;
}
/* Splits: eine Einheit ist ein Dokument 'plan'. arch: Zeitpunkt, seit dem sie zu den früheren Plänen gehört */
const VORLAGEN = [
  ["Full body", "1 day", { 'Full body': "Squat 3x8|Bench press 3x8|Cable row 3x10|Shoulder press 3x10|Leg curl 3x12|Plank" }],
  ["Upper body and legs", "2-day split", { 'Upper body': "Bench press 3x8|Pull-ups 3x8|Shoulder press 3x10|Cable row 3x10|Lateral raise 3x15|Biceps curl 3x12|Cable triceps pushdown 3x12", 'Legs': "Squat 4x8|Romanian deadlift 3x10|Leg press 3x10|Leg curl 3x12|Calf raise 4x15|Plank" }],
  ["Push, pull, legs", "3-day split", { 'Push': "Bench press 4x8|Incline dumbbell press 3x10|Shoulder press 3x10|Lateral raise 4x15|Cable triceps pushdown 3x12", 'Pull': "Pull-ups 4x8|Cable row 3x10|Lat pulldown 3x10|Reverse fly 3x15|Biceps curl 3x12|Hammer curl 3x12", 'Legs': "Squat 4x8|Romanian deadlift 3x10|Leg press 3x10|Leg curl 3x12|Calf raise 4x15" }],
  ["Chest and triceps, back and biceps, legs and shoulders", "3-day split", { "Chest and triceps": "Bench press 4x8|Incline dumbbell press 3x10|Chest fly 3x12|Dips 3x10|Cable triceps pushdown 3x12", "Back and biceps": "Pull-ups 4x8|Cable row 3x10|Lat pulldown 3x10|Biceps curl 3x12|Hammer curl 3x12", "Legs and shoulders": "Squat 4x8|Leg press 3x10|Leg curl 3x12|Shoulder press 3x10|Lateral raise 4x15|Calf raise 4x15" }],
  ["Alternating upper and lower body", "4-day split", { "Upper body A": "Bench press 4x6|Cable row 4x8|Shoulder press 3x8|Lat pulldown 3x10|Biceps curl 3x10|Cable triceps pushdown 3x10", "Lower body A": "Squat 4x6|Romanian deadlift 3x8|Leg press 3x10|Calf raise 4x12|Plank", "Upper body B": "Incline dumbbell press 4x10|Pull-ups 4x8|Lateral raise 4x15|Chest fly 3x12|Hammer curl 3x12|Dips 3x10", "Lower body B": "Deadlift 3x5|Bulgarian split squat 3x10|Leg curl 3x12|Leg extension 3x15|Calf raise 4x15" }],
  ["Chest, back, legs, shoulders and arms", "4-day split", { 'Chest': "Bench press 4x8|Incline dumbbell press 3x10|Chest fly 3x12|Dips 3x10", 'Back': "Pull-ups 4x8|Cable row 4x10|Lat pulldown 3x10|Reverse fly 3x15", 'Legs': "Squat 4x8|Leg press 3x10|Romanian deadlift 3x10|Leg curl 3x12|Calf raise 4x15", "Shoulders and arms": "Shoulder press 4x8|Lateral raise 4x15|Biceps curl 3x12|Cable triceps pushdown 3x12|Hammer curl 3x12" }],
  ["Each muscle group on its own", "5-day split", { 'Chest': "Bench press 4x8|Incline dumbbell press 3x10|Chest fly 3x12|Dips 3x10", 'Back': "Pull-ups 4x8|Cable row 4x10|Lat pulldown 3x10|Back extension 3x12", 'Legs': "Squat 4x8|Leg press 3x10|Leg curl 3x12|Leg extension 3x15|Calf raise 4x15", 'Shoulders': "Shoulder press 4x8|Lateral raise 4x15|Reverse fly 3x15|Upright row 3x12", 'Arms': "Biceps curl 4x10|Cable triceps pushdown 4x10|Hammer curl 3x12|Overhead triceps extension 3x12" }]
];
const UEBUNGEN = [...new Set([...VORLAGEN.flatMap(v => Object.values(v[2]).flatMap(u => u.split('|').map(e => readEx(e).n))), "Hip adduction", "Hip abduction", "Lunges", "Dumbbell bench press", "Crunches", "Leg raise", "Chest press", 'Cable Crunch', "Face pulls", "Front raise", "Front squat", "Hack squat", 'Hip Thrust', "Dumbbell row", "Barbell row", "Push-ups", "Rowing machine", 'Russian Twist', "Dumbbell shoulder press", 'Shrugs', "Skull crushers", "T-bar row", "Treadmill", "Bike"])].sort((a, b) => a.localeCompare(b, 'de'));
const splitListe = () => `<div class="list flat">${VORLAGEN.map(([n, w], i) => `<button class="row" data-act="vorlage" data-id="${i}"><span class="grow"><span class="t">${w}</span><span class="s">${esc(n)}</span></span>${svgNext()}</button>`).join('')}</div><h3>Your own split</h3><div class="zahlen5">${[1, 2, 3, 4, 5, 6].map(n => `<button data-act="eigen" data-n="${n}" aria-label="${n} ${n === 1 ? "day" : "days"}">${n}</button>`).join('')}</div><p class="soft small">Tap the number of training days. You set names, weekdays and exercises afterwards.</p>`;
const tageTxt = p => (p.d?.length ? p.d.map(i => WD[i]).join(', ') : "no fixed days");
function fruehere() {
  const g = new Map(); all('plan').filter(p => p.arch).sort((a, b) => b.arch - a.arch).forEach(p => g.set(p.arch, [...(g.get(p.arch) || []), p]));
  return g.size ? `<section><h3>Earlier plans</h3><div class="list flat">${[...g].map(([k, l]) => `<div class="row"><span class="grow"><span class="t">${esc(l.map(p => p.n).join(', '))}</span><span class="s">until ${say(iso(new Date(k)))}</span></span><button class="btn pill" data-act="planZurueck" data-k="${k}">${l[0].solo ? "Bring back" : "Use"}</button>${iconBtn('x', `Delete ${l[0].n} permanently`, `data-act="planWeg" data-k="${k}"`)}</div>`).join('')}</div></section>` : '';
}
function sSplit() {
  const l = plaene();
  return `${shHead("Your plan")}${l.length ? "<p class=\"soft\">Tap a day to change its name, weekdays and exercises.</p>" : ''}<div class="list">${l.map((p, i) => `<div class="row"><button class="grow" style="text-align:start" data-act="editPlan" data-id="${esc(p.id)}"><span class="t">${esc(p.n)}</span><span class="s">${exOf(p.id).length} exercises, ${tageTxt(p)}</span></button>${iconBtn('back', `Move ${p.n} up`, `data-act="up" data-id="${esc(p.id)}" style="transform:rotate(90deg);${i ? '' : 'visibility:hidden'}"`)}</div>`).join('')}${addRow('einheit', 'new-unit', "Add a day", 40)}</div>
  <button class="btn two-tone" data-act="vorlagen">Choose another split</button>${einKnopf()}
  ${fruehere()}`;
}
function sVorlage(i) {
  const v = VORLAGEN[+i]; if (!v) return '';
  return `${shHead(v[1])}${Object.entries(v[2]).map(([n, u]) => `<section><h3>${esc(n)}</h3><p class="soft">${esc(u.split('|').map(e => readEx(e).n).join(', '))}</p></section>`).join('')}<button class="btn" data-act="nimmVorlage" data-id="${+i}">Use this</button><p class="soft small">You can change everything afterwards. ${plaene().length ? "Your current plan moves to the earlier plans and can be brought back. Weights and history of exercises with the same name continue." : "You enter weights while training."}</p><button class="btn quiet" data-act="vorlagen">All splits</button>`;
}
const archivieren = () => { const t = Date.now(); plaene().forEach(p => put(p.id, { arch: t })); };
// Neue Einheiten anlegen: {Name: 'Übung 3x8|…'}. Gleichnamige Übungen übernehmen Gewicht und Verlauf
function neuerSplit(u) {
  const t = Date.now(), alt = all('ex').map(e => ({ e, l: gymLog(e.id) })).filter(x => x.l.length).sort((a, b) => (a.l.at(-1).d < b.l.at(-1).d ? 1 : -1)), eins = n => n.toLowerCase().replace(/[^a-zäöüß]/g, ''); let k = 0;
  Store.batch(() => { archivieren(); Object.entries(u).forEach(([n, l], i) => { const pid = make('plan', { n, d: [], ord: t + i }); if (!i) U.plan = pid; l.split('|').filter(Boolean).forEach(x => { const e = readEx(x), w = alt.find(a => eins(a.e.n) === eins(e.n)), min = e.n === 'Plank'; make('ex', { n: e.n, plan: pid, ord: t + k++, u: min ? 'min' : '', z: min ? { s: 3, r: 1, kg: 0 } : { ...(e.z || { s: 3, r: 10 }), kg: w ? topSet(w.l.at(-1).sets).kg || 0 : 0 }, ...(w ? { von: w.e.id } : {}) }); }); }); });
}
function sEx(id) {
  const e = item(id); if (!e) return closeSheet();
  const t = today(), sets = day(t).gym?.[id] || [], l = gymLog(id), prev = l.filter(x => x.d !== t).at(-1), base = prev?.sets || goalSets(e), next = base[sets.length] || sets.at(-1) || base[0] || { kg: '', r: '' }, min = isMin(e), last = next.kg || sets.at(-1)?.kg || '';   // Plan ohne Gewicht: das vom letzten Satz vorschlagen
  const top = l.length ? l.reduce((a, b) => (oneRep(b.sets) > oneRep(a.sets) ? b : a)) : null, kg = l.some(x => topSet(x.sets).kg), pts = l.map(x => ({ d: x.d, v: kg ? topSet(x.sets).kg : topSet(x.sets).r }));
  return `${shHead(e.n)}<p class="soft">${[e.z ? 'Plan: ' + esc(setsTxt(goalSets(e), e)) : '', prev ? `Last on ${say(prev.d)}: ${esc(setsTxt(prev.sets, e))}` : '', esc(String(e.note || '').replace(/\s*\/\/\s*/g, ' ').trim())].filter(Boolean).join('<br>')}</p>
  ${sets.length ? `<div class="list flat">${sets.map((s, i) => `<div class="row"><span class="grow num">Set ${i + 1}</span><strong class="num">${esc(setTxt(s, e))}</strong>${iconBtn('x', `Delete set ${i + 1}`, `data-act="delset" data-id="${esc(id)}" data-i="${i}"`)}</div>`).join('')}</div>` : base.length ? `<button class="btn" data-act="quick" data-id="${esc(id)}">Enter ${esc(setsTxt(base, e))}</button>` : ''}
  <form data-form="set" data-id="${esc(id)}"><div class="${min ? '' : 'cols'}">${min ? '' : `<label>Weight in kg<input id="set-kg" name="kg" inputmode="decimal" value="${last === '' ? '' : raw(last)}" placeholder="0" autocomplete="off"></label>`}<label>${min ? "minutes" : "Repetitions"}<input id="set-r" name="r" inputmode="decimal" value="${next.r === '' ? '' : raw(next.r)}" autocomplete="off"></label></div><button class="btn two-tone">Save set ${sets.length + 1} on its own</button></form>
  ${pts.length > 1 ? `<section><h3>${kg ? "Heaviest set" : min ? "Longest time" : "Most repetitions"}</h3>${lineChart(pts.slice(-60), 'acline', kg ? 'kg' : min ? 'min' : "reps")}</section>` : ''}
  ${top && kg ? `<div class="card cols"><div><p class="soft small">Best estimated max</p><p class="big num">${nf(oneRep(top.sets), 1)} kg</p></div><div><p class="soft small">Reached on</p><p class="big">${say(top.d, { day: 'numeric', month: 'short' })}</p></div></div><p class="soft small">Estimate for a single repetition using the Epley formula.</p>` : ''}
  <button class="btn two-tone" data-act="editEx" data-id="${esc(id)}">Edit exercise</button>`;
}
// „3x6x135kg Latzug“ oder „Latzug 3x6x135 kg“ oder „Dips 3x8“
function readEx(text) {
  const m = text.match(/(\d+)\s*[x×*]\s*(\d+)(?:\s*[x×*]\s*(\d+(?:[.,]\d+)?)\s*(?:kg)?)?/i), n = (m ? text.replace(m[0], ' ') : text).replace(/\s+/g, ' ').replace(/^[\s–-]+|[\s–-]+$/g, '');
  return { n: n || text, ...(m ? { z: { s: Math.min(20, +m[1]) || 1, r: +m[2] || 1, kg: m[3] ? toNum(m[3]) : 0 } } : {}) };
}

/* ---------- Lernen ---------- */
const dueCards = () => all('card').filter(c => (c.due || '') <= today());
function vLernen() {
  const t = today(), lese = role('lesen'), arab = role('arabisch'), books = all('book').filter(b => !b.doneOn && !b.pdf), read = all('book').filter(b => b.doneOn), cards = all('card'), due = dueCards(), other = all('area').filter(a => !['lesen', 'arabisch', 'schritte'].includes(a.role));
  const quick = a => `<div class="head"><p><span class="big num">${nf(val(t, a.id))}</span> <span class="soft">${a.goal ? "of " + nf(a.goal) + ' ' : ''}${esc(a.unit)} today</span></p>${iconBtn('plus', `add ${step(a)} ${a.unit}`, `data-act="plus" data-id="${esc(a.id)}" `, 'plus')}</div>`;
  const links = lese || other.length;
  return `<h1>Learn</h1><div class="${links ? 'two' : 'stackv'}">
  ${links ? `<div class="stackv">${regalKarte()}${lese ? `<section><h2>${esc(lese.n)}</h2><div class="card">${quick(lese)}</div>
    ${books.map(b => `<button class="card" style="text-align:start" data-act="book" data-id="${esc(b.id)}"><span class="head"><h3>${esc(b.t)}</h3><span class="soft num" style="flex:none">${b.pages ? Math.round((b.at || 0) / b.pages * 100) + '%' : "Page " + (b.at || 0)}</span></span>${b.pages ? `<span class="bar" style="width:100%"><i style="width:${Math.min(100, (b.at || 0) / b.pages * 100)}%"></i></span><span class="soft small num">Page ${nf(b.at || 0)} of ${nf(b.pages)}</span>` : ''}</button>`).join('')}
    <button class="btn ${mitLeser() ? 'quiet' : 'two-tone'}" data-act="newbook">Add a printed book</button>${read.length ? `<p class="soft small">Read: ${read.map(b => esc(b.t)).join(', ')}</p>` : ''}</section>` : ''}
  ${other.map(a => `<section><h2>${esc(a.n)}</h2><div class="card">${quick(a)}</div></section>`).join('')}</div>` : ''}
  <div class="stackv">${vKurs(arab ? `<div class="card">${quick(arab)}</div>` : '')}
  <section><div class="head"><h2>Vocabulary</h2>${cards.length ? `<button class="soft" data-act="cards">See all ${cards.length}</button>` : ''}</div>
    <div class="card">${cards.length ? `<p><span class="big num">${due.length}</span> <span class="soft">${due.length === 1 ? "card is" : "cards are"} due today</span></p><p class="soft small num">${cards.filter(c => c.box >= 4).length} of ${cards.length} already stick</p><button class="btn" data-act="learn" ${due.length ? '' : 'disabled'}>${due.length ? "Practise now" : "Done for today"}</button>` : `<p>After every lesson the new words end up here. What you know comes up less often. What you forget comes right back.</p>${sprache() === 'ar' ? "<button class=\"btn two-tone\" data-act=\"starter\">40 words of Standard Arabic</button>" : ''}`}
    <button class="btn two-tone" data-act="newcard">Add your own word</button></div></section></div></div>
  <button class="btn two-tone" data-act="area">Add a learning area</button>`;
}
function learn() {
  let q = shuffle(dueCards()).slice(0, 20).map(karte), n = 0, ok = 0; const total = q.length, t0 = Date.now(); if (!total) return;
  openStage("Vocabulary"); const seen = new Set();
  const end = () => { const m = Math.max(1, Math.min(60, Math.round((Date.now() - t0) / 60000))), a = role('arabisch'), min = a && mins(a); if (n) { if (min) addVal(a.id, m); log(today(), { cards: (day(today()).cards || 0) + n }); } result(`${ok} of ${total}`, `known at the first try${min ? `. ${m} min added to ${a.n}` : ''}`, dueCards().length ? ["Keep practising", learn] : null); };
  const show = () => {
    const c = q.shift(); if (!c) return end(); setBar(seen.size / total); const flip = c.box >= 2 && Math.random() < .5, h = $('#play');
    const l = wortSprache(c), vorn = l === 'ar' ? `<span class="ar" lang="ar">${esc(c.ar)}</span>` : `<span class="fremd" lang="${l}">${esc(c.tr)}</span>`;
    h.innerHTML = `<button class="cardface" id="face">${flip ? `<span class="mid">${esc(c.de)}</span><span class="soft">What is this in ${SPRACHEN[l]}?</span>` : `${vorn}<span class="soft">Tap to reveal</span>`}</button><div class="opts" id="rate" style="visibility:hidden"><button data-r="0">Again</button><button data-r="1">Knew it</button></div>`;
    $('#face').onclick = () => { $('#face').innerHTML = `${vorn}${l === 'ar' && c.tr ? `<span class="soft">${esc(c.tr)}</span>` : ''}<span class="mid">${esc(c.de)}</span>`; $('#rate').style.visibility = 'visible'; if (stelle(l, c.tr)) Ton.say(l, c.tr); };
    h.querySelectorAll('[data-r]').forEach(b => (b.onclick = () => {
      const good = b.dataset.r === '1', first = !seen.has(c.id); n++;
      if (good) { if (first) { ok++; const box = Math.min(5, (c.box || 0) + 1); put(c.id, { box, due: plus(today(), BOX[box]) }); } else put(c.id, { box: 1, due: plus(today(), 1) }); seen.add(c.id); }
      else { if (first) put(c.id, { box: 0, due: today() }); seen.add(c.id); q.splice(Math.min(3, q.length), 0, { ...c, box: 0 }); }
      show();
    }));
  };
  show();
}

/* ---------- Denken ---------- */
const trend = id => [...S.days].filter(([, x]) => x.g?.[id]?.n).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([d, x]) => ({ d, v: x.g[id].b }));
const denkStufe = id => klemm(Math.round(S.items.get(PLAY)?.lvl?.[id] || 5), 1, 10);
function vDenken() {
  const t = trend(TEST.id), last = t.at(-1);
  return `<h1>Think</h1><div class="two"><div class="stackv"><section><h2>Thinking test</h2><div class="card"><p>20 tasks across all areas, up to very hard. 25 minutes.</p>${last ? `<p class="soft">Last time ${last.v} of 20, on ${say(last.d)}</p>` : ''}${t.length > 1 ? lineChart(t, 'acline', "of 20") : ''}<button class="btn" data-act="game" data-id="${TEST.id}">${last ? "New test" : "Start test"}</button></div></section>
  <p class="soft small nurbreit">The test measures you against yourself and does not give an IQ score. Practice makes you better at exactly these tasks.</p></div>
  <div class="stackv">${[...new Set(GAMES.map(g => g.art))].map(a => `<section><h2>${a}</h2><div class="list flat">${GAMES.filter(g => g.art === a).map(g => `<button class="row" data-act="game" data-id="${g.id}"><span class="grow t">${g.n}</span>${best(g.id) ? `<span class="wert">Level ${denkStufe(g.id)}</span>` : ''}${svgNext()}</button>`).join('')}</div></section>`).join('')}</div></div>
  <p class="soft small nurschmal">The test measures you against yourself and does not give an IQ score. Practice makes you better at exactly these tasks.</p>`;
}
const setBar = p => { const b = $('#stage .bar i'); if (b) b.style.width = p * 100 + '%'; };
function openStage(title) { alive++; TOAST.classList.remove('on'); const s = $('#stage'); s.setAttribute('aria-label', title); s.innerHTML = `<div class="top">${iconBtn('x', "End", 'data-act="quit"')}<div class="bar" style="--c:var(--ink)"><i style="width:0"></i></div></div><div class="play" id="play" tabindex="-1"></div>`; if (!s.open) s.showModal(); $('#play').focus({ preventScroll: true }); }
// Hell oder dunkel richtet sich nach dem System, außer man legt es in den Einstellungen fest. Die Leisten des Handys folgen.
const systemDunkel = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : window.Native?.nacht ? Native.nacht() : matchMedia('(prefers-color-scheme:dark)').matches; };
const hell = () => { const l = S.items.get(PLAY)?.farbe; return l === 'hell' || (l !== 'dunkel' && !systemDunkel()); };
const bar = () => { const h = hell() ? 'hell' : 'dunkel'; document.documentElement.dataset.look = h; if (window.Native?.bar) Native.bar(h); };
window.onNacht = bar; matchMedia('(prefers-color-scheme:dark)').addEventListener('change', bar); new MutationObserver(bar).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
function closeStage() { alive++; const f = onLeave; onLeave = null; f?.(); Ton.stop(); $('#stage').close(); $('#stage').classList.remove('party', 'welcome'); $('#stage').innerHTML = ''; placeToast(); render(); }
function game(id, st = denkStufe(id)) {
  const g = gameOf(id), test = g === TEST; if (!g) return; openStage(g.n);
  $('#play').innerHTML = `<h1>${g.n}</h1><p class="lead">${esc(g.how)}</p>${test ? '' : `<div class="stufen"><button data-s="-1" aria-label="Easier" ${st > 1 ? '' : 'disabled'}>−</button><p><strong>Level ${st}</strong><span class="soft">of 10</span></p><button data-s="1" aria-label="Harder" ${st < 10 ? '' : 'disabled'}>+</button></div>`}<button class="btn" id="go">Go</button>`;
  $('#play').querySelectorAll('[data-s]').forEach(b => (b.onclick = () => game(id, st + +b.dataset.s)));
  $('#go').onclick = () => g.run($('#play'), setBar, r => {
    const t = today(), old = day(t).g?.[id] || {}, wert = test ? r.right : (st - 1) * 10 + r.r, zeit = r.sec ? `${mmss(r.sec)} min` : '';
    log(t, { g: { [id]: { b: Math.max(old.b || 0, wert), n: (old.n || 0) + 1, l: wert } } });
    if (test) return result(`${r.right} <small>of 20</small>`, zeit, ["Again", () => game(id)], r.wrong?.length ? r.wrong : null);
    const neu = klemm(r.r >= 8 ? st + 1 : r.r <= 3 ? st - 1 : st, 1, 10); put(PLAY, { k: 'game', lvl: { [id]: neu } });
    result(`${r.r} <small>of 10</small>`, [neu > st ? `Up to level ${neu}` : neu < st ? `Continue at level ${neu}` : r.r >= 8 ? "That was the highest level" : "You move up from 8 points", r.extra, zeit].filter(Boolean).join('. ') + '.', ["Again", () => game(id)]);
  }, st);
}
function result(big, text, again, wrong) {
  alive++; setBar(1);
  $('#play').innerHTML = `<p class="huge">${big}</p><p class="lead">${esc(text)}</p><div class="btns" style="width:100%">${again ? `<button class="btn two-tone" id="again">${again[0]}</button>` : ''}<button class="btn" data-act="quit">Done</button></div>${wrong ? `<div class="rules"><h3>The solutions</h3>${wrong.map(w => `<div class="card">${w.html}<div class="loesung ${w.kind}">${w.opts[w.right]}</div><p class="soft small">${esc(w.rule)}.</p></div>`).join('')}</div>` : ''}`;
  $('#play').style.justifyContent = wrong ? 'flex-start' : ''; if (again) $('#again').onclick = () => { $('#play').style.justifyContent = ''; again[1](); };
}

/* ---------- Fokus ---------- */
const FK = 'fortschritt-fokus';
const getF = () => { try { return JSON.parse(localStorage.getItem(FK)); } catch { return U.focus || null; } };
const setF = f => { U.focus = f; try { f ? localStorage.setItem(FK, JSON.stringify(f)) : localStorage.removeItem(FK); } catch {} };
function focusRun() {
  const f = getF(); if (!f) return; openStage("Focus"); const me = alive;
  $('#play').innerHTML = `<p class="soft">${esc(f.n)}</p><p class="huge" id="left"></p><p class="lead">Put your phone away. The time keeps running even if you close the app.</p><button class="btn two-tone" id="stop">Finish and enter</button>`;
  const fin = () => { const m = Math.min(f.min, Math.floor((Date.now() - f.at) / 60000)), d = iso(new Date(f.at)); setF(null); if (m > 0) { log(d, { fok: (day(d).fok || 0) + m }); if (f.area && item(f.area)) addVal(f.area, m, d); } result(`${m} <small class="soft" style="font-size:.350em">min</small>`, m ? "Focus time entered" : "Under one minute, nothing entered", null); };
  const tick = () => { if (me !== alive) return; const s = f.min * 60 - (Date.now() - f.at) / 1000; if (s <= 0) return fin(); $('#left').textContent = Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); setBar(1 - s / f.min / 60); later(500, tick); };
  $('#stop').onclick = fin; tick();
}

/* ---------- Übersicht: Jahr. Der Rest steht in uebersicht.js ---------- */
const summe = (r, f) => r.reduce((s, d) => s + (f(day(d)) || 0), 0);
// Übungen des jetzigen Plans, jede nur einmal
const aktiv = () => { const n = new Set(); return all('ex').filter(e => !(e.plan && item(e.plan)?.arch) && !n.has(e.n.toLowerCase()) && n.add(e.n.toLowerCase())); };
// Das Jahr: zwei Halbjahre als Feld, Monate im Vergleich und was zusammengekommen ist
function vJahr() {
  const t = today(), y = t.slice(0, 4), f = firstDay() > y + '-01-01' ? firstDay() : y + '-01-01', tage = range(t, DAYNO(t)).filter(d => d >= f), inY = d => String(d || '').startsWith(y);
  const mon = Array.from({ length: 12 }, (_, i) => { const l = tage.filter(d => +d.slice(5, 7) === i + 1); return l.length ? { i, v: l.reduce((n, d) => n + score(d), 0) / l.length } : null; }).filter(Boolean), top = Math.max(...mon.map(m => m.v), .01), les = role('lesen')?.id;
  const zahl = [["Workouts", tage.filter(d => Object.values(day(d).gym || {}).some(v => v?.length)).length], ["Books", all('book').filter(b => inY(b.doneOn)).length], ["Pages", les ? tage.reduce((n, d) => n + val(d, les), 0) : 0], ["Language lessons", allLessons().filter(inY).length]].filter(z => z[1] > 0);
  return `<div class="two"><section><div class="card">${jahr(0, 5, 314, true)}${jahr(6, 11, 314, true)}<p class="soft small">Each field is a day. The stronger the colour, the more you got done.</p></div></section><div class="stackv">
  ${mon.length > 1 ? `<section><h2>Months</h2><div class="monate">${mon.map(m => `<div><span>${say(`${y}-${String(m.i + 1).padStart(2, '0')}-01`, { month: 'long' })}</span><i><u class="${m.v === top ? 'top' : ''}" style="width:${m.v * 100}%"></u></i><b class="num">${m.v === top ? Math.round(m.v * 100) + '%' : ''}</b></div>`).join('')}</div></section>` : ''}
  ${zahl.length ? `<section><h2>This year</h2><div class="list flat">${zahl.map(([n, v]) => `<div class="row"><span class="grow">${n}</span><strong class="num">${nf(v, 0)}</strong></div>`).join('')}</div></section>` : ''}</div></div>`;
}
/* ---------- Dialoge ---------- */
const shHead = t => `<div class="head"><h2>${esc(t)}</h2>${iconBtn('x', "Close", 'data-act="close"')}</div>`;
const SHEETS = {
  ex: sEx,
  editEx: id => { const e = item(id); if (!e) return ''; const z = e.z || {}; return `${shHead("Edit exercise")}<form data-form="editEx" data-id="${esc(id)}"><label>Name<input id="x-n" name="n" required maxlength="80" value="${esc(e.n)}"></label><div class="cols" style="grid-template-columns:repeat(3,minmax(0,1fr))"><label>Sets<input id="x-s" name="s" inputmode="numeric" value="${z.s ?? ''}"></label><label>Reps<input id="x-r" name="r" inputmode="decimal" value="${z.r == null ? '' : raw(z.r)}"></label><label>kg<input id="x-kg" name="kg" inputmode="decimal" value="${z.kg == null ? '' : raw(z.kg)}"></label></div><div class="cols"><label>Counted in<select id="x-u" name="u"><option value="">reps</option><option value="min" ${isMin(e) ? 'selected' : ''}>minutes</option></select></label><label>Required<select id="x-o" name="opt"><option value="">Yes</option><option value="1" ${e.opt ? 'selected' : ''}>No, optional</option></select></label></div><label>Day<select id="x-p" name="plan">${plaene().map(p => `<option value="${esc(p.id)}" ${p.id === e.plan ? 'selected' : ''}>${esc(p.n)}</option>`).join('')}<option value="" ${e.plan ? '' : 'selected'}>No day</option></select></label><label>Note<input id="x-note" name="note" maxlength="120" value="${esc(e.note)}"></label><button class="btn">Save</button></form><button class="btn bad" data-act="del" data-id="${esc(id)}" data-close="1">Delete exercise</button>`; },
  editPlan: id => { const p = item(id); if (!p) return ''; return `${shHead(p.n)}<form class="add" data-form="editPlan" data-id="${esc(id)}"><input id="p-n" name="n" required maxlength="40" aria-label="Name of the day" value="${esc(p.n)}"><button class="btn">Rename</button></form><section><h3>Training days</h3><div class="days">${WD.map((n, i) => `<button data-act="planday" data-id="${esc(id)}" data-w="${i}" aria-pressed="${!!p.d?.includes(i)}">${n}</button>`).join('')}</div><p class="soft small">On these days the workout counts towards your day. Without fixed days it counts as an extra.</p></section><section><h3>Exercises</h3><div class="list">${exOf(id).map((e, i) => `<div class="row"><button class="grow" style="text-align:start" data-act="editEx" data-id="${esc(e.id)}"><span class="t">${esc(e.n)}</span><span class="s num">${esc(e.z ? setsTxt(goalSets(e), e) : "Tap to set up")}</span></button>${iconBtn('back', `Move ${e.n} up`, `data-act="up" data-id="${esc(e.id)}" style="transform:rotate(90deg);${i ? '' : 'visibility:hidden'}"`)}${iconBtn('x', `Delete ${e.n}`, `data-act="del" data-id="${esc(e.id)}"`)}</div>`).join('')}${addRow('ex', 'new-ex2', "Add exercise", 80, id)}</div></section><div class="btns"><button class="btn two-tone" data-act="planKopie" data-id="${esc(id)}">Copy day</button><button class="btn two-tone" data-act="split">Whole plan</button></div><button class="btn bad" data-act="delplan" data-id="${esc(id)}">Remove day</button>`; },
  split: () => sSplit(), vorlagen: () => `${shHead("Choose a split")}${splitListe()}`, vorlage: id => sVorlage(id), kompass: () => sKompass(),
  einmal: () => `${shHead("One-off tasks")}<p class="soft">For everything that only comes up once. Open tasks appear below your to-dos.</p><div class="list">${onceRows(all('todo').filter(t => t.once && (!t.doneOn || t.doneOn === today())))}${addRow('once', 'new-once', "For example: file taxes", 160)}</div><button class="btn" data-act="close">Done</button>`,
  amount: id => { const a = item(id); if (!a) return ''; const d = U.day; return `${shHead(a.n)}<p class="soft">${esc(nice(d))}</p><form data-form="amount" data-id="${esc(id)}"><label>${esc(a.unit)} in total<input id="amt" name="v" inputmode="decimal" value="${raw(val(d, id))}" autocomplete="off"></label><button class="btn">Save</button></form><button class="btn two-tone" data-act="area" data-id="${esc(id)}">Change goal and name</button>`; },
  social: () => `${shHead('Social Media')}<p class="soft">The app can't read other apps. Check your phone's settings under Digital Wellbeing and enter the minutes.</p><form data-form="social"><label>Minutes ${esc(U.day === today() ? "today" : "on " + say(U.day))}<input id="soc" name="v" inputmode="numeric" value="${day(U.day).soc ?? ''}" autocomplete="off"></label><button class="btn">Save</button></form>`,
  area: id => { const a = id ? item(id) : null; return `${shHead(a ? `Edit ${a.n}` : "New area")}<form data-form="area" data-id="${esc(id || '')}"><label>Name<input id="a-n" name="n" required maxlength="40" value="${esc(a?.n)}" placeholder="For example water, writing, stretching"></label><div class="cols"><label>Unit<input id="a-u" name="unit" required maxlength="20" list="ulist" value="${esc(a?.unit ?? "minutes")}"></label><label>Daily goal<input id="a-g" name="goal" inputmode="decimal" value="${a ? raw(a.goal) : ''}" placeholder="0 = no goal"></label></div><datalist id="ulist"><option value="Minuten"><option value="Seiten"><option value="Stunden"><option value="Gläser"><option value="Schritte"></datalist><button class="btn">Save</button></form>${a ? `<button class="btn bad" data-act="del" data-id="${esc(id)}" data-close="1">Delete area</button>` : ''}`; },
  editTodos: () => `${shHead("Daily to-dos")}<p class="soft">They come back every day until you change or delete them. Take three, five or ten, whatever suits you.</p>${all('todo').some(t => !t.once) ? `<div class="list flat">${all('todo').filter(t => !t.once).map((t, i) => `<div class="row"><button class="grow" style="text-align:start" data-act="todo" data-id="${esc(t.id)}"><span class="t">${esc(t.t)}</span><span class="s">${esc([t.top ? "First" : '', t.cue].filter(Boolean).join('. ') || "Tap to edit")}</span></button>${iconBtn('back', `Move ${t.t} up`, `data-act="up" data-id="${esc(t.id)}" style="transform:rotate(90deg);${i ? '' : 'visibility:hidden'}"`)}</div>`).join('')}</div>` : ''}<div class="list">${addRow('todo', 'new-todo2', "New daily to-do", 120)}</div><button class="btn" data-act="close">Done</button>`,
  settings: () => `${shHead("Settings")}<section><h3>Language</h3><div class="seg" role="group" aria-label="App language">${APPSPRACHEN.map(([v, n]) => `<button lang="${v}" data-act="lang" data-v="${v}" aria-pressed="${LANG === v}">${n}</button>`).join('')}</div></section><section><h3>Appearance</h3><div class="seg" role="group" aria-label="Appearance">${[['', 'System'], ['hell', "Light"], ['dunkel', "Dark"]].map(([v, n]) => `<button data-act="look" data-v="${v}" aria-pressed="${(S.items.get(PLAY)?.farbe || '') === v}">${n}</button>`).join('')}</div></section><section><h3>Areas and daily goals</h3><div class="list flat">${all('area').map(a => `<button class="row" data-act="area" data-id="${esc(a.id)}"><span class="grow"><span class="t">${esc(a.n)}</span><span class="s num">${a.goal ? nf(a.goal) + ' ' + esc(a.unit) + " a day" : "No goal"}</span></span>${svgNext()}</button>`).join('') || "<p class=\"row soft\">No areas yet</p>"}</div><button class="btn quiet" data-act="area">Add area</button></section><section><h3>Plans and data</h3><div class="list flat"><button class="row" data-act="editTodos"><span class="grow t">Daily to-dos</span>${svgNext()}</button><button class="row" data-act="split"><span class="grow t">Training plan</span>${svgNext()}</button><button class="row" data-act="progs"><span class="grow t">Programmes</span>${svgNext()}</button>${window.Native?.remind ? `<button class="row" data-act="remind"><span class="grow"><span class="t">Evening reminder</span><span class="s">${!S.items.get(PLAY)?.rem ? "Off" : Native.remindOk?.() === false ? "Notifications are not allowed" : S.items.get(PLAY).rem + " "}</span></span>${svgNext()}</button>` : ''}<button class="row" data-act="export"><span class="grow t">Back up or restore data</span>${svgNext()}</button><button class="row" data-act="privacy"><span class="grow t">Privacy and sources</span>${svgNext()}</button><button class="row opt" data-act="denk" aria-pressed="${S.items.get(PLAY)?.denk !== false}"><span class="grow"><span class="t">Brain games count</span><span class="s">One game a day counts towards your day</span></span><span class="tick">${svg('check')}</span></button></div></section>${versionZeile()}<p class="soft small">How your daily value is made: every daily to-do, your programme step, every area with a goal, planned training and one brain game count equally, plus sleep once you enter it. A half-reached goal counts half.</p>${MARKE}`,
  newbook: () => `${shHead("New book")}<form data-form="book"><label>Title<input id="b-t" name="t" required maxlength="120"></label><div class="cols"><label>Total pages<input id="b-p" name="pages" inputmode="numeric"></label><label>You are on page<input id="b-a" name="at" inputmode="numeric" value="0"></label></div><button class="btn">Add</button></form>`,
  book: id => { const b = item(id); if (!b) return ''; return `${shHead(b.t)}<form data-form="page" data-id="${esc(id)}"><label>I am now on page<input id="b-at" name="at" inputmode="numeric" value="${esc(b.at || 0)}" autocomplete="off"></label><button class="btn">Save</button></form><p class="soft small">The new pages count towards today right away.</p><div class="btns"><button class="btn two-tone" data-act="bookdone" data-id="${esc(id)}">Finished reading</button><button class="btn bad" data-act="del" data-id="${esc(id)}" data-close="1">Delete</button></div>`; },
  newcard: id => { const c = id && item(id), k = c ? karte(c) : null, l = c ? wortSprache(c) : sprache() || 'en', an = c ? [l] : sprachenAn().length ? sprachenAn() : ['en']; return `${shHead(c ? "Edit word" : "New word")}<form data-form="card" data-id="${esc(id)}">${an.length > 1 ? `<label>Language<select id="c-l" name="l">${an.map(x => `<option value="${x}" ${x === l ? 'selected' : ''}>${SPRACHEN[x]}</option>`).join('')}</select></label>` : `<input type="hidden" name="l" value="${l}">`}<label>Word or sentence<input id="c-ar" name="w" dir="auto" required maxlength="80" value="${esc(l === 'ar' ? c?.ar : c?.tr)}"></label>${an.includes('ar') ? `<label>Pronunciation, if needed<input id="c-tr" name="tr" maxlength="80" value="${esc(l === 'ar' ? c?.tr : '')}"></label>` : ''}<label>Meaning<input id="c-de" name="de" required maxlength="120" value="${esc(k?.de)}"></label><button class="btn">Save</button></form>${c ? `<button class="btn bad" data-act="del" data-id="${esc(id)}" data-close="1">Delete</button>` : ''}`; },
  cards: () => `${shHead("Your vocabulary")}<div class="list flat">${all('card').map(karte).map(c => { const l = wortSprache(c); return `<button class="row" data-act="newcard" data-id="${esc(c.id)}"><span class="grow" ${stelle(l, c.tr) ? `data-l="${l}" data-say="${esc(c.tr)}"` : ''}><span class="t">${esc(c.de)}</span><span class="s">${l === 'ar' ? esc(c.tr) + ', ' : ''}${c.box >= 4 ? "solid" : c.box ? "Level " + c.box + " of 5" : "new"}</span></span>${l === 'ar' ? `<span class="ar" lang="ar">${esc(c.ar)}</span>` : `<span class="fremd klein" lang="${l}">${esc(c.tr)}</span>`}</button>`; }).join('')}</div>`,
  focus: () => `${shHead("Start focus")}<form data-form="focus"><label>What for?<select id="f-a" name="area"><option value="">General</option>${all('area').filter(mins).map(a => `<option value="${esc(a.id)}">${esc(a.n)}</option>`).join('')}</select></label><label>How long?<select id="f-m" name="min">${[10, 15, 25, 45, 60, 90].map(m => `<option value="${m}" ${m === 25 ? 'selected' : ''}>${m} minutes</option>`).join('')}</select></label><button class="btn">Go</button></form><button class="btn quiet" data-act="social">Enter social media time</button>`,
  progs: sProgs, prog: sProg, step: sStep, remind: () => sRemind(), privacy: () => sPrivacy(), idea: sIdea, ideas: () => sIdeas(), aims: () => sAims(), aim: sAim, review: () => sReview(), year: () => sReview(1), weight: () => sWeight(),
  todo: id => { const t = item(id); return t ? `${shHead('To-do')}<form data-form="todoEdit" data-id="${esc(id)}"><label>What?<input id="td-t" name="t" required maxlength="120" value="${esc(t.t)}"></label><label>When and where?<input id="td-c" name="cue" maxlength="80" value="${esc(t.cue)}" placeholder="For example: after breakfast"></label><label>Smallest version for bad days<input id="td-m" name="mini" maxlength="80" value="${esc(t.mini)}" placeholder="For example: one page"></label><label>Order<select id="td-p" name="top"><option value="">Normal</option><option value="1" ${t.top ? 'selected' : ''}>First, before everything else</option></select></label><button class="btn">Save</button></form><p class="soft small">The to-do comes back every day until you change or delete it.</p><button class="btn bad" data-act="del" data-id="${esc(id)}" data-close="1">Delete</button>` : ''; },
  sleep: () => sSleep(), level: () => sLevel(), einlesen: () => sEinlesen(), apkInfo: () => sApkInfo(), regal: () => sRegal(), ...LESERSHEETS, woche: id => sWoche(id), bereich: id => sBereich(id), todoStat: id => sTodoStat(id),
  lessons: () => { const s = sprache(), d = kursDone(s); return `${shHead("All lessons")}${kurs(s).map((L, n) => `${STAGES.some(x => x[1] === n) ? `${n ? '</div></section>' : ''}<section><h3>${STAGES[stageOf(n)][0]}</h3><div class="list">` : ''}<button class="row" data-act="lesson" data-n="${n}" aria-pressed="${!!d[n]}"><span class="tick">${svg('check')}</span><span class="grow"><span class="t">${n + 1}. ${esc(L.n)}</span>${d[n] ? `<span class="s">Completed on ${say(d[n])}</span>` : ''}</span></button>`).join('')}</div></section>`; },
  sounds: () => sLaute(), sprachen: () => sSprachen(),
  export: () => `${shHead("Back up data")}<p class="soft">A file with everything you have entered. You can restore it here or in the phone app.</p><div class="btns"><button class="btn" data-act="save">Save file</button><button class="btn two-tone" data-act="copy">Copy</button></div>${window.Native ? "<button class=\"btn two-tone\" data-act=\"load\">Restore from file</button>" : "<label>Restore from file<input type=\"file\" id=\"imp\" accept=\".json,application/json\" style=\"padding:10px\"></label>"}`
};
function openSheet(name, id) { U.sheet = [name, id]; const s = $('#sheet'); s.innerHTML = SHEETS[name](id); nameSheet(); if (!s.open) { s.tabIndex = -1; s.showModal(); s.focus({ preventScroll: true }); } placeToast(); s.scrollTop = 0; }
const nameSheet = () => $('#sheet').setAttribute('aria-label', $('#sheet h2')?.textContent || 'Dialog');
function closeSheet() { U.sheet = null; if ($('#sheet').open) $('#sheet').close(); placeToast(); return ''; }
$('#sheet').addEventListener('close', () => { if ($('#sheet').open) return; U.sheet = null; placeToast(); rollover(); });   // schon wieder offen: gehört zum nächsten Dialog
$('#sheet').addEventListener('click', e => { if (e.target === e.currentTarget) closeSheet(); });
$('#stage').addEventListener('cancel', e => { e.preventDefault(); closeStage(); });

/* ---------- Zeichnen: ein Feld, in dem man tippt, behält Text und Fokus ---------- */
const VIEW = { heute: vHeute, gym: vGym, lernen: vLernen, denken: vDenken, verlauf: vVerlauf };
function swap(host, html) {
  const typed = [...host.querySelectorAll('input[id],select[id],textarea[id]')].filter(e => e.type !== 'file' && (e.tagName === 'SELECT' ? [...e.options].some(o => o.selected !== o.defaultSelected) : e.value !== e.defaultValue)).map(e => [e.id, e.value]);
  const f = host.contains(document.activeElement) ? document.activeElement : null, id = f?.id, at = f?.selectionStart, act = f?.dataset?.act && [f.dataset.act, f.dataset.id, f.dataset.d];
  host.innerHTML = html;
  for (const [k, v] of typed) { const e = document.getElementById(k); if (e) e.value = v; }
  if (id) { const e = document.getElementById(id); if (e) { e.focus({ preventScroll: true }); try { e.setSelectionRange(at, at); } catch {} } }
  else if (act) [...host.querySelectorAll(`[data-act="${act[0]}"]`)].find(e => e.dataset.id === act[1] && e.dataset.d === act[2])?.focus({ preventScroll: true });
}
let queued = false, press = 0;
// Nicht neu zeichnen, solange ein Finger auf dem Bildschirm liegt: sonst geht der Tipp verloren
addEventListener('pointerdown', () => { press = Date.now(); }, true); for (const e of ['pointerup', 'pointercancel']) addEventListener(e, () => setTimeout(() => { press = 0; }, 40), true);
function render() {
  if (queued) return; queued = true;
  requestAnimationFrame(function draw() {
    if (press && Date.now() - press < 1500) return setTimeout(draw, 60);
    queued = false; if (!S.ready) { if (S.msg) $('.wait').textContent = S.msg; return; }
    $('#nav').innerHTML = TABS.map(([k, n]) => `<button data-act="tab" data-t="${k}" ${U.tab === k ? 'aria-current="page"' : ''}>${svg(U.tab === k ? k + '_f' : k)}${n}</button>`).join('');
    swap($('#view'), (S.msg ? `<p class="note" role="alert">${esc(S.msg)}</p>` : '') + safeView());
    if (U.sheet) { const h = SHEETS[U.sheet[0]](U.sheet[1]); if (h) { swap($('#sheet'), h); nameSheet(); } else closeSheet(); }
    bar();
    placeToast();
    if (!welcome()) { celebrate(); wochenFeier(); }
    if (!gemeldet && !kaputt) { gemeldet = true; window.Native?.gut?.(); neuDa(); }
  });
}
let gemeldet = false, kaputt = false;
function safeView() { try { return VIEW[U.tab](); } catch (e) { console.error(e); kaputt = true; return "<h1>Something doesn't fit</h1><p class=\"note\" role=\"alert\">An entry can't be displayed. Your data is still there. Back it up first and then restore an older backup.</p><button class=\"btn\" data-act=\"export\">Back up or restore</button>"; } }
// Auf dem Handy gibt es keine Kopie im Netz. Alle zwei Wochen erinnern.
function askBackup() { if (S.mode !== 'local' || S.days.size < 8) return ''; const s = S.items.get(PLAY)?.sav || [...S.days.keys()].sort()[0]; return s > plus(today(), -14) ? '' : "<button class=\"note head\" style=\"text-align:start;width:100%\" data-act=\"export\"><span>Your data is only on this device. Take a moment to save it as a file.</span>" + svgNext() + '</button>'; }
function go(t) { U.tab = t; if (t === 'gym') U.plan = null; try { history.replaceState(null, '', '#' + t); } catch {} render(); scrollTo(0, 0); }

/* ---------- Einstieg, Erinnerung, Datenschutz ---------- */
const TIPS = ["Drink water", "Read 10 pages", "Go for a walk", "Make the bed", "Study for 20 minutes", "No phone after 10 pm", "Stretch", "Plan the next day"];
const unberuehrt = () => !['todo', 'aim', 'rev', 'book', 'card', 'weight', 'course'].some(k => all(k).length) && ![...S.days.values()].some(x => x.sc > 0 || x.w > 0 || x.sl?.m);
// Nur beim allerersten Start, solange noch nichts eingetragen ist
function welcome() {
  if (U.intro != null) return true; if (U.asked || S.mode === 'dead' || $('#stage').open || $('#sheet').open) return false;
  U.asked = true; if (S.items.get(PLAY)?.intro) return false;
  if (!unberuehrt()) { put(PLAY, { k: 'game', intro: 1 }); return false; }
  U.intro = 0; U.new = { todos: [], prog: '' }; intro(); return true;
}
// Auswahl und ein getipptes, noch nicht hinzugefügtes To-do
const picks = () => [...new Set([...[...document.querySelectorAll('#picks [aria-pressed=true]')].map(b => b.textContent), $('#in-t')?.value.trim()].filter(Boolean))];
// Vorschau: ein Jahr, das sich füllt
const MARKE = '<p class="marke"><strong>TaG</strong> <span>Think and Grind</span></p>';
const demo = () => { let x = 11; const z = () => (x = x * 16807 % 2147483647) / 2147483647; return `<svg class="jahr demo" viewBox="0 0 312 209" aria-hidden="true">${Array.from({ length: 365 }, (_, i) => { const c = i % 24, r = Math.floor(i / 24), v = Math.max(0, Math.min(1, .1 + .85 * i / 365 + (z() - .5) * .6)); return `<rect class="f${z() < .08 ? 0 : stufe(v || null)}" style="animation-delay:${(i / 365 * 1.6).toFixed(2)}s" x="${c * 13}" y="${r * 13}" width="10.400" height="10.400" rx="2.500"/>`; }).join('')}</svg>`; };
function intro() {
  if (U.intro === 2) U.new.todos = picks();
  if (U.intro === 3) U.new.prog = $('#prs [aria-pressed=true]')?.dataset.id || '';
  if (U.intro > 2) return endIntro();
  openStage("Welcome"); $('#stage').classList.add('party', 'welcome'); onLeave = () => endIntro(true);
  $('#play').innerHTML = [`${MARKE}${demo()}<h1>One field for every day</h1><p class="lead">Your year has 365 fields. The more you get done in a day, the brighter its field glows.</p><button class="btn" data-act="introNext">Get started</button><button class="btn quiet" style="justify-self:center;align-self:center" data-act="lang" data-v="${LANG === 'de' ? 'en' : 'de'}">${LANG === 'de' ? 'Use in English' : 'Auf Deutsch nutzen'}</button>`,
    `<h1>What do you want to get done every day?</h1><p class="lead">Three to five things are enough. You can change them any time.</p><div class="chips" id="picks">${TIPS.map(t => `<button data-act="introPick" aria-pressed="false">${t}</button>`).join('')}</div><div class="list">${addRow('introTodo', 'in-t', "Your own to-do", 120)}</div><button class="btn" data-act="introNext">Continue</button>`,
    `<h1>Would you like a programme with it?</h1><p class="lead">One small step a day, based on well-known books and conversations.</p><div class="chips one" id="prs">${PROGS.slice(0, 4).map(p => `<button data-act="introPick" data-id="${p.id}" aria-pressed="false"><strong>${esc(p.t)}</strong><small>${srcLine(p.s)}</small></button>`).join('')}</div><button class="btn" data-act="introNext">Done</button>`][U.intro];
  $('#play').scrollTop = 0;
}
function endIntro(closing) {
  if (U.intro == null) return; const n = U.new; onLeave = null; if (U.intro === 1) n.todos = picks();
  Store.batch(() => { n.todos.forEach((t, i) => make('todo', { t, ord: Date.now() + i })); if (n.prog) put('prog-' + n.prog, { k: 'prog', on: true, len: progOf(n.prog).days.length }); put(PLAY, { k: 'game', intro: 1 }); });
  U.intro = null; if (!closing) closeStage();
}
document.addEventListener('click', e => { const b = e.target.closest('#prs button'); if (b) document.querySelectorAll('#prs button').forEach(x => { if (x !== b) x.setAttribute('aria-pressed', 'false'); }); });
const sRemind = () => `${shHead("Evening reminder")}<p class="soft">One single notification a day, and only if to-dos are still open.</p><form data-form="remind"><label>Time<input id="rm-t" name="at" type="time" required value="${esc(S.items.get(PLAY)?.rem || '20:30')}"></label><button class="btn">${S.items.get(PLAY)?.rem ? "Save" : "Turn on"}</button></form>${S.items.get(PLAY)?.rem ? "<button class=\"btn quiet\" data-act=\"remindOff\">Turn off</button>" : ''}`;
const sPrivacy = () => `${shHead("Privacy and sources")}<section><h3>Your data</h3><p>${window.Native ? "Everything you enter stays on this phone. The app sends none of it. It only goes online to check GitHub for a new version. GitHub then sees your IP address, as any website does. Your data reaches the clipboard only if you choose “Copy”. If you delete the app, the data is gone too. Save it as a file first." : S.mode === 'cloud' ? "Your entries are in your private area of this page. Others can't see them." : "Your entries are stored in this browser only and are not sent anywhere. If you clear your browser data, they are gone. Save them as a file first. The page is hosted on GitHub, which sees your IP address."}</p>${window.Native ? "<p>Your phone's sensor counts steps if you allow it. Notifications only come if you turn them on.</p>" : ''}</section>
  <section><h3>Books and conversations</h3><p>Ideas and programmes are written in our own words. “Old wisdom” conveys traditional sayings by their meaning. The people named have nothing to do with this app and do not endorse it.</p></section><section><h3>Fonts and icons</h3><p>Fonts Inter and Noto Naskh Arabic (Open Font License), icons by Phosphor (MIT licence).</p></section><section><h3>Books and photos</h3><p>PDFs are displayed by Mozilla’s PDF.js, text in photos is recognised by Tesseract (both Apache License 2.0), e-books are unpacked by fflate (MIT License). Everything runs on your device. Books are not part of the backup.</p></section><section><h3>Voices</h3><p>The courses use computer voices from the free Piper project. Thorsten (German), Paola (Italian), davefx (Spanish), Tugão (Portuguese) and LJ Speech (English) are in the public domain. SIWIS (French) is licensed under CC BY 4.0, University of Edinburgh.</p></section><p class="soft small">The app does not replace medical advice.</p>`;

/* ---------- Tippen ---------- */
const ACT = {
  tab: d => go(d.t), day: d => { U.day = d.d === 'today' ? today() : d.d; render(); },
  tick: d => { const v = !day(U.day).done?.[d.id]; const before = streakable(); log(U.day, { done: { [d.id]: v ? 1 : 0 } }); if (v) buzz(); if (!before && streakable()) toast("Over 80%. Today's field is fully lit."); },
  once: d => put(d.id, { doneOn: item(d.id).doneOn ? null : U.day }),
  plus: d => { const a = item(d.id), n = step(a); addVal(d.id, n, U.tab === 'heute' ? U.day : today()); const dd = U.tab === 'heute' ? U.day : today(); toast(`${a.n}: ${nf(val(dd, d.id))} ${a.unit}`, () => addVal(d.id, -n, dd)); },
  plan: d => { U.plan = d.id; render(); },
  quick: d => { const e = item(d.id), t = today(), had = day(t).gym?.[d.id] || []; if (had.length) { log(t, { gym: { [d.id]: [] } }); return toast(`${e.n}: today's entry removed`, () => log(t, { gym: { [d.id]: had } })); } const prev = gymLog(d.id).at(-1), v = prev?.sets || goalSets(e); if (!v.length) return openSheet('ex', d.id); log(t, { gym: { [d.id]: v.map(s => ({ kg: s.kg || 0, r: s.r })) } }); toast(`${e.n}: ${setsTxt(v, e)}`, () => log(t, { gym: { [d.id]: [] } })); }, span: d => { U.span = +d.n; render(); },
  planday: d => { const p = item(d.id), w = +d.w; put(d.id, { d: p.d?.includes(w) ? p.d.filter(x => x !== w) : [...(p.d || []), w].sort() }); },
  delplan: d => { const p = item(d.id); put(d.id, { arch: Date.now(), solo: true }); U.plan = null; plaene().length ? openSheet('split') : closeSheet(); render(); toast(`${p.n} removed`, () => put(d.id, { arch: 0, solo: false })); },
  planKopie: d => { const p = item(d.id), t = Date.now(); let id; Store.batch(() => { id = make('plan', { n: (p.n + ' 2').slice(0, 40), d: [], ord: t }); exOf(d.id).forEach((e, i) => { const { id: x, k, ...o } = e; make('ex', { ...o, plan: id, ord: t + i, von: e.id }); }); }); openSheet('editPlan', id); toast("Copied. Give the day its own name."); },
  nimmVorlage: d => { neuerSplit(VORLAGEN[+d.id][2]); closeSheet(); go('gym'); toast("Your new plan is ready"); },
  eigen: d => { neuerSplit(Object.fromEntries(Array.from({ length: +d.n }, (_, i) => [`Day ${i + 1}`, '']))); go('gym'); openSheet('split'); toast("Tap a day and give it a name and exercises"); },
  planZurueck: d => { Store.batch(() => { const g = all('plan').filter(p => String(p.arch) === d.k); if (!g[0]?.solo) archivieren(); g.forEach(p => put(p.id, { arch: 0, solo: false })); }); U.plan = null; closeSheet(); render(); toast("Back in your plan"); },
  planWeg: d => { const g = all('plan').filter(p => String(p.arch) === d.k), weg = [...g, ...g.flatMap(p => exOf(p.id))]; Store.batch(() => weg.forEach(o => kill(o.id))); toast("Earlier plan deleted", () => Store.batch(() => weg.forEach(({ id, ...o }) => put(id, o)))); },
  kraft: () => { U.kraft = !U.kraft; render(); },
  sicht: d => { U.sicht = d.v; render(); scrollTo(0, 0); },
  delset: d => { const l = day(today()).gym[d.id], keep = [...l]; log(today(), { gym: { [d.id]: l.filter((_, i) => i !== +d.i) } }); toast("Set deleted", () => log(today(), { gym: { [d.id]: keep } })); },
  del: d => {
    const o = item(d.id); if (!o) return; const { id, ...rest } = o, war = o.k === 'todo' && !o.once && [...S.days.values()].some(x => x.done?.[id]); if (d.close) closeSheet();
    Store.batch(() => { kill(id); if (war) put('weg-' + id, { k: 'weg', t: o.t, ord: Date.now() }); });   // Name bleibt für die Übersicht
    toast(`${o.t || o.n || o.de} deleted`, () => Store.batch(() => { put(id, rest); if (war) kill('weg-' + id); }));
  },
  up: d => { const me = item(d.id), l = me.k === 'ex' ? exOf(me.plan || '') : me.k === 'plan' ? plaene() : all('todo').filter(t => !t.once), i = l.findIndex(t => t.id === d.id); if (i > 0) { const a = l[i].ord, b = l[i - 1].ord; put(l[i].id, { ord: b }); put(l[i - 1].id, { ord: a === b ? b + 1 : a }); } },
  bookdone: d => { const b = item(d.id); const rest = (b.pages || 0) - (b.at || 0); if (rest > 0 && rest <= 50) readTo(b, b.pages); else if (rest > 0) put(d.id, { at: b.pages }); put(d.id, { doneOn: today() }); closeSheet(); toast("Congratulations on finishing the book"); },
  starter: () => { START.forEach(([ar, tr, de], i) => make('card', { ar, tr, de, box: 0, due: today(), ord: i })); toast("40 words loaded"); }, learn,
  lesson: d => { closeSheet(); lesson(+d.n); },
  sprache: d => {
    const an = sprachenAn(), neu = !an.includes(d.id), a = role('arabisch'); put(LKEY, { k: 'langs', on: neu ? [...an, d.id] : an, act: d.id }); closeSheet();
    if (neu && a && a.n === "Arabic") { put(a.id, { n: "Languages" }); toast("Your area “Arabic” is now called “Languages” and counts for all courses", () => put(a.id, { n: "Arabic" })); }
  },
  spracheWeg: d => { const an = sprachenAn().filter(x => x !== d.id), act = sprache(); put(LKEY, { k: 'langs', on: an, act: act === d.id ? an[0] : act }); openSheet('sprachen'); },
  bed: () => { put(SLEEP, { k: 'sleep', at: Date.now(), goal: sleepGoal() }); toast("Good night", () => put(SLEEP, { at: null })); },
  wake: () => {
    const at = S.items.get(SLEEP).at, m = Math.round((Date.now() - at) / 60000), t = today(), old = day(t).sl;
    if (m > 960) { put(SLEEP, { at: null }); openSheet('sleep'); return toast("Over 16 hours. Please enter the times yourself."); }
    if (m < 5) { put(SLEEP, { at: null }); return toast("Under 5 minutes, nothing entered"); }
    saveSleep(t, { m: (old?.m || 0) + m, b: old?.m ? old.b : clock(at), w: clock(Date.now()), q: old?.q || 0 }, true); toast(hm(m) + " slept");
  },
  nosleep: () => { const d = U.day, sl = day(d).sl; log(d, { sl: { m: 0, b: '', w: '', q: 0 } }); closeSheet(); toast("Sleep entry deleted", () => log(d, { sl })); },
  game: d => game(d.id), quit: closeStage, close: closeSheet,
  focus: () => (getF() ? focusRun() : openSheet('focus')),
  takeIdea: d => { make('todo', { t: IDEAS[+d.i].todo }); toast("In your to-dos every day from now on"); },
  aimTop: d => { const v = !item(d.id).top; Store.batch(() => { all('aim').filter(a => a.top).forEach(a => put(a.id, { top: false })); put(d.id, { top: v }); }); toast(v ? "This is now your main goal" : "No main goal any more"); },
  aimDone: d => { const v = !item(d.id).doneOn; put(d.id, { doneOn: v ? today() : null, top: false }); if (v) buzz(); toast(v ? "Congratulations. You reached a big goal." : "Open again"); },
  aimStep: d => { make('todo', { t: punkte(item(d.id)).find(p => !p.d)?.t || item(d.id).t, once: true, doneOn: null }); toast("Added to your one-off tasks"); },
  punkt: d => { const l = punkte(item(d.id)), n = +d.n, neu = l[n].d ? null : today(); put(d.id, { step: '', ch: l.map((p, i) => (i === n ? { ...p, d: neu } : p)) }); if (neu) { buzz(); if (l.every((p, i) => i === n || p.d)) toast("All bullet points done. Have you reached your goal?"); } },
  punktWeg: d => { const l = punkte(item(d.id)); put(d.id, { step: '', ch: l.filter((_, i) => i !== +d.n) }); toast("Bullet point deleted", () => put(d.id, { ch: l })); },
  zeilen: d => {   // jede Zeile des Textes wird ein Stichpunkt
    const a = item(d.id), e = $('#am-x'), vor = e.value, neu = vor.split('\n').map(ohneStrich).filter(Boolean); if (!neu.length) return toast("Write something in the text first"); const l = punkte(a);
    e.value = e.defaultValue; put(d.id, { step: '', txt: '', ch: [...l, ...neu.map(t => ({ t: t.slice(0, 200), d: null }))].slice(0, 60) }); toast(neu.length === 1 ? "One bullet point added" : `${neu.length} bullet points added`, () => put(d.id, { txt: vor, ch: l }));
  },
  lang: async d => { if (d.v === LANG) return; if (U.intro != null) { onLeave = null; U.intro = null; } merkSprache(d.v); umbenennen(d.v); put(PLAY, { k: 'game', lang: d.v }); toast(APPSPRACHEN.find(x => x[0] === d.v)[2]); await Promise.race([Store.idle(), new Promise(r => setTimeout(r, 15000))]); location.reload(); },
  look: d => put(PLAY, { k: 'game', farbe: d.v }),
  denk: () => put(PLAY, { k: 'game', denk: S.items.get(PLAY)?.denk === false }),
  progStart: d => { const again = progSteps(d.id).length; Store.batch(() => { PROGS.forEach(p => { if (p.id !== d.id && progDoc(p.id).on) put('prog-' + p.id, { on: false }); }); put('prog-' + d.id, { k: 'prog', on: true, len: progOf(d.id).days.length }); if (S.days.has(today())) log(today(), {}); }); closeSheet(); go('heute'); toast(progAt(progOf(d.id), today())?.done ? "Still running. The next step comes tomorrow." : again ? "Continue with your to-dos" : "The first step is in your to-dos"); },
  progStop: d => { put('prog-' + d.id, { on: false }); toast("Paused. Your progress is kept."); },
  progAgain: d => { const l = Object.fromEntries(Object.keys(progDoc(d.id).log || {}).map(n => [n, null])); Store.batch(() => { put('prog-' + d.id, { log: l }); }); ACT.progStart(d); },
  progTick: d => { const p = progOf(d.id), a = progAt(p, today()); if (d.d && (d.d !== today() || +d.n !== a?.n)) { closeSheet(); rollover(); return render(); } if (!a) return; const last = !a.done && progSteps(p.id).length + 1 >= p.days.length; Store.batch(() => { put('prog-' + d.id, { log: { [a.n]: a.done ? null : today() }, ...(last ? { fin: today() } : {}) }); log(today(), { pr: { [d.id]: a.done ? 0 : 1 } }); }); if (U.sheet) closeSheet(); if (a.done) return; buzz(); toast(last ? `${p.t}: completed. Congratulations.` : "Done. The next step comes tomorrow."); },
  remindOff: () => { put(PLAY, { k: 'game', rem: '' }); Native.remind(''); closeSheet(); toast("Reminder turned off"); },
  introNext: () => { if (Date.now() - (U.introAt || 0) < 450) return; U.introAt = Date.now(); U.intro++; intro(); }, introPick: (d, b) => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); },
  version: () => { if (U.neu === 'bereit') Native.neu(); else if (U.neu === 'apk' || fassung().apk) Native.apkLaden(); else { U.sucht = true; render(); Native.suchen(); } },
  ...PLANACT, ...LESEACT, regal: () => openSheet('regal'), woche: () => openSheet('woche'), zurUebersicht: () => { U.sicht = 'kurz'; U.span = 7; closeSheet(); go('verlauf'); },
  stepsOn: () => Native.askSteps(), load: () => Native.pick(),
  save: async () => { if (window.Native) return Native.exportFile(`TaG-${today()}.json`, dump()); if (!window.claude) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([dump()], { type: 'application/json' })); a.download = `TaG-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return onSaved(); } const f = await window.claude?.use?.('downloads').catch(() => null); if (!f) return toast("Not possible here. Use copy instead."); try { await f.save({ filename: `TaG-${today()}.json`, data: dump() }); } catch { toast("Not saved"); } },
  copy: () => window.Native ? (Native.copy(dump()), toast("Copied")) : navigator.clipboard.writeText(dump()).then(() => toast("Copied"), () => toast("Copying was not allowed"))
};
for (const k of ['idea', 'ideas', 'aims', 'aim', 'review', 'year', 'weight', 'todo', 'level', 'sleep', 'lessons', 'sounds', 'ex', 'editEx', 'editPlan', 'amount', 'social', 'area', 'editTodos', 'settings', 'split', 'vorlagen', 'vorlage', 'kompass', 'einmal', 'sprachen', 'progs', 'prog', 'step', 'remind', 'privacy',  'newbook', 'book', 'newcard', 'cards', 'export', 'bereich', 'todoStat']) ACT[k] = d => openSheet(k, d.id);
const streakable = () => score(U.day) >= HIT || (U.day === today() && scoreNow(U.day) >= HIT);
const dump = () => JSON.stringify({ stand: new Date().toISOString(), eintraege: Object.fromEntries(S.items), tage: Object.fromEntries(S.days) }, null, 1);
function readTo(b, at) { const n = at - (b.at || 0), a = role('lesen'); put(b.id, { at }); if (a && n) addVal(a.id, n); }
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; if (U.tab === 'heute' && U.day < plus(today(), -7) && ['tick', 'plus', 'amount', 'social', 'sleep'].includes(b.dataset.act)) return toast("You can change the last 7 days"); ACT[b.dataset.act]?.(b.dataset, b); });
// Sicherung einspielen: Einträge aus der Datei kommen dazu, gleiche werden ersetzt
// Nur bekannte Felder in der richtigen Art, damit eine kaputte oder fremde Datei nichts anrichtet
const T = (v, n = 200) => (typeof v === 'string' || typeof v === 'number' ? String(v).slice(0, n) : ''), Z = (v, hi = 1e7) => { const n = Number(v); return isFinite(n) ? Math.max(0, Math.min(hi, n)) : 0; }, DAY = /^\d{4}-\d\d-\d\d$/, ID = /^[\w-]{1,80}$/, D = v => (DAY.test(v) ? v : null), HUE = v => (/^(orange|teal|green|pink|blue|red|purple|indigo)$/.test(v) ? v : 'blue');
const each = (o, f) => Object.fromEntries(Object.entries(o && typeof o === 'object' && !Array.isArray(o) ? o : {}).filter(([k]) => ID.test(k)).map(([k, v]) => [k, f(v)]));
const CLEAN = {
  aim: v => ({ t: T(v.t, 300), h: [1, 3, 5, 10].includes(v.h) ? v.h : 5, top: !!v.top, step: T(v.step), ...(v.txt ? { txt: T(v.txt, 4000) } : {}), ...(Array.isArray(v.ch) ? { ch: v.ch.slice(0, 60).map(p => ({ t: T(p?.t, 200), d: D(p?.d) })).filter(p => p.t) } : {}), doneOn: D(v.doneOn), f1: T(v.f1, 600), f2: T(v.f2, 600), f3: T(v.f3, 600) }), rev: v => ({ d: /^\d{4}$/.test(v.d) || DAY.test(v.d) ? v.d : today(), ...Object.fromEntries([0, 1, 2, 3, 4].map(i => ['q' + i, T(v['q' + i], 2000)])) }), weight: v => ({ goal: Z(v.goal, 350) }),
  todo: v => ({ t: T(v.t), ...(v.cue ? { cue: T(v.cue, 80) } : {}), ...(v.mini ? { mini: T(v.mini, 80) } : {}), ...(v.top ? { top: true } : {}), ...(v.once ? { once: true, doneOn: D(v.doneOn) } : {}) }), area: v => ({ n: T(v.n, 40), unit: T(v.unit, 20), goal: Z(v.goal), c: HUE(v.c), ...(/^(lesen|arabisch|schritte)$/.test(v.role) ? { role: v.role } : {}) }),
  plan: v => ({ n: T(v.n, 40), ...(v.arch ? { arch: Z(v.arch, 1e14), solo: !!v.solo } : {}), d: Array.isArray(v.d) ? v.d.map(Number).filter(x => x >= 0 && x < 7) : [] }), ex: v => ({ n: T(v.n, 80), plan: ID.test(v.plan) ? v.plan : '', note: T(v.note, 120), opt: !!v.opt, ...(ID.test(v.von) ? { von: v.von } : {}), u: v.u === 'min' ? 'min' : '', z: v.z && typeof v.z === 'object' ? { s: Math.round(Z(v.z.s, 20)) || 1, r: Z(v.z.r, 500), kg: Z(v.z.kg, 1000) } : null }),
  book: v => ({ t: T(v.t), pages: Z(v.pages, 1e5), at: Z(v.at, 1e5), ...(/^[\w-]{6,40}$/.test(v.pdf) ? { pdf: v.pdf, ...(v.art === 'epub' ? { art: 'epub', pos: Math.round(Z(v.pos, 1e9)), kz: (Array.isArray(v.kz) ? v.kz : []).slice(0, 3000).map(x => Math.round(Z(x, 1e8))) } : {}), lz: (Array.isArray(v.lz) ? v.lz : []).slice(0, 300).map(x => ({ p: Math.round(Z(x?.p, 1e5)), t: T(x?.t, 500), d: D(x?.d) || today(), ...(x?.o != null ? { o: Math.round(Z(x.o, 1e9)) } : {}) })), ...(typeof v.bild === 'string' && v.bild.length <= 40000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v.bild) ? { bild: v.bild } : {}), ...(v.zul ? { zul: Z(v.zul, 1e14) } : {}) } : {}), ...(D(v.doneOn) ? { doneOn: v.doneOn } : {}) }), langs: v => ({ on: Array.isArray(v.on) ? v.on.filter(x => SPRACHEN[x]) : ['ar'], ...(SPRACHEN[v.act] ? { act: v.act } : {}) }), card: v => ({ ...(SPRACHEN[v.l] && v.l !== 'ar' ? { l: v.l } : { ar: T(v.ar) }), tr: T(v.tr), de: T(v.de), box: Math.round(Z(v.box, 5)), due: D(v.due) || today(), ...(v.les != null ? { les: Math.round(Z(v.les, 999)) } : {}) }),
  sleep: v => ({ at: v.at ? Z(v.at, 1e14) : null, goal: Z(v.goal, 1440), ...(D(v.since) ? { since: v.since } : {}) }), course: v => ({ done: Object.fromEntries(Object.entries(v.done && typeof v.done === 'object' ? v.done : {}).filter(([k, d]) => /^\d{1,3}$/.test(k) && D(d))), ...(v.last != null ? { last: Z(v.last, 100) } : {}) }),
  game: v => ({ ...(v.lv ? { lv: Math.round(Z(v.lv, 9999)) } : {}), ...(v.denk === false ? { denk: false } : {}), ...(v.rg != null ? { rg: Math.round(Z(v.rg, 5)) } : {}), ...(D(v.sav) ? { sav: v.sav } : {}), ...(D(v.wo) ? { wo: v.wo } : {}), ...(/^([01]\d|2[0-3]):[0-5]\d$/.test(v.rem) ? { rem: v.rem } : {}), ...(ID.test(v.auto) ? { auto: v.auto } : {}), ...(/^(de|en)$/.test(v.lang) ? { lang: v.lang } : {}), ...(/^(hell|dunkel)$/.test(v.farbe) ? { farbe: v.farbe } : {}), ...(v.lvl ? { lvl: each(v.lvl, x => Math.round(Math.max(1, Z(x, 10)))) } : {}), ...(v.intro ? { intro: 1 } : {}) }),
  weg: v => ({ t: T(v.t) }),
  prog: v => ({ on: !!v.on, ...(D(v.fin) ? { fin: v.fin } : {}), log: Object.fromEntries(Object.entries(v.log && typeof v.log === 'object' ? v.log : {}).filter(([n, d]) => /^\d{1,2}$/.test(n) && D(d))) })
};
const cleanDay = x => { const o = { done: each(x.done, v => (v ? 1 : 0)), pr: each(x.pr, v => (v ? 1 : 0)), v: each(x.v, v => Z(v)), gym: each(x.gym, l => (Array.isArray(l) ? l.slice(0, 50).map(s => ({ kg: Z(s?.kg, 1000), r: Z(s?.r, 500) })) : [])), g: each(x.g, g => ({ b: Z(g?.b), n: Math.round(Z(g?.n, 9999)), l: Z(g?.l) })), sc: Z(x.sc, 1) }; if (x.w > 0) o.w = Z(x.w, 350); for (const k of ['fok', 'soc', 'cards']) if (x[k] != null) o[k] = Z(x[k], 1e4); if (x.sl && typeof x.sl === 'object') o.sl = { m: Z(x.sl.m, 1440), b: T(x.sl.b, 5), w: T(x.sl.w, 5), q: Z(x.sl.q, 5) }; if (Array.isArray(x.u)) o.u = x.u.map(v => T(v, 120)).filter(v => /^[tgasdp](:|$)/.test(v)); return o; };
function restore(text) {
  let o; try { o = JSON.parse(text); } catch {} const ob = v => v && typeof v === 'object' && !Array.isArray(v); if (!ob(o?.eintraege) || !ob(o?.tage)) return toast("This is not a backup of this app");
  if (S.mode === 'dead') { if (!window.Native) return toast("Reload the page first"); S.mode = 'local'; S.msg = ''; }
  let n = 0, skip = 0;
  Store.batch(() => {
    // Neue Installation: Mitgelieferte Bereiche und Pläne weichen denen aus der Sicherung, sonst stünden sie doppelt da
    if (unberuehrt()) { const da = new Set(Object.values(o.eintraege).map(v => v?.k)); for (const [id, v] of [...S.items]) if (['area', 'plan', 'ex'].includes(v.k) && (v.ord || 0) < 1e6 && da.has(v.k) && !Object.hasOwn(o.eintraege, id)) kill(id); }
    for (const [id, v] of Object.entries(o.eintraege)) { const f = ob(v) && ID.test(id) && Object.hasOwn(CLEAN, v.k) && CLEAN[v.k]; if (f) { put(id, { k: v.k, ord: Z(v.ord, 1e14), ...f(v) }); n++; } else skip++; }
    for (const [d, v] of Object.entries(o.tage)) if (D(d) && ob(v)) {   // Haken werden vereint, der Tageswert danach neu berechnet
      const had = S.days.get(d), c = cleanDay(v), u = had?.u || c.u, sc0 = Math.max(had?.sc || 0, c.sc); Store.write('day', d, { ...c, sc: sc0, ...(u ? { u } : {}) });
      if (u) Store.write('day', d, { sc: Math.round(scoreNow(d) * 1000) / 1000 }); n++;
    } else skip++;
  });
  if ((o.eintraege[PLAY]?.lang || 'de') !== LANG) umbenennen(LANG);   // sonst würde aus einer eigenen Einheit „Push“ plötzlich „Drücken“
  put(PLAY, { k: 'game', lang: LANG }); tidyProgs(); if (window.Native?.remind) Native.remind(S.items.get(PLAY)?.rem || '');
  closeSheet(); toast(`${n} entries restored${skip ? `, ${skip} invalid ones skipped` : ''}`);
}
{ const d = document.createElement('datalist'); d.id = 'uebungen'; d.innerHTML = UEBUNGEN.map(n => `<option value="${esc(n)}">`).join(''); document.body.append(d); }
window.onImport = restore; window.onSaved = () => { put(PLAY, { k: 'game', sav: today() }); toast("Saved"); };
// Schritte aus dem Sensor der Android-App. Der höhere Wert gilt.
function syncSteps() { if (!window.Native || !S.ready) return; const a = role('schritte'); if (!a) return; if (S.items.get(PLAY)?.auto !== a.id) put(PLAY, { k: 'game', auto: a.id }); let o = {}; try { o = JSON.parse(Native.steps()); } catch {} let neu = 0; Store.batch(() => { for (const d in o) if (o[d] > val(d, a.id)) { log(d, { v: { [a.id]: o[d] } }); neu++; } }); if (!neu && !U.first) { U.first = 1; render(); } }
window.onSteps = syncSteps; window.onRemind = () => { if (Native.remindOk?.() !== false && S.items.get(PLAY)?.rem) toast(`Reminder at ${S.items.get(PLAY).rem}`); render(); };
window.onBack = () => { if ($('#stage').open && $('#sheet').open) closeSheet(); else if ($('#stage').open) closeStage(); else if ($('#sheet').open) closeSheet(); else if (U.tab !== 'heute') go('heute'); else return 0; return 1; };
document.addEventListener('change', e => { if (e.target.id === 'imp' && e.target.files[0]) e.target.files[0].text().then(restore); });
document.addEventListener('change', e => { const id = e.target.dataset?.edit, v = e.target.value.trim(); if (id && v && item(id)) put(id, { t: v }); });

const FORM = {
  einText: f => { if (!String(f.t || '').trim()) { toast("Paste your text first"); return false; } einErgebnis(String(f.t)); return false; }, ...LESEFORM, buchName: (f, id) => { if (!f.n) return false; put(id, { t: String(f.n).slice(0, 120) }); toast("Renamed"); return false; },
  remind: f => { if (!/^\d\d:\d\d$/.test(f.at)) return false; put(PLAY, { k: 'game', rem: f.at }); Native.remind(f.at); Native.askRemind?.(); closeSheet(); if (Native.remindOk?.() !== false) toast(`Reminder at ${f.at}`); },
  introTodo: f => { if (f.t) { const l = $('#picks'); l.insertAdjacentHTML('beforeend', `<button type="button" data-act="introPick" aria-pressed="true">${esc(f.t)}</button>`); } },
  aims: f => {
    // Eine Zeile ist ein Ziel. Zeilen mit Strich darunter werden seine Stichpunkte, außer die ganze Liste hat Striche.
    const roh = f.t.split('\n').filter(x => x.trim()), strich = x => /^\s*[-•*–]\s*/.test(x), liste = roh.length && strich(roh[0]), l = [], room = 100 - all('aim').length;
    for (const x of roh) { const t = ohneStrich(x); if (!t) continue; if (!liste && strich(x) && l.length) l.at(-1).ch.push({ t: t.slice(0, 200), d: null }); else l.push({ t, ch: [] }); }
    if (!l.length) return false; if (room <= 0) { toast("You have 100 goals. Delete one first."); return false; }
    Store.batch(() => l.slice(0, room).forEach(({ t, ch }, i) => make('aim', { t: t.slice(0, 300), h: +f.h, ord: Date.now() + i, ...(ch.length ? { ch: ch.slice(0, 60) } : {}) }))); toast(l.length > room ? `${room} written down, no more than 100 fit` : l.length === 1 ? "Goal written down" : `${l.length} goals written down`);
  },
  aim: (f, id) => { if (!f.t) return false; put(id, { t: f.t, h: +f.h, txt: f.txt, f1: f.f1, f2: f.f2, f3: f.f3 }); openSheet('aims'); toast("Saved"); },
  punkt: (f, id) => { const l = punkte(item(id)), t = ohneStrich(f.t); if (!t) return; if (l.length >= 60) { toast("60 bullet points are enough for one goal"); return false; } put(id, { step: '', ch: [...l, { t: t.slice(0, 200), d: null }] }); },
  review: (f, id) => { if (!Object.values(f).some(Boolean)) { toast("Write at least one answer"); return false; } put('rev-' + id, { k: 'rev', d: id, ord: Date.now(), ...f }); closeSheet(); toast("Review saved"); },
  todoEdit: (f, id) => { if (!f.t) return false; Store.batch(() => { if (f.top) all('todo').filter(t => t.top).forEach(t => put(t.id, { top: false })); put(id, { t: f.t, cue: f.cue, mini: f.mini, top: !!f.top }); }); openSheet('editTodos'); toast("Saved"); },
  weight: f => { const v = Math.round(toNum(f.v) * 10) / 10; if (!(v >= 30 && v <= 350) || !DAY.test(f.d) || f.d > today()) { toast("Please check weight in kg and the day"); return false; } log(f.d, { w: v }); toast(kg(v) + " entered"); },
  weightgoal: f => { const v = f.g ? Math.round(toNum(f.g) * 10) / 10 : 0; if (f.g && !(v >= 30 && v <= 350)) { toast("Please enter weight in kg"); return false; } put(WG, { k: 'weight', goal: v }); toast(v ? "Goal saved" : "Goal removed"); },
  sleep: f => { const m = span(f.b, f.w); if (!m || m > 960) { toast("Please check the times"); return false; } const old = day(U.day).sl; saveSleep(U.day, { m: old?.m && old.b === f.b && old.w === f.w ? old.m : m, b: f.b, w: f.w, q: +f.q || 0 }); closeSheet(); toast(hm(day(U.day).sl.m) + " entered"); },
  sleepgoal: f => { const g = toNum(f.g); if (!(g >= 0 && g <= 14)) { toast("Please enter hours as a number"); return false; } put(SLEEP, { k: 'sleep', goal: Math.round(g * 60) }); toast("Goal saved"); },
  todo: f => { if (f.t) make('todo', { t: f.t }); }, once: f => { if (f.t) make('todo', { t: f.t, once: true, doneOn: null }); },
  einheit: f => { if (f.t) make('plan', { n: f.t.slice(0, 40), d: [] }); },
  ex: (f, id) => { if (!f.t) return; const p = planNow(), plan = id && item(id) ? id : p ? p.id : make('plan', { n: "My workout", d: [] }); make('ex', { ...readEx(f.t), plan }); },
  editEx: (f, id) => { const r = toNum(f.r), kg = toNum(f.kg) || 0; if (!f.n) return false; put(id, { n: f.n, plan: f.plan, note: f.note, opt: f.opt === '1', u: f.u, z: r > 0 ? { s: Math.min(20, Math.max(1, Math.round(toNum(f.s)) || 1)), r, kg } : null }); openSheet('ex', id); },
  editPlan: (f, id) => { if (!f.n) return false; put(id, { n: f.n }); toast("Renamed"); },
  set: (f, id) => { const kg = f.kg ? toNum(f.kg) : 0, e = item(id), r = isMin(e) ? toNum(f.r) : Math.round(toNum(f.r)); if (!(kg >= 0 && kg <= 1000) || !(r > 0 && r <= 500)) { toast("Please enter numbers"); return false; }
    const was = gymLog(id).filter(x => x.d !== today()), top = was.length ? Math.max(...was.map(x => topSet(x.sets).kg)) : e.z?.kg || 0; log(today(), { gym: { [id]: [...(day(today()).gym?.[id] || []), { kg, r }] } }); toast(top && kg > top ? `New record: ${nf(kg, 2)} kg` : "Set saved"); },
  amount: (f, id) => { const v = toNum(f.v); if (!(v >= 0)) { toast("Please enter a number"); return false; } log(U.day, { v: { [id]: v } }); closeSheet(); },
  social: f => { const v = Math.round(toNum(f.v)); if (!(v >= 0 && v <= 1440)) { toast("Please enter minutes as a number"); return false; } log(U.day, { soc: v }); closeSheet(); },
  area: (f, id) => { const o = { n: f.n, unit: f.unit, goal: Math.max(0, toNum(f.goal) || 0) }; if (!o.n || !o.unit) return false; if (id) put(id, o); else make('area', { ...o, c: 'blue' }); closeSheet(); },
  book: f => { if (!f.t) return false; make('book', { t: f.t, pages: Math.max(0, Math.round(toNum(f.pages)) || 0), at: Math.max(0, Math.round(toNum(f.at)) || 0) }); closeSheet(); },
  page: (f, id) => { const at = Math.round(toNum(f.at)); if (!(at >= 0)) { toast("Please enter a page number"); return false; } const b = item(id); readTo(b, b.pages ? Math.min(at, b.pages) : at); closeSheet(); },
  card: (f, id) => { if (!f.w || !f.de) return false; const o = f.l === 'ar' ? { ar: f.w, tr: f.tr || '', de: f.de } : { l: f.l, tr: f.w, de: f.de }; if (id) put(id, { ...o, les: null }); else { make('card', { ...o, box: 0, due: today() }); toast("Word saved"); } closeSheet(); },
  focus: f => { const a = f.area && item(f.area); setF({ at: Date.now(), min: +f.min, area: f.area, n: a ? a.n : "Focus" }); closeSheet(); focusRun(); }
};
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
  const o = Object.fromEntries([...new FormData(f)].map(([k, v]) => [k, String(v).trim()]));
  if (FORM[f.dataset.form](o, f.dataset.id) !== false) f.querySelectorAll('input,textarea').forEach(i => (i.value = i.defaultValue)); if (f.classList.contains('addrow')) f.querySelector('input').focus();
});

// Meldungen aus der Android-Hülle
const melde = k => toast({ speicher: "Saving didn't work. Is storage full?", bild: "Couldn’t open the image", auswahl: "No file picker found", schritte: "I can't count without permission. You find it in the app settings under Permissions.", mitteilung: "No reminder without permission. You find it in the app settings under Notifications." }[k] || "That didn't work");
/* ---------- Sprache der App ---------- */
const merkSprache = l => { try { localStorage.setItem('app-sprache', l); } catch {} window.name = 'app-sprache:' + l; };
function umbenennen(l) {   // nur Namen, die genau so mitgeliefert wurden
  const karte_ = p => new Map(p.map(([d, e]) => (l === 'en' ? [d, e] : [e, d]))), n = karte_(NAMEN), u = karte_(EINHEITEN);
  Store.batch(() => { for (const [id, v] of S.items) { const p = {}; if (['area', 'plan', 'ex'].includes(v.k) && n.has(v.n)) p.n = n.get(v.n); if (v.k === 'todo' && n.has(v.t)) p.t = n.get(v.t); if (v.k === 'area' && u.has(v.unit)) p.unit = u.get(v.unit); if (Object.keys(p).length) put(id, p); } });
}
function spracheAbgleichen() {
  if (S.mode === 'dead') return; const l = S.items.get(PLAY)?.lang; if (l === LANG) return;
  if (l && !window.SPRACHE_GEWAEHLT) { merkSprache(l); location.reload(); return; }
  if ((l || 'de') !== LANG) umbenennen(LANG); put(PLAY, { k: 'game', lang: LANG });   // Daten ohne Angabe sind deutsch
}

/* ---------- Start ---------- */
let known = today();
// Neuer Tag. Ist noch ein Dialog offen, gehört die Eingabe zum alten Tag, also erst danach umschalten.
function rollover() { if (known === today() || $('#sheet').open) return; if (U.day === known) U.day = today(); known = today(); if (S.ready) render(); }
setInterval(rollover, 20000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.ready) { rollover(); render(); } });
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (VIEW[h] && h !== U.tab) go(h); });
if (VIEW[location.hash.slice(1)]) U.tab = location.hash.slice(1);
/* ---------- Neue Versionen der Android-App ---------- */
const fassung = () => { try { return JSON.parse(Native.update()); } catch { return {}; } };
function versionZeile() {
  if (!window.Native?.suchen) return ''; const f = fassung();
  return `<section><h3>App</h3><div class="list flat"><button class="row" data-act="version"><span class="grow"><span class="t">Version ${esc(f.name || '')}</span><span class="s">${U.neu === 'bereit' ? "New version downloaded. Tap to switch" : f.apk ? "New app file available. Tap to download" : U.sucht ? "Checking" : "Updates itself. Tap to check now"}</span></span>${svgNext()}</button></div></section>`;
}
// Gewechselt wird nur, wenn gerade nichts offen ist und niemand tippt
const ruhig = () => S.ready && !$('#sheet').open && !$('#stage').open && !getF() && !document.activeElement?.matches?.('input,textarea,select');
window.onUpdate = (e, gefragt) => {
  U.sucht = false; if (e === 'bereit' || e === 'apk') U.neu = e;
  if (gefragt) toast({ bereit: "New version downloaded", apk: "New app file available", aktuell: "You have the latest version", offline: "Can’t connect right now. Try again later" }[e]);
  render();
};
let fort = 0;
document.addEventListener('visibilitychange', () => { if (document.hidden) fort = Date.now(); else if (U.neu === 'bereit' && Date.now() - fort > 10000 && ruhig()) Native.neu(); });
function neuDa() {
  if (!window.Native?.update) return; const n = fassung().name; if (!n) return;
  try { const v = localStorage.getItem('version-zuletzt'); localStorage.setItem('version-zuletzt', n); if (v && v !== n) toast(`TaG is now on version ${n}`); } catch {}
}

Store.start(render).then(() => { spracheAbgleichen(); syncSteps(); if (S.mode !== 'dead') tidyProgs(); if (window.Native?.remind && S.mode !== 'dead') Native.remind(S.items.get(PLAY)?.rem || ''); if (getF()) focusRun(); setTimeout(() => { geteilt(); raeumeRegal(); }, 400); });

// Speicher, Datum, Rechnen, Diagramme
const LANG = document.documentElement.lang === 'en' ? 'en' : 'de';
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (n, d = 1) => Number(n || 0).toLocaleString('de-DE', { maximumFractionDigits: d });
const toNum = v => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : NaN; };
const raw = n => (LANG === 'en' ? String(n ?? 0) : String(n ?? 0).replace('.', ','));   // für Eingabefelder, ohne Tausenderpunkt
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const WD = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

// Ein Tag ist immer ein lokales Datum als Text: 2026-12-24
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const asDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const plus = (s, n) => { const d = asDate(s); d.setDate(d.getDate() + n); return iso(d); };
const today = () => iso(new Date());
const wday = s => (asDate(s).getDay() + 6) % 7;
const say = (s, o = { day: 'numeric', month: 'long' }) => asDate(s).toLocaleDateString('de-DE', o);
const range = (end, n) => Array.from({ length: n }, (_, i) => plus(end, i - n + 1));

/* Speicher. items: alles, was man anlegt (k = Art). days: ein Dokument pro Tag mit
   done{todo:1}, v{bereich:menge}, gym{uebung:[{kg,r}]}, g{spiel:{b,n,l}}, fok, soc, cards, sc (Tageswert 0..1) */
const S = { items: new Map(), days: new Map(), ready: false, mode: 'wait', msg: '' };
const Store = (() => {
  let itemCol, dayCol, onChange = () => {};
  const pend = new Map(), busy = new Set();
  const merge = (a, b) => { const o = { ...a }; for (const k in b) o[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? merge(o[k] && typeof o[k] === 'object' ? o[k] : {}, b[k]) : b[k]; return o; };
  const KEY = 'fortschritt-lokal'; let held = false;
  const saveLocal = () => { if (held) return; if (window.Native) return void Native.save(JSON.stringify({ i: [...S.items], d: [...S.days] })); try { localStorage.setItem(KEY, JSON.stringify({ i: [...S.items], d: [...S.days] })); } catch { S.msg = 'Dieses Gerät kann nichts speichern.'; } };
  const mapOf = kind => (kind === 'day' ? S.days : S.items);
  const colOf = kind => (kind === 'day' ? dayCol : itemCol);
  async function flush(key) {
    if (busy.has(key)) return;
    busy.add(key);
    while (pend.has(key)) {
      const { kind, id, patch, fresh, tries = 0 } = pend.get(key); pend.delete(key);
      try { const ref = colOf(kind).doc(id); if (patch === null) await ref.delete(); else if (fresh) await ref.set(patch); else await ref.update(patch); }
      catch (e) {
        const later = pend.get(key);
        if (e?.code === 'unavailable' && tries < 3) { pend.set(key, { kind, id, fresh: fresh || later?.fresh, patch: later ? (later.patch === null ? null : merge(patch || {}, later.patch)) : patch, tries: tries + 1 }); await new Promise(r => setTimeout(r, 800 * (tries + 1) + Math.random() * 500)); }
        else { S.msg = e?.code === 'quota_exceeded' ? 'Der Speicher ist voll.' : 'Die letzte Änderung wurde nicht gespeichert. Lade die Seite neu und versuch es noch einmal.'; onChange(); }
      }
    }
    busy.delete(key);
  }
  function write(kind, id, patch) {
    const map = mapOf(kind), had = map.get(id);
    if (patch === null) map.delete(id); else map.set(id, had ? merge(had, patch) : patch);
    if (S.mode === 'local') saveLocal();
    else {
      const key = kind + id, p = pend.get(key);
      pend.set(key, { kind, id, fresh: p ? p.fresh : !had, patch: patch === null ? null : p?.patch ? merge(p.patch, patch) : patch });
      setTimeout(flush, 60, key);
    }
    onChange();
  }
  function listen(col, kind) {
    return new Promise(done => {
      const t = setTimeout(() => { S.msg = 'Deine Daten sind gerade nicht erreichbar. Prüfe die Verbindung.'; onChange(); }, 10000);
      col.onSnapshot(snap => {
        const m = mapOf(kind); m.clear();
        for (const d of snap.docs) m.set(d.id, d.data());
        for (const p of pend.values()) if (p.kind === kind) { if (p.patch === null) m.delete(p.id); else m.set(p.id, merge(m.get(p.id) || {}, p.patch)); }
        if (!snap.metadata.fromCache) { clearTimeout(t); if (S.msg.startsWith('Deine Daten sind')) S.msg = ''; done(); }
        if (S.ready) onChange();
      }, () => { clearTimeout(t); S.msg = 'Die Verbindung zum Speicher ist unterbrochen. Lade die Seite neu.'; S.mode = 'dead'; onChange(); });
    });
  }
  async function start(cb) {
    onChange = cb;
    if (window.Native) {   // Android-App: alles liegt in einer Datei auf dem Handy
      S.mode = 'local'; try { const o = JSON.parse(Native.load()); S.items = new Map(o.i); S.days = new Map(o.d); } catch { S.mode = 'dead'; S.msg = 'Deine Daten konnten nicht gelesen werden. Es wird nichts überschrieben.'; }
      S.ready = true; return cb();
    }
    let db = null, id = null;
    try { const c = window.claude; if (c?.use) { const [d, u] = await Promise.all([c.use('db'), c.use('user')]); db = d; id = u ? await u.id() : null; } } catch { db = null; }
    if (db && id) {
      S.mode = 'cloud'; itemCol = db.collection('data/users/' + id); dayCol = db.collection('data/users/' + id + '/lists/days');
      await Promise.all([listen(itemCol, 'item'), listen(dayCol, 'day')]);
    } else {
      S.mode = 'local'; if (window.claude) S.msg = 'Du bist nicht angemeldet. Einträge bleiben nur in diesem Browser.'; else navigator.storage?.persist?.().catch(() => {});
      const read = () => { const o = JSON.parse(localStorage.getItem(KEY)); if (o) { S.items = new Map(o.i); S.days = new Map(o.d); } };
      if (!window.claude) try { if (!localStorage.getItem(KEY)) { const r = await fetch('start.json'); if (r.ok) localStorage.setItem(KEY, await r.text()); } } catch {}   // Testversion im Browser: gleicher Anfang wie in der App
      try { read(); } catch { try { localStorage.setItem(KEY + '-defekt', localStorage.getItem(KEY)); } catch {} S.msg = 'Der Speicher war beschädigt. Spiel unter „Übersicht“ deine letzte Sicherung ein.'; }
      addEventListener('storage', e => { if (e.key === KEY) try { read(); onChange(); } catch {} });
    }
    S.ready = true; cb();
  }
  const batch = f => { held = true; try { f(); } finally { held = false; } if (S.mode === 'local') saveLocal(); };   // viele Änderungen, einmal speichern
  const idle = () => new Promise(r => { const t = () => (pend.size || busy.size ? setTimeout(t, 50) : r()); setTimeout(t, 80); });   // alles beim Server angekommen
  return { start, write, merge, batch, idle };
})();

const all = k => [...S.items].filter(([, v]) => v.k === k).map(([id, v]) => ({ id, ...v })).sort((a, b) => (a.ord ?? 0) - (b.ord ?? 0));
const item = id => (S.items.has(id) ? { id, ...S.items.get(id) } : null);
const put = (id, patch) => { Store.write('item', id, patch); fresh(); };
const make = (k, o) => { const id = uid(); Store.write('item', id, { k, ord: Date.now(), ...o }); fresh(); return id; };
const kill = id => { Store.write('item', id, null); fresh(); };
// Ändern sich To-dos, Ziele oder Programme, wird der gespeicherte Wert des heutigen Tages gleich angepasst
let stale = false;
function fresh() {
  if (stale) return; stale = true;
  queueMicrotask(() => { stale = false; const d = today(), x = S.days.get(d); if (!S.ready || S.mode === 'dead' || !x) return; const u = defs(d), sc = Math.round(scoreNow(d) * 1000) / 1000; if (x.sc !== sc || JSON.stringify(x.u) !== JSON.stringify(u)) Store.write('day', d, { sc, u }); });
}
const day = d => S.days.get(d) || {};

// Trainingspläne: plan {n, d: Wochentage}. ex {n, plan, z: {s, r, kg}, u: 'min' bei Zeitübungen, note, opt}
const plaene = () => all('plan').filter(p => !p.arch);   // frühere Pläne bleiben erhalten, zählen aber nicht
const exOf = pid => all('ex').filter(e => (e.plan || '') === pid);
const trainedOn = (p, d) => exOf(p.id).some(e => day(d).gym?.[e.id]?.length);
function gymUnit(d) {   // an geplanten Tagen zählt der Anteil der Übungen, sonst zählt freies Training ganz
  const x = day(d).gym || {}, due = plaene().filter(p => p.d?.includes(wday(d))).flatMap(p => exOf(p.id)).filter(e => !e.opt), did = Object.values(x).filter(v => v.length).length;
  if (due.length) { const n = due.filter(e => x[e.id]?.length).length; return { p: n / due.length, n, of: due.length }; }
  return did ? { p: 1, n: did, of: 0 } : null;
}

/* Was an einem Tag zählt: tägliche To-dos, Bereiche mit Ziel, geplantes Training, Schlaf, ein Denkspiel.
   Jeder Tag merkt sich seine Ziele (u). Neue Ziele ändern deshalb nie, was gestern war. */
function defs(d) {
  const o = all('todo').filter(t => !t.once).map(t => 't:' + t.id), due = plaene().filter(p => p.d?.includes(wday(d))).flatMap(p => exOf(p.id)).filter(e => !e.opt).length;
  if (due) o.push('g:' + due);
  for (const a of all('area')) if (a.goal > 0) o.push(`a:${a.id}:${a.goal}`);
  const sg = S.items.get('schlaf'); if (sg?.goal > 0 && sg.since && d >= sg.since) o.push('s:' + sg.goal);
  if (S.items.get('spiel')?.denk !== false) o.push('d');
  return o.concat(progDef(d));
}
function units(d) {
  const x = day(d), l = d < today() && Array.isArray(x.u) ? x.u : defs(d), did = Object.values(x.gym || {}).filter(v => v?.length).length;
  const out = l.map(t => { const [k, a, b] = String(t).split(':'); return k === 't' ? (x.done?.[a] ? 1 : 0) : k === 'p' ? (x.pr?.[a] ? 1 : 0) : k === 'g' ? Math.min(1, did / (+a || 1)) : k === 'a' ? Math.min(1, (+x.v?.[a] || 0) / (+b || 1)) : k === 's' ? Math.min(1, (+x.sl?.m || 0) / (+a || 1)) : Object.values(x.g || {}).some(g => g?.n) ? 1 : 0; }).map(p => ({ p }));
  if (did && !l.some(t => String(t).startsWith('g:'))) out.push({ p: 1 });
  return out;
}
const scoreNow = d => { const u = units(d); return u.length ? u.reduce((s, x) => s + x.p, 0) / u.length : 0; };
const score = d => (d === today() ? scoreNow(d) : day(d).sc || 0);
function log(d, patch) {   // schreibt in den Tag und hält den Tageswert fest
  const had = S.days.get(d); S.days.set(d, Store.merge(had || {}, patch)); const sc = Math.round(scoreNow(d) * 1000) / 1000;
  if (had) S.days.set(d, had); else S.days.delete(d);
  Store.write('day', d, { ...patch, sc, u: d < today() && Array.isArray(had?.u) ? had.u : defs(d) });
}
const HIT = .8;

// Kraft: bestes Gewicht eines Trainings und geschätztes Maximum (Epley)
const topSet = sets => sets.reduce((a, b) => (b.kg > a.kg || (b.kg === a.kg && b.r > a.r) ? b : a));
const oneRep = sets => Math.max(...sets.map(s => (s.r > 1 ? s.kg * (1 + s.r / 30) : s.kg)));
// von: dieselbe Übung aus einem anderen Plan. Beide teilen sich ihren Verlauf, in beide Richtungen
const gymIds = id => { const l = [id], ex = all('ex'); for (let i = 0; i < l.length; i++) { const v = S.items.get(l[i])?.von; if (v && !l.includes(v)) l.push(v); for (const e of ex) if (e.von === l[i] && !l.includes(e.id)) l.push(e.id); } return l; };
const gymLog = id => { const ids = gymIds(id); return [...S.days].map(([d, x]) => ({ d, sets: ids.map(k => x.gym?.[k]).find(s => s?.length) })).filter(x => x.sets).sort((a, b) => (a.d < b.d ? -1 : 1)); };

// Zeichnungen
// Phosphor Icons, MIT-Lizenz
const ICON = {
  idee: '<path d="M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"/>',
  ziel: '<path d="M221.87,83.16A104.1,104.1,0,1,1,195.67,49l22.67-22.68a8,8,0,0,1,11.32,11.32l-96,96a8,8,0,0,1-11.32-11.32l27.72-27.72a40,40,0,1,0,17.87,31.09,8,8,0,1,1,16-.9,56,56,0,1,1-22.38-41.65L184.3,60.39a87.88,87.88,0,1,0,23.13,29.67,8,8,0,0,1,14.44-6.9Z"/>',
  lesen: '<path d="M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"/>',
  arabisch: '<path d="M247.15,212.42l-56-112a8,8,0,0,0-14.31,0l-21.71,43.43A88,88,0,0,1,108,126.93,103.65,103.65,0,0,0,135.69,64H160a8,8,0,0,0,0-16H104V32a8,8,0,0,0-16,0V48H32a8,8,0,0,0,0,16h87.63A87.76,87.76,0,0,1,96,116.35a87.74,87.74,0,0,1-19-31,8,8,0,1,0-15.08,5.34A103.63,103.63,0,0,0,84,127a87.55,87.55,0,0,1-52,17,8,8,0,0,0,0,16,103.46,103.46,0,0,0,64-22.08,104.18,104.18,0,0,0,51.44,21.31l-26.6,53.19a8,8,0,0,0,14.31,7.16L148.94,192h70.11l13.79,27.58A8,8,0,0,0,240,224a8,8,0,0,0,7.15-11.58ZM156.94,176,184,121.89,211.05,176Z"/>',
  irakisch: '<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',
  schritte: '<path d="M208.06,184H152a8,8,0,0,0-8,8v12a36,36,0,0,0,72.05,0V192A8,8,0,0,0,208.06,184Zm-8,20a20,20,0,0,1-40,0v-4h40ZM104,160h-56a8,8,0,0,0-8,8v12A36,36,0,0,0,112,180V168A8,8,0,0,0,104,160Zm-8,20a20,20,0,0,1-40,0v-4H96ZM76,16C64.36,16,53.07,26.31,44.2,45c-13.93,29.38-18.56,73,.29,96a8,8,0,0,0,6.2,2.93h50.55a8,8,0,0,0,6.2-2.93c18.85-23,14.22-66.65.29-96C98.85,26.31,87.57,16,76,16ZM97.15,128H54.78c-11.4-18.1-7.21-52.7,3.89-76.11C65.14,38.22,72.17,32,76,32s10.82,6.22,17.3,19.89C104.36,75.3,108.55,109.9,97.15,128Zm57.61,40h50.55a8,8,0,0,0,6.2-2.93c18.85-23,14.22-66.65.29-96C202.93,50.31,191.64,40,180,40s-22.89,10.31-31.77,29c-13.93,29.38-18.56,73,.29,96A8.05,8.05,0,0,0,154.76,168Zm8-92.11C169.22,62.22,176.25,56,180,56s10.82,6.22,17.29,19.89c11.1,23.41,15.29,58,3.9,76.11H158.85C147.45,133.9,151.64,99.3,162.74,75.89Z"/>',
  schlaf: '<path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"/>',
  bereich: '<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Z"/>',
  fokus: '<path d="M128,40a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,40Zm0,176a80,80,0,1,1,80-80A80.09,80.09,0,0,1,128,216ZM173.66,90.34a8,8,0,0,1,0,11.32l-40,40a8,8,0,0,1-11.32-11.32l40-40A8,8,0,0,1,173.66,90.34ZM96,16a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H104A8,8,0,0,1,96,16Z"/>',
  heute: '<path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',
  gym: '<path d="M248,120h-8V88a16,16,0,0,0-16-16H208V64a16,16,0,0,0-16-16H168a16,16,0,0,0-16,16v56H104V64A16,16,0,0,0,88,48H64A16,16,0,0,0,48,64v8H32A16,16,0,0,0,16,88v32H8a8,8,0,0,0,0,16h8v32a16,16,0,0,0,16,16H48v8a16,16,0,0,0,16,16H88a16,16,0,0,0,16-16V136h48v56a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16v-8h16a16,16,0,0,0,16-16V136h8a8,8,0,0,0,0-16ZM32,168V88H48v80Zm56,24H64V64H88V192Zm104,0H168V64h24V175.82c0,.06,0,.12,0,.18s0,.12,0,.18V192Zm32-24H208V88h16Z"/>',
  lernen: '<path d="M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64ZM160,88h40a8,8,0,0,1,0,16H160a8,8,0,0,1,0-16Zm48,40a8,8,0,0,1-8,8H160a8,8,0,0,1,0-16h40A8,8,0,0,1,208,128Zm0,32a8,8,0,0,1-8,8H160a8,8,0,0,1,0-16h40A8,8,0,0,1,208,160Z"/>',
  denken: '<path d="M220.27,158.54a8,8,0,0,0-7.7-.46,20,20,0,1,1,0-36.16A8,8,0,0,0,224,114.69V72a16,16,0,0,0-16-16H171.78a35.36,35.36,0,0,0,.22-4,36.11,36.11,0,0,0-11.36-26.24,36,36,0,0,0-60.55,23.62,36.56,36.56,0,0,0,.14,6.62H64A16,16,0,0,0,48,72v32.22a35.36,35.36,0,0,0-4-.22,36.12,36.12,0,0,0-26.24,11.36,35.7,35.7,0,0,0-9.69,27,36.08,36.08,0,0,0,33.31,33.6,35.68,35.68,0,0,0,6.62-.14V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V165.31A8,8,0,0,0,220.27,158.54ZM208,208H64V165.31a8,8,0,0,0-11.43-7.23,20,20,0,1,1,0-36.16A8,8,0,0,0,64,114.69V72h46.69a8,8,0,0,0,7.23-11.43,20,20,0,1,1,36.16,0A8,8,0,0,0,161.31,72H208v32.23a35.68,35.68,0,0,0-6.62-.14A36,36,0,0,0,204,176a35.36,35.36,0,0,0,4-.22Z"/>',
  verlauf: '<path d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V156.69l50.34-50.35a8,8,0,0,1,11.32,0L128,132.69,180.69,80H160a8,8,0,0,1,0-16h40a8,8,0,0,1,8,8v40a8,8,0,0,1-16,0V91.31l-58.34,58.35a8,8,0,0,1-11.32,0L96,123.31l-56,56V200H224A8,8,0,0,1,232,208Z"/>',
  ton: '<path d="M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55Zm54-106.08a40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.58,24,24,0,0,0,0-31.72,8,8,0,0,1,12-10.58ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"/>',
  gear: '<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',
  handy: '<path d="M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z"/>',
  glocke: '<path d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z"/>',
  weg: '<path d="M200,168a32.06,32.06,0,0,0-31,24H72a32,32,0,0,1,0-64h96a40,40,0,0,0,0-80H72a8,8,0,0,0,0,16h96a24,24,0,0,1,0,48H72a48,48,0,0,0,0,96h97a32,32,0,1,0,31-40Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,200,216Z"/>',
  schild: '<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',
  buch: '<path d="M184,112a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h64A8,8,0,0,1,184,112Zm-8,24H112a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm48-88V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM48,208H72V48H48Zm160,0V48H88V208H208Z"/>',
  stern: '<path d="M239.35,70.08a13.41,13.41,0,0,0-11.77-9.28l-36.94-2.92L176.43,24.22a13.51,13.51,0,0,0-24.86,0L137.36,57.88,100.42,60.8a13.39,13.39,0,0,0-7.66,23.58l28.06,23.68-8.56,35.39a13.32,13.32,0,0,0,5.1,13.91,13.51,13.51,0,0,0,15,.69L164,139l31.65,19.06a13.54,13.54,0,0,0,15-.69,13.34,13.34,0,0,0,5.09-13.91l-8.56-35.39,28.06-23.68A13.32,13.32,0,0,0,239.35,70.08ZM193.08,99a8,8,0,0,0-2.61,8l8.28,34.21L168.13,122.8a8,8,0,0,0-8.25,0l-30.62,18.43L137.54,107a8,8,0,0,0-2.62-8L108,76.26l35.52-2.81a8,8,0,0,0,6.74-4.87L164,35.91l13.79,32.67a8,8,0,0,0,6.74,4.87l35.53,2.81Zm-105,24.18L29.66,181.66a8,8,0,0,1-11.32-11.32l58.45-58.45a8,8,0,0,1,11.32,11.32Zm10.81,49.87a8,8,0,0,1,0,11.31L45.66,237.66a8,8,0,0,1-11.32-11.32l53.27-53.26A8,8,0,0,1,98.92,173.08Zm73-1a8,8,0,0,1,0,11.32l-54.28,54.28a8,8,0,0,1-11.32-11.32l54.29-54.28A8,8,0,0,1,171.94,172.06Z"/>',
  waage: '<path d="M208,40H48A16,16,0,0,0,32,56V200a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V56A16,16,0,0,0,208,40Zm0,160H48V56H208ZM72,120a56,56,0,0,1,112,0,8,8,0,0,1-16,0,40,40,0,0,0-32-39.2V104a8,8,0,0,1-16,0V80.800A40,40,0,0,0,88,120a8,8,0,0,1-16,0Z"/>',
  marke: '<path d="M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z"/>',
  marke_f: '<path d="M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Z"/>',
  liste: '<path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/>',
  suche: '<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',
  bin: '<path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/>',
  edit: '<path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/>',
  plus: '<path d="M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z"/>',
  x: '<path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"/>',
  check: '<path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"/>',
  next: '<path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"/>',
  back: '<path d="M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z"/>',
  heute_f: '<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"/>',
  gym_f: '<path d="M200,64V192a16,16,0,0,1-16,16H168a16,16,0,0,1-16-16V136H104v56a16,16,0,0,1-16,16H72a16,16,0,0,1-16-16V64A16,16,0,0,1,72,48H88a16,16,0,0,1,16,16v56h48V64a16,16,0,0,1,16-16h16A16,16,0,0,1,200,64ZM36,72H32A16,16,0,0,0,16,88v32H8.27A8.18,8.18,0,0,0,0,127.47,8,8,0,0,0,8,136h8v32a16,16,0,0,0,16,16h4a4,4,0,0,0,4-4V76A4,4,0,0,0,36,72Zm220,55.47a8.18,8.18,0,0,0-8.25-7.47H240V88a16,16,0,0,0-16-16h-4a4,4,0,0,0-4,4V180a4,4,0,0,0,4,4h4a16,16,0,0,0,16-16V136h8A8,8,0,0,0,256,127.47Z"/>',
  lernen_f: '<path d="M232,48H168a32,32,0,0,0-32,32v87.73a8.17,8.17,0,0,1-7.47,8.25,8,8,0,0,1-8.53-8V80A32,32,0,0,0,88,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,23.94,7.9,7.9,0,0,0,5.12,7.55A8,8,0,0,0,136,232a24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM208,168H168.27a8.17,8.17,0,0,1-8.25-7.47,8,8,0,0,1,8-8.53h39.73a8.17,8.17,0,0,1,8.25,7.47A8,8,0,0,1,208,168Zm0-32H168.27a8.17,8.17,0,0,1-8.25-7.47,8,8,0,0,1,8-8.53h39.73a8.17,8.17,0,0,1,8.25,7.47A8,8,0,0,1,208,136Zm0-32H168.27A8.17,8.17,0,0,1,160,96.53,8,8,0,0,1,168,88h39.73A8.17,8.17,0,0,1,216,95.47,8,8,0,0,1,208,104Z"/>',
  denken_f: '<path d="M165.78,224H208a16,16,0,0,0,16-16V170.35A8,8,0,0,0,212.94,163a23.37,23.37,0,0,1-8.94,1.77c-13.23,0-24-11.1-24-24.73s10.77-24.73,24-24.73a23.37,23.37,0,0,1,8.94,1.77A8,8,0,0,0,224,109.65V72a16,16,0,0,0-16-16H171.78a35.36,35.36,0,0,0,.22-4,36,36,0,0,0-72,0,35.36,35.36,0,0,0,.22,4H64A16,16,0,0,0,48,72v32.22a35.36,35.36,0,0,0-4-.22,36,36,0,0,0,0,72,35.36,35.36,0,0,0,4-.22V208a16,16,0,0,0,16,16h42.22"/>',
  verlauf_f: '<path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM200,192H56a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v76.69l34.34-34.35a8,8,0,0,1,11.32,0L128,132.69,172.69,88H144a8,8,0,0,1,0-16h48a8,8,0,0,1,8,8v48a8,8,0,0,1-16,0V99.31l-50.34,50.35a8,8,0,0,1-11.32,0L104,131.31l-40,40V176H200a8,8,0,0,1,0,16Z"/>',
};
const svg = n => `<svg class="i" viewBox="0 0 256 256" aria-hidden="true">${ICON[n]}</svg>`;
const iconBtn = (n, label, attrs, cls = '') => `<button class="icon ${cls}" aria-label="${esc(label)}" ${attrs}>${svg(n)}</button>`;

function spark(v, c) {
  if (v.length < 2) return '';
  const lo = Math.min(...v), hi = Math.max(...v), y = n => (hi === lo ? 17 : 30 - (n - lo) / (hi - lo) * 26), x = i => 4 + i * 76 / (v.length - 1);
  return `<svg class="spark" viewBox="0 0 84 34" aria-hidden="true" fill="none"><path d="M${v.map((n, i) => x(i).toFixed(1) + ' ' + y(n).toFixed(1)).join('L')}" stroke="var(--${c})" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x(v.length - 1)}" cy="${y(v.at(-1))}" r="3.500" fill="var(--${c})"/></svg>`;
}
function lineChart(pts, c, unit, goal) {   // pts: [{d, v}], Zeit maßstäblich
  if (pts.length < 2) return '';
  const W = 340, H = 170, t = p => asDate(p.d).getTime(), t0 = t(pts[0]), t1 = t(pts.at(-1)), lo = Math.min(...pts.map(p => p.v), ...(goal ? [goal] : [])), hi = Math.max(...pts.map(p => p.v), ...(goal ? [goal] : [])), pad = (hi - lo) * .15 || 1;
  const x = p => 12 + (t(p) - t0) / (t1 - t0 || 1) * (W - 24), y = v => 128 - (v - lo + pad) / (hi - lo + 2 * pad) * 100;
  const a = pts[0], b = pts.at(-1), txt = (px, py, s, an) => `<text x="${px}" y="${py}" text-anchor="${an}" fill="var(--soft)" font-size="13">${esc(s)}</text>`;
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Von ${nf(a.v)} auf ${nf(b.v)} ${esc(unit)}"><path d="M12 136H${W - 12}" stroke="var(--line)"/>${goal ? `<path d="M12 ${y(goal).toFixed(1)}H${W - 12}" stroke="var(--soft)" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>` : ''}<path d="M${pts.map(p => x(p).toFixed(1) + ' ' + y(p.v).toFixed(1)).join('L')}" fill="none" stroke="var(--${c})" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${(pts.length < 8 ? pts : [b]).map(p => `<circle cx="${x(p).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="4" fill="var(--${c})"/>`).join('')}${txt(8, y(a.v) - 14, nf(a.v), 'start')}${txt(W - 12, y(b.v) - 14, nf(b.v) + ' ' + unit, 'end')}${txt(12, 158, say(a.d, { day: 'numeric', month: 'short' }), 'start')}${txt(W - 12, 158, say(b.d, { day: 'numeric', month: 'short' }), 'end')}</svg>`;
}
let toastT; const TOAST = $('#toast');
const placeToast = () => { const h = $('#stage').open ? $('#stage') : $('#sheet').open ? $('#sheet') : document.body; if (TOAST.parentNode !== h) h.append(TOAST); };   // sonst liegt sie hinter dem Dialog
function toast(text, undo) { placeToast(); const t = TOAST; t.textContent = text; if (undo) { const b = document.createElement('button'); b.textContent = 'Rückgängig'; b.onclick = () => { t.classList.remove('on'); undo(); }; t.append(b); } t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), undo ? 6000 : 2600); }

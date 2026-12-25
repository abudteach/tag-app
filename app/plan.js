/* Trainingsplan aus einem Foto, einem Screenshot oder kopiertem Text.
   Die Texterkennung (Tesseract) läuft auf dem Gerät. Nichts wird ohne Kontrolle übernommen. */
const KOPF = /(^|[^a-zäöüß])(push|pull|legs?|beine?|unterkörper|oberkörper|ober|unter|ganzkörper|brust|rücken|schultern?|arme|bauch|bizeps|trizeps|po|drücken|ziehen|tag \d|day \d|einheit|training [a-z0-9]|workout [a-z0-9]|upper|lower|chest|back|shoulders|arms|core|abs|full ?body|cardio|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|monday|tuesday|wednesday|thursday|friday|saturday|sunday)(?![a-zäöüß])/i;
const UEBWORT = /press|curl|drück|heben|züge|zug$|zug |rudern|beug|streck|strecker|dips|plank|squat|row|raise|fl(y|ies)|crunch|latz|klimm|kick|lunge|lift|ausfall|butterfly|shrug|pull ?(up|down|over)|push ?up|pulldown|liegest|laufband|rad$|adduk|abduk|waden|calf|thrust|extension|sit ?up|twist|seil/i;
const TAGE_ = [/^(mo|montag|monday|mon)$/i, /^(di|dienstag|tuesday|tue)$/i, /^(mi|mittwoch|wednesday|wed)$/i, /^(do|donnerstag|thursday|thu)$/i, /^(fr|freitag|friday|fri)$/i, /^(sa|samstag|saturday|sat)$/i, /^(so|sonntag|sunday|sun)$/i];
function abstand(a, b) { let v = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(v[j] + 1, n[j - 1] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); v = n; } return v[b.length]; }
// Tippfehler und falsch erkannte Buchstaben in bekannten Übungen ausbessern
function richtig(n) { const k = n.toLowerCase(); if (k.length < 6 || (!k.includes(' ') && KOPF.test(k))) return n; let best = null, bd = 9; for (const u of UEBUNGEN) { const d = abstand(k, u.toLowerCase()); if (d < bd) { bd = d; best = u; } } return bd && bd <= (k.length > 11 ? 2 : 1) ? best : n; }
const zahlKg = s => Math.min(1000, Math.round(parseFloat(String(s).replace(',', '.')) * 100) / 100) || 0;
/* Eine Zeile lesen: Sätze, Wiederholungen, Gewicht oder Minuten in beliebiger Reihenfolge, der Rest ist der Name */
function liesZeile(roh) {
  let t = ' ' + roh.replace(/[×✕✖*]/g, 'x').replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim() + ' ', opt = false;
  for (let i = 0; i < 2; i++) t = t.replace(/([\dxX])[oO](?=[\dxX]|\s*kg|\s|$)/g, '$10').replace(/([\d][xX])[lI|](?=\d|[xX]|\s*kg)/g, '$11').replace(/(\d)\s*[xX]\s*(?=\d)/g, '$1x');
  if (/^ \(.*\)[ .]*$/.test(t)) { opt = true; t = t.replace(/[()]/g, ' '); }
  t = t.replace(/^ [-•·▪◦‣○●☐☑✓✔>]+ */, ' ').replace(/^ (\[[ xX]?\]|\d{1,2}[.)]) +(?=\D|\d+x)/, ' ');
  let kg = null, s = 0, r = 0, min = 0, spanne = '', etwas_ = false; const weg = (re, f) => { t = t.replace(re, (...m) => { const ok = f(...m) !== false; if (ok) etwas_ = true; return ok ? ' ' : m[0]; }); };
  weg(/(\d+)x(\d+(?:[.,]\d+)?)\s*(min(?:uten?|utes?|s)?|sek(?:unden?)?|sec(?:onds?|s)?)(?![a-zäöüß])\.?/i, (m, a, b, e) => { s = +a; min = parseFloat(b.replace(',', '.')) / (/^s/i.test(e) ? 60 : 1); });
  if (!min) weg(/(\d+(?:[.,]\d+)?)\s*(min(?:uten?|utes?|s)?|sek(?:unden?)?|sec(?:onds?|s)?)(?![a-zäöüß])\.?/i, (m, b, e) => { if (/pause|rest/i.test(t)) return; s = s || 1; min = parseFloat(b.replace(',', '.')) / (/^s/i.test(e) ? 60 : 1); });
  weg(/(\d+)x(\d+)(?:-(\d+))?x(\d+(?:[.,]\d+)?)\s*(kg|kilo|lbs?)?(?![a-zäöüß])/i, (m, a, b, c, d, e) => { const w = /^lb/i.test(e || '') ? .4536 : 1; if (!e && +a > 20 && +d <= 50) { kg = zahlKg(a); s = +b; r = +d; } else { s = +a; r = +b; if (c) spanne = `${b}-${c}`; kg = zahlKg(parseFloat(d.replace(',', '.')) * w); } });
  weg(/(\d+(?:[.,]\d+)?)\s*(?:kg|kilo)\s*x?\s*(\d+)x(\d+)(?:-(\d+))?/i, (m, a, b, c, d) => { kg = zahlKg(a); s = +b; r = +c; if (d) spanne = `${c}-${d}`; });
  weg(/(?:\d+(?:[.,]\d+)?(?:-|\s*\/\s*))?(\d+(?:[.,]\d+)?)\s*(kg|kilo|lbs?)(?![a-zäöüß])\.?/i, (m, a, e) => { kg = /^lb/i.test(e) ? Math.round(parseFloat(a.replace(',', '.')) * .9072) / 2 : zahlKg(a); });
  if (!s || (!r && !min)) weg(/(\d+)x(\d+)(?:-(\d+))?/i, (m, a, b, c) => { if (+a > 20 && +b <= 50) { if (kg == null) kg = +a; r = +b; } else { s = +a; r = +b; } if (c) spanne = `${b}-${c}`; });
  weg(/(\d+)\s*(?:sätze|satz|sets?)(?![a-zäöüß])\s*(?:à|a|mit|je|of|x)?/i, (m, a) => { s = +a; });
  weg(/(\d+)(?:-(\d+))?\s*(?:wdh\.?|wiederholungen?|wh|reps?)(?![a-zäöüß])/i, (m, a, b) => { r = +a; if (b) spanne = `${a}-${b}`; });
  const note = []; t = t.replace(/\/\/+/g, ' '); if (spanne) note.push(spanne);
  if (/[a-zäöüß]/.test(t)) t = t.replace(/ ([A-ZÄÖÜ]{4,}[?!]*)(?= )/g, (m, w) => { note.push(w[0] + w.slice(1).toLowerCase()); return ' '; });   // PRIO, BEHALTEN?
  t = t.replace(/\(([^)]*)\)/g, (m, x) => { if (/[a-zäöüß]{2}/i.test(x)) note.push(x.trim()); return ' '; });
  if (kg == null && !min) { const m = t.match(/[a-zäöüß)] *[:=@-]? *(\d{1,3}(?:[.,]\d+)?) *$/i); if (m && +m[1].replace(',', '.') >= 2) { kg = zahlKg(m[1]); t = t.slice(0, t.lastIndexOf(m[1])); etwas_ = true; } }
  let n = t.replace(/\s+/g, ' ').replace(/^[\s\-:;,.|=@&/_+]+|[\s\-:;,.|=@&/_+]+$/g, '').trim();
  if (/^[^a-zäöüß]+$/.test(n) && n.length > 3) n = n.toLowerCase().replace(/(^|[\s-])([a-zäöü])/g, (m, a, b) => a + b.toUpperCase());
  if (!/[a-zäöüß\u0600-\u06ff]{2}/i.test(n)) n = '';
  if (min) { r = Math.round(min * 10) / 10 || .5; kg = 0; }
  return { n: n ? richtig(n[0].toUpperCase() + n.slice(1)).slice(0, 80) : '', s: Math.min(20, s), r: Math.min(500, r), kg: kg || 0, u: min ? 'min' : '', note: note.join(', ').slice(0, 120), opt, etwas: etwas_ };
}
function planAusText(text) {
  const Z = text.split(/\r?\n/).map(z => z.trim()), E = [], rest = []; let e = null, offen = null;
  const neu = (n, d = []) => { e = { n: n.slice(0, 40), d, l: [] }; E.push(e); }, dazu = x => { if (!e) neu('Training'); const { etwas: _, ...o } = x; e.l.push({ ...o, s: o.s || (o.u ? 1 : 3), r: o.r || 10 }); return e.l.at(-1); };
  const kopf = z => { const d = []; let n = z.replace(/[:：]\s*$/, '').replace(/[()[\]]/g, ' '); n = n.split(/([\s,/+&:-]+)/).filter(w => { const i = TAGE_.findIndex(r => r.test(w.replace('.', ''))); if (i >= 0 && !d.includes(i)) d.push(i); return i < 0; }).join('').replace(/\s+/g, ' ').replace(/^[\s:,/+&-]+|[\s:,/+&-]+$/g, ''); neu(n && /[a-zäöüß0-9]/i.test(n) ? n[0].toUpperCase() + n.slice(1) : say(plus('2026-01-05', d[0] ?? 0), { weekday: 'long' }), d.sort()); };
  Z.forEach((z, i) => {
    if (!z || /^\d{1,2}[:.]\d\d(\s|$)/.test(z) || !/[a-zäöüß\d\u0600-\u06ff]{2}/i.test(z)) return;
    const x = liesZeile(z), doppel = /[:：]\s*$/.test(z), bekannt = UEBUNGEN.some(u => u.toLowerCase() === x.n.toLowerCase());
    if (!x.n) { if (x.etwas && offen) { Object.assign(offen, { s: x.s || offen.s, r: x.r || offen.r, kg: x.kg || offen.kg, u: x.u || offen.u }); offen = null; } else if (x.etwas && e && !e.l.length) { E.pop(); const n = e.n; e = E.at(-1) || null; dazu({ ...x, n }); } else if (x.etwas) rest.push(z); return; }
    const wortKopf = KOPF.test(z) && !bekannt && !UEBWORT.test(x.n.replace(/drücken|ziehen/i, m => (/^(drücken|ziehen)/i.test(x.n) ? '' : m)));
    if (!x.etwas && (doppel || wortKopf || (/^tag \d|^day \d/i.test(z)))) { offen = null; return kopf(z); }
    if (/^(tag|day|training|workout|einheit) ?[a-z0-9]{1,2}[:\s-]*$/i.test(z)) { offen = null; return kopf(z); }
    if (x.etwas) { offen = null; return void dazu(x); }
    if (bekannt || UEBWORT.test(x.n)) { offen = dazu(x); return; }
    const nz = Z.slice(i + 1).find(Boolean), nx = nz && liesZeile(nz); if (nx?.etwas && nx.n && (!e || !Z[i - 1])) { offen = null; return kopf(z); }
    if (nx?.etwas && !nx.n) { offen = dazu(x); return; }
    if (/[a-zäöüß\u0600-\u06ff]{4}/i.test(x.n) && !/^(mein )?(training|workout|trainingsplan|plan|notizen?|notes?|gym|split|fertig|bearbeite)/i.test(x.n)) rest.push(z);
  });
  return { e: E.filter(x => x.l.length), rest: rest.slice(0, 12) };
}

/* Texterkennung: läuft in einem eigenen Faden, damit die Anzeige flüssig bleibt */
const skript = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
const hole = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r; };
async function leseBilder(blobs, melde) {
  if (!window.Tesseract) await skript('ocr/tesseract.min.js');
  let i = 0; const orte = p => new URL(p, location.href).href, log_ = m => { if (m.status === 'recognizing text') melde((i + m.progress) / blobs.length); };
  const sprachdaten = { code: 'deu', data: new Uint8Array(await (await hole('ocr/deu.traineddata.gz')).arrayBuffer()) }, basis = { workerBlobURL: false, corePath: orte('ocr/core.wasm.js'), logger: log_, cacheMethod: 'none', errorHandler: () => {} };
  const start = wp => Promise.race([Tesseract.createWorker([sprachdaten], 1, { ...basis, workerPath: wp }), new Promise((_, no) => setTimeout(() => no(new Error('zeit')), 45000))]);
  let w; try { w = await start(orte('ocr/worker.min.js')); } catch { const b = new Blob([await (await hole('ocr/core.wasm.js')).text(), '\n', await (await hole('ocr/worker.min.js')).text()], { type: 'text/javascript' }); w = await start(URL.createObjectURL(b)); }
  try { const o = []; for (; i < blobs.length; i++) { melde(i / blobs.length); o.push((await w.recognize(await bereit(blobs[i]))).data.text); } return o.join('\n\n'); } finally { w.terminate(); }
}
// Auf gut lesbare Größe bringen, grau, dunkle Bilder umkehren
async function bereit(blob) {
  const b = await createImageBitmap(blob), f = Math.min(2.5, Math.max(1080, Math.min(2000, b.width)) / b.width, 5000 / b.height), c = document.createElement('canvas'); c.width = Math.round(b.width * f); c.height = Math.round(b.height * f);
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(b, 0, 0, c.width, c.height); const d = x.getImageData(0, 0, c.width, c.height), p = d.data; let s = 0, n = 0;
  for (let i = 0; i < p.length; i += 4) { const g = p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11; p[i] = g; if (i % 64 === 0) { s += g; n++; } } const um = s / n < 115;
  for (let i = 0; i < p.length; i += 4) p[i] = p[i + 1] = p[i + 2] = um ? 255 - p[i] : p[i]; x.putImageData(d, 0, 0); return c;
}

/* Dialog: Bild oder Text wählen, lesen lassen, prüfen, übernehmen */
const mitBild = () => !window.claude;
const einKnopf = () => `<button class="btn two-tone" data-act="einlesen">Aus Foto oder Notiz übernehmen</button>`;
function sEinlesen() {
  const x = U.ein;
  if (x?.e) return sPruefen(x);
  if (x?.an) return `${shHead('Plan übernehmen')}<div class="card" role="status"><p>Dein Bild wird gelesen</p><span class="bar"><i id="ocrbar" style="width:${Math.round((x.p || 0) * 100)}%"></i></span><p class="soft small">Das dauert meist nur ein paar Sekunden. Das Bild bleibt auf deinem Gerät.</p></div>`;
  return `${shHead('Plan übernehmen')}<p class="soft">Du hast deinen Split schon in den Notizen? Nimm einen Screenshot oder füge den Text ein. Übungen, Sätze, Wiederholungen und Gewichte werden erkannt.</p>${x?.fehler ? `<p class="note" role="alert">${esc(x.fehler)}</p>` : ''}
  ${mitBild() ? (window.Native && !Native.bild ? '<button class="btn" data-act="apkNeu">Foto wählen</button><p class="soft small">Für Fotos brauchst du einmal die neue App-Datei. Tippe auf den Knopf, um sie zu laden. Deine Daten bleiben erhalten.</p>' : '<button class="btn" data-act="einBild">Foto oder Screenshot wählen</button><input id="einfile" type="file" accept="image/*" multiple hidden>') : ''}
  <form data-form="einText"><label>${mitBild() ? 'Oder Text einfügen' : 'Text einfügen'}<textarea id="ein-t" name="t" rows="6" maxlength="20000" placeholder="Oberkörper:&#10;Bankdrücken 3x8 80kg&#10;Klimmzüge 3x6">${esc(x?.text || '')}</textarea></label><button class="btn two-tone">Text übernehmen</button></form>`;
}
const einFeld = (i, j, k, v, name, art) => `<label>${name}<input id="ein-${i}-${j}-${k}" data-ein="${i}.${j}.${k}" inputmode="${art}" autocomplete="off" value="${esc(raw(v))}"></label>`;
function sPruefen(x) {
  const n = x.e.reduce((s, e) => s + e.l.length, 0), da = plaene().length;
  return `${shHead('Stimmt alles?')}<p class="soft">${n} ${n === 1 ? 'Übung' : 'Übungen'} erkannt. Schau kurz drüber und tippe auf ein Feld, um es zu ändern.</p>
  ${x.e.map((e, i) => `<section><label class="ein-kopf"><span class="weg_">Name der Einheit</span><input id="ein-${i}" data-ein="${i}" maxlength="40" value="${esc(e.n)}"></label><div class="list flat">${e.l.map((o, j) => `<div class="ein"><div class="head"><input id="ein-${i}-${j}-n" data-ein="${i}.${j}.n" maxlength="80" aria-label="Übung" value="${esc(o.n)}">${iconBtn('x', `${o.n} entfernen`, `data-act="einWeg" data-i="${i}" data-j="${j}"`)}</div><div class="ein3">${einFeld(i, j, 's', o.s, 'Sätze', 'numeric')}${einFeld(i, j, 'r', o.r, o.u ? 'Minuten' : 'Wdh.', 'decimal')}${o.u ? '' : einFeld(i, j, 'kg', o.kg, 'kg', 'decimal')}</div></div>`).join('')}</div></section>`).join('')}
  ${x.rest.length ? `<section><h3>Nicht zugeordnet</h3><div class="list flat">${x.rest.map((z, i) => `<div class="row"><span class="grow t">${esc(z)}</span><button class="btn pill" data-act="einRest" data-i="${i}">Als Übung</button></div>`).join('')}</div></section>` : ''}
  <button class="btn" data-act="einFertig" data-v="neu">${da ? 'Jetzigen Plan ersetzen' : 'Plan übernehmen'}</button>${da ? '<button class="btn two-tone" data-act="einFertig" data-v="dazu">Zum jetzigen Plan dazunehmen</button><p class="soft small">Beim Ersetzen wandert dein jetziger Plan zu den früheren Plänen und lässt sich zurückholen. Der Verlauf gleichnamiger Übungen läuft weiter.</p>' : ''}
  <button class="btn quiet" data-act="einNeu">Anderes Bild oder anderer Text</button>`;
}
function einErgebnis(text) {
  const p = planAusText(text); if (!p.e.length) { U.ein = { fehler: 'Darin war kein Trainingsplan zu erkennen. Am besten klappt es mit einem scharfen Screenshot und einer Übung pro Zeile.', text: text.slice(0, 5000).trim() }; return openSheet('einlesen'); }
  U.ein = p; openSheet('einlesen');
}
async function einBilder(blobs) {
  blobs = [...blobs].slice(0, 5); if (!blobs.length) return; const ich = U.ein = { an: true, p: 0 }; openSheet('einlesen');
  try { const t = await leseBilder(blobs, p => { ich.p = p; const b = $('#ocrbar'); if (b) b.style.width = Math.round(p * 100) + '%'; }); if (U.ein === ich) einErgebnis(t); }
  catch (e) { console.warn(e); if (U.ein === ich) { U.ein = { fehler: 'Das Bild ließ sich auf diesem Gerät nicht lesen. Kopiere stattdessen den Text aus deinen Notizen und füge ihn hier ein.' }; openSheet('einlesen'); } }
}
function einAnlegen(e, ersetzen) {
  const t = Date.now(), eins = n => n.toLowerCase().replace(/[^a-z0-9äöüß\u0600-\u06ff]/g, ''), alt = all('ex').map(x => ({ x, l: gymLog(x.id) })).filter(x => x.l.length).sort((a, b) => (a.l.at(-1).d < b.l.at(-1).d ? 1 : -1)); let k = 0;
  Store.batch(() => { if (ersetzen) archivieren(); e.forEach((u, i) => { const l = u.l.filter(o => o.n.trim()); if (!l.length) return; const pid = make('plan', { n: u.n.trim().slice(0, 40) || 'Training', d: u.d, ord: t + i }); if (!k) U.plan = pid; l.forEach(o => { const w = alt.find(a => eins(a.x.n) === eins(o.n)); make('ex', { n: o.n.trim().slice(0, 80), plan: pid, ord: t + k++, u: o.u, note: o.note, opt: o.opt, z: { s: Math.min(20, Math.max(1, Math.round(toNum(o.s)) || 1)), r: Math.min(500, toNum(o.r) || 1), kg: o.u ? 0 : Math.min(1000, toNum(o.kg) || 0) }, ...(w ? { von: w.x.id } : {}) }); }); }); });
}
document.addEventListener('input', ev => { const p = ev.target.dataset?.ein; if (!p || !U.ein?.e) return; const [i, j, k] = p.split('.'), e = U.ein.e[i]; if (!e) return; if (j == null) e.n = ev.target.value; else if (e.l[j]) e.l[j][k] = ev.target.value; });
document.addEventListener('change', ev => { if (ev.target.id === 'einfile' && ev.target.files.length) einBilder(ev.target.files); });
window.onBild = async n => { try { einBilder(await Promise.all(Array.from({ length: n }, async (_, i) => (await hole('bild/' + i + '?t=' + Date.now())).blob()))); } catch { toast('Das Bild ließ sich nicht öffnen'); } };
const PLANACT = {
  einlesen: () => { U.ein = null; openSheet('einlesen'); }, einNeu: () => { U.ein = null; openSheet('einlesen'); }, einBild: () => (window.Native ? Native.bild() : $('#einfile').click()), apkNeu: () => { try { Native.apkLaden(); } catch { toast('Lade die neue App-Datei über deinen Testlink'); } },
  einWeg: d => { const e = U.ein.e, u = e[+d.i]; u.l.splice(+d.j, 1); if (!u.l.length) e.splice(+d.i, 1); if (!e.length) U.ein = null; openSheet2('einlesen'); },
  einRest: d => { const x = U.ein, z = x.rest.splice(+d.i, 1)[0], { etwas: _, ...o } = liesZeile(z); x.e.at(-1).l.push({ ...o, n: o.n || z.slice(0, 80), s: o.s || 3, r: o.r || 10 }); openSheet2('einlesen'); },
  einFertig: d => { const e = U.ein.e; einAnlegen(e, d.v === 'neu'); U.ein = null; closeSheet(); go('gym'); toast(d.v === 'neu' ? 'Dein Plan steht' : 'Zum Plan dazugenommen'); }
};
const openSheet2 = n => { const s = $('#sheet'), y = s.scrollTop; s.innerHTML = SHEETS[n](); nameSheet(); s.scrollTop = y; };   // neu zeichnen, ohne nach oben zu springen

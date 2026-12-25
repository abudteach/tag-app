/* Buchleser: PDFs und EPUBs (epub.js) vom Gerät, höchstens zehn. Lesezeichen, Kapitel, Suche, Text- und Seitenansicht.
   buch: {t, pages, at, pdf: Dateikennung, lz: [{p, t, d}], bild: kleines Titelbild}. Die Datei selbst liegt nur auf diesem Gerät. */
const BUECHER = 10, LESEN = { art: 'seite', rand: true, ton: 'auto', gr: 19, sch: 'sans' }; let L = null;
try { Object.assign(LESEN, JSON.parse(localStorage.getItem('leser') || '{}')); } catch {}
const merkLesen = () => { try { localStorage.setItem('leser', JSON.stringify(LESEN)); } catch {} };
const mitLeser = () => !window.claude;
const pdfs = () => all('book').filter(b => b.pdf);

/* Ablage: in der App eine Datei, im Browser IndexedDB in Stücken von 1 MB (ganze Dateien nimmt Safari nicht überall an) */
const STUECK = 1 << 20;
const regal = f => new Promise((ok, no) => { const r = indexedDB.open('tag-buecher', 1); r.onupgradeneeded = () => r.result.createObjectStore('b'); r.onerror = () => no(r.error); r.onsuccess = () => { const db = r.result, t = db.transaction('b', 'readwrite'), q = f(t.objectStore('b')); t.oncomplete = () => { db.close(); ok(q?.result); }; t.onerror = t.onabort = () => { db.close(); no(t.error); }; }; });
async function quelle(id) {
  if (window.Native) { const n = +Native.buchGroesse(id); if (!(n > 0)) throw new Error('fehlt'); return { n, get: async (a, b) => new Uint8Array(await (await hole(`buch/${id}?v=${a}-${b}`)).arrayBuffer()) }; }
  const m = await regal(s => s.get(id)); if (!m) throw new Error('fehlt'); let letzt = [-1];
  return { n: m.n, get: async (a, e) => { const o = new Uint8Array(e - a); for (let i = Math.floor(a / STUECK); i * STUECK < e; i++) { if (letzt[0] !== i) letzt = [i, new Uint8Array(await regal(s => s.get(`${id}/${i}`)))]; const d = letzt[1], x = i * STUECK, von = Math.max(a, x), bis = Math.min(e, x + d.length); if (bis > von) o.set(d.subarray(von - x, bis - x), von - a); } return o; } };
}
let PDF = null;
async function oeffnePdf(id) {
  if (!PDF) { PDF = await import(new URL('pdf/pdf.js', location.href).href); PDF.GlobalWorkerOptions.workerSrc = new URL('pdf/worker.js', location.href).href; }
  const q = await quelle(id), t = new PDF.PDFDataRangeTransport(q.n, null); t.requestDataRange = (a, b) => { q.get(a, Math.min(b, q.n)).then(d => t.onDataRange(a, d), () => job.destroy()); };
  const job = PDF.getDocument({ range: t, length: q.n, rangeChunkSize: 262144, disableAutoFetch: true, disableStream: true, isEvalSupported: false, enableXfa: false, standardFontDataUrl: new URL('pdf/schrift/', location.href).href }); return job.promise;
}
const loescheDatei = id => { try { window.Native ? Native.buchWeg(id) : regal(s => { s.delete(IDBKeyRange.bound(id + '/', id + '/~')); return s.delete(id); }).catch(() => {}); } catch {} };
// Dateien ohne Buch entfernen. Erst beim nächsten Start, damit „Rückgängig“ nach dem Löschen noch geht
function raeumeRegal() {
  if (S.mode === 'dead' || !mitLeser() || (window.Native && !Native.buecher)) return; const da = new Set(pdfs().map(b => b.pdf));
  if (window.Native) { let l = []; try { l = JSON.parse(Native.buecher()); } catch {} l.filter(i => !da.has(i)).forEach(loescheDatei); }
  else if (window.indexedDB?.databases) indexedDB.databases().then(d => d.some(x => x.name === 'tag-buecher') && regal(s => s.getAllKeys()).then(l => [...new Set(l.map(i => String(i).split('/')[0]))].filter(i => !da.has(i)).forEach(loescheDatei))).catch(() => {});
}

// Woran man das Format erkennt: die ersten Zeichen der Datei
async function formatVon(id) { const q = await quelle(id), k = new TextDecoder('latin1').decode(await q.get(0, Math.min(q.n, 1024))); return /%PDF/.test(k) ? 'pdf' : k.startsWith('PK\x03\x04') ? 'epub' : ''; }
/* Ein Buch aufnehmen */
async function nimmBuch({ id, name }) {
  const fuer = U.ersatz && item(U.ersatz); U.ersatz = null; toast('Buch wird vorbereitet');
  try {
    const art = await formatVon(id); if (!art) throw new Error('format');
    if (art === 'epub') { const e = await epubAufnehmen(id, name); if (fuer) { const { t, ...o } = e; put(fuer.id, { ...o, pdf: id }); } else make('book', { ...e, at: 0, pdf: id, lz: [] }); closeSheet(); go('lernen'); return toast(fuer ? 'Datei wieder da' : `„${e.t}“ steht in deinem Regal`); }
    const d = await oeffnePdf(id), m = await d.getMetadata().catch(() => null), roh = String(m?.info?.Title || '').trim(), datei = String(name || '').replace(/\.pdf$/i, '').replace(/[_]+/g, ' ').trim();
    const t = (roh.length > 3 && !/untitled|microsoft word|^doc\d|\.(docx?|indd|pdf|qxd)$/i.test(roh) ? roh : datei || roh || 'Buch').slice(0, 120), s = await d.getPage(1), v = s.getViewport({ scale: 1 }), c = document.createElement('canvas'), vp = s.getViewport({ scale: 168 / v.width }); c.width = 168; c.height = Math.min(260, Math.round(vp.height));
    let bild = ''; try { await s.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise; bild = c.toDataURL('image/jpeg', .72); if (bild.length > 40000) bild = ''; } catch {}
    const n = d.numPages; d.destroy(); let b;
    if (fuer) { put(fuer.id, { pdf: id, pages: n, bild }); b = fuer.id; } else b = make('book', { t, pages: n, at: 0, pdf: id, bild, lz: [] });
    closeSheet(); go('lernen'); toast(fuer ? 'Datei wieder da' : `„${t}“ steht in deinem Regal`); return b;
  } catch (e) { loescheDatei(id); console.warn(e); toast(e?.name === 'PasswordException' ? 'Dieses PDF ist mit einem Passwort geschützt' : e?.message === 'schutz' ? 'Dieses E-Book hat einen Kopierschutz und lässt sich nur in der App des Händlers lesen' : 'Diese Datei ist kein lesbares PDF oder EPUB'); }
}
window.onBuch = o => { if (o?.id) nimmBuch(o); else toast(o?.f === 'voll' ? 'Dafür ist nicht genug Speicher frei' : 'Diese Datei ist kein lesbares PDF oder EPUB'); };
async function nimmDatei(f) { const id = uid(); try { for (let i = 0; i * STUECK < f.size; i++) { const d = await f.slice(i * STUECK, (i + 1) * STUECK).arrayBuffer(); await regal(s => s.put(d, `${id}/${i}`)); } await regal(s => s.put({ n: f.size }, id)); } catch { loescheDatei(id); return onBuch({ f: 'voll' }); } nimmBuch({ id, name: f.name }); }
document.addEventListener('change', e => { if (e.target.id === 'pdffile' && e.target.files[0]) nimmDatei(e.target.files[0]); });

/* Regal auf „Lernen“ */
function regalKarte() {
  if (!mitLeser()) return ''; const l = pdfs().sort((a, b) => (b.zul || b.ord || 0) - (a.zul || a.ord || 0));
  return `<section><div class="head"><h2>Dein Regal</h2>${l.length ? `<span class="soft num">${l.length} von ${BUECHER}</span>${iconBtn('edit', 'Regal bearbeiten', 'data-act="regal"')}` : ''}</div>${l.length ? `<div class="regal">${l.map(b => `<button data-act="lies" data-id="${esc(b.id)}"><span class="cover">${b.bild ? `<img src="${esc(b.bild)}" alt="">` : `<span>${esc(b.t)}</span>`}</span><span class="t">${esc(b.t)}</span><span class="s num">${b.doneOn ? 'Gelesen' : b.at ? `${Math.round(b.at / (b.pages || 1) * 100)}${'\u00a0%'}` : 'Neu'}</span></button>`).join('')}</div>` : '<p class="soft">Lies deine Bücher direkt hier. Lade ein PDF oder EPUB, setz Lesezeichen und mach da weiter, wo du aufgehört hast. Gelesene Seiten zählen von selbst.</p>'}
  <button class="btn two-tone" data-act="neuPdf">Buch hinzufügen</button>${window.Native?.buch && !Native.datei ? '<button class="btn quiet" data-act="apkInfo">Für EPUB: neue App-Datei laden</button>' : ''}<input id="pdffile" type="file" accept="application/pdf,application/epub+zip,.pdf,.epub" hidden></section>`;
}

/* Lesen */
async function lies(id, seite) {
  const b = item(id); if (!b) return; openStage(b.t); const ich = L = { id, n: b.pages || 1, p: Math.max(1, Math.min(b.pages || 1, seite || b.at || 1)), z: 1, seit: Date.now(), gez: new Set(), rand: {}, lauf: 0 };
  $('#stage').classList.add('leser'); onLeave = () => { sichereStelle(); ich.doc?.destroy(); ich.weg = true; L = null; $('#stage').classList.remove('leser', 'pur', 'epub'); window.Native?.wach?.(false); };
  $('#stage').innerHTML = `<div class="top">${iconBtn('x', 'Buch schließen', 'data-act="quit"')}<strong class="titel">${esc(b.t)}</strong>${iconBtn('suche', 'Im Buch suchen', 'data-act="leserSuche"')}<span id="lzk"></span></div><div class="play" id="play" tabindex="-1"><p class="wait">Buch wird geöffnet</p></div><div class="unten"><input id="lsr" type="range" min="1" max="${ich.n}" value="${ich.p}" aria-label="Seite"><div class="head">${iconBtn('liste', 'Inhalt und Lesezeichen', 'data-act="leserInhalt"')}<button class="num" id="lsn" data-act="leserSeite"></button><button class="icon aa" data-act="leserAnsicht" aria-label="Ansicht">Aa</button></div></div>`;
  try { if (b.art === 'epub') await epubStart(ich, b); else ich.doc = await oeffnePdf(b.pdf); } catch (e) { if (L !== ich) return; closeStage(); if (e.message === 'fehlt') return openSheet('buchFehlt', id); return toast('Das Buch ließ sich nicht öffnen'); }
  if (ich.weg) return ich.doc.destroy(); ich.n = ich.E ? ich.n : ich.doc.numPages; ich.p = Math.min(ich.p, ich.n); window.Native?.wach?.(true); put(id, { zul: Date.now() }); leserGesten(); if (ich.E) zeigEpub(ich.o); else zeigSeite();
}
// Beim E-Book gilt ein Lesezeichen für den Schirm, auf dem seine Stelle steht
const lzHier = x => (L.E && x.o != null ? L.k != null && x.o >= L.o && x.o < (L.s + 1 < L.sn ? L.E.kap[L.k].ab + zeichenAuf(L, L.s + 1) : L.E.kap[L.k].ab + Math.max(1, L.E.kap[L.k].len)) : x.p === L.p);
const lzVon = b => (Array.isArray(b?.lz) ? b.lz : []);
function leserRahmen() {
  if (!L) return; const an = lzVon(item(L.id)).some(lzHier); $('#lzk').innerHTML = iconBtn(an ? 'marke_f' : 'marke', an ? 'Lesezeichen entfernen' : 'Lesezeichen setzen', `data-act="lz" aria-pressed="${an}"`); $('#lsn').textContent = `Seite ${L.p} von ${L.n}`; $('#lsr').max = L.n; $('#lsr').value = L.p;
  const t = LESEN.ton === 'auto' ? (hell() ? 'hell' : 'dunkel') : LESEN.ton; $('#stage').dataset.ton = t;
}
function sichereStelle() { if (!L) return; clearTimeout(L.sich); const b = item(L.id); if (b && L.doc && (b.at !== L.p || (L.E && b.pos !== L.o))) put(L.id, { at: L.p, pages: L.n, ...(L.E ? { pos: L.o } : {}) }); }
function seitenGelesen(n) { const a = role('lesen'); if (a && /seite|page/i.test(a.unit)) addVal(a.id, n); }
// Eine Seite zählt, wenn man sie mindestens vier Sekunden offen hatte und dann weiterblättert
function blaettern(r) {
  if (!L?.doc) return; if (L.E) return epubBlaettern(r); const z = L.p + r;
  if (r === 1 && Date.now() - L.seit > 4000 && !L.gez.has(L.p)) { L.gez.add(L.p); seitenGelesen(1); }
  if (z > L.n) { sichereStelle(); if (!item(L.id)?.doneOn) openSheet('leserEnde'); return; } if (z < 1) return; geheZu(z);
}
function geheZu(p, o) { if (!L) return; if (L.E) return zeigEpub(o ?? Math.min(L.E.n - 1, (Math.max(1, Math.min(L.n, Math.round(p) || 1)) - 1) * ZEICHEN)); L.p = Math.max(1, Math.min(L.n, Math.round(p) || 1)); L.seit = Date.now(); clearTimeout(L.sich); L.sich = setTimeout(sichereStelle, 1200); zeigSeite(); }
async function zeigSeite() {
  if (!L?.doc) return; if (L.E) return zeigEpub(L.o); const ich = L, lauf = ++L.lauf, h = $('#play'); leserRahmen(); h.classList.toggle('text', LESEN.art === 'text');
  try {
    const s = await ich.doc.getPage(ich.p); if (ich.weg || lauf !== ich.lauf) return;
    if (LESEN.art === 'text') { const a = await absaetze(s); if (ich.weg || lauf !== ich.lauf) return; h.style.setProperty('--gr', LESEN.gr + 'px'); h.innerHTML = `<div class="lt">${a.length ? a.map(t => `<p dir="auto">${esc(t)}</p>`).join('') : '<p class="soft">Auf dieser Seite steht kein auslesbarer Text. Wechsle über „Aa“ zur Seitenansicht.</p>'}</div>`; h.scrollTop = 0; return; }
    const c = await maleSeite(ich, s, () => ich.weg || lauf !== ich.lauf); if (!c || ich.weg || lauf !== ich.lauf) return;
    const neu = ich.gezeigt !== ich.p, x = h.scrollLeft / (h.scrollWidth || 1), y = h.scrollTop / (h.scrollHeight || 1); h.innerHTML = ''; const w = document.createElement('div'); w.className = 'lb'; w.append(c); h.append(w); if (neu) { h.scrollTop = 0; h.scrollLeft = Math.max(0, (h.scrollWidth - h.clientWidth) / 2); } else { h.scrollLeft = x * h.scrollWidth; h.scrollTop = y * h.scrollHeight; } ich.gezeigt = ich.p;
    if (ich.p < ich.n) ich.doc.getPage(ich.p + 1).then(s => s.getOperatorList()).catch(() => {});
  } catch (e) { if (!ich.weg && lauf === ich.lauf) { console.warn(e); h.innerHTML = '<p class="wait">Diese Seite lässt sich nicht anzeigen</p>'; } }
}
// Weiße Ränder finden: kleine Vorschau malen und nach Farbe suchen, die vom Hintergrund abweicht
async function randVon(ich, s) {
  if (ich.rand[s.pageNumber]) return ich.rand[s.pageNumber]; const v = s.getViewport({ scale: 1 }), vp = s.getViewport({ scale: 240 / v.width }), W = 240, H = Math.max(1, Math.round(vp.height)), c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true });
  await s.render({ canvasContext: g, viewport: vp }).promise; const d = g.getImageData(0, 0, W, H).data, a = [d[0], d[1], d[2]]; let l = W, r = 0, o = H, u = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (Math.abs(d[i] - a[0]) + Math.abs(d[i + 1] - a[1]) + Math.abs(d[i + 2] - a[2]) > 60) { if (x < l) l = x; if (x > r) r = x; if (y < o) o = y; if (y > u) u = y; } }
  const q = r - l < W * .3 || u - o < H * .08 ? [0, 0, 1, 1] : [Math.min(.25, Math.max(0, l / W - .025)), Math.min(.25, Math.max(0, o / H - .02)), Math.max(.75, Math.min(1, (r + 1) / W + .025)), Math.max(u / H > .75 ? .75 : 0, Math.min(1, (u + 1) / H + .02))];
  return (ich.rand[s.pageNumber] = q);
}
async function maleSeite(ich, s, alt) {
  const h = $('#play'), v = s.getViewport({ scale: 1 }), q = LESEN.rand ? await randVon(ich, s) : [0, 0, 1, 1]; if (alt()) return null;
  const bw = v.width * (q[2] - q[0]), bh = v.height * (q[3] - q[1]), breit = innerWidth >= 700 ? Math.min(h.clientWidth, Math.max(560, h.clientHeight * bw / bh)) : h.clientWidth, css = breit * ich.z, k = css / bw; let dpr = Math.min(3, Math.max(1.5, devicePixelRatio || 1)); dpr = Math.min(dpr, Math.sqrt(12e6 / (css * bh * k)));
  const c = document.createElement('canvas'); c.width = Math.round(css * dpr); c.height = Math.round(bh * k * dpr); c.style.width = css + 'px'; c.style.height = bh * k + 'px'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', `Seite ${s.pageNumber}`);
  const vp = s.getViewport({ scale: k * dpr, offsetX: -q[0] * v.width * k * dpr, offsetY: -q[1] * v.height * k * dpr }); ich.mal?.cancel(); ich.mal = s.render({ canvasContext: c.getContext('2d'), viewport: vp }); try { await ich.mal.promise; } catch (e) { if (e?.name === 'RenderingCancelledException') return null; throw e; } return c;
}
// Text einer Seite zu Absätzen: Zeilen nach Abstand und Einzug zusammenfassen, Trennstriche entfernen
async function absaetze(s) {
  const c = await s.getTextContent(), z = []; let j = null;
  for (const i of c.items) { if (i.str == null) continue; const y = i.transform[5], x = i.transform[4], g = Math.abs(i.transform[3]) || i.height || 10; if (j && Math.abs(j.y - y) < g * .5) { j.t += i.str; j.r = Math.max(j.r, x + i.width); } else if (i.str.trim()) { j = { y, x, g, t: i.str, r: x + i.width }; z.push(j); } if (i.hasEOL && j) j.t += ' '; }
  const a = []; if (!z.length) return a; const ab = z.slice(1).map((l, i) => z[i].y - l.y).filter(d => d > 0).sort((p, q) => p - q), n = ab[Math.floor(ab.length / 2)] || 14, li = Math.min(...z.map(l => l.x)), re = Math.max(...z.map(l => l.r));
  z.forEach((l, i) => { const v = z[i - 1], t = l.t.replace(/\s+/g, ' ').trim(); if (!t) return; const neu = !v || v.y - l.y > n * 1.45 || v.y < l.y || Math.abs(v.g - l.g) > 1.5 || (l.x - li > l.g * .8 && v.x - li < l.g * .5) || (v.r < re - (re - li) * .18 && /[.!?:“”"»]$/.test(v.t.trim())); if (neu || !a.length) a.push(t); else a[a.length - 1] = /[a-zäöüß]-$/.test(a.at(-1)) && /^[a-zäöüß]/.test(t) ? a.at(-1).slice(0, -1) + t : a.at(-1) + ' ' + t; }); return a;
}
// Wischen, tippen, zwei Finger
function leserGesten() {
  const h = $('#play'); let a = null, zw = null, tipp = 0; const ab = (t, u) => Math.hypot(t.clientX - u.clientX, t.clientY - u.clientY);
  h.addEventListener('touchstart', e => { if (e.touches.length === 2 && LESEN.art === 'seite' && !L.E) { zw = { d: ab(e.touches[0], e.touches[1]), z: L.z, f: 1 }; a = null; } else if (e.touches.length === 1) a = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now(), l: h.scrollLeft }; }, { passive: true });
  h.addEventListener('touchmove', e => { if (!zw || e.touches.length !== 2) return; e.preventDefault(); zw.f = Math.max(1 / zw.z, Math.min(5 / zw.z, ab(e.touches[0], e.touches[1]) / zw.d)); const w = h.querySelector('.lb'); if (w) w.style.transform = `scale(${zw.f})`; }, { passive: false });
  h.addEventListener('touchend', e => { if (zw) { if (e.touches.length) return; L.z = Math.round(zw.z * zw.f * 100) / 100; if (L.z < 1.08) L.z = 1; zw = null; tipp = Date.now(); return zeigSeite(); } if (!a) return; const x = e.changedTouches[0].clientX - a.x, y = e.changedTouches[0].clientY - a.y, s = a; a = null; if (Date.now() - s.t < 700 && Math.abs(x) > 48 && Math.abs(x) > Math.abs(y) * 1.4 && (L.z === 1 || h.scrollLeft === s.l)) { tipp = Date.now(); blaettern((x < 0) !== !!L.E?.rtl ? 1 : -1); } });
  h.addEventListener('click', e => { if (Date.now() - tipp < 350 || String(getSelection()) || e.target.closest('[data-act]')) return; let x = e.clientX / innerWidth; if (L.E?.rtl) x = 1 - x; if (x < .24) blaettern(-1); else if (x > .76) blaettern(1); else { $('#stage').classList.toggle('pur'); if (L.E) zeigEpub(L.o); } });
  $('#lsr').addEventListener('input', e => { $('#lsn').textContent = `Seite ${e.target.value} von ${L.n}`; }); $('#lsr').addEventListener('change', e => geheZu(+e.target.value));
}
document.addEventListener('keydown', e => { if (!L || $('#sheet').open || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return; const r = { ArrowRight: 1, PageDown: 1, ' ': 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (r) { e.preventDefault(); blaettern(L.E?.rtl && /^Arrow/.test(e.key) ? -r : r); } });
let dreh = 0; addEventListener('resize', () => { if (L?.doc) { clearTimeout(dreh); dreh = setTimeout(zeigSeite, 200); } });

/* Dialoge im Buch */
const lzKey = x => String(x.o ?? 's' + x.p);
const LESERSHEETS = {
  leserInhalt: () => {
    const b = item(L?.id); if (!b) return ''; const l = [...lzVon(b)].sort((x, y) => (x.o ?? x.p) - (y.o ?? y.p)), t = U.inhalt || 'lz';
    if (!L.kap) { L.kap = []; ladeKapitel(L); }
    return `${shHead('Inhalt')}<div class="seg">${[['lz', 'Lesezeichen'], ['kap', 'Kapitel']].map(([k, n]) => `<button data-act="inhalt" data-v="${k}" aria-pressed="${t === k}">${n}</button>`).join('')}</div>${t === 'lz' ? (l.length ? `<div class="list flat">${l.map(x => `<div class="row"><button class="grow inrow" data-act="springe" data-p="${x.p}" data-o="${x.o ?? ''}"><span class="grow"><span class="t">${esc(x.t || `Seite ${x.p}`)}</span><span class="s num">Seite ${x.p}, ${say(x.d, { day: 'numeric', month: 'long' })}</span></span></button>${iconBtn('edit', 'Notiz bearbeiten', `data-act="lzNotiz" data-p="${lzKey(x)}"`)}</div>`).join('')}</div>` : '<p class="soft">Noch keine Lesezeichen. Tippe beim Lesen oben rechts auf das Lesezeichen.</p>') : L.kap.length ? `<div class="list flat">${L.kap.map(k => `<button class="row" data-act="springe" data-p="${k.p}" data-o="${k.o ?? ''}" style="padding-inline-start:${16 + k.e * 16}px"><span class="grow t">${esc(k.t)}</span><span class="wert num">${k.p}</span></button>`).join('')}</div>` : `<p class="soft">${L.kapDa ? 'Dieses Buch hat kein Inhaltsverzeichnis.' : 'Kapitel werden geladen'}</p>`}`;
  },
  lzNotiz: p => { const x = lzVon(item(L?.id)).find(x => lzKey(x) === String(p)); return x ? `${shHead(`Seite ${x.p}`)}<form data-form="lzNotiz" data-id="${lzKey(x)}"><label>Notiz zum Lesezeichen<textarea id="lz-t" name="t" rows="4" maxlength="500">${esc(x.t)}</textarea></label><button class="btn">Speichern</button></form><button class="btn bad" data-act="lzWeg" data-p="${lzKey(x)}">Lesezeichen entfernen</button>` : ''; },
  leserSuche: () => `${shHead('Im Buch suchen')}<form data-form="buchSuche"><input id="bs-q" name="q" type="search" required minlength="2" maxlength="80" aria-label="Suchwort" placeholder="Wort oder Satzteil" value="${esc(L?.q || '')}"><button class="btn">Suchen</button></form><div id="bs-l">${sucheListe()}</div>`,
  leserSeite: () => `${shHead('Gehe zu Seite')}<form data-form="buchSeite"><label>Seite 1 bis ${L?.n}<input id="bs-p" name="p" inputmode="numeric" required autocomplete="off" value="${L?.p}"></label><button class="btn">Öffnen</button></form>`,
  leserAnsicht: () => { const w = (k, v, n) => `<button data-act="lesAn" data-k="${k}" data-v="${v}" aria-pressed="${String(LESEN[k]) === String(v)}">${n}</button>`; const farbe = `<h3>Farbe</h3><div class="seg">${w('ton', 'auto', 'System')}${w('ton', 'hell', 'Hell')}${w('ton', 'sepia', 'Sepia')}${w('ton', 'dunkel', 'Dunkel')}</div>`, groesse = `<h3>Schriftgröße</h3><div class="stufen"><button data-act="lesGr" data-v="-1" aria-label="Kleiner" ${LESEN.gr > 14 ? '' : 'disabled'}>−</button><p><strong>${LESEN.gr}</strong></p><button data-act="lesGr" data-v="1" aria-label="Größer" ${LESEN.gr < 34 ? '' : 'disabled'}>+</button></div>`;
    if (L?.E) return `${shHead('Ansicht')}${groesse}<h3>Schrift</h3><div class="seg">${w('sch', 'sans', 'Modern')}${w('sch', 'serif', 'Klassisch')}</div>${farbe}`;
    return `${shHead('Ansicht')}<div class="seg">${w('art', 'seite', 'Seite')}${w('art', 'text', 'Text')}</div><p class="soft small">${LESEN.art === 'text' ? 'Der Text der Seite in deiner Schriftgröße. Bilder und Tabellen siehst du in der Seitenansicht.' : 'Die Seite wie gedruckt. Mit zwei Fingern vergrößerst du sie.'}</p>
    ${LESEN.art === 'text' ? groesse : `<div class="list flat"><button class="row opt" data-act="lesAn" data-k="rand" data-v="${!LESEN.rand}" aria-pressed="${LESEN.rand}"><span class="grow"><span class="t">Ränder abschneiden</span><span class="s">Der Text wird dadurch größer</span></span><span class="tick">${svg('check')}</span></button></div>`}${farbe}`; },
  leserEnde: () => `${shHead('Das war die letzte Seite')}<p>Stark. Hast du das Buch zu Ende gelesen?</p><div class="btns"><button class="btn" data-act="leserFertig">Zu Ende gelesen</button><button class="btn quiet" data-act="close">Noch nicht</button></div>`,
  buchFehlt: id => `${shHead('Die Datei fehlt')}<p>„${esc(item(id)?.t)}“ liegt nicht mehr auf diesem Gerät. Bücher gehören nicht zur Sicherung. Wähl die Datei noch einmal, deine Lesezeichen und deine Stelle sind noch da.</p><button class="btn" data-act="neuPdf" data-id="${esc(id)}">Datei wählen</button>`
};
async function ladeKapitel(ich) {
  if (ich.E) { ich.kap = await epubKapitel(ich.E).catch(() => []); ich.kapDa = true; if (L === ich && U.sheet?.[0] === 'leserInhalt') openSheet2('leserInhalt'); return; }
  const o = await ich.doc.getOutline().catch(() => null), l = [];
  const geh = async (k, e) => { for (const x of k || []) { if (l.length > 400) return; try { const z = typeof x.dest === 'string' ? await ich.doc.getDestination(x.dest) : x.dest; if (z) l.push({ t: x.title.trim() || '…', e: Math.min(e, 3), p: (typeof z[0] === 'object' ? await ich.doc.getPageIndex(z[0]) : +z[0]) + 1 }); } catch {} await geh(x.items, e + 1); } };
  await geh(o, 0); ich.kap = l; ich.kapDa = true; if (L === ich && U.sheet?.[0] === 'leserInhalt') openSheet2('leserInhalt');
}
const sucheListe = () => (!L?.treffer ? '' : `${L.treffer.length ? `<div class="list flat">${L.treffer.map(x => `<button class="row" data-act="springe" data-p="${x.p}" data-o="${x.o ?? ''}"><span class="grow"><span class="s num">Seite ${x.p}</span><span class="t" dir="auto">${esc(x.a)}<mark>${esc(x.m)}</mark>${esc(x.b)}</span></span></button>`).join('')}</div>` : ''}<p class="soft small" role="status">${L.sucht ? `Suche läuft, Seite ${L.sucht} von ${L.n}` : L.treffer.length >= 60 ? 'Die ersten 60 Treffer' : L.treffer.length ? `${L.treffer.length} Treffer` : 'Nichts gefunden'}</p>`);
async function sucheImBuch(q) {
  const ich = L, lauf = (L.sl = (L.sl || 0) + 1), k = q.toLowerCase(); ich.q = q; ich.treffer = []; const zeig = () => { const e = $('#bs-l'); if (e && L === ich) e.innerHTML = sucheListe(); };
  if (ich.E) { await epubSuche(ich, k, ich.treffer, p => { ich.sucht = p; zeig(); return ich.weg || ich.sl !== lauf; }); if (ich.weg || ich.sl !== lauf) return; }
  else for (let p = 1; p <= ich.n && ich.treffer.length < 60; p++) {
    if (ich.weg || ich.sl !== lauf) return; ich.sucht = p; if (p % 8 === 1) zeig();
    try { ich.txt ||= {}; const t = (ich.txt[p] ||= (await absaetze(await ich.doc.getPage(p))).join(' ')), u = t.toLowerCase(); for (let i = u.indexOf(k), n = 0; i >= 0 && n < 5 && ich.treffer.length < 60; i = u.indexOf(k, i + k.length), n++) ich.treffer.push({ p, a: (i > 40 ? '…' : '') + t.slice(Math.max(0, i - 40), i), m: t.slice(i, i + k.length), b: t.slice(i + k.length, i + k.length + 60) + (t.length > i + k.length + 60 ? '…' : '') }); } catch {}
  }
  ich.sucht = 0; zeig();
}
const LESEACT = {
  lies: d => { const b = item(d.id); if (b) lies(d.id); },
  neuPdf: d => {
    if (!d.id && pdfs().length >= BUECHER) return toast('Dein Regal ist voll. Zehn Bücher passen hinein, lösch zuerst eins.'); if (window.Native && !Native.buch) return openSheet('apkInfo'); U.ersatz = d.id || null; if (window.Native) return Native.datei ? Native.datei() : Native.buch();
    let f = $('#pdffile'); if (!f) { f = document.createElement('input'); f.type = 'file'; f.id = 'pdffile'; f.accept = 'application/pdf,application/epub+zip,.pdf,.epub'; f.hidden = true; document.body.append(f); } f.value = ''; f.click();
  },
  lz: () => { const b = item(L.id), l = lzVon(b), da = l.find(lzHier), p = L.p; put(L.id, { lz: da ? l.filter(x => x !== da) : [...l, { p, t: '', d: today(), ...(L.E ? { o: L.o } : {}) }].slice(-300) }); buzz(); leserRahmen(); toast(da ? 'Lesezeichen entfernt' : `Lesezeichen auf Seite ${p}`, da ? () => { put(b.id, { lz: [...lzVon(item(b.id)), da] }); leserRahmen(); } : undefined); },
  lzWeg: d => { put(L.id, { lz: lzVon(item(L.id)).filter(x => lzKey(x) !== String(d.p)) }); leserRahmen(); openSheet('leserInhalt'); }, lzNotiz: d => openSheet('lzNotiz', d.p),
  inhalt: d => { U.inhalt = d.v; openSheet('leserInhalt'); }, springe: d => { closeSheet(); L.sl = (L.sl || 0) + 1; L.sucht = 0; geheZu(+d.p, d.o ? +d.o : undefined); }, epubLink: d => epubLink(d.h), apkInfo: () => openSheet('apkInfo'),
  lesAn: d => { LESEN[d.k] = d.k === 'rand' ? d.v === 'true' : d.v; if (d.k !== 'ton') L.z = 1; merkLesen(); L.gezeigt = 0; openSheet2('leserAnsicht'); zeigSeite(); }, lesGr: d => { LESEN.gr = Math.max(14, Math.min(34, LESEN.gr + +d.v * 1)); merkLesen(); openSheet2('leserAnsicht'); zeigSeite(); },
  leserFertig: () => { const id = L.id; closeSheet(); closeStage(); put(id, { doneOn: today(), at: item(id).pages }); toast('Geschafft. Das Buch steht jetzt bei „Gelesen“.'); }
};
for (const k of ['leserInhalt', 'leserSuche', 'leserSeite', 'leserAnsicht']) LESEACT[k] = () => openSheet(k);
const LESEFORM = {
  lzNotiz: (f, id) => { put(L.id, { lz: lzVon(item(L.id)).map(x => (lzKey(x) === String(id) ? { ...x, t: String(f.t || '').trim().slice(0, 500) } : x)) }); openSheet('leserInhalt'); },
  buchSuche: f => { const q = String(f.q || '').trim(); if (q.length > 1) { document.activeElement?.blur(); sucheImBuch(q); } return false; },
  buchSeite: f => { const p = Math.round(toNum(f.p)); if (!(p >= 1 && p <= L.n)) { toast(`Bitte eine Seite von 1 bis ${L.n}`); return false; } closeSheet(); geheZu(p); }
};
const sApkInfo = () => `${shHead('Neue App-Datei nötig')}<p>Für Fotos und Bücher braucht TaG einmal die neue App-Datei. Tippe auf „Laden“ und installiere sie über die jetzige App. Deine Daten bleiben erhalten.</p><button class="btn" data-act="apkNeu">Laden</button>`;

/* Aus einer anderen App geteilt: Text, Bilder oder ein PDF */
function geteilt() {
  if (!window.Native?.geteilt || !S.ready || S.mode === 'dead') return; let o; try { o = JSON.parse(Native.geteilt() || 'null'); } catch {} if (!o) return;
  if ($('#stage').open) closeStage(); if (o.buch) { if (pdfs().length >= BUECHER) { loescheDatei(o.buch.id); return toast('Dein Regal ist voll. Zehn Bücher passen hinein, lösch zuerst eins.'); } return onBuch(o.buch); }
  if (o.bilder) return onBild(o.bilder); if (o.text) { U.ein = null; einErgebnis(String(o.text).slice(0, 20000)); }
}
window.onGeteilt = geteilt;
const sRegal = () => `${shHead('Regal bearbeiten')}${pdfs().map(b => `<form class="add" data-form="buchName" data-id="${esc(b.id)}"><input id="bn-${esc(b.id)}" name="n" required maxlength="120" aria-label="Titel" value="${esc(b.t)}"><button class="btn two-tone">Umbenennen</button>${iconBtn('bin', `${b.t} löschen`, `data-act="del" data-id="${esc(b.id)}"`)}</form>`).join('') || '<p class="soft">Dein Regal ist leer.</p>'}<p class="soft small">Beim Löschen verschwindet auch die Datei aus der App.</p>`;

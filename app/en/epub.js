// Erzeugt aus ../epub.js. Nicht von Hand ändern, sondern i18n/build.mjs laufen lassen
/* E-Books im EPUB-Format. Ein EPUB ist ein Zip mit XHTML-Kapiteln. Gelesen wird stückweise, damit auch große Bücher wenig Speicher brauchen.
   Eine Stelle ist die Zahl der Zeichen vom Buchanfang. Eine Seite sind 1.500 Zeichen, unabhängig von Handy und Schriftgröße. */
const ZEICHEN = 1500, RTL = /^(ar|fa|he|iw|ur|ps|ckb|yi|sd|ug)\b/i;
const u16 = (d, i) => d[i] | d[i + 1] << 8, u32 = (d, i) => (d[i] | d[i + 1] << 8 | d[i + 2] << 16 | d[i + 3] << 24) >>> 0;
async function epubZip(q) {
  const ab = Math.max(0, q.n - 66000), e = await q.get(ab, q.n); let i = e.length - 22; while (i >= 0 && u32(e, i) !== 0x06054b50) i--; if (i < 0) throw new Error('zip');
  const a = u32(e, i + 16), l = u32(e, i + 12); if (l > 32e6 || a + l > q.n) throw new Error('zip'); const v = await q.get(a, a + l), m = new Map(), tx = new TextDecoder();
  for (let p = 0; p + 46 <= v.length && u32(v, p) === 0x02014b50;) { const n = u16(v, p + 28); m.set(tx.decode(v.subarray(p + 46, p + 46 + n)), { m: u16(v, p + 10), c: u32(v, p + 20), u: u32(v, p + 24), o: u32(v, p + 42) }); p += 46 + n + u16(v, p + 30) + u16(v, p + 32); }
  const klein = new Map([...m.keys()].map(k => [k.toLowerCase(), k]));
  return { namen: [...m.keys()], hat: n => m.has(n) || klein.has(n.toLowerCase()), async lies(n) { const x = m.get(n) || m.get(klein.get(n.toLowerCase())); if (!x || x.u > 60e6) throw new Error('fehlt ' + n); const k = await q.get(x.o, Math.min(q.n, x.o + 30)), s = x.o + 30 + u16(k, 26) + u16(k, 28), d = x.c ? await q.get(s, s + x.c) : new Uint8Array(); return x.m === 0 ? d : fflate.inflateSync(d, { out: new Uint8Array(x.u) }); } };
}
const textVon = d => { const k = new TextDecoder('latin1').decode(d.subarray(0, 200)), z = d[0] === 0xff && d[1] === 0xfe ? 'utf-16le' : d[0] === 0xfe && d[1] === 0xff ? 'utf-16be' : (k.match(/encoding=["']([\w-]+)/i) || [])[1] || 'utf-8'; try { return new TextDecoder(z).decode(d); } catch { return new TextDecoder().decode(d); } };
const xmlAus = t => new DOMParser().parseFromString(t.replace(/^\ufeff/, ''), 'text/xml');
const xmlTags = (n, t) => [...n.getElementsByTagNameNS('*', t)];
const weg_ = (basis, h) => { const o = basis.split('/').slice(0, -1); let p = h.split('#')[0].split('?')[0]; try { p = decodeURIComponent(p); } catch {} for (const s of p.split('/')) { if (s === '..') o.pop(); else if (s && s !== '.') o.push(s); } return o.join('/'); };
async function oeffneEpub(id) {
  if (!window.fflate) await skript('epub/fflate.js'); const z = await epubZip(await quelle(id)); if (!z.hat('META-INF/container.xml')) throw new Error('kein EPUB');
  if (z.hat('META-INF/encryption.xml')) { const v = xmlTags(xmlAus(textVon(await z.lies('META-INF/encryption.xml'))), 'EncryptionMethod').map(e => e.getAttribute('Algorithm') || ''); if (v.some(a => !/embedding|RC$/.test(a))) throw new Error('schutz'); }
  const opf = xmlTags(xmlAus(textVon(await z.lies('META-INF/container.xml'))), 'rootfile')[0]?.getAttribute('full-path'), o = xmlAus(textVon(await z.lies(opf))), man = new Map(xmlTags(o, 'item').map(i => [i.getAttribute('id'), { h: weg_(opf, i.getAttribute('href') || ''), t: i.getAttribute('media-type') || '', p: i.getAttribute('properties') || '' }]));
  const sp = xmlTags(o, 'spine')[0], kap = xmlTags(sp || o, 'itemref').map(r => man.get(r.getAttribute('idref'))).filter(m => m && /html|xml/.test(m.t) && !/svg/.test(m.t) && z.hat(m.h)).map(m => ({ h: m.h, nav: /\bnav\b/.test(m.p) })); if (!kap.length) throw new Error('leer');
  const md = t => xmlTags(o, t)[0]?.textContent.trim() || '', spr = md('language'), titelbild = [...man.values()].find(m => /cover-image/.test(m.p)) || man.get(xmlTags(o, 'meta').find(m => m.getAttribute('name') === 'cover')?.getAttribute('content')) || [...man.values()].find(m => /^image\/(jpe?g|png|webp|gif)/.test(m.t) && /cover|titel/i.test(m.h));
  return { z, kap, man, titel: md('title'), autor: md('creator'), spr, rtl: sp?.getAttribute('page-progression-direction') === 'rtl' || (RTL.test(spr) && sp?.getAttribute('page-progression-direction') !== 'ltr'), titelbild: titelbild?.h, ncx: man.get(sp?.getAttribute('toc'))?.h || [...man.values()].find(m => /ncx/.test(m.t))?.h, nav: [...man.values()].find(m => /\bnav\b/.test(m.p))?.h, stil: new Map(), urls: [] };
}
/* Kapitel säubern: nur bekannte Elemente, keine Skripte, keine fremden Adressen. Kursiv, fett und mittig bleiben erhalten. */
const ERLAUBT = new Set('p div span h1 h2 h3 h4 h5 h6 em strong i b u s small sup sub blockquote q cite ul ol li dl dt dd table thead tbody tfoot tr td th caption hr br pre code figure figcaption section article aside header footer a ruby rt rp img svg image'.split(' ')), BLOCK = /^(p|div|h\d|blockquote|ul|ol|li|dl|dt|dd|table|tr|td|th|hr|pre|figure|figcaption|section|article|aside|header|footer|caption)$/;
async function stileVon(E, doc, h) {
  const l = xmlTags(doc, 'link').filter(e => /stylesheet/.test(e.getAttribute('rel') || '')).map(e => weg_(h, e.getAttribute('href') || '')), m = {}; const nimm = t => { for (const [, s, r] of t.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}@]+)\{([^{}]*)\}/g)) { const k = (/font-style\s*:\s*(italic|oblique)/.test(r) ? ' e-k' : '') + (/font-weight\s*:\s*(bold|[6-9]00)/.test(r) ? ' e-f' : '') + (/text-align\s*:\s*center/.test(r) ? ' e-m' : '') + (/text-align\s*:\s*right/.test(r) ? ' e-r' : '') + (/font-variant[\w-]*\s*:\s*small-caps/.test(r) ? ' e-s' : ''); if (k) for (const x of s.split(',')) { const c = x.trim().match(/^\w*\.([\w-]+)$/); if (c) m[c[1]] = (m[c[1]] || '') + k; } } };
  for (const s of l) { if (!E.stil.has(s)) { let t = ''; try { t = textVon(await E.z.lies(s)); } catch {} E.stil.set(s, t.slice(0, 400000)); } nimm(E.stil.get(s)); } for (const e of xmlTags(doc, 'style')) nimm(e.textContent); return m;
}
async function kapitel(E, i) {
  const k = E.kap[i]; if (k.el) return k; const roh = textVon(await E.z.lies(k.h)); let d = xmlAus(roh.replace(/&nbsp;/g, '\u00a0')); if (d.getElementsByTagName('parsererror').length || !xmlTags(d, 'body')[0]) d = new DOMParser().parseFromString(roh, 'text/html');
  const st = await stileVon(E, d, k.h), el = document.createElement('div'); k.ziele = {}; let n = 0;
  const merk = e => { const x = e.getAttribute('id') || (e.localName === 'a' && e.getAttribute('name')); if (x && !(x in k.ziele)) k.ziele[x] = n; };
  const geh = (von, nach, pre) => { for (const c of von.childNodes) {
    if (c.nodeType === 3 || c.nodeType === 4) { let t = pre ? c.data : c.data.replace(/[ \t\r\n\f]+/g, ' '); if (!pre && (!nach.lastChild || /^(br|hr|img)$/i.test(nach.lastChild.nodeName) || BLOCK.test(nach.lastChild.nodeName.toLowerCase()))) t = t.replace(/^ /, nach.closest?.('span,em,i,b,strong,a') && nach !== el ? ' ' : ''); if (t) { nach.append(t); n += t.length; } continue; }
    if (c.nodeType !== 1) continue; const g = c.localName.toLowerCase(); if (/^(script|style|head|title|iframe|object|embed|form|input|button|audio|video|math|template|noscript|link|meta)$/.test(g)) { if (g === 'math') { const t = c.textContent.replace(/\s+/g, ' '); nach.append(t); n += t.length; } continue; }
    merk(c); if (!ERLAUBT.has(g)) { geh(c, nach, pre); continue; } if (g === 'svg') { for (const b of xmlTags(c, 'image')) bild(b, nach); continue; } if (g === 'img' || g === 'image') { bild(c, nach); continue; }
    const e = document.createElement(g === 'header' || g === 'footer' || g === 'section' || g === 'article' || g === 'aside' ? 'div' : g), s = (c.getAttribute('class') || '').split(/\s+/).map(x => st[x] || '').join('') + (/italic/.test(c.getAttribute('style') || '') ? ' e-k' : '') + (/text-align:\s*center/.test(c.getAttribute('style') || '') || c.getAttribute('align') === 'center' ? ' e-m' : ''); if (s) e.className = [...new Set(s.trim().split(' '))].join(' ');
    const dir = c.getAttribute('dir'); if (dir === 'rtl' || dir === 'ltr') e.dir = dir; for (const a of ['colspan', 'rowspan', 'start']) if (/^\d{1,3}$/.test(c.getAttribute(a) || '')) e.setAttribute(a, c.getAttribute(a));
    if (g === 'a') { const h = c.getAttribute('href') || ''; if (h && !/^[a-z][\w+.-]*:/i.test(h)) { e.dataset.act = 'epubLink'; e.dataset.h = (h.startsWith('#') ? k.h : weg_(k.h, h)) + '#' + (h.split('#')[1] || ''); e.setAttribute('role', 'link'); e.tabIndex = 0; } }
    nach.append(e); geh(c, e, pre || g === 'pre'); if (BLOCK.test(g) && !e.childNodes.length && !/^(hr|td|th)$/.test(g)) e.remove(); } };
  const bild = (c, nach) => { const h = c.getAttribute('src') || c.getAttribute('href') || c.getAttributeNS('http://www.w3.org/1999/xlink', 'href') || ''; if (!h || /^[a-z][\w+.-]*:/i.test(h)) return; const e = document.createElement('img'); e.alt = c.getAttribute('alt') || ''; e.dataset.b = weg_(k.h, h); nach.append(e); };
  geh(xmlTags(d, 'body')[0] || d.documentElement, el, false); k.el = el; k.n = n; return k;
}
async function bilderVon(E, el) { for (const i of el.querySelectorAll('img[data-b]')) { const h = i.dataset.b; delete i.dataset.b; try { const d = await E.z.lies(h), t = [...E.man.values()].find(m => m.h === h)?.t || ''; const u = URL.createObjectURL(new Blob([d], { type: /^image\//.test(t) ? t : /\.svg$/i.test(h) ? 'image/svg+xml' : 'image/jpeg' })); E.urls.push(u); i.src = u; await i.decode().catch(() => {}); } catch { i.remove(); } } }
const TEXTE = 12;   // so viele Kapitel bleiben im Speicher
const merkKap = (E, i) => { E.zul = [i, ...(E.zul || []).filter(x => x !== i)]; for (const x of E.zul.splice(TEXTE)) { const k = E.kap[x]; delete k.el; k.auf = null; } };
async function laengen(E, melde) { const l = []; for (let i = 0; i < E.kap.length; i++) { try { l.push((await kapitel(E, i)).n); } catch { l.push(0); } delete E.kap[i].el; if (melde && i % 10 === 9) await new Promise(r => setTimeout(r)); } return l; }
function setzLaengen(E, l) { let s = 0; E.kap.forEach((k, i) => { k.ab = s; k.len = l[i] || 0; s += k.len; }); E.n = Math.max(1, s); E.seiten = Math.max(1, Math.ceil(s / ZEICHEN)); }
const seiteVon = (E, o) => Math.max(1, Math.min(E.seiten, Math.floor(o / ZEICHEN) + 1));
const kapVon = (E, o) => { let i = E.kap.length - 1; while (i > 0 && (E.kap[i].ab > o || !E.kap[i].len && E.kap[i].ab >= o)) i--; return i; };

/* Aufnehmen */
async function epubAufnehmen(id, name) {
  const E = await oeffneEpub(id), l = await laengen(E, true); setzLaengen(E, l); if (E.n < 2) throw new Error('leer'); let bild = '';
  if (E.titelbild) try { const b = await createImageBitmap(new Blob([await E.z.lies(E.titelbild)])), c = document.createElement('canvas'); c.width = 168; c.height = Math.min(260, Math.round(168 * b.height / b.width)); c.getContext('2d').drawImage(b, 0, 0, 168, 168 * b.height / b.width); bild = c.toDataURL('image/jpeg', .72); if (bild.length > 40000) bild = ''; } catch {}
  return { t: (E.titel || String(name || '').replace(/\.epub$/i, '').replace(/_+/g, ' ').trim() || "book").slice(0, 120), pages: E.seiten, bild, art: 'epub', kz: l.slice(0, 3000) };
}

/* Anzeigen: das Kapitel in Spalten so breit wie der Bildschirm, geblättert wird seitlich */
async function epubStart(ich, b) {
  const E = ich.E = await oeffneEpub(b.pdf); setzLaengen(E, Array.isArray(b.kz) && b.kz.length === E.kap.length ? b.kz : await laengen(E)); ich.n = E.seiten; ich.doc = { destroy() { E.urls.forEach(u => URL.revokeObjectURL(u)); } };
  ich.o = Math.max(0, Math.min(E.n - 1, b.pos ?? ((b.at || 1) - 1) * ZEICHEN)); ich.zeichen = 0; $('#stage').classList.add('epub');
}
const epubSpalten = () => { const h = $('#play'), m = innerWidth < 700 ? 22 : 40, w = Math.min(640, h.clientWidth - 2 * m); return { w, g: 2 * m, m: Math.max(m, (h.clientWidth - w) / 2) }; };
async function zeigEpub(o, ende) {
  const ich = L, E = ich.E, lauf = ++ich.lauf, h = $('#play'), i = kapVon(E, o); h.classList.remove('text');
  try {
    const k = await kapitel(E, i); if (ich.weg || lauf !== ich.lauf) return; merkKap(E, i); let t = h.querySelector('.ept');
    const s = epubSpalten(), stil = `${s.w}/${h.clientHeight}/${LESEN.gr}/${LESEN.sch}`;
    if (!t || t.dataset.k !== i + '' || t.dataset.s !== stil) {
      if (!t || t.dataset.k !== i + '') { t = document.createElement('div'); t.className = 'ept'; t.dataset.k = i; t.lang = E.spr || ''; t.dir = E.rtl ? 'rtl' : 'ltr'; t.append(k.el); t.style.visibility = 'hidden'; }
      t.dataset.s = stil; t.classList.toggle('serif', LESEN.sch === 'serif'); Object.assign(t.style, { width: s.w + 'px', marginInline: 'auto', columnWidth: s.w + 'px', columnGap: s.g + 'px', fontSize: LESEN.gr + 'px' }); if (!t.isConnected) { h.innerHTML = ''; h.append(t); }
      if (k.el.querySelector('img[data-b]')) { await bilderVon(E, k.el); if (ich.weg || lauf !== ich.lauf) return; }
      await document.fonts.ready; ich.schritt = s.w + s.g; ich.sn = Math.max(1, Math.round((t.scrollWidth + s.g) / ich.schritt)); ich.karte = null;
    }
    ich.k = i; ich.s = ende ? ich.sn - 1 : schirmVon(ich, o - k.ab); epubSchirm(ich, ende ? undefined : o); t.style.visibility = '';
    if (i + 1 < E.kap.length) setTimeout(() => { if (!ich.weg && lauf === ich.lauf) kapitel(E, i + 1).then(() => merkKap(E, i + 1)).catch(() => {}); }, 300);
  } catch (e) { if (!ich.weg && lauf === ich.lauf) { console.warn(e); h.innerHTML = "<p class=\"wait\">This chapter can’t be displayed</p>"; ich.k = i; ich.s = 0; ich.sn = 1; ich.p = seiteVon(E, o); leserRahmen(); } }
}
function epubSchirm(ich, o) { const t = $('#play .ept'), E = ich.E; t.scrollLeft = (E.rtl ? -1 : 1) * ich.s * ich.schritt; ich.o = o ?? E.kap[ich.k].ab + zeichenAuf(ich, ich.s); ich.p = seiteVon(E, ich.o); ich.seit = Date.now(); leserRahmen(); clearTimeout(ich.sich); ich.sich = setTimeout(sichereStelle, 1200); }
// Textknoten mit laufender Zeichenzahl
function epubKarte(ich) { if (ich.karte) return ich.karte; const w = document.createTreeWalker($('#play .ept'), NodeFilter.SHOW_TEXT), l = []; let n = 0; for (let x; (x = w.nextNode());) { l.push([n, x]); n += x.length; } return (ich.karte = { l, n }); }
function schirmVon(ich, z) {   // auf welchem Schirm steht Zeichen z
  const { l, n } = epubKarte(ich); if (!l.length) return 0; z = Math.max(0, Math.min(n - 1, z)); let a = 0, b = l.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (l[m][0] <= z) a = m; else b = m - 1; }
  const t = $('#play .ept'), box = t.getBoundingClientRect(), r = document.createRange(); let q = null; for (let i = a; i < l.length && !q; i++) { const x = l[i][1], p = i === a ? z - l[i][0] : 0; for (let j = p; j < Math.min(x.length, p + 40); j++) { r.setStart(x, j); r.setEnd(x, j + 1); const c = r.getClientRects(); if (c.length && c[0].width > 0) { q = c[0]; break; } } }
  if (!q) return Math.max(0, ich.sn - 1); const d = ich.E.rtl ? box.right - q.right - t.scrollLeft : q.left - box.left + t.scrollLeft; return Math.max(0, Math.min(ich.sn - 1, Math.floor((d + 2) / ich.schritt)));
}
function zeichenAuf(ich, s) { const n = epubKarte(ich).n; if (!s || !n) return 0; let a = 0, b = n - 1; while (a < b) { const m = (a + b) >> 1; if (schirmVon(ich, m) >= s) b = m; else a = m + 1; } return a; }
function epubBlaettern(r) {
  const ich = L, E = ich.E; if (ich.s == null) return;
  if (r === 1 && Date.now() - ich.seit > 3000) { const v = ich.o, b = ich.s + 1 < ich.sn ? E.kap[ich.k].ab + zeichenAuf(ich, ich.s + 1) : E.kap[ich.k].ab + E.kap[ich.k].len; if (!ich.gez.has(v)) { ich.gez.add(v); ich.zeichen += b - v; const n = Math.floor(ich.zeichen / ZEICHEN); if (n) { ich.zeichen -= n * ZEICHEN; seitenGelesen(n); } } }
  const s = ich.s + r; if (s >= 0 && s < ich.sn) { ich.s = s; return epubSchirm(ich); }
  let k = ich.k + r; while (E.kap[k] && !E.kap[k].len && !E.kap[k].bild) k += r; if (k < 0) return; if (k >= E.kap.length) { sichereStelle(); if (!item(ich.id)?.doneOn) openSheet('leserEnde'); return; } return zeigEpub(r > 0 ? E.kap[k].ab : E.kap[k].ab + Math.max(0, E.kap[k].len - 1), r < 0);
}
const zielVon = async (E, h) => { const [p, f] = h.split('#'), i = E.kap.findIndex(k => k.h === p); if (i < 0) return null; let x = f; try { x = decodeURIComponent(f); } catch {} let z = 0; if (f) { if (!E.kap[i].ziele) { await kapitel(E, i); merkKap(E, i); } z = E.kap[i].ziele[x] ?? E.kap[i].ziele[f] ?? 0; } return E.kap[i].ab + Math.min(z, Math.max(0, E.kap[i].len - 1)); };
async function epubKapitel(E) {
  const l = [], neu = async (t, h, e) => { const o = h ? await zielVon(E, h).catch(() => null) : null; if (o != null && l.length < 600) l.push({ t: t.replace(/\s+/g, ' ').trim().slice(0, 200) || '…', e: Math.min(e, 3), o, p: seiteVon(E, o) }); }, kind = (n, t) => [...n.children].filter(c => c.localName === t);
  if (E.nav) try { const d = xmlAus(textVon(await E.z.lies(E.nav))), n = xmlTags(d, 'nav').find(n => /toc/.test(n.getAttribute('epub:type') || n.getAttributeNS('http://www.idpf.org/2007/ops', 'type') || '')) || xmlTags(d, 'nav')[0], geh = async (o, e) => { for (const li of kind(o, 'li')) { const a = kind(li, 'a')[0]; if (a) await neu(a.textContent, weg_(E.nav, a.getAttribute('href') || '') + '#' + ((a.getAttribute('href') || '').split('#')[1] || ''), e); for (const u of kind(li, 'ol')) await geh(u, e + 1); } }; for (const o of n ? kind(n, 'ol') : []) await geh(o, 0); } catch {}
  if (!l.length && E.ncx) try { const d = xmlAus(textVon(await E.z.lies(E.ncx))), geh = async (o, e) => { for (const p of kind(o, 'navPoint')) { const s = kind(p, 'content')[0]?.getAttribute('src') || ''; await neu(xmlTags(kind(p, 'navLabel')[0] || p, 'text')[0]?.textContent || '', weg_(E.ncx, s) + '#' + (s.split('#')[1] || ''), e); await geh(p, e + 1); } }; const m = xmlTags(d, 'navMap')[0]; if (m) await geh(m, 0); } catch {}
  return l;
}
async function epubSuche(ich, k, treffer, melde) {
  const E = ich.E; for (let i = 0; i < E.kap.length && treffer.length < 60; i++) { if (melde(seiteVon(E, E.kap[i].ab))) return; try { const c = await kapitel(E, i); if (i !== ich.k) merkKap(E, i); const t = (c.txt ??= c.el.textContent), u = t.toLowerCase(); for (let j = u.indexOf(k), n = 0; j >= 0 && n < 8 && treffer.length < 60; j = u.indexOf(k, j + k.length), n++) treffer.push({ p: seiteVon(E, E.kap[i].ab + j), o: E.kap[i].ab + j, a: (j > 40 ? '…' : '') + t.slice(Math.max(0, j - 40), j), m: t.slice(j, j + k.length), b: t.slice(j + k.length, j + k.length + 60) + (t.length > j + k.length + 60 ? '…' : '') }); } catch {} if (i % 5 === 4) await new Promise(r => setTimeout(r)); }
}
async function epubLink(h) { const ich = L; if (!ich?.E) return; const o = await zielVon(ich.E, h).catch(() => null); if (o != null && L === ich) { const v = ich.o; zeigEpub(o); toast("Jumped to the target", () => { if (L === ich) zeigEpub(v); }); } }

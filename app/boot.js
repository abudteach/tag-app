// Legt die Sprache der App fest und lädt dann die passenden Skripte der Reihe nach. Englisch liegt in en/, erzeugt aus den deutschen Quellen
(() => {
  let l = ''; try { l = localStorage.getItem('app-sprache') || ''; } catch {}
  if (!/^(de|en)$/.test(l)) l = (window.name.match(/^app-sprache:(de|en)$/) || [])[1] || '';
  window.SPRACHE_GEWAEHLT = !!l;
  if (!l) l = /^de\b/i.test(navigator.language || 'de') ? 'de' : 'en';
  document.documentElement.lang = l; const en = l === 'en';
  if (en) { document.getElementById('nav').setAttribute('aria-label', 'Sections'); document.querySelector('.wait').textContent = 'Loading your data'; }
  for (const f of ['core', 'level', 'games', 'clips*', 'ideas', 'prog', 'sprachen*', 'kurs-ar*', 'course', 'uebersicht', 'plan', 'epub', 'leser', 'app']) {
    const s = document.createElement('script'); s.async = false; s.src = f.endsWith('*') ? f.slice(0, -1) + '.js' : (en ? 'en/' : '') + f + '.js'; document.body.append(s);
  }
})();
// Testversion im Browser: läuft nach dem ersten Öffnen auch ohne Internet
if (/\.github\.io$/.test(location.hostname) && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

// Az étlap oldal tartalmát (tartalomjegyzék + kategóriák, magyarul) beírja a site/etlap.html-be,
// hogy betöltéskor ne ugorjon a lap (CLS), és a kereső JS nélkül is lássa. Az étlap adatainak
// (site/js/main.js: CLASSIC, FLAV, TABS) minden módosítása után futtasd: node forras/etlap-statikus.js
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const file = path.join(__dirname, '..', 'site', 'etlap.html');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await p.addInitScript(() => { try { localStorage.setItem('flow-lang', 'hu'); } catch (e) {} });
  let html = fs.readFileSync(file, 'utf8');
  // előbb üresre állítjuk, hogy a JS a nulláról építse fel
  html = html.replace(/(<nav class="ep__idx"[^>]*>)[\s\S]*?(<\/nav>)/, '$1$2').replace(/(<div class="ep__list" id="epList">)[\s\S]*?(<\/div>\n        <div class="msearch__out")/, '$1$2');
  fs.writeFileSync(file, html);
  await p.goto('file://' + file); await p.waitForFunction(() => window.__flowReady);
  const out = await p.evaluate(() => {
    const clean = el => { const c = el.cloneNode(true); c.querySelectorAll('.is-cur').forEach(x => x.classList.remove('is-cur')); c.querySelectorAll('[aria-current]').forEach(x => x.removeAttribute('aria-current')); c.querySelectorAll('[style]').forEach(x => x.removeAttribute('style')); c.querySelectorAll('[class=""]').forEach(x => x.removeAttribute('class')); return c.innerHTML; };
    return { idx: clean(document.getElementById('epIdx')), list: clean(document.getElementById('epList')) };
  });
  html = html.replace(/(<nav class="ep__idx"[^>]*>)(<\/nav>)/, '$1' + out.idx + '$2').replace(/(<div class="ep__list" id="epList">)(<\/div>\n        <div class="msearch__out")/, '$1' + out.list + '$2');
  fs.writeFileSync(file, html);
  console.log('etlap.html: tartalomjegyzék', out.idx.length, 'B, lista', out.list.length, 'B');
  await b.close();
})();

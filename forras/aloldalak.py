"""Az aloldalak vázát építi (utána: node forras/etlap-statikus.js). Builds site/etlap.html and site/rendezvenyek.html from the shared parts of site/index.html
(nav, hours, footer, scripts), so the three pages stay identical where they should."""
import re, sys
import os
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'site') + '/'
idx = open(root + 'index.html', encoding='utf-8').read()

def cut(a, b):
    i = idx.index(a); j = idx.index(b, i) + len(b)
    return idx[i:j]

nav = cut('<header class="nav" id="nav">', '</header>')
nav = nav.replace('<header class="nav" id="nav">', '<header class="nav is-solid" id="nav">')
nav = nav.replace('<a class="nav__brand" href="#top"', '<a class="nav__brand" href="/"')
nav = nav.replace('<a href="#kave" data-i18n="nav.coffee">', '<a href="/#kave" data-i18n="nav.coffee">')
hours = cut('  <section class="hours" id="nyitvatartas">', '  </section>')
foot = cut('<footer class="foot" id="foot">', '</footer>')
V = '?v=21'
scripts = cut('<script src="js/gsap.min.js', '<script src="js/main.js' + V + '" defer></script>')
grid = cut('<div class="grid-lines"', '</div></div>')

def head(title, desc):
    return f'''<!doctype html>
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0e1424">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/poiret-one-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/hanken-grotesk-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/style.css{V}">
<script>
  (function () {{
    var d = document.documentElement;
    d.classList.add('js', 'no-intro');
    try {{
      if (sessionStorage.getItem('flow-pt') === '1') {{
        sessionStorage.removeItem('flow-pt'); sessionStorage.setItem('flow-gate', '1');
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {{ var w = sessionStorage.getItem('flow-ptw'); if (w) d.style.setProperty('--ptw', JSON.stringify(w)); d.classList.add('pt-in'); setTimeout(function () {{ d.classList.remove('pt-in'); }}, 2500); }}
      }}
    }} catch (e) {{}}
  }})();
</script>
</head>'''

def page(name, title, desc, skip, main):
    return f'''{head(title, desc)}
<body data-page="{name}">
<a class="skip" href="#{skip}" data-i18n="skip">Ugrás a tartalomra</a>
{nav}
<main id="top">
{grid}
{main}
{hours}
</main>

{foot}

{scripts}
</body>
</html>
'''

def pic(name, sizes, w, h, alt, key, sizes_attr, eager=False):
    srcset = ', '.join(f'img/{name}-{s}.webp{V} {s}w' for s in sizes)
    big = sizes[-1]
    load = 'fetchpriority="high"' if eager else 'loading="lazy"'
    return f'<img src="img/{name}-{big}.webp{V}" srcset="{srcset}" sizes="{sizes_attr}" width="{w}" height="{h}" alt="{alt}" data-i18n-alt="{key}" {load} decoding="async">'

search = cut('      <div class="msearch" role="search">', '      <div class="msearch__out" id="mqo" hidden></div>')
search = search.replace('      <div class="msearch__out" id="mqo" hidden></div>', '').rstrip() + '\n'

etlap_main = f'''  <section class="ep-top">
    <div class="ep-top__in">
      <h1 class="lm" data-i18n="ep.title">Étlap és itallap</h1>
      <p class="small" data-i18n="menu.note">Árak forintban, a 2026. januári menülapunk szerint. Wolton és foodorán a saját áraik érvényesek.</p>
    </div>
  </section>

  <section class="ep" id="lap" data-cur="light">
    <div class="ep__in">
{search}      <div class="ep__grid">
        <nav class="ep__idx" id="epIdx" aria-label="Az étlap részei" data-i18n-aria="ep.idx"></nav>
        <div class="ep__list" id="epList"></div>
        <div class="msearch__out" id="mqo" hidden></div>
        <figure class="menu__photo ep__photo" id="menuPhoto">
          <img src="img/tukortojas-1400.webp{V}" srcset="img/tukortojas-800.webp{V} 800w, img/tukortojas-1400.webp{V} 1400w, img/tukortojas-2000.webp{V} 2000w" sizes="(max-width: 767px) 100vw, 64vw" alt="Tükörtojás a serpenyőben" width="1200" height="800" decoding="async">
        </figure>
      </div>
    </div>
  </section>
'''

ev_main = f'''  <section class="ev-top" id="emelet">
    <div class="ev-top__grid">
      <div class="ev-top__text">
        <h1 class="lm" data-i18n="up.title">Rendezvény az emeleten</h1>
        <p class="rv" data-i18n="ev.p1">A pult mellől aranyszínű csigalépcső visz fel a felső szintre. Kisebb és nagyobb társaságot is szívesen fogadunk, születésnapra, ballagásra, céges eseményre vagy családi összejövetelre.</p>
        <a class="fl rv" href="#ajanlat"><span class="fl__t" data-i18n="ask.title">Ajánlatkérés</span></a>
      </div>
      <figure class="ev-top__ph ph">
        {pic('csiga', [800, 1400, 2000, 2560], 2560, 1707, 'A csigalépcső és a leopárdszobor', 'alt.csiga', '(max-width: 1023px) 100vw, 92vw', eager=True)}
      </figure>
    </div>
  </section>

  <section class="ev" data-cur="light">
    <div class="ev__grid">
      <figure class="ev__a ph rv-img">
        {pic('emelet', [800, 1400, 2000], 2560, 2560, 'A felső szint világos terme', 'alt.emelet', '(max-width: 1023px) 100vw, 50vw')}
        <figcaption data-i18n="cap.emelet">A felső szint</figcaption>
      </figure>
      <div class="ev__fact">
        <p class="ev__n" aria-describedby="evNl">30+10</p>
        <p class="ev__nl" id="evNl" data-i18n="ev.nl">fő fér el a felső szinten</p>
        <p class="rv" data-i18n="ev.p2">A terem leválasztható, az asztalokat pedig úgy rendezzük, ahogy kéred.</p>
      </div>
      <figure class="ev__b ph rv-img">
        {pic('emelet2', [800, 1400, 1707], 1707, 2560, 'Párnázott pad és kerek asztalok az emeleti teremben', 'alt.emelet2', '(max-width: 1023px) 100vw, 30vw')}
      </figure>
      <figure class="ev__c ph rv-img">
        {pic('kulonterem', [800, 1400, 2000, 2560], 2560, 1709, 'A különterem tapétás fala és tölgy komódja', 'alt.kulonterem', '(max-width: 1023px) 100vw, 66vw')}
        <figcaption data-i18n="cap.kulonterem">A különterem</figcaption>
      </figure>
      <figure class="ev__d ph rv-img">
        {pic('sarok', [800, 1400, 1707], 1707, 2560, 'Fotelek egy kerek asztalnál az emeleten', 'alt.sarok', '(max-width: 1023px) 100vw, 30vw')}
      </figure>
      <div class="ev__ask" id="ajanlat">
        <h2 class="lm" data-i18n="ask.title">Ajánlatkérés</h2>
        <p class="rv" data-i18n="ask.p">Írd meg, mikor és hányan jönnétek, és küldünk ajánlatot.</p>
        <form class="ask rv" id="ask">
          <p class="ask__f"><label for="askOcc" data-i18n="ask.occ">Alkalom</label><input id="askOcc" name="occ" type="text" autocomplete="off" placeholder="például születésnap" data-i18n-ph="ask.occPh"></p>
          <p class="ask__f"><label for="askDate" data-i18n="ask.date">Dátum</label><input id="askDate" name="date" type="date"></p>
          <p class="ask__f"><label for="askN" data-i18n="ask.n">Létszám</label><input id="askN" name="n" type="number" min="1" inputmode="numeric"></p>
          <p class="ask__f"><label for="askName" data-i18n="ask.name">Név</label><input id="askName" name="name" type="text" autocomplete="name"></p>
          <p class="ask__f ask__f--w"><label for="askMsg" data-i18n="ask.msg">Megjegyzés</label><textarea id="askMsg" name="msg" rows="3"></textarea></p>
          <p class="ask__go"><button class="fl" type="submit"><span class="fl__t" data-i18n="ask.btn">E-mail megírása</span></button></p>
        </form>
        <p class="small ask__note rv" data-i18n="ask.note">A gomb a levelezőprogramodat nyitja meg a kitöltött levéllel. Az oldal semmit nem tárol és nem küld el.</p>
        <p class="small rv"><span data-i18n="ask.direct">Vagy írj közvetlenül:</span> <a href="mailto:cafeflowsopron@gmail.com?subject=Rendezv%C3%A9ny%20az%20emeleten" data-mail-subject="up.subject">cafeflowsopron@gmail.com</a></p>
      </div>
    </div>
  </section>
'''

open(root + 'etlap.html', 'w', encoding='utf-8').write(page(
    'etlap', 'Étlap és itallap, Cafe Flow Sopron',
    'A Cafe Flow étlapja és itallapja, Sopron, Várkerület 53.: reggelik, lepények, szendvicsek, sütemények, kávé két pörkölésből, teák, jeges italok, koktélok. Árak forintban.',
    'lap', etlap_main))
open(root + 'rendezvenyek.html', 'w', encoding='utf-8').write(page(
    'rendezvenyek', 'Rendezvény az emeleten, Cafe Flow Sopron',
    'A Cafe Flow leválasztható emeleti terme 30+10 főnek ad helyet Sopronban, a Várkerületen: születésnapra, ballagásra, céges eseményre vagy családi összejövetelre.',
    'emelet', ev_main))
print('ok')

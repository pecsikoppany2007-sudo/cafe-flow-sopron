/* Cafe Flow – bemutató oldal, v2. GSAP + ScrollTrigger; egérrel Lenis (lassabb, puhább görgetés), érintőn natív görgetés, ott semmi nem követi az ujjat. */
(function () {
  'use strict';
  var html = document.documentElement;
  if (!window.gsap || !window.ScrollTrigger) { html.classList.remove('js'); return; }
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ autoRound: false });

  var canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // valódi grafikus chip kell a WebGL-es nyitóképhez (szoftveres renderelésen akadna)
  var hwGpu = (function () {
    try {
      var c = document.createElement('canvas'), g = c.getContext('webgl');
      if (!g) return false;
      var ext = g.getExtension('WEBGL_debug_renderer_info');
      var r = ext ? String(g.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
      var lose = g.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext();
      return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(r);
    } catch (e) { return false; }
  })();
  var PAGE = document.body.getAttribute('data-page') || 'home', HOME = PAGE === 'home';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var NS = 'http://www.w3.org/2000/svg';
  var introSolo = canHover && !reduced && innerWidth >= 1024;
  if (!canHover && $('#heroHint')) $('#heroHint').setAttribute('data-i18n', 'hero.hintT');

  /* ------------------------------------------------------------------ szövegek */
  var T = {
    de: {
      'nav.events': 'Feiern', 'menu.all': 'Die ganze Karte', 'up.more': 'Der Raum im Obergeschoss',
      'ep.title': 'Speise- und Getränkekarte', 'ep.idx': 'Teile der Karte',
      'meta.title.etlap': 'Speise- und Getränkekarte, Cafe Flow Sopron',
      'meta.desc.etlap': 'Die Karte des Cafe Flow in Sopron, Várkerület 53: Frühstück, Fladenbrote, Sandwiches, Kuchen, Kaffee aus zwei Röstungen, Tee, kalte Getränke und Cocktails. Preise in Forint.',
      'meta.title.rendezvenyek': 'Feiern im Obergeschoss, Cafe Flow Sopron',
      'meta.desc.rendezvenyek': 'Der abtrennbare Raum im Obergeschoss des Cafe Flow in Sopron bietet Platz für 30+10 Personen, für Geburtstage, Schulabschlüsse, Firmenfeiern und Familientreffen.',
      'ev.p1': 'Neben der Theke führt eine goldene Wendeltreppe ins Obergeschoss. Kleine und große Gesellschaften sind willkommen, zum Geburtstag, Schulabschluss, zur Firmenfeier oder zum Familientreffen.',
      'ev.nl': 'Personen haben im Obergeschoss Platz', 'ev.p2': 'Der Raum lässt sich abtrennen, und die Tische stellen wir so, wie du es dir wünschst.',
      'ask.title': 'Angebot anfragen', 'ask.p': 'Schreib uns, wann und mit wie vielen Leuten ihr kommen möchtet, und wir schicken dir ein Angebot.',
      'ask.occ': 'Anlass', 'ask.occPh': 'zum Beispiel Geburtstag', 'ask.date': 'Datum', 'ask.n': 'Personen', 'ask.name': 'Name', 'ask.msg': 'Anmerkung',
      'ask.btn': 'E-Mail schreiben', 'ask.note': 'Der Knopf öffnet dein E-Mail-Programm mit dem ausgefüllten Text. Die Seite speichert und sendet nichts.',
      'ask.direct': 'Oder schreib direkt:', 'ask.hello': 'Hallo!', 'ask.body': 'Wir möchten bei euch im Raum im Obergeschoss feiern.',
      'gate.go': 'Eintreten', 'hero.hint': 'Fahr mit der Maus über das beschlagene Glas', 'hero.hintT': 'Wisch mit dem Finger über das beschlagene Glas',
      'rev.title': 'Das schreiben unsere Gäste', 'rev.score': 'auf Google, über 1000 Bewertungen', 'rev.src': 'Google-Bewertung',
      'rev.q1': 'Gemütlicher, moderner Ort mit angenehmer Hintergrundmusik, tollem Frühstück, gutem Kaffee und freundlichem Personal. Ein super Start in den Tag!',
      'rev.q2': 'Mein Lieblingscafé in Sopron: riesige Auswahl, freundliches und fachlich gut geschultes Personal, gute Lage, gute Stimmung.',
      'rev.q3': 'Freundlicher Service, super Auswahl! Wir sind beim Stadtbummel vorbeigekommen und am nächsten Tag gleich noch einmal, so gut war es!',
      'rev.note': 'Auf Ungarisch geschrieben, hier übersetzt.', 'rev.ask': 'Warst du bei uns? Schreib uns, wie es war.', 'rev.write': 'Bewertung schreiben', 'rev.next': 'Nächste Bewertung',
      'skip': 'Zum Inhalt',
      'nav.menu': 'Speisekarte', 'nav.coffee': 'Kaffee', 'nav.upstairs': 'Obergeschoss', 'nav.hours': 'Öffnungszeiten', 'nav.open': 'Menü', 'open.sign': 'geöffnet',
      'hero.title': 'Café an der Grabenrunde in Sopron', 'hero.addr': 'Várkerület 53.', 'hero.menu': 'Speisekarte', 'hero.route': 'Route planen',
      'intro.title': 'Seit 2018 an der Grabenrunde',
      'intro.p1': '2018 haben wir hier eröffnet und fünf Jahre lang als Partner von Cafe Frei gearbeitet. Seit wir selbstständig sind, heißen wir Cafe Flow und stellen die Getränkekarte selbst zusammen.',
      'intro.p2': 'Im Erdgeschoss stehen neben der Theke blaue Samtbänke vor den bemalten Wandpaneelen. Die goldfarbene Wendeltreppe führt ins Obergeschoss, dort richten wir auch Feiern aus.',
      'intro.rating': 'auf Google, aus über 1000 Bewertungen',
      'coffee.title': 'Kaffee aus zwei Röstungen',
      'coffee.p1': 'Unseren Kaffee röstet CrackerJack Coffee Roasters. Jeden klassischen Kaffee bekommst du aus dunkler oder heller Röstung, die helle kostet 40 bis 100 Forint mehr.',
      'coffee.roast': 'Röstung', 'coffee.dark': 'Dunkle Röstung', 'coffee.light': 'Helle Röstung',
      'coffee.extras': 'Mandel-, Hafer-, Kokosdrink oder laktosefreie Milch +250 Ft. Extra Shot 350 Ft dunkel, 400 Ft hell. Schlagsahne 350 Ft.',
      'roast.0': 'Dunkle Röstung: brasilianischer Santos und Robusta aus Uganda. Schokoladig, nussig, würzig.',
      'roast.1': 'Helle Röstung: eine einzelne Herkunft, die ab und zu wechselt. Frag an der Theke, welche gerade da ist.',
      'flav.title': 'Kaffee mit Geschmack',
      'flav.p': 'Zwanzig stehen auf der Karte. Viele tragen den Namen eines Ortes: Havanna, Istanbul, Salzburg, Bali, Piemont, Marokko, Paris.',
      'flav.esp': 'Espresso', 'flav.cap': 'Cappuccino', 'flav.lat': 'Latte',
      'srch.label': 'Suche in Getränke- und Speisekarte', 'srch.ph': 'Suche, zum Beispiel Vanille, Ei, Matcha', 'srch.clear': 'Löschen', 'srch.none': 'Keine Treffer für „{q}“.', 'srch.n': '{n} Treffer', 'srch.classic': 'Kaffee', 'srch.dark': 'dunkel', 'srch.light': 'hell', 'menu.title': 'Speisekarte', 'menu.note': 'Preise in Forint, laut unserer Karte vom Januar 2026. Bei Wolt und foodora gelten deren eigene Preise.',
      'up.title': 'Feiern im Obergeschoss',
      'up.p1': 'Die Wendeltreppe führt ins Obergeschoss. Der Raum lässt sich abtrennen, er bietet Platz für 30+10 Personen, und die Tische stellen wir so, wie du es möchtest.',
      'up.p2': 'Wir vermieten ihn für Geburtstage, Schulabschlüsse, Firmenfeiern oder Familientreffen. Schreib uns Datum und Personenzahl, dann schicken wir ein Angebot.', 'up.subject': 'Feier im Obergeschoss',
      'cap.emelet': 'Das Obergeschoss', 'cap.kulonterem': 'Der separate Raum',
      'house.terrace': 'Terrasse', 'house.terraceP': 'Ab dem Frühling sitzt du auch draußen, auf der Terrasse an der Grabenrunde, unter dem blauen Schild.',
      'house.shop': 'Kaffee und Tee für zu Hause',
      'house.shopP': 'Kaffeebohnen und losen Tee kannst du direkt aus dem Regal kaufen. Auf Wunsch mahlen wir den Kaffee so fein, wie ihn deine Kaffeemaschine braucht.',
      'house.decaf': 'Unser entkoffeinierter Kaffee kommt von der Finca la Caoba in Kolumbien, mit Noten von Nougat, Kakaobohne und Zitrus. An der Theke bekommst du auch entkoffeinierten Kaffee.',
      'house.card': 'Wir haben auch eine kostenlose Stammkundenkarte, frag an der Theke danach.',
      'hours.title': 'Öffnungszeiten', 'hours.mt': 'Montag–Donnerstag', 'hours.fr': 'Freitag', 'hours.sa': 'Samstag', 'hours.su': 'Sonntag',
      'contact.title': 'Kontakt', 'contact.addr': 'Adresse', 'contact.mail': 'E-Mail', 'contact.delivery': 'Lieferung',
      'foot.company': 'Betreiber: Cafe World Kft.', 'foot.photos': 'Fotos: Cafe Flow (cafeflow.hu)', 'foot.demo': 'Demoseite, nicht die offizielle Website von Cafe Flow.',
      'alt.pult': 'Die Theke mit der Wendeltreppe und der Bananenstaude', 'alt.latte': 'Latte Art neben einem Croissant', 'alt.csiga': 'Die Wendeltreppe und die Leopardenfigur', 'alt.savItalok': 'Sandwich, Kekse, Kaffee, Cocktails und Kuchen in einer Reihe auf einem schwarzen Tisch', 'alt.emelet': 'Der helle Raum im Obergeschoss', 'alt.kulonterem': 'Der separate Raum mit Tapete und Eichenkommode', 'alt.terasz': 'Die Terrasse an der Grabenrunde unter dem blauen Schild', 'alt.csomagok': 'Kaffee- und Teepackungen von Cafe Flow', 'alt.falfestes': 'Das Erdgeschoss bei den bemalten Wandpaneelen, mit blauer Samtbank',
      'today': 'Heute {h}', 'closedToday': 'Heute geschlossen',
      'now.open': 'Jetzt geöffnet, bis {c}.', 'now.before': 'Jetzt geschlossen, heute öffnen wir um {o}.', 'now.after': 'Jetzt geschlossen, morgen öffnen wir um {o}.',
      'tour.title': 'Rundgang', 'tour.p': 'Wir beginnen auf der Terrasse und gehen über die Wendeltreppe ins Obergeschoss.', 'tour.c5': 'Der Fuß der Wendeltreppe mit der Leopardenfigur', 'tour.c6': 'Der Raum im Obergeschoss', 'alt.leopard': 'Die Leopardenfigur und die Bananenstaude am Fuß der Wendeltreppe', 'alt.emelet2': 'Gepolsterte Bank und runde Tische im Raum oben',
      'tour.c1': 'Die Vitrine an der Theke', 'tour.c2': 'Blaue Samtbänke vor den bemalten Wandpaneelen', 'tour.c3': 'Sessel im Obergeschoss', 'tour.c4': 'Terrasse an der Grabenrunde, ab dem Frühling',
      'alt.vitrin': 'Die Glasvitrine an der Theke', 'alt.sarok': 'Sessel an einem runden Tisch im Obergeschoss',
      'meta.title': 'Cafe Flow, Café an der Grabenrunde in Sopron',
      'meta.desc': 'Café und Frühstück in Sopron, Várkerület 53. Kaffee aus dunkler und heller Röstung, Frühstück, Kuchen, Raum für Feiern im Obergeschoss. Täglich geöffnet.'
    },
    en: {
      'nav.events': 'Events', 'menu.all': 'The full menu', 'up.more': 'The upstairs room',
      'ep.title': 'Food and drinks menu', 'ep.idx': 'Menu sections',
      'meta.title.etlap': 'Menu, Cafe Flow Sopron',
      'meta.desc.etlap': 'The menu of Cafe Flow in Sopron, Várkerület 53: breakfast, flatbreads, sandwiches, cakes, coffee from two roasts, tea, cold drinks and cocktails. Prices in forint.',
      'meta.title.rendezvenyek': 'Events upstairs, Cafe Flow Sopron',
      'meta.desc.rendezvenyek': 'The upstairs room at Cafe Flow in Sopron can be closed off and fits 30+10 people, for birthdays, graduations, company events and family get-togethers.',
      'ev.p1': 'Next to the counter a golden spiral staircase takes you upstairs. Small and large groups are welcome, for a birthday, a graduation, a company event or a family get-together.',
      'ev.nl': 'people fit upstairs', 'ev.p2': 'The room can be closed off, and we set the tables the way you like.',
      'ask.title': 'Ask for an offer', 'ask.p': 'Tell us when you would like to come and how many of you there will be, and we will send you an offer.',
      'ask.occ': 'Occasion', 'ask.occPh': 'for example a birthday', 'ask.date': 'Date', 'ask.n': 'Guests', 'ask.name': 'Name', 'ask.msg': 'Note',
      'ask.btn': 'Write the email', 'ask.note': 'The button opens your email app with the message filled in. The page stores and sends nothing.',
      'ask.direct': 'Or write directly:', 'ask.hello': 'Hello,', 'ask.body': 'We would like to hold an event in your upstairs room.',
      'gate.go': 'Come in', 'hero.hint': 'Move your mouse across the misty glass', 'hero.hintT': 'Run your finger across the misty glass',
      'rev.title': 'What our guests say', 'rev.score': 'on Google, over 1,000 reviews', 'rev.src': 'Google review', 'rev.next': 'Next review',
      'rev.q1': 'A cosy, modern place with pleasant background music, great breakfasts, good coffee and friendly staff. A great way to start the day!',
      'rev.q2': 'My favourite café in Sopron: a huge selection, kind and well-trained staff, a good spot with a good atmosphere.',
      'rev.q3': 'Friendly service, great selection! We popped in while sightseeing and came back again the next day, it was that good!',
      'rev.note': 'Written in Hungarian, translated here.', 'rev.ask': 'Been to see us? Tell us how it was.', 'rev.write': 'Write a review',
      'skip': 'Skip to content',
      'nav.menu': 'Menu', 'nav.coffee': 'Coffee', 'nav.upstairs': 'Upstairs', 'nav.hours': 'Opening hours', 'nav.open': 'Menu', 'open.sign': 'open',
      'hero.title': 'Café on Várkerület in Sopron', 'hero.addr': 'Várkerület 53.', 'hero.menu': 'Menu', 'hero.route': 'Directions',
      'intro.title': 'On Várkerület since 2018',
      'intro.p1': 'We opened here in 2018 and spent five years as a Cafe Frei partner. Since going independent we have been called Cafe Flow, and we put the drinks list together ourselves.',
      'intro.p2': 'Downstairs, next to the counter, blue velvet benches line the painted wall panels. The gold spiral staircase leads upstairs, where we also host events.',
      'intro.rating': 'on Google, from over 1,000 reviews',
      'coffee.title': 'Coffee from two roasts',
      'coffee.p1': 'Our coffee is roasted by CrackerJack Coffee Roasters. You can have every classic coffee from a dark or a light roast; the light roast costs 40 to 100 forints more.',
      'coffee.roast': 'Roast', 'coffee.dark': 'Dark roast', 'coffee.light': 'Light roast',
      'coffee.extras': 'Almond, oat or coconut drink, or lactose-free milk +250 Ft. Extra shot 350 Ft dark, 400 Ft light. Whipped cream 350 Ft.',
      'roast.0': 'Dark roast: Brazilian Santos with Ugandan robusta. Chocolatey, nutty, spicy.',
      'roast.1': 'Light roast: a single origin that changes now and then. Ask at the counter which one we have.',
      'flav.title': 'Flavoured coffees',
      'flav.p': 'There are twenty on the list. Many are named after a place: Havana, Istanbul, Salzburg, Bali, Piedmont, Morocco, Paris.',
      'flav.esp': 'espresso', 'flav.cap': 'cappuccino', 'flav.lat': 'latte',
      'srch.label': 'Search the drinks and food menu', 'srch.ph': 'Search, for example vanilla, egg, matcha', 'srch.clear': 'Clear', 'srch.none': 'Nothing found for “{q}”.', 'srch.n': '{n} results', 'srch.classic': 'Coffee', 'srch.dark': 'dark', 'srch.light': 'light', 'menu.title': 'Menu', 'menu.note': 'Prices in forints, from our January 2026 menu. Wolt and foodora charge their own prices.',
      'up.title': 'Events upstairs',
      'up.p1': 'The spiral staircase takes you upstairs. The room can be closed off, it seats 30+10 people, and we set the tables the way you want them.',
      'up.p2': 'You can book it for birthdays, graduations, company events or family get-togethers. Send us the date and the number of guests and we will reply with an offer.', 'up.subject': 'Event upstairs',
      'cap.emelet': 'Upstairs', 'cap.kulonterem': 'The private room',
      'house.terrace': 'Terrace', 'house.terraceP': 'From early spring you can sit outside on the terrace facing Várkerület, under the blue sign.',
      'house.shop': 'Coffee and tea to take home',
      'house.shopP': 'You can buy whole beans and loose-leaf tea straight off the shelf. If you like, we grind the coffee to suit your coffee maker.',
      'house.decaf': 'Our decaf comes from Finca la Caoba in Colombia, with notes of nougat, cocoa nib and citrus. You can order decaf at the counter too.',
      'house.card': 'We also have a free loyalty card, just ask at the counter.',
      'hours.title': 'Opening hours', 'hours.mt': 'Monday–Thursday', 'hours.fr': 'Friday', 'hours.sa': 'Saturday', 'hours.su': 'Sunday',
      'contact.title': 'Contact', 'contact.addr': 'Address', 'contact.mail': 'Email', 'contact.delivery': 'Delivery',
      'foot.company': 'Run by Cafe World Kft.', 'foot.photos': 'Photos: Cafe Flow (cafeflow.hu)', 'foot.demo': 'Demo page, not the official Cafe Flow website.',
      'alt.pult': 'The counter with the spiral staircase and the banana plant', 'alt.latte': 'Latte art next to a croissant', 'alt.csiga': 'The spiral staircase and the leopard statue', 'alt.savItalok': 'A sandwich, biscuits, coffees, cocktails and cakes in a row on a black table', 'alt.emelet': 'The bright room upstairs', 'alt.kulonterem': 'The private room with wallpaper and an oak sideboard', 'alt.terasz': 'The terrace on Várkerület under the blue sign', 'alt.csomagok': 'Cafe Flow coffee and tea packs', 'alt.falfestes': 'Downstairs by the painted wall panels, with the blue velvet bench',
      'today': 'Today {h}', 'closedToday': 'Closed today',
      'now.open': 'Open now, until {c}.', 'now.before': 'Closed now, we open today at {o}.', 'now.after': 'Closed now, we open tomorrow at {o}.',
      'tour.title': 'Look around', 'tour.p': 'We start on the terrace and take the spiral staircase upstairs.', 'tour.c5': 'The foot of the spiral staircase, with the leopard statue', 'tour.c6': 'The room upstairs', 'alt.leopard': 'The leopard statue and the banana plant at the foot of the spiral staircase', 'alt.emelet2': 'Upholstered bench and round tables in the room upstairs',
      'tour.c1': 'The display case at the counter', 'tour.c2': 'Blue velvet benches by the painted wall panels', 'tour.c3': 'Armchairs upstairs', 'tour.c4': 'The terrace on Várkerület, from early spring',
      'alt.vitrin': 'The glass display case at the counter', 'alt.sarok': 'Armchairs at a round table upstairs',
      'meta.title': 'Cafe Flow, café on Várkerület in Sopron',
      'meta.desc': 'Café and breakfast in Sopron, Várkerület 53. Coffee from a dark and a light roast, breakfast, cakes, an upstairs room for events. Open every day.'
    },
    hu: {
      'coffee.p1': 'A kávét a CrackerJack Coffee Roasters pörköli nekünk. Minden klasszikus kávét kérhetsz sötét vagy világos pörkölésből, a világos 40–100 forinttal drágább.',
      'coffee.extras': 'Mandulaital, zabital, kókuszital vagy laktózmentes tej +250 Ft. Extra shot 350 Ft sötét, 400 Ft világos pörkölésből. Tejszínhab 350 Ft.',
      'flav.title': 'Ízesített kávék', 'flav.esp': 'espresso', 'flav.cap': 'cappuccino', 'flav.lat': 'latte',
      'ask.occ': 'Alkalom', 'ask.date': 'Dátum', 'ask.n': 'Létszám', 'ask.name': 'Név', 'ask.hello': 'Szia!', 'ask.body': 'Rendezvényt tartanánk nálatok az emeleti teremben.',
      'gate.go': 'Belépés', 'srch.none': 'Erre nincs találat: „{q}”.', 'srch.n': '{n} találat', 'srch.classic': 'Kávé', 'srch.dark': 'sötét', 'srch.light': 'világos', 'hero.hintT': 'Húzd végig az ujjad a párás üvegen',
      'rev.write': 'Írj értékelést',
      'coffee.roast': 'Pörkölés',
      'roast.0': 'Sötét pörkölés: brazil santos és ugandai robusta keveréke. Csokis, mogyorós, fűszeres.',
      'roast.1': 'Világos pörkölés: egyetlen eredetből, ami időnként változik. Kérdezd meg a pultnál, épp melyik van.',
      'up.subject': 'Rendezvény az emeleten',
      'today': 'Ma {h}', 'closedToday': 'Ma zárva',
      'open.sign': 'nyitva',
      'now.open': 'Most nyitva vagyunk, {c}-ig.', 'now.before': 'Most zárva vagyunk, ma {o}-kor nyitunk.', 'now.after': 'Most zárva vagyunk, holnap {o}-kor nyitunk.'
    }
  };

  /* ------------------------------------------------------------------ étlap (2026. januári menülap) */
  // [hu, de, en, ár vagy [ár1, ár2], leírás hu, de, en]
  var CLASSIC = [
    ['Espresso', 'Espresso', 'Espresso', [750, 790]],
    ['Dupla espresso', 'Doppelter Espresso', 'Double espresso', [990, 1090]],
    ['Espresso macchiato', 'Espresso macchiato', 'Espresso macchiato', [790, 850]],
    ['Americano', 'Americano', 'Americano', [850, 890]],
    ['Cortado', 'Cortado', 'Cortado', [950, 990]],
    ['Cappuccino', 'Cappuccino', 'Cappuccino', [1150, 1190]],
    ['Kapuziner', 'Kapuziner', 'Kapuziner', [1150, 1190]],
    ['Flat white', 'Flat White', 'Flat white', [1390, 1450]],
    ['Latte', 'Latte', 'Latte', [1290, 1350]]
  ];
  var FLAV = [
    ['Narancsos espresso', 'Orangen-Espresso', 'Orange espresso', [850, 0, 0]],
    ['Chilis espresso', 'Chili-Espresso', 'Chilli espresso', [850, 0, 0]],
    ['Havanna espresso', 'Havanna-Espresso', 'Havana espresso', [850, 0, 0]],
    ['Szavanna kávé', 'Savannen-Kaffee', 'Savanna coffee', [950, 1290, 1490]],
    ['Dohánykávé', 'Tabakkaffee', 'Tobacco coffee', [950, 1290, 1490]],
    ['Fűszeres török kávé', 'Gewürzter türkischer Kaffee', 'Spiced Turkish coffee', [0, 1150, 0]],
    ['Isztambuli narancskávé', 'Istanbuler Orangenkaffee', 'Istanbul orange coffee', [0, 1150, 0]],
    ['Salzburgi Mozart kávé', 'Salzburger Mozart-Kaffee', 'Salzburg Mozart coffee', [0, 0, 1590]],
    ['Csokis narancsos marcipán kávé', 'Schoko-Orangen-Marzipan-Kaffee', 'Chocolate orange marzipan coffee', [0, 0, 1590]],
    ['Bourbon vanília', 'Bourbon-Vanille', 'Bourbon vanilla', [0, 1290, 1390]],
    ['Bali kókusz-macchiato', 'Bali-Kokos-Macchiato', 'Bali coconut macchiato', [0, 1290, 1390]],
    ['Mandula kávé', 'Mandelkaffee', 'Almond coffee', [0, 1290, 1390]],
    ['Piemonti mogyorókávé', 'Piemonteser Haselnusskaffee', 'Piedmont hazelnut coffee', [0, 1290, 1390]],
    ['Marokkói fűszeres mokka', 'Marokkanischer Gewürzmokka', 'Moroccan spiced mocha', [0, 0, 1590]],
    ['Fehércsokis kókusz latte', 'Weiße-Schoko-Kokos-Latte', 'White chocolate coconut latte', [0, 0, 1490]],
    ['Fahéjas karamellakávé', 'Zimt-Karamell-Kaffee', 'Cinnamon caramel coffee', [0, 0, 1590]],
    ['Pisztáciás matcha kávé', 'Pistazien-Matcha-Kaffee', 'Pistachio matcha coffee', [0, 1490, 1590]],
    ['Párizsi illatos rózsakávé', 'Pariser Rosenkaffee', 'Parisian rose coffee', [0, 1290, 1390]],
    ['Snickers kávé', 'Snickers-Kaffee', 'Snickers coffee', [0, 1390, 1490]],
    ['Mézeskalács kávé', 'Lebkuchenkaffee', 'Gingerbread coffee', [0, 1290, 1390]]
  ];
  var L3 = { hu: '3 dl', de: '3 dl', en: '3 dl' }, L5 = { hu: '5 dl', de: '5 dl', en: '5 dl' };
  var TABS = [
    { id: 'reggeli', l: ['Reggeli', 'Frühstück', 'Breakfast'], img: 'tukortojas', cap: ['Tükörtojás a serpenyőben', 'Spiegeleier in der Pfanne', 'Fried eggs in the pan'],
      g: [{ items: [
        ['Tükörtojás (3 tojásból)', 'Spiegeleier (aus 3 Eiern)', 'Fried eggs (3 eggs)', 1890],
        ['Rántotta (3 tojásból)', 'Rührei (aus 3 Eiern)', 'Scrambled eggs (3 eggs)', 1890],
        ['Ham and eggs (3 tojásból)', 'Ham and Eggs (aus 3 Eiern)', 'Ham and eggs (3 eggs)', 2690],
        ['Sajtos tojásrántotta (3 tojásból)', 'Rührei mit Käse (aus 3 Eiern)', 'Scrambled eggs with cheese (3 eggs)', 2390],
        ['Sonkás tojásrántotta (3 tojásból)', 'Rührei mit Schinken (aus 3 Eiern)', 'Scrambled eggs with ham (3 eggs)', 2390],
        ['Bundáskenyér fokhagymás tejföllel', 'Arme Ritter mit Knoblauch-Sauerrahm', 'Eggy bread with garlic sour cream', 2190],
        ['Francia bundáskenyér fügelekvárral', 'French Toast mit Feigenmarmelade', 'French toast with fig jam', 2290],
        ['Gyümölcsös granola', 'Granola mit Obst', 'Granola with fruit', 1990],
        ['Csokis, banános, kókuszos granola', 'Granola mit Schokolade, Banane und Kokos', 'Chocolate, banana and coconut granola', 1990],
        ['Smoothie bowl', 'Smoothie Bowl', 'Smoothie bowl', 1990]
      ] }] },
    { id: 'menuk', l: ['Menük', 'Menüs', 'Set menus'], img: 'granola', cap: ['Joghurtos granola, kávé, narancslé', 'Joghurt-Granola, Kaffee, Orangensaft', 'Yoghurt granola, coffee, orange juice'],
      g: [{ items: [
        ['Menü 1', 'Menü 1', 'Menu 1', 3390, 'Egy választott tojásétel, klasszikus kávé, narancslé, almalé vagy őszilé', 'Ein Eiergericht nach Wahl, klassischer Kaffee, Orangen-, Apfel- oder Pfirsichsaft', 'An egg dish of your choice, classic coffee, orange, apple or peach juice'],
        ['Menü 2', 'Menü 2', 'Menu 2', 2290, 'Egy választott croissant, klasszikus kávé, narancslé, almalé vagy őszilé', 'Ein Croissant nach Wahl, klassischer Kaffee, Orangen-, Apfel- oder Pfirsichsaft', 'A croissant of your choice, classic coffee, orange, apple or peach juice'],
        ['Menü 3', 'Menü 3', 'Menu 3', 3690, 'Egy választott lepényes étel, klasszikus kávé, narancslé, almalé vagy őszilé', 'Ein Fladenbrot nach Wahl, klassischer Kaffee, Orangen-, Apfel- oder Pfirsichsaft', 'A flatbread of your choice, classic coffee, orange, apple or peach juice'],
        ['Menü 4', 'Menü 4', 'Menu 4', 2890, 'Egy választott joghurtos granola, klasszikus kávé, narancslé, almalé vagy őszilé', 'Ein Joghurt-Granola nach Wahl, klassischer Kaffee, Orangen-, Apfel- oder Pfirsichsaft', 'A yoghurt granola of your choice, classic coffee, orange, apple or peach juice'],
        ['Menü 5', 'Menü 5', 'Menu 5', 4790, 'Lazacos, krémsajtos bagel, szabadon választott kávé, frissen préselt narancslé', 'Bagel mit Lachs und Frischkäse, Kaffee nach Wahl, frisch gepresster Orangensaft', 'Salmon and cream cheese bagel, any coffee, freshly squeezed orange juice'],
        ['Menü 6', 'Menü 6', 'Menu 6', 4790, 'Cézár saláta csirkecsíkokkal, klasszikus kávé, választott 3 dl-es limonádé', 'Caesar Salad mit Hähnchenstreifen, klassischer Kaffee, Limonade (3 dl) nach Wahl', 'Caesar salad with chicken strips, classic coffee, a 3 dl lemonade of your choice']
      ], note: ['Az 1–4. menüben a klasszikus kávé helyett ízesítettet +300 Ft-ért, a gyümölcslé helyett frissen préselt narancslét +300 Ft-ért kérhetsz. Növényi ital +250 Ft.', 'In Menü 1–4 gibt es statt des klassischen Kaffees einen mit Geschmack für +300 Ft und statt des Safts frisch gepressten Orangensaft für +300 Ft. Pflanzendrink +250 Ft.', 'In menus 1–4 you can swap the classic coffee for a flavoured one (+300 Ft) and the juice for freshly squeezed orange juice (+300 Ft). Plant-based milk +250 Ft.'] }] },
    { id: 'lepeny', l: ['Lepények', 'Fladenbrote', 'Flatbreads'], img: 'lepeny', cap: ['Lepény kávéval és narancslével', 'Fladenbrot mit Kaffee und Orangensaft', 'Flatbread with coffee and orange juice'],
      g: [{ items: [
        ['Chilis marharagus', 'Chili-Rindfleischragout', 'Chilli beef ragout', 2490],
        ['Extra (sonka, bacon, lilahagyma, sajt)', 'Extra (Schinken, Speck, rote Zwiebel, Käse)', 'Extra (ham, bacon, red onion, cheese)', 2490],
        ['Görög csirkés', 'Griechisch mit Hähnchen', 'Greek chicken', 2490],
        ['Mézes-mustáros csirkés', 'Hähnchen mit Honig-Senf', 'Honey mustard chicken', 2390],
        ['Parajos-fetás', 'Spinat und Feta', 'Spinach and feta', 2290]
      ] }] },
    { id: 'szendvics', l: ['Saláták, szendvicsek', 'Salate, Sandwiches', 'Salads, sandwiches'], img: 'salata', cap: ['Szendvics és cézár saláta', 'Sandwich und Caesar Salad', 'Sandwich and Caesar salad'],
      g: [{ items: [
        ['Cézár saláta', 'Caesar Salad', 'Caesar salad', 2590, 'Római saláta, paradicsom, parmezán, pirított kenyérkocka, cézár salátaöntet', 'Römersalat, Tomate, Parmesan, Croûtons, Caesar-Dressing', 'Romaine, tomato, parmesan, croutons, Caesar dressing'],
        ['Cézár saláta csirkecsíkokkal', 'Caesar Salad mit Hähnchenstreifen', 'Caesar salad with chicken strips', 3690],
        ['Füstölt padlizsánkrém', 'Geräucherte Auberginencreme', 'Smoked aubergine spread', 2890, 'Padlizsán, vaj, vöröshagyma, fokhagyma, kaliforniai paprika, petrezselyem, fűszerek, 4 db pirítós', 'Aubergine, Butter, Zwiebel, Knoblauch, Paprika, Petersilie, Gewürze, 4 Scheiben Toast', 'Aubergine, butter, onion, garlic, bell pepper, parsley, spices, 4 slices of toast'],
        ['Plusz adag pirítós (4 db)', 'Extra Toast (4 Scheiben)', 'Extra toast (4 slices)', 400],
        ['Négysajtos toast', 'Vier-Käse-Toast', 'Four-cheese toastie', 1790],
        ['Sonkás sajtos toast', 'Schinken-Käse-Toast', 'Ham and cheese toastie', 1790],
        ['Lazacos, krémsajtos bagel', 'Bagel mit Lachs und Frischkäse', 'Salmon and cream cheese bagel', 2990],
        ['Avokádó, tükörtojás pirított kenyéren, balzsamecetes salátával', 'Avocado und Spiegelei auf Toast, mit Balsamico-Salat', 'Avocado and fried egg on toast, with balsamic salad', 2690],
        ['Mozzarellás, aszalt paradicsomos bagett', 'Baguette mit Mozzarella und getrockneten Tomaten', 'Mozzarella and sun-dried tomato baguette', 1190],
        ['Sonkás, humuszos, paradicsomos szendvics', 'Sandwich mit Schinken, Hummus und Tomate', 'Ham, hummus and tomato sandwich', 1390],
        ['Sonkás, edamis, zöldalmás háromszög', 'Dreieck-Sandwich mit Schinken, Edamer und grünem Apfel', 'Ham, Edam and green apple triangle', 1390]
      ], note: ['Szendvicseinket frissen készítjük.', 'Die Sandwiches machen wir frisch.', 'We make the sandwiches fresh.'] }] },
    { id: 'suti', l: ['Sütemények', 'Kuchen', 'Cakes'], img: 'suti', cap: ['Torta és cappuccino', 'Torte und Cappuccino', 'Cake and cappuccino'],
      g: [{ text: ['A süteményeket a pultnál, a vitrinben választhatod ki. Van vegán és mentes is. A kínálat naponta változik, októberben például somlói galuska, pisztáciás tiramisu, répatorta, citromkrémes málnás szelet és vegán pisztáciás-vaníliás kocka is volt.', 'Die Kuchen suchst du dir an der Theke in der Vitrine aus. Es gibt auch vegane und freie-von Kuchen. Das Angebot wechselt täglich, im Oktober gab es zum Beispiel Somlói Galuska, Pistazien-Tiramisu, Karottenkuchen, Zitronencreme-Himbeer-Schnitte und vegane Pistazien-Vanille-Würfel.', 'You choose cakes at the counter from the display. There are vegan and free-from ones too. The selection changes daily; in October it included Somlói galuska, pistachio tiramisu, carrot cake, lemon cream and raspberry slice, and vegan pistachio vanilla squares.'] }] },
    { id: 'jeges', l: ['Jeges italok', 'Kalte Getränke', 'Cold drinks'], img: 'jeges', cap: ['Epres, mangós és klasszikus limonádé', 'Erdbeer-, Mango- und klassische Limonade', 'Strawberry, mango and classic lemonade'],
      g: [
        { t: ['Jegeskávék', 'Eiskaffee', 'Iced coffee'], items: [
          ['Klasszikus jegeskávé fagyival', 'Klassischer Eiskaffee mit Eis', 'Classic iced coffee with ice cream', 2390],
          ['Ice latte', 'Ice Latte', 'Iced latte', 1590],
          ['Cold brew', 'Cold Brew', 'Cold brew', 1290],
          ['Narancsos cold brew', 'Orangen-Cold-Brew', 'Orange cold brew', 1590],
          ['Skandi karamellás jegeskávé', 'Skandinavischer Karamell-Eiskaffee', 'Scandi caramel iced coffee', 2290],
          ['Pisztáciás matchás jegeskávé', 'Pistazien-Matcha-Eiskaffee', 'Pistachio matcha iced coffee', 2390],
          ['Hollywood jegeskávé', 'Hollywood-Eiskaffee', 'Hollywood iced coffee', 2190],
          ['Choko joy', 'Choko Joy', 'Choko joy', 2490],
          ['Espresso tonic', 'Espresso Tonic', 'Espresso tonic', 1590]
        ] },
        { t: ['Shake-ek', 'Shakes', 'Shakes'], items: [
          ['Vaníliás, banános, epres vagy mangós shake', 'Vanille-, Bananen-, Erdbeer- oder Mango-Shake', 'Vanilla, banana, strawberry or mango shake', 1690],
          ['Oreo shake', 'Oreo-Shake', 'Oreo shake', 1890]
        ] },
        { t: ['Limonádék, jeges teák', 'Limonaden, Eistee', 'Lemonades, iced tea'], two: true, items: [
          ['Jeges matcha', 'Eis-Matcha', 'Iced matcha', [1490, 0]],
          ['Klasszikus limonádé', 'Klassische Limonade', 'Classic lemonade', [1290, 1890]],
          ['Mangó, málna, eper, cseresznye vagy dinnye limonádé', 'Mango-, Himbeer-, Erdbeer-, Kirsch- oder Melonenlimonade', 'Mango, raspberry, strawberry, cherry or melon lemonade', [1290, 1890]],
          ['Erdei gyümölcsös jegestea', 'Waldfrucht-Eistee', 'Forest fruit iced tea', [1290, 1890]],
          ['Mangós jázminos jeges zöldtea', 'Grüner Eistee mit Mango und Jasmin', 'Mango jasmine iced green tea', [1290, 1890]],
          ['Barackos házi jegestea', 'Hausgemachter Pfirsich-Eistee', 'Homemade peach iced tea', [1290, 1890]],
          ['Bodzaszörp, hozzáadott cukor nélkül', 'Holunderblütensirup, ohne Zuckerzusatz', 'Elderflower cordial, no added sugar', [990, 1290]],
          ['Levendulaszörp', 'Lavendelsirup', 'Lavender cordial', [990, 1290]]
        ] }
      ] },
    { id: 'forro', l: ['Tea, forró csoki', 'Tee, heiße Schokolade', 'Tea, hot chocolate'], img: 'forro', cap: ['Forró csoki tejszínhabbal és citromos tea', 'Heiße Schokolade mit Sahne und Tee mit Zitrone', 'Hot chocolate with whipped cream and tea with lemon'],
      g: [
        { t: ['Forró italok', 'Heißgetränke', 'Hot drinks'], items: [
          ['Chai latte', 'Chai Latte', 'Chai latte', 1390],
          ['Matcha latte', 'Matcha Latte', 'Matcha latte', 1590],
          ['Chilis, mogyorós, alpesi, kókuszos vagy fehér forró csoki', 'Heiße Schokolade mit Chili, Haselnuss, Alpen, Kokos oder weiß', 'Chilli, hazelnut, alpine, coconut or white hot chocolate', 1390],
          ['Habos forró tejkaramella', 'Heiße Milchkaramell mit Sahne', 'Hot milk caramel with cream', 1390],
          ['Habos kakaó', 'Kakao mit Sahne', 'Cocoa with cream', 1190]
        ] },
        { t: ['Teák', 'Tee', 'Tea'], items: [
          ['Vaníliás eper (zöld tea)', 'Vanille-Erdbeere (grüner Tee)', 'Vanilla strawberry (green tea)', 950],
          ['Jázmin (zöld tea)', 'Jasmin (grüner Tee)', 'Jasmine (green tea)', 950],
          ['Royal earl grey (fekete tea)', 'Royal Earl Grey (schwarzer Tee)', 'Royal Earl Grey (black tea)', 950],
          ['Áfonya kaktusz (fekete tea)', 'Cranberry-Kaktus (schwarzer Tee)', 'Cranberry cactus (black tea)', 950],
          ['Erdei gyümölcs (gyümölcstea)', 'Waldfrucht (Früchtetee)', 'Forest fruit (fruit tea)', 950],
          ['Karácsony varázsa (gyümölcstea)', 'Weihnachtszauber (Früchtetee)', 'Christmas magic (fruit tea)', 950],
          ['Gyógynövénykert (gyógynövény)', 'Kräutergarten (Kräutertee)', 'Herb garden (herbal tea)', 950],
          ['Mandarin gyömbérrel (rooibos)', 'Mandarine mit Ingwer (Rooibos)', 'Mandarin with ginger (rooibos)', 950]
        ] }
      ] },
    { id: 'koktel', l: ['Koktélok', 'Cocktails', 'Cocktails'], img: 'koktel', cap: ['Aperol Spritz és mojito', 'Aperol Spritz und Mojito', 'Aperol Spritz and mojito'],
      g: [
        { t: ['Koktélok, long drinkek 18+', 'Cocktails, Longdrinks 18+', 'Cocktails, long drinks 18+'], items: [
          ['Hugo', 'Hugo', 'Hugo', 1790], ['Gin tonic', 'Gin Tonic', 'Gin and tonic', 1790], ['Uborkás gin tonic', 'Gin Tonic mit Gurke', 'Cucumber gin and tonic', 1990], ['Rosé gin tonic', 'Rosé Gin Tonic', 'Rosé gin and tonic', 1990],
          ['Mojito', 'Mojito', 'Mojito', 1990], ['Epres mojito', 'Erdbeer-Mojito', 'Strawberry mojito', 1990], ['Aperol Spritz', 'Aperol Spritz', 'Aperol Spritz', 2090], ['Eper-barack Spritz', 'Erdbeer-Pfirsich-Spritz', 'Strawberry peach Spritz', 2290],
          ['Sárkánygyümölcsös blue dream', 'Blue Dream mit Drachenfrucht', 'Dragon fruit blue dream', 2090], ['Piña colada', 'Piña Colada', 'Piña colada', 2290], ['Espresso martini', 'Espresso Martini', 'Espresso martini', 1990], ['Cuba libre', 'Cuba Libre', 'Cuba libre', 1990]
        ] },
        { t: ['Alkoholos kávék 18+', 'Kaffee mit Alkohol 18+', 'Coffee with alcohol 18+'], items: [
          ['Csokoládés whisky kávé', 'Schokoladen-Whisky-Kaffee', 'Chocolate whisky coffee', 2290], ['Karamellás rum kávé', 'Karamell-Rum-Kaffee', 'Caramel rum coffee', 2290]
        ] },
        { t: ['Alkoholmentes koktélok', 'Alkoholfreie Cocktails', 'Alcohol-free cocktails'], items: [
          ['Virgin piña colada', 'Virgin Piña Colada', 'Virgin piña colada', 1790], ['Virgin mojito', 'Virgin Mojito', 'Virgin mojito', 1690], ['Virgin epres mojito', 'Virgin Erdbeer-Mojito', 'Virgin strawberry mojito', 1690], ['Virgin eper-barack Spritz', 'Virgin Erdbeer-Pfirsich-Spritz', 'Virgin strawberry peach Spritz', 1690]
        ] }
      ] },
    { id: 'bor', l: ['Bor, sör, üdítő', 'Wein, Bier, Softdrinks', 'Wine, beer, soft drinks'], img: 'bor', cap: ['Fehérbor, sör és kóla', 'Weißwein, Bier und Cola', 'White wine, beer and cola'],
      g: [
        { t: ['Bor és sör 18+', 'Wein und Bier 18+', 'Wine and beer 18+'], items: [
          ['Olaszrizling, száraz (1 dl)', 'Welschriesling, trocken (1 dl)', 'Olaszrizling, dry (1 dl)', 590],
          ['Supernova, félédes (1 dl)', 'Supernova, halbsüß (1 dl)', 'Supernova, medium sweet (1 dl)', 690],
          ['Kékfrankos rozé, száraz (1 dl)', 'Blaufränkisch Rosé, trocken (1 dl)', 'Kékfrankos rosé, dry (1 dl)', 590],
          ['Prof. Zweigelt, száraz (1 dl)', 'Prof. Zweigelt, trocken (1 dl)', 'Prof. Zweigelt, dry (1 dl)', 690],
          ['Szóda fröccsökhöz (1 dl)', 'Soda für Gespritzten (1 dl)', 'Soda for spritzers (1 dl)', 100],
          ['Heineken (0,33 l)', 'Heineken (0,33 l)', 'Heineken (0.33 l)', 890],
          ['Gösser Natur Zitrone 0% (0,33 l)', 'Gösser Natur Zitrone 0% (0,33 l)', 'Gösser Natur Zitrone 0% (0.33 l)', 890]
        ], note: ['A borok a Winelife-tól vannak.', 'Die Weine kommen von Winelife.', 'Our wines are from Winelife.'] },
        { t: ['Üdítők', 'Softdrinks', 'Soft drinks'], items: [
          ['Pepsi, Pepsi Max, Canada Dry, tonic (0,5 l)', 'Pepsi, Pepsi Max, Canada Dry, Tonic (0,5 l)', 'Pepsi, Pepsi Max, Canada Dry, tonic (0.5 l)', 890],
          ['Ásványvíz, mentes vagy szénsavas (0,5 l)', 'Mineralwasser, still oder prickelnd (0,5 l)', 'Mineral water, still or sparkling (0.5 l)', 690],
          ['Toma őszibarack, narancs, alma (0,33 l)', 'Toma Pfirsich, Orange, Apfel (0,33 l)', 'Toma peach, orange, apple (0.33 l)', 890],
          ['Frissen préselt narancslé (0,1 l)', 'Frisch gepresster Orangensaft (0,1 l)', 'Freshly squeezed orange juice (0.1 l)', 490]
        ], note: ['A palackos italokra 50 Ft betétdíj jön.', 'Auf Flaschen kommen 50 Ft Pfand.', 'Bottles carry a 50 Ft deposit.'] }
      ] }
  ];
  var IMG = { tukortojas: [800, 1400, 2000], granola: [800, 1400, 2000], lepeny: [800, 1400, 2000], salata: [800, 1400, 2000], suti: [800, 1400, 2000], jeges: [800, 1400, 2000], forro: [800, 1400, 2000], koktel: [800, 1400, 2000], bor: [800, 1400, 2000], latte: [800, 1400, 2000] };

  /* ------------------------------------------------------------------ nyelv */
  var LI = { hu: 0, de: 1, en: 2 };
  var lang = 'hu';
  var huText = {}, huAlt = {};
  $$('[data-i18n]').forEach(function (el) { huText[el.getAttribute('data-i18n')] = el.textContent; });
  $$('[data-i18n-alt]').forEach(function (el) { huAlt[el.getAttribute('data-i18n-alt')] = el.getAttribute('alt'); });
  $$('[data-i18n-ph]').forEach(function (el) { huText[el.getAttribute('data-i18n-ph')] = el.getAttribute('placeholder'); });
  var MK = HOME ? '' : '.' + PAGE;
  huText['meta.title' + MK] = document.title;
  huText['meta.desc' + MK] = $('meta[name="description"]').getAttribute('content');
  function nb(s) { return lang === 'hu' ? String(s).replace(/(^|[\s(])(a|az|A|Az) /g, '$1$2\u00a0') : s; }
  function t(k) { var d = T[lang] || {}; var v; if (k in d) v = d[k]; else if (lang === 'hu' && k in T.hu) v = T.hu[k]; else v = huText[k] != null ? huText[k] : huAlt[k] != null ? huAlt[k] : (T.hu[k] || ''); return nb(v); }
  function L(arr) { return nb(arr[LI[lang]] != null ? arr[LI[lang]] : arr[0]); }
  function ft(n) { return n.toLocaleString('hu-HU').replace(/ /g, ' ') + ' Ft'; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function pickLang() {
    var q = (location.search.match(/[?&]lang=(hu|de|en)/) || [])[1];
    if (q) return q;
    try { var s = localStorage.getItem('flow-lang') || sessionStorage.getItem('flow-lang-s'); if (s && LI[s] != null) return s; } catch (e) {}
    var langs = navigator.languages || [navigator.language || 'hu'];
    for (var i = 0; i < langs.length; i++) { var c = (langs[i] || '').slice(0, 2).toLowerCase(); if (LI[c] != null) return c; }
    return 'en';
  }

  function applyLang(l, save) {
    lang = l;
    html.lang = l;
    $$('[data-i18n]').forEach(function (el) { var k = el.getAttribute('data-i18n'); var v = t(k); if (v) el.textContent = v; });
    $$('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    if (window.__search) window.__search();
    if (window.__revSplit) window.__revSplit();
    $$('[data-mail-subject]').forEach(function (el) { el.href = 'mailto:cafeflowsopron@gmail.com?subject=' + encodeURIComponent(t(el.getAttribute('data-mail-subject'))); });
    $$('.nav__lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === l ? 'true' : 'false'); });
    document.title = t('meta.title' + MK);
    $('meta[name="description"]').setAttribute('content', t('meta.desc' + MK));
    splitTitle();
    splitHeads();
    rollButtons();
    renderClassic(false);
    renderFlav();
    renderMenu();
    renderHours();
    tubes(save ? 'lang' : '');
    try { sessionStorage.setItem('flow-lang-s', l); if (save) localStorage.setItem('flow-lang', l); } catch (e) {}
    ScrollTrigger.refresh();
  }

  /* ------------------------------------------------------------------ címsor szavakra bontva */
  var titleEl = $('.hero__title');
  function splitTitle() {
    if (!titleEl) return;
    var words = titleEl.textContent.trim().split(/ +/);
    titleEl.innerHTML = words.map(function (w) { return '<span class="w"><span>' + esc(w) + '</span></span>'; }).join(' ');
    if (!introDone && !html.classList.contains('intro-started') && !html.classList.contains('no-intro')) gsap.set($$('.w > span', titleEl), { y: 0, yPercent: 110 });
  }

  /* ------------------------------------------------------------------ szakaszcímek szavanként, maszk mögül */
  function splitHeads() {
    $$('.lm').forEach(function (h) {
      var words = h.textContent.trim().split(/ +/);
      if (!h.closest('[data-cur="light"]')) {
        // sötét háttéren a cím neoncső: betűnként gyullad ki
        h.classList.add('nh');
        h.innerHTML = words.map(function (w) { return '<span class="w"><span>' + Array.from(w).map(function (c) { return '<span class="nl">' + esc(c) + '</span>'; }).join('') + '</span></span>'; }).join(' ');
        h.classList.add('is-split');
        return;
      }
      h.innerHTML = words.map(function (w) { return '<span class="w"><span>' + esc(w) + '</span></span>'; }).join(' ');
      if (!reduced && !h.classList.contains('is-in')) gsap.set($$('.w > span', h), { yPercent: 118 });
      h.classList.add('is-split');
    });
  }

  /* ------------------------------------------------------------------ gombok: betűnként felgördülő felirat (a valódi szöveg a .sr-ben) */
  function rollButtons() {
    $$('.btn').forEach(function (b) {
      var sr = $('.sr', b), tx = (sr ? sr.textContent : b.textContent).trim();
      b.innerHTML = '<span class="sr">' + esc(tx) + '</span><span class="rl" aria-hidden="true">' + Array.from(tx).map(function (c, i) { return '<i style="--i:' + i + '">' + esc(c) + '</i>'; }).join('') + '</span>';
    });
  }

  /* ------------------------------------------------------------------ neoncső a választott elem alatt (nyelv, étlap fül, pörkölés) */
  function placeTube(box, el, tube, pad, ign) {
    if (!box || !el || !tube || !el.offsetWidth) return;
    var first = !tube.style.getPropertyValue('--w');
    if (first) tube.classList.add('no-tr');
    tube.style.setProperty('--x', (el.offsetLeft + pad) + 'px');
    tube.style.setProperty('--y', (el.offsetTop + el.offsetHeight - (pad ? 4 : 1)) + 'px');
    tube.style.setProperty('--w', (el.offsetWidth - 2 * pad) + 'px');
    if (first) { void tube.offsetWidth; tube.classList.remove('no-tr'); }
    if (ign && !reduced) { tube.classList.remove('ign'); void tube.offsetWidth; tube.classList.add('ign'); }
  }
  function tubes(which) {
    var lb = $('.nav__lang'), lt = $('.tube', lb);
    if (!lt) { lt = document.createElement('span'); lt.className = 'tube'; lt.setAttribute('aria-hidden', 'true'); lb.appendChild(lt); }
    placeTube(lb, $('[aria-pressed="true"]', lb), lt, 7, which === 'lang');
    var tb = $('#tabs');
    placeTube(tb, $('[aria-selected="true"]', tb), $('.tube', tb), 0, which === 'tab');
    var rb = $('.roast');
    placeTube(rb, $('[aria-checked="true"]', rb), $('.roast__mark', rb), 0, which === 'roast');
    var ix = $('#epIdx');
    placeTube(ix, $('a.is-cur', ix), $('.tube', ix), 0, which === 'idx');
  }
  var tubeT = 0;
  window.addEventListener('resize', function () { clearTimeout(tubeT); tubeT = setTimeout(tubes, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { tubes(); });


  /* ------------------------------------------------------------------ klasszikus kávék, pörkölés */
  var roast = 0;
  var classicList = $('#classicList');
  function renderClassic(animate) {
    if (!classicList) return;
    if (!animate) {
      classicList.innerHTML = CLASSIC.map(function (c) { return '<li><span class="nm">' + esc(L(c)) + '</span><span class="pr"><span>' + ft(c[3][roast]) + '</span></span></li>'; }).join('');
    }
    $('#roastNote').textContent = t('roast.' + roast);
  }
  function setRoast(v) {
    if (v === roast) return;
    var from = roast; roast = v;
    var box = $('.roast'); box.setAttribute('data-v', v);
    $$('.roast button').forEach(function (b) { b.setAttribute('aria-checked', +b.getAttribute('data-roast') === v ? 'true' : 'false'); });
    $('#roastNote').textContent = t('roast.' + v);
    tubes('roast');
    var prs = $$('.pr', classicList);
    prs.forEach(function (pr, i) {
      var c = CLASSIC[i];
      pr.innerHTML = '<span>' + ft(c[3][from]) + '</span><span>' + ft(c[3][v]) + '</span>';
    });
    if (reduced) { prs.forEach(function (pr, i) { pr.innerHTML = '<span>' + ft(CLASSIC[i][3][v]) + '</span>'; }); return; }
    gsap.fromTo(prs.map(function (p) { return p.children; }), { yPercent: 0 }, {
      yPercent: -100, duration: .7, ease: 'expo.out', stagger: .025, overwrite: true,
      onComplete: function () { prs.forEach(function (pr, i) { pr.innerHTML = '<span>' + ft(CLASSIC[i][3][roast]) + '</span>'; }); }
    });
    gsap.fromTo('#roastNote', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .5, ease: 'power2.out', overwrite: true });
  }
  $$('.roast button').forEach(function (b) {
    b.addEventListener('click', function () { setRoast(+b.getAttribute('data-roast')); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); var v = roast ? 0 : 1; setRoast(v); $$('.roast button')[v].focus(); }
    });
  });

  function renderFlav() {
    if (!$('#flavList')) return;
    $('#flavList').innerHTML = FLAV.map(function (f) {
      return '<li><span>' + esc(L(f)) + '</span>' + f[3].map(function (p) { return p ? '<span>' + p.toLocaleString('hu-HU').replace(/ /g, ' ') + '</span>' : '<span class="na" aria-hidden="true">–</span>'; }).join('') + '</li>';
    }).join('');
  }

  /* ------------------------------------------------------------------ étlap: a főoldalon tábla (kategóriák, egérre fotó), az /etlap oldalon a teljes lap tartalomjegyzékkel */
  var KAVE = { id: 'kave', l: ['Kávé', 'Kaffee', 'Coffee'], img: 'latte', cap: ['Latte art croissant mellett', 'Latte Art neben einem Croissant', 'Latte art next to a croissant'], kave: true };
  var byId = {}; TABS.forEach(function (tb) { byId[tb.id] = tb; });
  var CATS = [byId.reggeli, byId.menuk, byId.lepeny, byId.szendvics, byId.suti, KAVE, byId.forro, byId.jeges, byId.koktel, byId.bor];
  var photo = $('#menuPhoto'), photoImg = photo && $('img', photo), capEl = null, photoCat = null;
  if (photo) { capEl = document.createElement('figcaption'); photo.appendChild(capEl); }
  function imgSet(key) {
    var s = IMG[key];
    return { src: 'img/' + key + '-' + s[s.length - 1] + '.webp?v=20', srcset: s.map(function (w) { return 'img/' + key + '-' + w + '.webp?v=20 ' + w + 'w'; }).join(', ') };
  }
  function money(p) { return p ? p.toLocaleString('hu-HU').replace(/ /g, ' ') : ''; }
  function itemLi(id, nm, ds, priceHtml) {
    return '<li id="' + id + '"><span class="nm">' + esc(nm) + (ds ? '<span class="ds">' + esc(ds) + '</span>' : '') + '</span>' + priceHtml + '</li>';
  }
  function groupHtml(g, cid, k) {
    var h = '<div class="mgroup">';
    if (g.t) h += '<h3>' + esc(L(g.t)) + '</h3>';
    if (g.text) h += '<p>' + esc(L(g.text)) + '</p>';
    if (g.two) h += '<div class="mhead" aria-hidden="true"><span>3 dl · 5 dl</span></div>';
    if (g.items) {
      h += '<ul class="mlist">' + g.items.map(function (it) {
        var p = it[3], ds = it[4] ? L([it[4], it[5], it[6]]) : '';
        var price = Array.isArray(p) ? '<span class="pr pr2">' + p.filter(Boolean).map(ft).join(' · ') + '</span>' : '<span class="pr">' + ft(p) + '</span>';
        return itemLi('m-' + cid + '-' + (k.n++), L(it), ds, price);
      }).join('') + '</ul>';
    }
    if (g.note) h += '<p class="mnote">' + esc(L(g.note)) + '</p>';
    return h + '</div>';
  }
  // kávé az étlap oldalon: a pörkölés két oszlop, az ízesítettek három (espresso, cappuccino, latte)
  function kaveHtml() {
    var h = '<div class="mgroup"><p>' + esc(t('coffee.p1')) + '</p>';
    h += '<div class="mhead mhead--2" aria-hidden="true"><span></span><span>' + esc(t('srch.dark')) + '</span><span>' + esc(t('srch.light')) + '</span></div><ul class="mlist mlist--c2">';
    h += CLASSIC.map(function (c, i) {
      return itemLi('m-kave-c' + i, L(c), '', '<span class="pr pc"><span class="sr">' + esc(t('srch.dark')) + ' </span>' + money(c[3][0]) + '</span><span class="pr pc"><span class="sr">' + esc(t('srch.light')) + ' </span>' + money(c[3][1]) + '</span>');
    }).join('') + '</ul><p class="mnote">' + esc(t('coffee.extras')) + '</p></div>';
    var heads = [t('flav.esp'), t('flav.cap'), t('flav.lat')];
    h += '<div class="mgroup"><h3>' + esc(t('flav.title')) + '</h3><div class="mhead mhead--3" aria-hidden="true"><span></span>' + heads.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div><ul class="mlist mlist--c3">';
    h += FLAV.map(function (f, i) {
      return itemLi('m-kave-f' + i, L(f), '', f[3].map(function (p, k) { return p ? '<span class="pr pc"><span class="sr">' + esc(heads[k]) + ' </span>' + money(p) + '</span>' : '<span class="pr pc na" aria-hidden="true">–</span>'; }).join(''));
    }).join('') + '</ul></div>';
    return h;
  }
  function catBody(c) {
    if (c.kave) return kaveHtml();
    var k = { n: 0 };
    return c.g.map(function (g) { return groupHtml(g, c.id, k); }).join('');
  }
  function setPhoto(c, animate) {
    if (!photo || photoCat === c) return;
    photoCat = c;
    var im = imgSet(c.img), cap = L(c.cap);
    var sizes = HOME ? '(max-width: 1023px) 0px, 56vw' : '(max-width: 767px) 100vw, 64vw';
    if (!animate) { if (photoImg.getAttribute('srcset') !== im.srcset) { photoImg.sizes = sizes; photoImg.srcset = im.srcset; photoImg.src = im.src; } photoImg.alt = cap; capEl.textContent = cap; return; }
    var pre = new Image(); pre.sizes = sizes; pre.srcset = im.srcset; pre.src = im.src;
    gsap.to([photoImg, capEl], { opacity: 0, duration: .22, ease: 'power1.in', overwrite: true, onComplete: function () {
      var go = function () {
        if (photoCat !== c) return;
        photoImg.srcset = im.srcset; photoImg.src = im.src; photoImg.alt = cap; capEl.textContent = cap;
        gsap.fromTo(photoImg, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: .8, ease: 'expo.out' });
        gsap.to(capEl, { opacity: 1, duration: .5, delay: .2 });
      };
      (pre.decode ? pre.decode() : Promise.resolve()).then(go, go);
    } });
  }

  // főoldal: kategóriatábla, mindegyik az étlap oldal megfelelő részére visz
  var board = $('#mboard');
  function renderBoard() {
    if (!board) return;
    // a kávé itt van a főoldalon is, közvetlenül fölötte: oda visz, nem másik lapra
    board.innerHTML = CATS.map(function (c, i) { return '<li><a href="' + (c.kave && $('#kave') ? '#kave' : '/etlap#' + c.id) + '" data-i="' + i + '">' + esc(L(c.l)) + '</a></li>'; }).join('');
    photoCat = null; setPhoto(CATS[0], false);
  }
  if (board) {
    var bT = 0, bShow = function (e) {
      var a = e.target.closest && e.target.closest('a[data-i]'); if (!a) return;
      clearTimeout(bT); var c = CATS[+a.getAttribute('data-i')];
      bT = setTimeout(function () { setPhoto(c, !reduced); }, e.type === 'focusin' ? 0 : 90);
    };
    board.addEventListener('mouseover', bShow); board.addEventListener('focusin', bShow);
  }

  // étlap oldal: minden kategória egymás alatt, bal oldalt tartalomjegyzék, jobb oldalt a kategória fotója
  var epList = $('#epList'), epIdx = $('#epIdx'), epCur = -1;
  function renderPage() {
    if (!epList) return;
    if (!epList.children.length) {
      epList.innerHTML = CATS.map(function (c, i) {
        var im = imgSet(c.img);
        // az első fotó telefonon a legnagyobb elem: rögtön töltődik, és a gépen is ugyanazt a fájlt kéri, mint a jobb oldali fotó
        var ld = i ? 'sizes="100vw" loading="lazy"' : 'sizes="(max-width: 767px) 100vw, 30vw" fetchpriority="high"';
        return '<section class="ec" id="' + c.id + '" aria-labelledby="h-' + c.id + '">' +
          '<h2 class="ec__h" id="h-' + c.id + '"></h2>' +
          '<figure class="ec__ph"><img src="' + im.src + '" srcset="' + im.srcset + '" ' + ld + ' width="1400" height="934" alt="" decoding="async"></figure>' +
          '<div class="ec__b"></div></section>';
      }).join('');
      epIdx.innerHTML = '<ul>' + CATS.map(function (c, i) { return '<li><a href="#' + c.id + '" data-i="' + i + '"></a></li>'; }).join('') + '<li class="tube" aria-hidden="true"></li></ul>';
    }
    CATS.forEach(function (c, i) {
      var sec = $$('.ec', epList)[i];
      $('.ec__h', sec).textContent = L(c.l);
      $('.ec__ph img', sec).alt = L(c.cap);
      $('.ec__b', sec).innerHTML = catBody(c);
      $$('a', epIdx)[i].textContent = L(c.l);
    });
    photoCat = null; setPhoto(CATS[Math.max(0, epCur)], false);
  }
  function setCur(i, quiet) {
    if (i === epCur || !epIdx) return;
    epCur = i;
    $$('a', epIdx).forEach(function (a, j) { a.classList.toggle('is-cur', j === i); if (j === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    tubes(quiet ? '' : 'idx');
    setPhoto(CATS[i], !reduced && !quiet);
    // telefonon a vízszintes sorban látszódjon a mostani rész
    var a = $$('a', epIdx)[i], ul = $('ul', epIdx);
    if (a && ul && ul.scrollWidth > ul.clientWidth + 4) ul.scrollTo({ left: a.parentNode.offsetLeft - 16, behavior: reduced ? 'auto' : 'smooth' });
  }
  function renderMenu() { renderBoard(); renderPage(); }

  function flashRow(el, now) {
    if (!el) return;
    el.classList.remove('is-flash'); void el.offsetWidth; el.classList.add('is-flash');
    if (lenis) lenis.resize();
    var y = el.getBoundingClientRect().top + scrollY - innerHeight * .4;
    if (lenis) lenis.scrollTo(y, now ? { immediate: true, force: true } : { duration: 1.2 }); else window.scrollTo({ top: y, behavior: now || reduced ? 'auto' : 'smooth' });
  }

  /* ------------------------------------------------------------------ kereső: kávék, ízesített kávék és az étlap egyben; ékezet nélkül is talál */
  (function () {
    var inp = $('#mq'), xb = $('#mqx'), out = $('#mqo'), cnt = $('#mqn'), inner = $('.menu__inner, .ep__in');
    if (!inp) return;
    function fold(x) { return String(x).normalize('NFC').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
    function hl(txt, q) {
      var f = fold(txt), i = f.indexOf(q);
      if (i < 0 || f.length !== txt.length) return esc(txt);
      return esc(txt.slice(0, i)) + '<mark>' + esc(txt.slice(i, i + q.length)) + '</mark>' + esc(txt.slice(i + q.length));
    }
    function hay(arr, extra) { return fold([arr[0], arr[1], arr[2]].concat(extra || []).join(' ')); }
    function find(q) {
      var groups = [];
      var cl = [];
      CLASSIC.forEach(function (c, i) { if (hay(c).indexOf(q) > -1) cl.push({ nm: L(c), pr: t('srch.dark') + ' ' + ft(c[3][0]) + ' · ' + t('srch.light') + ' ' + ft(c[3][1]), go: ['c', i, 'm-kave-c' + i] }); });
      if (cl.length) groups.push({ h: t('srch.classic'), r: cl });
      var fl = [], heads = [t('flav.esp'), t('flav.cap'), t('flav.lat')];
      FLAV.forEach(function (f, i) {
        if (hay(f).indexOf(q) < 0) return;
        fl.push({ nm: L(f), pr: f[3].map(function (p, k) { return p ? heads[k] + ' ' + ft(p) : ''; }).filter(Boolean).join(' · '), go: ['f', i, 'm-kave-f' + i] });
      });
      if (fl.length) groups.push({ h: t('flav.title'), r: fl });
      TABS.forEach(function (tb) {
        var r = [], k = 0;
        tb.g.forEach(function (g) {
          (g.items || []).forEach(function (it) {
            var ds = it[4] ? [it[4], it[5], it[6]] : [], id = 'm-' + tb.id + '-' + (k++);
            if (hay(it, ds).indexOf(q) < 0) return;
            var p = it[3];
            r.push({ nm: L(it), pr: Array.isArray(p) ? p.filter(Boolean).map(ft).join(' · ') : ft(p), go: ['m', 0, id] });
          });
        });
        if (r.length) groups.push({ h: L(tb.l), r: r });
      });
      return groups;
    }
    var last = '';
    function run() {
      var raw = inp.value.trim(), q = fold(raw);
      xb.hidden = !raw;
      if (q.length < 2) {
        var was = inner.classList.contains('is-searching');
        inner.classList.remove('is-searching'); out.hidden = true; out.innerHTML = ''; cnt.textContent = ''; last = '';
        if (was) { ScrollTrigger.refresh(); if (lenis) lenis.resize(); }
        return;
      }
      var groups = find(q), n = groups.reduce(function (a, g) { return a + g.r.length; }, 0);
      // a lista helye ne essen össze (különben a lenti rész felugrik gépelés közben)
      if (!inner.classList.contains('is-searching')) { var bd = $('.menu__body, #epList', inner); out.style.minHeight = HOME && bd ? bd.offsetHeight + 'px' : ''; }
      inner.classList.add('is-searching'); out.hidden = false;
      cnt.textContent = n ? t('srch.n').replace('{n}', n) : t('srch.none').replace('{q}', raw);
      out.innerHTML = groups.map(function (g, gi) {
        return '<div class="mgroup"><h3>' + esc(g.h) + '</h3><ul class="mlist">' + g.r.map(function (r, ri) {
          return '<li><button type="button" class="hit" data-g="' + gi + '" data-r="' + ri + '"><span class="nm">' + hl(r.nm, q) + '</span><span class="pr">' + esc(r.pr) + '</span></button></li>';
        }).join('') + '</ul></div>';
      }).join('');
      out.__groups = groups;
      if (q !== last) { last = q; ScrollTrigger.refresh(); }
    }
    function flash(el) { flashRow(el, false); }
    out.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.hit'); if (!b) return;
      var r = out.__groups[+b.getAttribute('data-g')].r[+b.getAttribute('data-r')], go = r.go;
      if (HOME && go[0] === 'm') { pageGo('/etlap#' + go[2]); return; }
      inp.value = ''; run();
      if (HOME && go[0] === 'c') flash($$('#classicList li')[go[1]]);
      else if (HOME && go[0] === 'f') flash($$('#flavList li')[go[1]]);
      else flash(document.getElementById(go[2]));
    });
    inp.addEventListener('input', run);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Escape' && inp.value) { e.preventDefault(); inp.value = ''; run(); } });
    xb.addEventListener('click', function () { inp.value = ''; run(); inp.focus(); });
    window.__search = function () { if (inp.value.trim().length > 1) run(); };
  })();

  /* ------------------------------------------------------------------ nyitvatartás, Budapest szerinti idő */
  var HOURS = { 0: [540, 1200], 1: [480, 1200], 2: [480, 1200], 3: [480, 1200], 4: [480, 1200], 5: [480, 1320], 6: [510, 1320] };
  function hm(m) { return Math.floor(m / 60) + ':' + ('0' + (m % 60)).slice(-2); }
  function budapestNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Budapest', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
      var d = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[o.weekday];
      return { d: d, m: (+o.hour % 24) * 60 + +o.minute };
    } catch (e) { var n = new Date(); return { d: n.getDay(), m: n.getHours() * 60 + n.getMinutes() }; }
  }
  function renderHours() {
    var n = budapestNow(), h = HOURS[n.d];
    if ($('#todayLine')) $('#todayLine').textContent = t('today').replace('{h}', hm(h[0]) + '–' + hm(h[1]));
    $$('#htable tr').forEach(function (tr) { tr.classList.toggle('today', tr.getAttribute('data-days').split(',').indexOf(String(n.d)) > -1); });
    var line;
    if (n.m >= h[0] && n.m < h[1]) line = t('now.open').replace('{c}', hm(h[1]));
    else if (n.m < h[0]) line = t('now.before').replace('{o}', hm(h[0]));
    else line = t('now.after').replace('{o}', hm(HOURS[(n.d + 1) % 7][0]));
    if ($('#nowLine')) $('#nowLine').textContent = line;
    openSign(n.m >= h[0] && n.m < h[1], line);
  }
  // fejléc: a kis „nyitva” neon csak nyitvatartás alatt ég; ha közben nyit vagy zár, a cső felvillan vagy kialszik
  var navOpen = $('#navOpen'), openOn = navOpen && $('.nav__open-on', navOpen), openState = null;
  function openSign(open, label) {
    if (!navOpen) return;
    navOpen.setAttribute('aria-label', label);
    $$('span', navOpen).forEach(function (sp) { sp.setAttribute('data-t', t('open.sign')); });
    if (open === openState) return;
    var first = openState === null; openState = open;
    var go = function () {
      if (reduced) { openOn.style.opacity = open ? 1 : 0; return; }
      if (open) gsap.to(openOn, { keyframes: [{ opacity: .8, duration: .04 }, { opacity: .05, duration: .07 }, { opacity: .7, duration: .03 }, { opacity: .12, duration: .1 }, { opacity: 1, duration: .05 }, { opacity: .55, duration: .04, delay: .3 }, { opacity: 1, duration: .06 }], overwrite: true });
      else gsap.to(openOn, { keyframes: [{ opacity: .3, duration: .05 }, { opacity: .85, duration: .05 }, { opacity: 0, duration: .25 }], overwrite: true });
    };
    if (!first || !open) { go(); return; }
    // betöltéskor a nyitány után gyullad fel, hogy ne vesszen el a kapu és a nyitókép mozgásában
    var tries = 0, wait = function () { if (html.classList.contains('intro-done') || ++tries > 60) setTimeout(go, 900); else setTimeout(wait, 250); };
    wait();
  }
  setInterval(renderHours, 60000);

  /* ------------------------------------------------------------------ neon vonal: kitöltött alakzat, képkockánként újraszámolva (Safari nem bírja a hosszú szaggatott vonalat) */
  function Neon(svg, d, opt) {
    opt = opt || {};
    this.svg = svg; this.w = opt.w || 3.2;
    var tmp = document.createElementNS(NS, 'path'); tmp.setAttribute('d', d); tmp.setAttribute('fill', 'none'); tmp.style.visibility = 'hidden';
    svg.appendChild(tmp);
    var len = tmp.getTotalLength(), N = Math.max(60, Math.min(opt.max || 420, Math.round(len / (opt.step || 3))));
    var P = [];
    for (var i = 0; i <= N; i++) { var p = tmp.getPointAtLength(len * i / N); P.push([p.x, p.y]); }
    svg.removeChild(tmp);
    this.P = P; this.T = P.map(function (p, i) {
      var a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
      return [dx / l, dy / l];
    });
    var self = this;
    this.paths = ['n3', 'n2', 'n1'].map(function (c) { var p = document.createElementNS(NS, 'path'); p.setAttribute('class', c); svg.appendChild(p); return p; });
    this.mult = [6, 2.4, 1];
    this.t = 0; this.draw(0);
  }
  Neon.prototype.shape = function (r, t) {
    var P = this.Pd || this.P, T = this.T, n = P.length - 1, k = t * n, i0 = Math.floor(k), f = k - i0;
    if (t <= 0) return '';
    var pts = P.slice(0, i0 + 1), tg = T.slice(0, i0 + 1);
    if (i0 < n && f > 0) {
      var a = P[i0], b = P[i0 + 1];
      pts.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
      tg.push(T[i0 + 1]);
    }
    if (pts.length < 2) return '';
    var L = [], R = [];
    for (var i = 0; i < pts.length; i++) {
      var nx = -tg[i][1] * r, ny = tg[i][0] * r;
      L.push((pts[i][0] + nx).toFixed(1) + ' ' + (pts[i][1] + ny).toFixed(1));
      R.push((pts[i][0] - nx).toFixed(1) + ' ' + (pts[i][1] - ny).toFixed(1));
    }
    var rr = r.toFixed(2);
    return 'M' + L.join('L') + 'A' + rr + ' ' + rr + ' 0 0 0 ' + R[R.length - 1] + 'L' + R.reverse().join('L') + 'A' + rr + ' ' + rr + ' 0 0 0 ' + L[0] + 'Z';
  };
  Neon.prototype.draw = function (t) {
    this.t = t;
    for (var i = 0; i < 3; i++) this.paths[i].setAttribute('d', this.shape(this.w * this.mult[i] / 2, t));
  };
  Neon.prototype.play = function (dur, delay) {
    var self = this, o = { t: this.t };
    if (reduced) { this.draw(1); return; }
    self.svg.classList.add('is-drawing');
    return gsap.to(o, { t: 1, duration: dur || 1.6, delay: delay || 0, ease: 'power2.inOut', onUpdate: function () { self.draw(o.t); }, onComplete: function () { self.svg.classList.remove('is-drawing'); self.flicker(); } });
  };
  Neon.prototype.flicker = function () {
    if (reduced) return;
    var halo = [this.paths[0], this.paths[1]];
    gsap.timeline().to(halo, { opacity: .15, duration: .05 }).to(halo, { opacity: '', duration: .06 }).to(halo, { opacity: .25, duration: .04, delay: .12 }).to(halo, { opacity: '', duration: .2, clearProps: 'opacity' });
  };

  function helixPath() {
    // csigalépcső oldalnézetből: egyenletesen süllyedő hurkok
    var d = '', turns = 3.6, steps = 260, top = 40, bottom = 860, cx = 110, R = 78, e = 46;
    for (var i = 0; i <= steps; i++) {
      var a = i / steps * turns * Math.PI * 2 - Math.PI / 2;
      var x = cx + R * Math.cos(a), y = top + (bottom - top) * i / steps + e * Math.sin(a);
      d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    return d;
  }

  var neons = [];
  $$('[data-neon]').forEach(function (svg) { neons.push(new Neon(svg, svg.getAttribute('data-neon'), { w: svg.classList.contains('neon--hero') ? 2.6 : 2.2 })); });
  var heroNeon = neons[0];
  var helixSvg = $('#helix'), helix = null;
  if (helixSvg && getComputedStyle(helixSvg).display !== 'none') helix = new Neon(helixSvg, helixPath(), { w: 2 });

  /* ------------------------------------------------------------------ nyitány: kialudt homlokzat, felvillanó neon, felkapcsolt belső */
  var introDone = false;
  var picked = pickLang();
  applyLang(picked, false);

  var heroOn = $('.hero__on'), heroSign = $('.hero__sign');
  // lapváltás után, amikor felmegy a sötét: ezek indulnak
  var ptHooks = [];
  function finishIntro() {
    introDone = true; html.classList.add('intro-done');
    if (heroOn) gsap.set([heroOn, heroSign], { opacity: 1 });
    if (titleEl) gsap.set($$('.w > span', titleEl), { clearProps: 'transform' });
    gsap.set($$('.hero__sub, .hero__btns, .nav'), { opacity: 1, y: 0 });
    if (heroNeon) heroNeon.draw(1);
    if (FOG) { gsap.set(FOG.el, { opacity: 1 }); setTimeout(function () { var h = $('#heroHint'); if (h) h.classList.add('is-on'); }, 1200); }
  }
  var fromGate = html.classList.contains('gate-on');
  function runIntro() {
    html.classList.add('intro-started');
    var tl = gsap.timeline({ onComplete: function () { introDone = true; html.classList.add('intro-done'); gsap.set(['.hero__sub', '.hero__btns', '.nav'], { clearProps: 'transform,opacity' }); } });
    if (fromGate) {
      // a kapun már kigyulladt a felirat: itt csak a belső világítás kapcsol fel
      tl.set(heroSign, { opacity: 1 })
        .to(heroOn, { keyframes: [{ opacity: .55, duration: .08 }, { opacity: .3, duration: .1 }, { opacity: 1, duration: .9, ease: 'power2.out' }] }, .55)
        .add(function () { if (FOG) { gsap.to(FOG.el, { keyframes: [{ opacity: .5, duration: .08 }, { opacity: .25, duration: .1 }, { opacity: 1, duration: 1.4, ease: 'power2.out' }] }); FOG.auto(1700); } }, .55)
        .to($$('.w > span', titleEl), { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: .07 }, .45)
        .add(function () { if (heroNeon) heroNeon.play(1.3); }, .9)
        .to(['.hero__sub', '.hero__btns'], { opacity: 1, y: 0, duration: .9, ease: 'expo.out', stagger: .1 }, 1.2)
        .to('.nav', { opacity: 1, duration: .8, ease: 'power2.out' }, 1.3);
      return;
    }
    tl.set(heroSign, { opacity: 0 })
      // a neon gyújtása: rövid villanások, aztán áll
      .to(heroSign, { keyframes: [{ opacity: .85, duration: .05 }, { opacity: .05, duration: .07 }, { opacity: .9, duration: .04 }, { opacity: .2, duration: .1 }, { opacity: 1, duration: .05 }, { opacity: .6, duration: .05, delay: .18 }, { opacity: 1, duration: .06 }] }, .45)
      // bent felkapcsol a világítás
      .to(heroOn, { keyframes: [{ opacity: .55, duration: .08 }, { opacity: .3, duration: .1 }, { opacity: 1, duration: .9, ease: 'power2.out' }] }, 1.35)
      .add(function () { if (FOG) { gsap.to(FOG.el, { keyframes: [{ opacity: .5, duration: .08 }, { opacity: .25, duration: .1 }, { opacity: 1, duration: 1.4, ease: 'power2.out' }] }); FOG.auto(1700); } }, 1.35)
      .to($$('.w > span', titleEl), { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: .07 }, 1.05)
      .add(function () { if (heroNeon) heroNeon.play(1.3); }, 1.55)
      .to(['.hero__sub', '.hero__btns'], { opacity: 1, y: 0, duration: .9, ease: 'expo.out', stagger: .1 }, 2.0)
      .to('.nav', { opacity: 1, duration: .8, ease: 'power2.out' }, 2.1);
  }
  // másik lapról jövet: a sötét homlokzaton már ég a cégér, aztán bent felkapcsol a világítás
  function lightsUp() {
    html.classList.add('pt-home', 'pt-dark');
    gsap.set($$('.hero__sub, .hero__btns, .nav'), { opacity: 1, y: 0 });
    gsap.set(heroOn, { opacity: 0 });
    if (heroNeon) heroNeon.draw(1);
    var tl = gsap.timeline({ paused: true, onComplete: function () {
      introDone = true; html.classList.add('intro-done');
      setTimeout(function () { html.classList.remove('pt-home'); var h = $('#heroHint'); if (h) h.classList.add('is-on'); }, 1300);
    } });
    gsap.set(heroSign, { opacity: 1 });
    tl.add(function () { html.classList.remove('pt-dark'); }, .55)
      .to(heroOn, { keyframes: [{ opacity: .55, duration: .08 }, { opacity: .3, duration: .1 }, { opacity: 1, duration: .8, ease: 'power2.out' }] }, .55);
    var go = function () { if (!tl.isActive() && !tl.progress()) tl.play(); };
    ptHooks.push(go); setTimeout(go, 1600);
  }
  var heroImgs = [$('.hero__off'), heroSign, heroOn].filter(Boolean);
  var waitImgs = Promise.all(heroImgs.map(function (im) { return im.decode ? im.decode().catch(function () {}) : Promise.resolve(); }));
  var waitFonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  if (html.classList.contains('pt-in') && heroOn && heroSign && !location.hash && scrollY < 40) lightsUp();
  else if (html.classList.contains('no-intro') || !$('#hero')) finishIntro();
  else {
    var started = false;
    var go = function () { if (started) return; started = true; if (html.classList.contains('no-intro')) finishIntro(); else runIntro(); };
    var arm = function () {
      Promise.all([waitImgs, waitFonts]).then(go, go);
      setTimeout(function () { if (!started) { html.classList.add('no-intro'); started = true; finishIntro(); } }, fromGate ? 1200 : 2400);
    };
    if (fromGate) window.__gateOpen = arm; else arm();
  }

  /* ------------------------------------------------------------------ neonvonal: az egér elnyomja, rugóként visszaleng */
  var bendables = [];
  Neon.prototype.bendable = function () {
    var self = this, P = this.P, T = this.T, n = P.length;
    var o = { ox: new Float32Array(n), oy: new Float32Array(n), vx: new Float32Array(n), vy: new Float32Array(n), mx: null, my: null, vis: false, run: false, sc: 1 };
    this.bend = o;
    function step() {
      // lágy vonzás: a cső széles ívben, néhány pixelt hajlik az egér felé, ugrás és átbillenés nélkül
      var A = 7 * o.sc, R = 120 * o.sc, R2 = R * R, e = 0, Pd = self.Pd || P.map(function (p) { return [p[0], p[1]]; });
      for (var i = 0; i < n; i++) {
        var tx = 0, ty = 0;
        if (o.mx !== null) {
          var dx = P[i][0] - o.mx, dy = P[i][1] - o.my, d2 = dx * dx + dy * dy;
          if (d2 < R2 * 4) {
            var nx = -T[i][1], ny = T[i][0], sd = dx * nx + dy * ny, f = Math.exp(-d2 / R2);
            var pull = Math.max(-A, Math.min(A, -sd * .22)) * f; tx = nx * pull; ty = ny * pull;
          }
        }
        o.vx[i] = (o.vx[i] + (tx - o.ox[i]) * .05) * .8; o.vy[i] = (o.vy[i] + (ty - o.oy[i]) * .05) * .8;
        o.ox[i] += o.vx[i]; o.oy[i] += o.vy[i];
        e += Math.abs(o.ox[i]) + Math.abs(o.vx[i]) + Math.abs(o.oy[i]) + Math.abs(o.vy[i]);
        Pd[i][0] = P[i][0] + o.ox[i]; Pd[i][1] = P[i][1] + o.oy[i];
      }
      self.Pd = Pd; self.draw(self.t);
      if (e < .01 * n && o.mx === null) { o.run = false; self.Pd = null; o.ox.fill(0); o.oy.fill(0); o.vx.fill(0); o.vy.fill(0); self.draw(self.t); gsap.ticker.remove(step); }
    }
    o.kick = function () { if (!o.run) { o.run = true; gsap.ticker.add(step); } };
    bendables.push(this);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { o.vis = es[0].isIntersecting; }).observe(this.svg);
  };
  if (canHover && !reduced) {
    neons.forEach(function (nn) { nn.bendable(); });
    window.addEventListener('pointermove', function (e) {
      for (var i = 0; i < bendables.length; i++) {
        var nn = bendables[i], o = nn.bend;
        if (!o.vis || nn.t < 1 || nn.svg.classList.contains('is-drawing')) continue;
        var r = nn.svg.getBoundingClientRect(), vb = nn.svg.viewBox.baseVal, sc = vb.width / r.width;
        var near = e.clientX > r.left - 60 && e.clientX < r.right + 60 && e.clientY > r.top - 60 && e.clientY < r.bottom + 60;
        if (near) { o.sc = sc; o.mx = (e.clientX - r.left) * sc + vb.x; o.my = (e.clientY - r.top) * sc + vb.y; o.kick(); }
        else if (o.mx !== null) { o.mx = null; o.kick(); }
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------ nyitókép térben: mélységtérkép szerint mozdul az egérre (asztali gép, valódi GPU) */
  var G = { ok: false, m: [0, 0], mT: [0, 0], run: false, vis: true };
  var heroEl = $('#hero');
  if (canHover && !reduced && hwGpu && !window.__noGl && $('.hero__stack')) (function () {
    var VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
    var FS = [
      'precision highp float;varying vec2 v;',
      'uniform sampler2D uI,uD;uniform vec2 uRes,uM;uniform float uAR,uOver;',
      'const vec2 POS=vec2(.6,.16);',
      'vec2 img(vec2 p){float sa=uRes.x/uRes.y;vec2 s=sa>uAR?vec2(1.,uAR/sa):vec2(sa/uAR,1.);',
      ' vec2 o=(1.-s)*POS;vec2 c=o+.5*s;return c+(o+p*s-c)/uOver;}',
      'void main(){vec2 p=v;',
      ' for(int i=0;i<3;i++){float d=texture2D(uD,img(p)).r;p=v+uM*(d-.45)*vec2(.027,.019);}',
      ' gl_FragColor=vec4(texture2D(uI,img(p)).rgb,1.);}'
    ].join('\n');
    html.classList.add('can-3d');
    var cv = document.createElement('canvas'); cv.className = 'hero__gl'; cv.setAttribute('aria-hidden', 'true');
    $('.hero__stack').appendChild(cv);
    var gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    if (!gl) return;
    function sh(tp, src) { var x = gl.createShader(tp); gl.shaderSource(x, src); gl.compileShader(x); return gl.getShaderParameter(x, gl.COMPILE_STATUS) ? x : null; }
    var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS); if (!vs || !fs) return;
    var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var al = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['uI', 'uD', 'uRes', 'uM', 'uAR', 'uOver'].forEach(function (nm) { U[nm] = gl.getUniformLocation(pr, nm); });
    function tex(unit, src) {
      var tx = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tx);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
    }
    var im = heroOn, dep = new Image(); dep.decoding = 'async'; dep.src = 'img/hero-depth.webp?v=20';
    var lastW = 0, lastH = 0;
    function size() {
      var w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      lastW = innerWidth; lastH = innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.uRes, w, h);
    }
    function draw() {
      gl.uniform2f(U.uM, G.m[0], G.m[1]); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (FOG) FOG.el.style.transform = 'translate3d(' + (G.m[0] * .3 * .027 * cv.clientWidth).toFixed(2) + 'px,' + (G.m[1] * .3 * .019 * cv.clientHeight).toFixed(2) + 'px,0) scale(1.05)';
    }
    function frame() {
      var moving = false;
      for (var i = 0; i < 2; i++) {
        var dm = G.mT[i] - G.m[i];
        if (Math.abs(dm) > .0008) { G.m[i] += dm * .055; moving = true; } else G.m[i] = G.mT[i];
      }
      draw();
      if (!moving || !G.vis) { G.run = false; gsap.ticker.remove(frame); }
    }
    G.kick = function () { if (G.ok && G.vis && !G.run) { G.run = true; gsap.ticker.add(frame); } };
    var load = function () {
      var w = im.decode ? im.decode().catch(function () {}) : null;
      var d = dep.decode ? dep.decode() : new Promise(function (r) { dep.onload = r; });
      // a kép dekódolása a fő szálon kívül (ImageBitmap), hogy a feltöltés ne akassza meg a görgetést
      var bm = function (x) { return window.createImageBitmap ? createImageBitmap(x).catch(function () { return x; }) : Promise.resolve(x); };
      Promise.all([w, d]).then(function () {
        if (!im.naturalWidth || !dep.naturalWidth) return;
        return Promise.all([bm(im), bm(dep)]);
      }).then(function (bms) {
        if (!bms) return;
        tex(0, bms[0]); tex(1, bms[1]);
        gl.uniform1i(U.uI, 0); gl.uniform1i(U.uD, 1);
        gl.uniform1f(U.uAR, im.naturalWidth / im.naturalHeight); gl.uniform1f(U.uOver, 1.05);
        G.ok = true; size(); draw();
        html.classList.add('hero-3d');
      }).catch(function () {});
    };
    // a felvillanó nyitány után vesszük át a képet (addig a három réteg animál)
    var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 1); };
    var waitIntro = function () { if (introDone) setTimeout(function () { idle(load, { timeout: 1500 }); }, 900); else setTimeout(waitIntro, 200); };
    waitIntro();
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); G.ok = false; html.classList.remove('hero-3d'); });
    heroEl.addEventListener('pointermove', function (e) { G.mT[0] = (e.clientX / innerWidth - .5) * 2; G.mT[1] = (e.clientY / innerHeight - .5) * 2; G.kick(); });
    heroEl.addEventListener('pointerleave', function () { G.mT[0] = G.mT[1] = 0; G.kick(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { G.vis = es[0].isIntersecting; if (G.vis) G.kick(); }).observe(heroEl);
    window.addEventListener('resize', function () {
      if (!G.ok) return;
      if (innerWidth !== lastW || Math.abs(innerHeight - lastH) > 160) { size(); draw(); }
    });
  })();

  /* ------------------------------------------------------------------ párás kirakat: az üvegtáblákon pára, egérrel/ujjal letörölhető, lassan visszapárásodik, néha lecsorog egy csepp */
  var FOG = null;
  (function () {
    var stack = $('.hero__stack'); if (!stack) return;
    // a vászon logikai mérete 750x570 marad (a táblák, ecsetek ebben számolnak), a pixelsűrűsége kétszeres, hogy az írás éles legyen
    var CW = 750, CH = 570, S = CW / 1000, Q = 2;
    // üvegtáblák a 1000x760-as képen (forras/para.py-val egyezik)
    var PANES = [[323, 283, 440, 578], [475, 307, 610, 585], [641, 317, 755, 600], [783, 312, 855, 432]].map(function (p) { return p.map(function (v) { return v * S; }); });
    var cv = document.createElement('canvas'); cv.className = 'hero__l hero__fog'; cv.setAttribute('aria-hidden', 'true');
    cv.width = CW * Q; cv.height = CH * Q;
    var ctx = cv.getContext('2d'); if (!ctx) return; ctx.setTransform(Q, 0, 0, Q, 0, 0);
    var mk = document.createElement('canvas'); mk.width = CW * Q; mk.height = CH * Q; var mx = mk.getContext('2d'); mx.setTransform(Q, 0, 0, Q, 0, 0);
    var br = document.createElement('canvas'); br.width = br.height = 64; var bx = br.getContext('2d');
    var gr = bx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(.5, 'rgba(0,0,0,.8)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    bx.fillStyle = gr; bx.fillRect(0, 0, 64, 64);
    stack.appendChild(cv);
    // ---- ujjal írt sor a párás üvegen: a mai nyitvatartás, ahogy a pultos belülről beleírja (a pára alapképébe vágva,
    //      ezért ha valaki letörli, a visszatérő párában újra előjön, mint egy igazi ablakon)
    // betűvázak: EMS Tech egyvonalas betűkészlet (Sheldon B. Michaels, SIL Open Font License 1.1), az ő betű két ékezete saját
    var HAND = {"m":{"a":0.847,"s":[[0.123,-0.463,0.129,-0.003,0.167,-0.318,0.23,-0.413,0.34,-0.46,0.406,-0.463,0.45,-0.435,0.485,-0.35,0.472,-0.003,0.507,-0.324,0.583,-0.41,0.69,-0.46,0.781,-0.46,0.838,-0.435,0.85,-0.356,0.854,-0.208,0.86,-0.013]]},"a":{"a":0.532,"s":[[0.536,-0.277,0.479,-0.151,0.387,-0.066,0.321,-0.028,0.258,-0.006,0.17,-0.016,0.123,-0.047,0.11,-0.145,0.158,-0.243,0.22,-0.337,0.321,-0.406,0.397,-0.441,0.454,-0.441,0.523,-0.428,0.536,-0.381,0.548,-0.003]]},"h":{"a":0.517,"s":[[0.139,-0.668,0.129,-0.356,0.139,-0.006,0.164,-0.271,0.243,-0.372,0.334,-0.428,0.416,-0.425,0.472,-0.378,0.529,-0.271,0.539,-0.167,0.542,-0.028]]},"o":{"a":0.554,"s":[[0.346,-0.469,0.22,-0.413,0.154,-0.318,0.11,-0.224,0.132,-0.098,0.173,-0.028,0.306,-0.006,0.416,-0.035,0.529,-0.107,0.592,-0.224,0.57,-0.369,0.52,-0.425,0.463,-0.46,0.346,-0.469]]},"p":{"a":0.517,"s":[[0.107,-0.441,0.113,0.378,0.11,-0.378,0.224,-0.441,0.353,-0.469,0.498,-0.447,0.545,-0.378,0.536,-0.271,0.491,-0.198,0.4,-0.12,0.306,-0.072,0.117,-0.025]]},"l":{"a":0.202,"s":[[0.167,-0.69,0.176,-0.249,0.183,-0.041]]},"n":{"a":0.485,"s":[[0.091,-0.45,0.095,-0.019,0.091,-0.324,0.208,-0.4,0.321,-0.454,0.394,-0.46,0.447,-0.454,0.482,-0.416,0.507,-0.306,0.504,-0.009]]},"i":{"a":0.252,"s":[[0.18,-0.636,0.198,-0.636],[0.205,-0.447,0.214,-0.044,0.233,-0.025]]},"g":{"a":0.551,"s":[[0.554,-0.261,0.488,-0.148,0.369,-0.054,0.239,-0.006,0.148,-0.006,0.12,-0.054,0.158,-0.173,0.252,-0.315,0.359,-0.403,0.428,-0.438,0.498,-0.428,0.554,-0.384,0.57,0.063,0.558,0.214,0.523,0.309,0.479,0.372,0.438,0.406,0.384,0.416,0.343,0.419,0.23,0.416]]},"t":{"a":0.419,"s":[[0.277,-0.671,0.293,-0.006,0.284,-0.378,0.091,-0.378,0.45,-0.381]]},"\u00f3":{"a":0.554,"s":[[0.346,-0.469,0.22,-0.413,0.154,-0.318,0.11,-0.224,0.132,-0.098,0.173,-0.028,0.306,-0.006,0.416,-0.035,0.529,-0.107,0.592,-0.224,0.57,-0.369,0.52,-0.425,0.463,-0.46,0.346,-0.469],[0.459,-0.804,0.364,-0.609]]},"0":{"a":0.646,"s":[[0.4,-0.668,0.466,-0.662,0.548,-0.627,0.611,-0.551,0.643,-0.466,0.658,-0.369,0.643,-0.246,0.598,-0.148,0.517,-0.06,0.428,-0.019,0.293,-0.009,0.18,-0.041,0.12,-0.104,0.095,-0.183,0.11,-0.324,0.148,-0.45,0.214,-0.567,0.271,-0.627,0.337,-0.665,0.4,-0.668]]},"1":{"a":0.239,"s":[[0.173,-0.671,0.154,-0.016]]},"2":{"a":0.551,"s":[[0.117,-0.558,0.186,-0.617,0.258,-0.658,0.346,-0.68,0.397,-0.68,0.447,-0.646,0.466,-0.595,0.457,-0.523,0.432,-0.45,0.375,-0.34,0.299,-0.217,0.208,-0.107,0.129,-0.019,0.23,-0.019,0.356,-0.032,0.463,-0.054,0.561,-0.079]]},"3":{"a":0.523,"s":[[0.101,-0.608,0.139,-0.614,0.268,-0.658,0.362,-0.674,0.441,-0.677,0.488,-0.668,0.513,-0.633,0.51,-0.58,0.479,-0.529,0.391,-0.454,0.28,-0.378,0.186,-0.328,0.309,-0.378,0.416,-0.394,0.485,-0.369,0.513,-0.328,0.51,-0.265,0.457,-0.183,0.372,-0.104,0.284,-0.047,0.176,-0.009,0.139,-0.003]]},"4":{"a":0.517,"s":[[0.432,-0.0,0.428,-0.532,0.419,-0.639,0.394,-0.674,0.324,-0.621,0.164,-0.416,0.101,-0.328,0.406,-0.34,0.539,-0.362]]},"5":{"a":0.548,"s":[[0.58,-0.668,0.447,-0.627,0.318,-0.592,0.23,-0.583,0.126,-0.573,0.132,-0.677,0.11,-0.331,0.18,-0.337,0.299,-0.359,0.413,-0.362,0.495,-0.353,0.554,-0.293,0.564,-0.217,0.545,-0.151,0.469,-0.091,0.372,-0.047,0.261,-0.022,0.113,-0.009,0.113,-0.038]]},"6":{"a":0.671,"s":[[0.438,-0.668,0.356,-0.643,0.28,-0.586,0.211,-0.504,0.161,-0.432,0.126,-0.334,0.123,-0.233,0.139,-0.161,0.195,-0.082,0.277,-0.028,0.337,-0.009,0.406,-0.006,0.498,-0.016,0.595,-0.066,0.662,-0.145,0.68,-0.192,0.677,-0.249,0.652,-0.287,0.598,-0.29,0.513,-0.255,0.425,-0.186,0.369,-0.139,0.318,-0.088,0.284,-0.047]]},"7":{"a":0.567,"s":[[0.098,-0.636,0.246,-0.639,0.422,-0.671,0.576,-0.687,0.52,-0.621,0.444,-0.472,0.384,-0.34,0.353,-0.208,0.337,-0.132,0.331,-0.047]]},"8":{"a":0.658,"s":[[0.397,-0.668,0.293,-0.621,0.233,-0.561,0.211,-0.488,0.224,-0.432,0.268,-0.394,0.328,-0.378,0.419,-0.406,0.476,-0.422,0.564,-0.432,0.649,-0.397,0.706,-0.315,0.699,-0.224,0.633,-0.123,0.545,-0.054,0.444,-0.016,0.321,-0.009,0.227,-0.028,0.151,-0.101,0.139,-0.173,0.164,-0.239,0.217,-0.306,0.284,-0.362,0.324,-0.381,0.532,-0.432,0.611,-0.485,0.665,-0.529,0.671,-0.586,0.646,-0.633,0.608,-0.658,0.51,-0.68,0.397,-0.668]]},"9":{"a":0.532,"s":[[0.576,-0.454,0.454,-0.422,0.353,-0.406,0.249,-0.4,0.167,-0.416,0.12,-0.447,0.117,-0.498,0.145,-0.558,0.239,-0.63,0.34,-0.662,0.435,-0.671,0.495,-0.643,0.542,-0.595,0.573,-0.523,0.57,-0.4,0.545,-0.302,0.504,-0.205,0.444,-0.107,0.375,-0.047,0.318,-0.019]]},"-":{"a":0.318,"s":[[0.11,-0.233,0.227,-0.252,0.309,-0.261]]},":":{"a":0.161,"s":[[0.12,-0.343,0.142,-0.34],[0.164,-0.117,0.183,-0.117]]},"\u0151":{"a":0.554,"s":[[0.346,-0.469,0.22,-0.413,0.154,-0.318,0.11,-0.224,0.132,-0.098,0.173,-0.028,0.306,-0.006,0.416,-0.035,0.529,-0.107,0.592,-0.224,0.57,-0.369,0.52,-0.425,0.463,-0.46,0.346,-0.469],[0.384,-0.804,0.289,-0.609],[0.534,-0.804,0.439,-0.609]]}};
    function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var q = Math.imul(seed ^ seed >>> 15, 1 | seed); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; }; }
    function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h; }
    function handLines() {
      var n = budapestNow(), h = HOURS[n.d];
      var num = function (m) { var mm = m % 60; return Math.floor(m / 60) + (mm ? ':' + ('0' + mm).slice(-2) : ''); };
      // -tól/-től a kimondott szám utolsó szava szerint (nyolc-tól, kilenc-től, harminc-tól)
      var tol = function (m) { var mm = m % 60, hh = Math.floor(m / 60); return (mm ? [15, 45].indexOf(mm) > -1 : [7, 9, 10, 11, 12].indexOf(hh) > -1) ? '-től' : '-tól'; };
      if (n.m >= h[0] && n.m < h[1]) return ['ma', num(h[1]) + '-ig'];
      if (n.m < h[0]) return ['ma', num(h[0]) + tol(h[0])];
      var nx = HOURS[(n.d + 1) % 7][0]; return ['holnap', num(nx) + tol(nx)];
    }
    function handStrokes(lines, P) {
      var R = rng(hash(lines.join('|'))), rr = function (a, b) { return a + (b - a) * R(); };
      var pw = P[2] - P[0], ph = P[3] - P[1], sp = 1.06;
      var adv = function (c) { return Math.max(HAND[c] ? HAND[c].a : .3, .34); };
      var lineW = function (s) { var w = 0; for (var i = 0; i < s.length; i++) w += adv(s[i]) * sp; return w; };
      var wMax = Math.max(lineW(lines[0]), lineW(lines[1])), em = Math.min(pw * .8 / wMax, 36);
      var lh = em * 1.02, cx = (P[0] + P[2]) / 2 + rr(.03, .06) * pw, cy = P[1] + ph * .46;
      var rot = rr(-5, -3) * Math.PI / 180, r0 = em * .058, out = [], ends = [];
      lines.forEach(function (s, li) {
        // balról kezdi mindkét sort, ahogy kézzel írunk; a felső sor kicsit beljebb indulhat
        var x = -wMax * em / 2 + (li ? rr(-.04, .04) : rr(0, .14)) * em, by = (li - .5) * lh + em * .3, sl = rr(-2.2, 2.2) * Math.PI / 180;
        for (var i = 0; i < s.length; i++) {
          var g = HAND[s[i]]; if (!g) { x += em * .3; continue; }
          var ga = adv(s[i]), sc = rr(.93, 1.07), gr = rr(-6, 6) * Math.PI / 180, dy = rr(-.05, .05) * em, ox = x + ga * em / 2, cg = Math.cos(gr), sg = Math.sin(gr);
          g.s.forEach(function (st) {
            var pts = [];
            for (var k = 0; k < st.length; k += 2) {
              // enyhén jobbra dőlő kézírás
              var gy = st[k + 1] * sc * em, gx = (st[k] - g.a / 2) * sc * em - gy * .1;
              var px = ox + gx * cg - gy * sg, py = by + dy + gx * sg + gy * cg;
              py += (px) * Math.tan(sl);
              pts.push([cx + px * Math.cos(rot) - py * Math.sin(rot), cy + px * Math.sin(rot) + py * Math.cos(rot)]);
            }
            out.push({ pts: pts, li: li, ch: s[i] });
          });
          x += ga * em * sp * rr(.97, 1.03);
        }
      });
      // egyenletes léptékű pontok, enyhe kézremegés, nyomás: az ujj elején kicsit szélesebb folt, a végén vékonyodik
      var step = Math.max(.45, r0 * .26), res = [];
      out.forEach(function (o) {
        var p = o.pts, L = 0, seg = [0];
        for (var i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); seg.push(L); }
        var f1 = rr(0, 6), f2 = rr(0, 6), A = em * .017, n = Math.max(1, Math.ceil(L / step)), q = [], j = 0, pr = rr(.92, 1.08);
        for (var k = 0; k <= n; k++) {
          var d = L * k / n; while (j < seg.length - 2 && seg[j + 1] < d) j++;
          var sl = seg[j + 1] - seg[j] || 1, u = Math.min(1, (d - seg[j]) / sl), a = p[j], b = p[Math.min(j + 1, p.length - 1)];
          var tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.hypot(tx, ty) || 1, w = A * (.6 * Math.sin(d / (em * .35) + f1) + .4 * Math.sin(d / (em * .13) + f2));
          var t = L ? d / L : 0, r = r0 * pr * (1 + .12 * Math.exp(-t * 9)) * (1 - .14 * t) * (L < em * .12 ? 1.12 : 1);
          q.push([a[0] + tx * u - ty / tl * w, a[1] + ty * u + tx / tl * w, r]);
        }
        res.push(q);
        // csorgás innen indulhat: a vonás lefelé futó vége
        if ('-:'.indexOf(o.ch) < 0 && L > em * .22) [0, q.length - 1].forEach(function (e) { var nb = q[e === 0 ? Math.min(1, q.length - 1) : Math.max(0, q.length - 2)]; if (q[e][1] >= nb[1] - .01) ends.push({ x: q[e][0], y: q[e][1], r: q[e][2], li: o.li }); });
      });
      // 2-3 csepp: a lefelé végződő vonásokból (főleg az alsó sorból) gyűlik össze a víz és lefolyik
      var drips = [], pick = function (li, nmax) {
        var c = ends.filter(function (e) { return e.li === li; }).sort(function (a, b) { return b.y - a.y; }).slice(0, 5);
        for (var i = 0; i < nmax && c.length; i++) {
          var e = c.splice(Math.floor(R() * c.length), 1)[0], len = Math.min(rr(.3, .75) * em, P[3] - 8 - e.y);
          if (len < em * .18) continue;
          var x = e.x, y = e.y + e.r * .5, pts = [], rt = rr(.5, .62), steps = Math.ceil(len / .25), drift = rr(-.12, .12);
          for (var k = 0; k <= steps; k++) { var t = k / steps; x += (R() - .5) * .12 + drift * .25 / steps * 6; pts.push([x, y + len * t, k < 3 ? e.r * .55 : rt * (1 - .25 * t)]); }
          drips.push({ pts: pts, head: [x, y + len, rr(.95, 1.3)] });
        }
      };
      pick(1, R() < .5 ? 2 : 1);
      return { s: res, d: drips, em: em };
    }
    var hb = document.createElement('canvas'); hb.width = hb.height = 64; var hbx = hb.getContext('2d');
    var hg = hbx.createRadialGradient(32, 32, 0, 32, 32, 32);
    hg.addColorStop(0, 'rgba(0,0,0,1)'); hg.addColorStop(.6, 'rgba(0,0,0,1)'); hg.addColorStop(.84, 'rgba(0,0,0,.55)'); hg.addColorStop(1, 'rgba(0,0,0,0)');
    hbx.fillStyle = hg; hbx.fillRect(0, 0, 64, 64);
    var base = document.createElement('canvas'); base.width = CW * Q; base.height = CH * Q; var bc = base.getContext('2d'); bc.setTransform(Q, 0, 0, Q, 0, 0);
    var tmp = document.createElement('canvas'); tmp.width = CW * Q; tmp.height = CH * Q; var tc = tmp.getContext('2d'); tc.setTransform(Q, 0, 0, Q, 0, 0);
    var baseKey = '';
    function dot(c, x, y, r, a) { c.globalAlpha = a; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
    function buildBase() {
      var lines = handLines(), key = lines.join(' ');
      if (key === baseKey) return false; baseKey = key;
      var H = handStrokes(lines, PANES[1]), R = rng(hash(key) + 7), all = H.s.concat(H.d.map(function (d) { return d.pts; }));
      bc.globalCompositeOperation = 'copy'; bc.globalAlpha = 1; bc.drawImage(img, 0, 0, CW, CH);
      // ezen a táblán sűrűbb a pára (lent még sűrűbb): így a letörölt betűk tisztán kiválnak
      var P = PANES[1], fg = bc.createLinearGradient(0, P[1], 0, P[3]);
      fg.addColorStop(0, 'rgba(228,233,240,.42)'); fg.addColorStop(.3, 'rgba(228,233,240,.6)'); fg.addColorStop(1, 'rgba(228,233,240,.66)');
      bc.globalCompositeOperation = 'source-atop'; bc.fillStyle = fg; bc.fillRect(P[0] - 2, P[1] - 2, P[2] - P[0] + 4, P[3] - P[1] + 4);
      // vízperem: a félretolt pára a vonás két szélén gyűlik össze, ott fehérebb
      tc.globalCompositeOperation = 'source-over'; tc.clearRect(0, 0, CW, CH);
      all.forEach(function (q) { q.forEach(function (p) { stampTo(tc, br, p[0], p[1], p[2] * 1.3, .1); }); });
      H.d.forEach(function (d) { stampTo(tc, br, d.head[0], d.head[1], d.head[2] * 1.7, .5); });
      tc.globalCompositeOperation = 'destination-out';
      all.forEach(function (q) { q.forEach(function (p) { stampTo(tc, hb, p[0], p[1], p[2] * 1.04, 1); }); });
      tc.globalCompositeOperation = 'source-in'; tc.globalAlpha = 1; tc.fillStyle = '#fff'; tc.fillRect(0, 0, CW, CH);
      bc.globalCompositeOperation = 'source-atop'; bc.globalAlpha = .4; bc.drawImage(tmp, 0, 0, CW, CH);
      // a letörölt sáv: tiszta üveg
      bc.globalCompositeOperation = 'destination-out';
      all.forEach(function (q) { q.forEach(function (p) { stampTo(bc, hb, p[0], p[1], p[2], 1); }); });
      H.d.forEach(function (d) { stampTo(bc, hb, d.head[0], d.head[1], d.head[2], 1); });
      // éjjel a tiszta üvegen az utca sötétje tükröződik: a letörölt vonás egy árnyalattal sötétebb a párától
      tc.globalCompositeOperation = 'source-over'; tc.globalAlpha = 1; tc.clearRect(0, 0, CW, CH);
      all.forEach(function (q) { q.forEach(function (p) { stampTo(tc, hb, p[0], p[1], p[2], 1); }); });
      H.d.forEach(function (d) { stampTo(tc, hb, d.head[0], d.head[1], d.head[2], 1); });
      tc.globalCompositeOperation = 'source-in'; tc.globalAlpha = 1; tc.fillStyle = '#0b1020'; tc.fillRect(0, 0, CW, CH);
      bc.globalCompositeOperation = 'source-over'; bc.globalAlpha = .4; bc.drawImage(tmp, 0, 0, CW, CH);
      // a csepp fején apró csillanás
      bc.fillStyle = '#fff';
      H.d.forEach(function (d) { dot(bc, d.head[0] - d.head[2] * .3, d.head[1] - d.head[2] * .35, d.head[2] * .3, .7); });
      bc.globalAlpha = 1; tc.clearRect(0, 0, CW, CH);
      return true;
    }
    var img = new Image(); img.decoding = 'async'; img.src = 'img/hero-fog.webp?v=20';
    var ok = false, vis = true, run = false, dirty = true, hasMask = false, lastWipe = 0, lastDecay = 0, drops = [], nextDrop = 0, autoT = null;
    var hint = $('#heroHint'), wiped = 0, hintOff = false;
    function compose() {
      ctx.globalCompositeOperation = 'copy'; ctx.globalAlpha = 1; ctx.drawImage(base, 0, 0, CW, CH);
      if (hasMask) { ctx.globalCompositeOperation = 'destination-out'; ctx.drawImage(mk, 0, 0, CW, CH); }
      ctx.globalCompositeOperation = 'source-over';
    }
    function stampTo(c, b, x, y, r, a) { c.globalAlpha = a; c.drawImage(b, x - r, y - r, r * 2, r * 2); }
    function stamp(x, y, r, a) { stampTo(mx, br, x, y, r, a); }
    function stroke(x0, y0, x1, y1, r, a) {
      var d = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)), n = Math.max(1, Math.ceil(d / (r * .3)));
      for (var i = 1; i <= n; i++) stamp(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, r, a);
      hasMask = true; dirty = true; lastWipe = performance.now(); return d;
    }
    function inPane(x, y, m) { m = m || 0; for (var i = 0; i < PANES.length; i++) { var p = PANES[i]; if (x > p[0] - m && x < p[2] + m && y > p[1] - m && y < p[3] + m) return i; } return -1; }
    function spawnDrop() {
      var p = PANES[Math.floor(Math.random() * PANES.length)];
      var x = p[0] + 6 + Math.random() * (p[2] - p[0] - 12), y = p[1] + 10 + Math.random() * (p[3] - p[1]) * .45;
      drops.push({ x: x, y: y, px: x, py: y, end: p[3] - 8 - Math.random() * 30, v: 0, go: 0, r: 1.5 + Math.random() * .9 });
    }
    function tick() {
      var now = performance.now(), busy = false;
      if (!reduced && vis && introDone && now > nextDrop) { spawnDrop(); nextDrop = now + 4500 + Math.random() * 5500; }
      for (var i = drops.length - 1; i >= 0; i--) {
        var d = drops[i];
        // a csepp akadozva csúszik le: megáll, aztán újra megindul
        if (d.go <= 0) { d.go = Math.random() < .03 ? 20 + Math.random() * 40 : 0; d.v *= .6; }
        else { d.go--; d.v = Math.min(d.v + .05, 1.6); }
        d.y += d.v; d.x += (Math.random() - .5) * .25;
        if (d.v > .05) { stroke(d.px, d.py, d.x, d.y, d.r, .85); d.px = d.x; d.py = d.y; }
        if (d.y >= d.end) drops.splice(i, 1);
      }
      if (drops.length) busy = true;
      if (hasMask) {
        busy = true;
        var since = now - lastWipe;
        if (since > 9000) { mx.clearRect(0, 0, CW, CH); hasMask = false; dirty = true; }
        else if (since > 1400 && now - lastDecay > 90) {
          // lassan visszapárásodik
          lastDecay = now; mx.globalCompositeOperation = 'destination-out'; mx.globalAlpha = .055; mx.fillRect(0, 0, CW, CH);
          mx.globalCompositeOperation = 'source-over'; dirty = true;
        }
      }
      if (dirty && ok) { compose(); dirty = false; }
      if (!busy && !autoT && reduced) { stop(); return; }
      if (!busy && !autoT) {
        // nincs mit csinálni: csak a következő cseppre várunk, ritkán ébredünk
        stop(); setTimeout(start, Math.max(400, nextDrop - now));
      }
    }
    function start() { if (!run && vis && ok) { run = true; gsap.ticker.add(tick); } }
    function stop() { if (run) { run = false; gsap.ticker.remove(tick); } }
    // képernyő → vászon koordináta (object-fit: cover, mint a többi rétegnél)
    var pos = [.6, .16];
    function readPos() {
      var op = getComputedStyle(cv).objectPosition.split(' ');
      pos = [parseFloat(op[0]) / 100 || .6, parseFloat(op[1]) / 100 || .16];
    }
    function toC(x, y) {
      var r = cv.getBoundingClientRect(), lw = cv.offsetWidth, lh = cv.offsetHeight;
      if (!lw || !r.width) return null;
      var lx = (x - r.left) * lw / r.width, ly = (y - r.top) * lh / r.height;
      var s = Math.max(lw / CW, lh / CH);
      return [(lx - (lw - CW * s) * pos[0]) / s, (ly - (lh - CH * s) * pos[1]) / s, s * r.width / lw];
    }
    var last = null;
    function wipeAt(x, y, brush) {
      var c = toC(x, y); if (!c) return;
      if (inPane(c[0], c[1], 30) < 0) { last = null; return; }
      var r = brush / c[2];
      if (last && Math.abs(c[0] - last[0]) + Math.abs(c[1] - last[1]) < 90) {
        var d = stroke(last[0], last[1], c[0], c[1], r, .5);
        if (inPane(c[0], c[1]) > -1) wiped += d;
      } else stamp(c[0], c[1], r, .5);
      last = c; start();
      if (!hintOff && wiped > 140) { hintOff = true; if (hint) hint.classList.add('is-gone'); }
    }
    FOG = {
      el: cv,
      // nyitány: valaki belülről végighúzza a kezét az üvegen
      auto: function (delay) {
        if (reduced) return;
        autoT = setTimeout(function () {
          // az írás alatt, hogy ne törölje le a mai sort
          var p = PANES[1], q = PANES[2], y0 = p[1] + (p[3] - p[1]) * .84;
          var pts = [], N = 26;
          for (var i = 0; i <= N; i++) {
            var u = i / N;
            pts.push([p[0] + 8 + (q[2] - p[0] - 16) * u, y0 + Math.sin(u * Math.PI * 1.6) * 12 + u * 10]);
          }
          var k = 1;
          var step = function () {
            if (k > N) { autoT = null; if (hint) hint.classList.add('is-on'); return; }
            stroke(pts[k - 1][0], pts[k - 1][1], pts[k][0], pts[k][1], 15, .55); k++;
            start(); autoT = setTimeout(step, 30);
          };
          step();
        }, delay || 0);
      }
    };
    img.decode().catch(function () {}).then(function () {
      if (!img.naturalWidth) return;
      // a betöltés után, üresjáratban rajzolja meg (a nyitóképet ne késleltesse)
      var go = function () { ok = true; readPos(); buildBase(); compose(); dirty = false; start(); };
      if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 900 }); else setTimeout(go, 200);
    });
    // ha közben zár vagy nyit a kávézó, a pultos átírja
    setInterval(function () { if (ok && buildBase()) { dirty = true; compose(); dirty = false; } }, 60000);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) start(); else stop(); }).observe(heroEl);
    if (canHover) {
      heroEl.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse' || !introDone) return;
        wipeAt(e.clientX, e.clientY, 26);
        var c = toC(e.clientX, e.clientY);
        if (window.__cursor) window.__cursor.classList.toggle('is-glass', !!c && inPane(c[0], c[1], 4) > -1 && !e.target.closest('a, button'));
      }, { passive: true });
      heroEl.addEventListener('pointerleave', function () { last = null; if (window.__cursor) window.__cursor.classList.remove('is-glass'); });
    } else {
      heroEl.addEventListener('touchstart', function (e) { last = null; if (introDone) wipeAt(e.touches[0].clientX, e.touches[0].clientY, 30); }, { passive: true });
      heroEl.addEventListener('touchmove', function (e) { if (introDone) wipeAt(e.touches[0].clientX, e.touches[0].clientY, 30); }, { passive: true });
      heroEl.addEventListener('touchend', function () { last = null; }, { passive: true });
    }
    window.addEventListener('resize', readPos);
  })();

  /* ------------------------------------------------------------------ oldalváltás: lekapcsol a villany, a sötétben neonként kigyullad a cél neve, aztán felkapcsol az új lap */
  function normPath(p) { return (p || '/').replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/'; }
  var PT_WORDS = { '/etlap': ['Étlap', 'Speisekarte', 'Menu'], '/rendezvenyek': ['Emelet', 'Obergeschoss', 'Upstairs'], '/': ['Cafe Flow', 'Cafe Flow', 'Cafe Flow'] };
  var leaving = false;
  function pageGo(href) {
    if (leaving) return;
    if (reduced) { location.href = href; return; }
    leaving = true;
    var path = normPath(new URL(href, location.href).pathname), word = L(PT_WORDS[path] || PT_WORDS['/']);
    try { sessionStorage.setItem('flow-pt', '1'); sessionStorage.setItem('flow-ptw', word); sessionStorage.setItem('flow-lang-s', lang); } catch (e) {}
    html.classList.add('pt-out');
    if (lenis) lenis.stop();
    // a felirat betűnként, szabálytalanul gyullad, mint a kapun a cégér
    var box = document.createElement('div'); box.className = 'ptw'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<span class="ptw__t">' + Array.from(word).map(function (c) { return c === ' ' ? ' ' : '<span class="nl">' + esc(c) + '</span>'; }).join('') + '</span>';
    document.body.appendChild(box);
    var ls = $$('.nl', box), end = 0;
    ls.forEach(function (el, i) {
      var d = 120 + i * 28 + Math.random() * 110, t = 280 + Math.random() * 180;
      end = Math.max(end, d + t);
      if (el.animate) el.animate([
        { opacity: .13 }, { opacity: .9, offset: .14 }, { opacity: .2, offset: .3 }, { opacity: .8, offset: .45 }, { opacity: .3, offset: .6 }, { opacity: 1, offset: .75 }, { opacity: 1 }
      ], { duration: t, delay: d, easing: 'linear', fill: 'both' });
      else el.style.opacity = 1;
    });
    setTimeout(function () { location.href = href; }, Math.min(Math.max(end + 80, 560), 960));
  }
  // a cél lapja már akkor töltődjön, amikor az egér a link fölé ér
  var pre = {};
  function prefetch(u) { if (pre[u]) return; pre[u] = 1; var l = document.createElement('link'); l.rel = 'prefetch'; l.href = u; document.head.appendChild(l); }
  function ptUrl(a) {
    var u; try { u = new URL(a.href, location.href); } catch (err) { return null; }
    if (u.origin !== location.origin || !/^\/(etlap|rendezvenyek|index)?(\.html)?$/.test(u.pathname)) return null;
    if (normPath(u.pathname) === normPath(location.pathname)) return null;
    return u;
  }
  document.addEventListener('pointerover', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var u = ptUrl(a); if (u) prefetch(u.pathname);
  }, { passive: true });
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    var u = ptUrl(a); if (!u) return;
    e.preventDefault();
    nav.classList.remove('is-open');
    pageGo(u.href);
  });
  // vissza gombbal a böngésző a régi, elsötétített állapotot hozná vissza
  window.addEventListener('pageshow', function (e) { if (e.persisted) { leaving = false; html.classList.remove('pt-out', 'pt-in', 'pt-lift'); $$('.ptw').forEach(function (x) { x.remove(); }); if (lenis) lenis.start(); } });
  if (html.classList.contains('pt-in')) {
    var lift = function () {
      if (html.classList.contains('pt-lift')) return;
      html.classList.add('pt-lift');
      ptHooks.splice(0).forEach(function (f) { f(); });
      setTimeout(function () { html.classList.remove('pt-in', 'pt-lift'); }, 820);
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { requestAnimationFrame(function () { requestAnimationFrame(lift); }); });
    setTimeout(lift, 500);
  }

  /* ------------------------------------------------------------------ menüsor */
  var nav = $('#nav'), burger = $('#burger');
  if ($('#hero')) ScrollTrigger.create({ trigger: '#hero', start: 'bottom top+=90', onEnter: function () { nav.classList.add('is-solid'); }, onLeaveBack: function () { nav.classList.remove('is-solid'); } });
  else nav.classList.add('is-solid');
  burger.addEventListener('click', function () {
    var open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open);
  });
  $$('#navLinks a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href.charAt(0) !== '#') { if (normPath(new URL(a.href).pathname) === normPath(location.pathname)) { a.classList.add('is-cur'); a.setAttribute('aria-current', 'page'); } return; }
    var sec = $(href);
    if (sec) ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%', onToggle: function (st) { a.classList.toggle('is-cur', st.isActive); } });
  });
  $$('#navLinks a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }); });
  $$('.nav__lang button').forEach(function (b) { b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang'), true); }); });

  /* ------------------------------------------------------------------ puha görgetés egérrel (Lenis a GSAP órájáról hajtva, mindig fut) */
  var lenis = null;
  // Safari 60 Hz-re fogja a rAF-et, a natív görgetése viszont 120 Hz: ott a Lenis akadna, natív görgetés marad
  var isSafari = /^((?!chrome|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
  if (canHover && !reduced && window.Lenis && !isSafari) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    window.__lenis = lenis;
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || a.classList.contains('skip')) return;
      var id = a.getAttribute('href'), el = id === '#top' ? 0 : document.getElementById(id.slice(1));
      if (el === null) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: id === '#top' ? 0 : -70, immediate: true, force: true });
    });
  }

  /* ------------------------------------------------------------------ kapu: csak a neonfelirat, betűnként gyullad; görgetésre, kattintásra vagy gombra nyílik */
  (function () {
    var gate = $('#gate');
    if (!gate) return;
    if (!html.classList.contains('gate-on')) { gate.parentNode.removeChild(gate); return; }
    html.classList.add('gate-run');
    try { history.scrollRestoration = 'manual'; } catch (e) {}
    window.scrollTo(0, 0);
    if (lenis) lenis.stop();
    var cafe = $$('.gate__cafe .gl__on', gate), flow = $$('.gate__flow .gl__on', gate), all = cafe.concat(flow);
    var wall = $('.gate__wall', gate), sign = $('.gate__sign', gate), rest = [$('.gate__addr', gate), $('.gate__go', gate)];
    var opened = false, hum = 0;
    var gsvg = $('.neon--gate', gate), gneon = gsvg ? new Neon(gsvg, 'M4 40 C 110 40, 200 46, 280 38 C 330 33, 352 12, 334 6 C 314 0, 304 32, 340 42 C 400 56, 500 44, 636 40', { w: 2.2 }) : null;
    if (gneon && canHover && !reduced && gneon.bendable) gneon.bendable();
    function flick(el, at, tl) {
      // egy betű gyújtása: rövid, szabálytalan villanások, aztán áll
      var r = Math.random;
      tl.to(el, { keyframes: [{ opacity: .9, duration: .04 }, { opacity: .05, duration: .05 + r() * .05 }, { opacity: .75, duration: .03 }, { opacity: .15, duration: .06 + r() * .08 }, { opacity: 1, duration: .05 }] }, at);
    }
    gsap.set(all, { opacity: 0 }); gsap.set(wall, { opacity: 0 }); gsap.set(rest, { opacity: 0, y: 14 });
    var tl = gsap.timeline({ delay: .5 });
    cafe.forEach(function (el, i) { flick(el, .1 + i * .11 + Math.random() * .05, tl); });
    tl.to(wall, { opacity: .55, duration: .5, ease: 'power2.out' }, .25);
    flow.forEach(function (el, i) { flick(el, .95 + i * .14 + Math.random() * .05, tl); });
    tl.to(wall, { opacity: 1, duration: .8, ease: 'power2.out' }, 1.2)
      .fromTo(sign, { scale: .985 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 1.0)
      .add(function () { if (gneon) gneon.play(1.5); }, 1.55)
      .to(rest, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .12 }, 2.2)
      .add(humLoop, 2.6);
    // ritkán egy-egy betű megrezzen, mint egy igazi neoncső
    function humLoop() {
      if (opened) return;
      var el = all[Math.floor(Math.random() * all.length)];
      gsap.to(el, { keyframes: [{ opacity: .35, duration: .04 }, { opacity: 1, duration: .05 }, { opacity: .6, duration: .03 }, { opacity: 1, duration: .06 }] });
      hum = setTimeout(humLoop, 3500 + Math.random() * 4000);
    }
    // egérre a felirat finoman ellenmozog
    if (canHover) {
      var qx = gsap.quickTo(sign, 'x', { duration: 1.4, ease: 'power3.out' }), qy = gsap.quickTo(sign, 'y', { duration: 1.4, ease: 'power3.out' });
      var qw = gsap.quickTo(wall, 'x', { duration: 2, ease: 'power3.out' });
      gate.addEventListener('mousemove', function (e) { var mx = e.clientX / innerWidth - .5, my = e.clientY / innerHeight - .5; qx(-mx * 18); qy(-my * 12); qw(mx * 40); });
    }
    function open() {
      if (opened) return; opened = true; clearTimeout(hum);
      try { sessionStorage.setItem('flow-gate', '1'); } catch (e) {}
      tl.kill();
      gsap.set(all, { opacity: 1 }); if (gneon) gneon.draw(1);
      if (window.__gateOpen) window.__gateOpen();
      gsap.timeline({ onComplete: function () {
        html.classList.remove('gate-on'); if (gate.parentNode) gate.parentNode.removeChild(gate);
        if (lenis) lenis.start(); ScrollTrigger.refresh();
      } })
        .to(rest, { opacity: 0, y: -10, duration: .3, ease: 'power2.in' }, 0)
        .to(wall, { opacity: 1.0, scale: 1.25, duration: .5, ease: 'power2.out' }, 0)
        .to(sign, { y: '-=' + Math.round(innerHeight * .28), scale: .92, duration: 1.15, ease: 'expo.inOut' }, .12)
        .to(gate, { yPercent: -100, duration: 1.15, ease: 'expo.inOut' }, .12);
    }
    $('.gate__go', gate).addEventListener('click', open);
    gate.addEventListener('click', open);
    window.addEventListener('wheel', function (e) { if (e.deltaY > 4) open(); }, { passive: true });
    var y0 = null;
    gate.addEventListener('touchstart', function (e) { y0 = e.touches[0].clientY; }, { passive: true });
    gate.addEventListener('touchmove', function (e) { if (y0 !== null && y0 - e.touches[0].clientY > 24) open(); }, { passive: true });
    window.addEventListener('keydown', function (e) { if (!opened && /^(Enter| |ArrowDown|PageDown|Space|Escape)$/.test(e.key)) { if (e.key === ' ' || e.key === 'ArrowDown' || e.key === 'PageDown') e.preventDefault(); open(); } });
  })();

  /* ------------------------------------------------------------------ felfedések (lassabbak, visszafogottak) */
  var signOn = $('.sign--on');
  if (reduced) {
    gsap.set('.rv', { opacity: 1, y: 0 });
    $$('.nh').forEach(function (h) { h.classList.add('is-lit'); });
    neons.forEach(function (n) { n.draw(1); }); if (helix) helix.draw(1);
    gsap.set(signOn, { opacity: 1 });
  } else {
    ScrollTrigger.batch($$('.rv').filter(function (el) { return !(introSolo && el.closest('.intro__text')); }), { start: 'top 88%', once: true, onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1.3, ease: 'expo.out', stagger: 0.1, overwrite: true }); } });
    var ignite = function (h) {
      // mint egy igazi neoncső: szabálytalan villanások betűnként, aztán áll a fény
      if (h.classList.contains('is-in')) return;
      h.classList.add('is-in');
      var ls = $$('.nl', h), left = ls.length;
      if (!left || !ls[0].animate) { h.classList.add('is-lit'); return; }
      ls.forEach(function (el, i) {
        var r = Math.random(), a = el.animate([
          { opacity: .13 }, { opacity: .9, offset: .12 }, { opacity: .18, offset: .24 }, { opacity: .75, offset: .34 },
          { opacity: .25, offset: .5 }, { opacity: 1, offset: .62 }, { opacity: 1 }
        ], { duration: 520 + r * 380, delay: i * 38 + Math.random() * 260, easing: 'linear', fill: 'both' });
        a.onfinish = function () {
          if (--left) return;
          h.classList.add('is-lit');
          $$('.nl', h).forEach(function (x) { x.getAnimations().forEach(function (y) { y.cancel(); }); });
        };
      });
    };
    $$('.lm').forEach(function (h) {
      if (introSolo && h.closest('.intro__text')) return;
      if (h.classList.contains('nh')) {
        // lapváltás után a lap címe már ég: a sötétben kigyulladt felirat volt a gyújtás
        if (h.tagName === 'H1' && html.classList.contains('pt-in')) { h.classList.add('is-in', 'is-lit'); return; }
        ScrollTrigger.create({ trigger: h, start: 'top 86%', once: true, onEnter: function () { ignite(h); } });
        return;
      }
      ScrollTrigger.create({ trigger: h, start: 'top 90%', once: true, onEnter: function () {
        h.classList.add('is-in');
        gsap.to($$('.w > span', h), { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.08, overwrite: true });
      } });
    });
    // fotók: csak egy alig észrevehető beállás (kopi: a balról jobbra futó fény kikerült)
    $$('.rv-img').forEach(function (fig) {
      var img = $('img', fig);
      gsap.set(img, { scale: 1.06 });
      ScrollTrigger.create({ trigger: fig, start: 'top bottom+=35%', once: true, onEnter: function () { img.style.willChange = 'transform'; } });
      ScrollTrigger.create({ trigger: fig, start: 'top 84%', once: true, onEnter: function () {
        gsap.to(img, { scale: 1, duration: 2.6, ease: 'power3.out', clearProps: 'transform', onComplete: function () { img.style.willChange = ''; } });
      } });
    });
    // v18 képsávok: egérrel (széles képernyőn) a fotó lassabban halad, mint az oldal, a teteje és az alja a szomszéd szakasz
    // színében visszahúzódik, középen a szélekig ér. Érintőképernyőn nincs görgetéshez kötött mozgás, csak a beállás.
    // Kávé és tea haza: a csomagok egyszer becsúsznak a polcon (vízszintesen, az árnyékukkal együtt), nem görgetésre kötve
    var packs = $('.house__packs');
    if (packs) {
      gsap.set(packs, { x: 56, opacity: 0 });
      ScrollTrigger.create({ trigger: '.house__shelf', start: 'top 82%', once: true, onEnter: function () { gsap.to(packs, { x: 0, opacity: 1, duration: 1.6, ease: 'power3.out', clearProps: 'transform,opacity' }); } });
    }
    $$('.band').forEach(function (band) {
      var img = $('.band__img', band), cov = $$('.band__cov', band);
      if (!(canHover && innerWidth >= 1024)) {
        gsap.set(img, { scale: 1.06 });
        ScrollTrigger.create({ trigger: band, start: 'top 82%', once: true, onEnter: function () {
          gsap.to(img, { scale: 1, duration: 2.6, ease: 'power3.out', clearProps: 'transform' });
        } });
        return;
      }
      band.classList.add('is-par');
      var last = -1;
      function bandDraw(p) {
        if (Math.abs(p - last) < .0004) return; last = p;
        var e = Math.abs(2 * p - 1);
        img.style.transform = 'translate3d(0,' + ((p - .5) * 16 / 1.16).toFixed(3) + '%,0)';
        cov[0].style.transform = cov[1].style.transform = 'scaleY(' + e.toFixed(4) + ')';
      }
      bandDraw(0);
      ScrollTrigger.create({ trigger: band, start: 'top bottom', end: 'bottom top', scrub: lenis ? true : .45,
        onToggle: function (s) { var w = s.isActive ? 'transform' : ''; img.style.willChange = w; cov[0].style.willChange = w; cov[1].style.willChange = w; },
        onUpdate: function (s) { bandDraw(s.progress); } });
    });
    // bemutatkozás (egérrel, széles képernyőn): a fotó előbb egyedül, középen tűnik fel, aztán a helyére csúszik, és mellette sorban megjelenik a szöveg
    (function () {
      var sec = $('#rolunk'), ph = $('#introPh'); if (!ph) return;
      var img = $('img', ph), grid = $('.intro__grid', sec);
      var head = $('.intro__text h2', sec), ps = $$('.intro__text > p', sec);
      var played = false;
      function centerX() {
        var g = grid.getBoundingClientRect(), r = ph.getBoundingClientRect(), cur = gsap.getProperty(ph, 'x') || 0;
        return (g.left + g.width / 2) - (r.left - cur + r.width / 2);
      }
      gsap.set(ph, { opacity: 0, clipPath: 'inset(9% 11% 9% 11%)' });
      gsap.set(img, { scale: 1.12 });
      if (introSolo) gsap.set(ph, { x: centerX() });
      ScrollTrigger.addEventListener('refresh', function () { if (introSolo && !played) gsap.set(ph, { x: centerX() }); });
      var tl = null;
      ScrollTrigger.create({ trigger: ph, start: 'top 90%', once: true, onEnter: function () {
        played = true;
        img.style.willChange = 'transform';
        tl = gsap.timeline({ onComplete: function () { img.style.willChange = ''; gsap.set(ph, { clearProps: 'clipPath,x,opacity' }); gsap.set(img, { clearProps: 'transform' }); } });
        tl.to(ph, { opacity: 1, duration: .7, ease: 'power1.out' }, 0)
          .to(ph, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power3.out' }, 0)
          .to(img, { scale: 1, duration: 2.6, ease: 'power2.out' }, 0);
        if (!introSolo) return;
        // kopi: a kép korábban induljon oldalra, a csúszás tempója marad
        tl.to(ph, { x: 0, duration: 1.7, ease: 'power3.inOut' }, .5)
          .add(function () { head.classList.add('is-in'); }, 1.05)
          .to($$('.w > span', head), { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: .08 }, 1.05)
          .to(ps, { opacity: 1, y: 0, duration: 1.3, ease: 'expo.out', stagger: .12 }, 1.3);
      } });
      // aki gyorsan görget, az se lépjen át a szövegen: ha a szöveg már a képernyő felső harmadánál jár, a hátralévő rész gyorsabban lefut
      if (introSolo) ScrollTrigger.create({ trigger: head, start: 'top 34%', once: true, onEnter: function () { if (tl && tl.progress() < 1) tl.timeScale(2.2); } });
    })();
    neons.slice(1).forEach(function (n) {
      ScrollTrigger.create({ trigger: n.svg, start: 'top 84%', once: true, onEnter: function () { n.play(2.4); } });
    });
    if (helix) {
      if (canHover) {
        ScrollTrigger.create({ trigger: '.up__grid', start: 'top 75%', end: 'bottom 60%', scrub: 0.6,
          onToggle: function (s) { helixSvg.classList.toggle('is-drawing', s.isActive); },
          onUpdate: function (s) { helix.draw(s.progress); } });
      } else {
        ScrollTrigger.create({ trigger: helixSvg, start: 'top 84%', once: true, onEnter: function () { helix.play(2.8); } });
      }
    }
    // lábléc: ahogy kicsúszik az utolsó rész alól, a Cafe FLOW betűnként kigyullad, ugyanúgy, mint belépéskor a kapun
    var signLs = $$('b', signOn), signCafe = $$('i b', signOn), signFlow = signLs.filter(function (b) { return signCafe.indexOf(b) < 0; });
    gsap.set(signOn, { opacity: 1 }); gsap.set(signLs, { opacity: 0 });
    var fFlick = function (el, at, tl) {
      var r = Math.random;
      tl.to(el, { keyframes: [{ opacity: .9, duration: .04 }, { opacity: .05, duration: .05 + r() * .05 }, { opacity: .75, duration: .03 }, { opacity: .15, duration: .06 + r() * .08 }, { opacity: 1, duration: .05 }] }, at);
    };
    ScrollTrigger.create({ trigger: 'main', start: 'bottom 64%', once: true, onEnter: function () {
      var tl = gsap.timeline();
      signCafe.forEach(function (el, i) { fFlick(el, .1 + i * .11 + Math.random() * .05, tl); });
      signFlow.forEach(function (el, i) { fFlick(el, .8 + i * .14 + Math.random() * .05, tl); });
    } });
    if (canHover && $('#hero')) {
      gsap.to('.hero__stack', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero__text', { y: -60, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'center center', end: 'bottom top', scrub: true } });
    }
    if (canHover && $('.up__b')) {
      gsap.fromTo('.up__b', { y: 70 }, { y: -30, ease: 'none', scrollTrigger: { trigger: '.up__b', start: 'top bottom', end: 'bottom top', scrub: true } });
    }
  }

  /* ------------------------------------------------------------------ körbenézés: egérrel csigalépcső. A képek egy henger palástjára hajlanak (függőleges csíkokból), egyforma réssel,
     és minden kép egy pillanatra megáll szemből, mielőtt a következő lépcsőfokra fordulunk. Máshol egymás alatti képek. */
  (function () {
  var tour = $('#korbe'), spin = $('#tourSpin'), tourNow = $('#tourNow');
  if (!spin) return;
  var tItems = $$('.tour__item', spin);
  var T3 = { on: false, p: -1, cur: -1, R: 0, sl: [], th: [], ys: [], near: false };
  var drum = document.createElement('div'); drum.className = 'tour__drum'; drum.setAttribute('aria-hidden', 'true'); spin.appendChild(drum);
  function tourWant() { return canHover && !reduced && innerWidth >= 1024; }
  function pickSrc(img, need) {
    var best = null, top = null;
    (img.getAttribute('srcset') || '').split(',').forEach(function (s) {
      var m = s.trim().split(/\s+/), w = parseInt(m[1], 10); if (!m[0] || !w) return;
      if (!top || w > top.w) top = { u: m[0], w: w };
      if (w >= need && (!best || w < best.w)) best = { u: m[0], w: w };
    });
    return (best || top || { u: img.getAttribute('src') }).u;
  }
  // a csíkok háttérképét csak előre dekódolva kapcsoljuk be, hogy görgetés közben ne a raszterezés dekódoljon (első betöltéskor akadt)
  function tourPaint() {
    if (!T3.near) return;
    var urls = {}; T3.sl.forEach(function (s) { if (!s.bg) urls[s.u] = 1; });
    Object.keys(urls).forEach(function (u) {
      var im = new Image(); im.decoding = 'async'; im.src = u; (T3.keep = T3.keep || []).push(im);
      var go = function () { T3.sl.forEach(function (s) { if (!s.bg && s.u === u) { s.bg = 1; s.el.style.backgroundImage = 'url("' + u + '")'; } }); };
      (im.decode ? im.decode() : Promise.resolve()).then(go, go);
    });
  }
  function tourLayout() {
    T3.on = tourWant();
    html.classList.toggle('tour-3d', T3.on);
    drum.textContent = ''; T3.sl = [];
    if (!T3.on) { tour.style.removeProperty('--tour-h'); gsap.set(spin, { clearProps: 'transform' }); return; }
    // egyforma magas képek, a szélességük a saját arányukból; a rés ívhosszban mindenhol ugyanannyi
    var h = Math.min(innerHeight * .56, innerWidth * .33), R = Math.min(innerWidth * .4, h * 1.4), gap = 24 / R, dpr = Math.min(2, devicePixelRatio || 1);
    var rise = innerHeight * .2 / (Math.PI / 3);
    T3.R = R; T3.th = []; T3.ys = [];
    tour.style.setProperty('--tour-h', Math.round(innerHeight * (1 + (tItems.length - 1) * .62 + .3)) + 'px');
    var ang = 0, prev = 0, frag = document.createDocumentFragment();
    tItems.forEach(function (it, i) {
      var img = $('img', it), w = h * (+img.getAttribute('width')) / (+img.getAttribute('height')), half = w / R / 2;
      if (i) ang += prev + gap + half; prev = half;
      var y = -ang * rise; T3.th.push(ang); T3.ys.push(y);
      var k = Math.max(4, Math.ceil(half * 2 / (4.5 * Math.PI / 180))), d = half * 2 / k, sw = 2 * R * Math.tan(d / 2), u = pickSrc(img, w * dpr);
      for (var j = 0; j < k; j++) {
        var a = ang - half + d * (j + .5), el = document.createElement('span');
        el.className = 'tour__sl';
        el.style.cssText = 'width:' + (sw + 1).toFixed(2) + 'px;height:' + h.toFixed(1) + 'px;margin:' + (-h / 2).toFixed(1) + 'px 0 0 ' + (-(sw + 1) / 2).toFixed(2) + 'px;' +
          'background-size:' + (k * sw).toFixed(1) + 'px ' + h.toFixed(1) + 'px;background-position:' + (-j * sw).toFixed(2) + 'px 0;' +
          'transform:translateY(' + y.toFixed(1) + 'px) rotateY(' + (a * 180 / Math.PI).toFixed(3) + 'deg) translateZ(' + R.toFixed(1) + 'px)';
        frag.appendChild(el);
        T3.sl.push({ el: el, a: a, u: u, bg: 0, o: '', m: '' });
      }
    });
    drum.appendChild(frag);
    tourPaint();
    T3.p = -1; tourDraw(T3.last || 0);
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { if (es[0].isIntersecting) { T3.near = true; tourPaint(); } }, { rootMargin: '150% 0px' }).observe(tour);
  else T3.near = true;
  function tourCap(i) {
    if (i === T3.cur) return;
    var first = T3.cur < 0; T3.cur = i;
    var txt = $('figcaption', tItems[i]).textContent;
    if (first || reduced) { tourNow.textContent = txt; return; }
    gsap.to(tourNow, { opacity: 0, y: -6, duration: .22, ease: 'power1.in', overwrite: true, onComplete: function () {
      tourNow.textContent = txt; gsap.fromTo(tourNow, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .5, ease: 'power2.out' });
    } });
  }
  // lépcsőfok: két kép között gyorsabb, szemből lassul, majdnem megáll (a meredekség a képeknél 0,1)
  function stepEase(t) { return t - .9 * Math.sin(2 * Math.PI * t) / (2 * Math.PI); }
  function tourDraw(prog) {
    T3.last = prog;
    if (!T3.on) return;
    var n = tItems.length - 1, raw = Math.max(0, Math.min(1, prog * 1.12 - .06)) * n;
    var i0 = Math.min(n - 1, Math.floor(raw)), f = stepEase(raw - i0);
    var th = T3.th[i0] + (T3.th[i0 + 1] - T3.th[i0]) * f, y = T3.ys[i0] + (T3.ys[i0 + 1] - T3.ys[i0]) * f;
    if (Math.abs(th - T3.p) < .00002) return; T3.p = th;
    spin.style.transform = 'translateZ(' + (-T3.R).toFixed(1) + 'px) translateY(' + (-y).toFixed(1) + 'px) rotateY(' + (-th * 180 / Math.PI).toFixed(3) + 'deg)';
    // fény szemből: a henger oldalán a csíkok sötétebbek, a perem előtt elhalványulnak (nem látszik élére fordult kép)
    T3.sl.forEach(function (s) {
      var dd = Math.abs(s.a - th) * 180 / Math.PI, o = Math.max(0, Math.min(1, (88 - dd) / 24)).toFixed(3), m = Math.min(.82, (1 - Math.cos(Math.min(dd, 90) * Math.PI / 180)) * 1.25).toFixed(3);
      if (o !== s.o) { s.o = o; s.el.style.opacity = o; s.el.style.visibility = o === '0.000' ? 'hidden' : ''; }
      if (m !== s.m) { s.m = m; s.el.style.setProperty('--dim', m); }
    });
    tourCap(f < .5 ? i0 : i0 + 1);
  }
  tourLayout();
  if (!T3.on) tourCap(0);
  ScrollTrigger.addEventListener('refreshInit', tourLayout);
  ScrollTrigger.create({ trigger: tour, start: 'top top', end: 'bottom bottom', scrub: lenis ? true : .45, onUpdate: function (s) { tourDraw(s.progress); } });
  window.__tourDraw = tourDraw;
  })();

  /* ------------------------------------------------------------------ vélemények: „Következő vélemény”; a régi idézet betűi gőzként felszállnak, az új leülepszik */
  (function () {
    var qs = $$('.rq__q'), btn = $('#rqNext'), cur = 0, busy = false;
    if (!btn || qs.length < 2) return;
    var QM = { hu: ['„', '”'], de: ['„', '“'], en: ['“', '”'] };
    function split(q) {
      if (q.__lang === lang && q.__txt === q.textContent) return;
      var raw = q.textContent.trim().replace(/^[„“"]|[”“"]$/g, ''), m = QM[lang] || QM.hu;
      var words = (m[0] + raw + m[1]).split(/ +/);
      q.innerHTML = words.map(function (w) { return '<span class="sw">' + Array.from(w).map(function (c) { return '<span class="sl">' + esc(c) + '</span>'; }).join('') + '</span>'; }).join(' ');
      q.__txt = q.textContent; q.__lang = lang;
    }
    window.__revSplit = function () { qs.forEach(split); };
    window.__revSplit();
    btn.addEventListener('click', function () {
      if (busy) return;
      var a = qs[cur], b = qs[(cur + 1) % qs.length];
      cur = (cur + 1) % qs.length;
      if (reduced) { a.classList.add('is-off'); a.setAttribute('aria-hidden', 'true'); b.classList.remove('is-off'); b.removeAttribute('aria-hidden'); return; }
      busy = true;
      var la = $$('.sl', a), lb = $$('.sl', b);
      var tl = gsap.timeline({ onComplete: function () { busy = false; gsap.set(la.concat(lb), { clearProps: 'all' }); } });
      var n = la.length;
      tl.to(la, { duration: 1.3, ease: 'sine.out',
        y: function () { return -34 - Math.random() * 34; },
        x: function () { return (Math.random() - .5) * 10; },
        rotation: function () { return (Math.random() - .5) * 8; },
        scale: 1.12,
        delay: function (i) { return i / n * .45 + Math.random() * .15; } }, 0)
        .to(la, { opacity: 0, duration: .95, ease: 'power1.in', delay: function (i) { return i / n * .45 + Math.random() * .15; } }, 0)
        .add(function () { a.classList.add('is-off'); a.setAttribute('aria-hidden', 'true'); b.classList.remove('is-off'); b.removeAttribute('aria-hidden'); }, 1.15)
        .fromTo(lb, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .9, ease: 'power2.out', stagger: { each: .006 } }, 1.15);
    });
  })();

  /* ------------------------------------------------------------------ lábléc: rejtett kapcsoló, a neonfelirat kattintásra kialszik, majd újra felgyullad */
  (function () {
    var sign = $('.foot__sign'), on = $('.sign--on'), busy = false;
    if (!sign || !on || reduced) return;
    sign.addEventListener('click', function () {
      if (busy) return; busy = true;
      gsap.timeline({ onComplete: function () { busy = false; } })
        .to(on, { keyframes: [{ opacity: .35, duration: .05 }, { opacity: .9, duration: .06 }, { opacity: .12, duration: .07 }, { opacity: 0, duration: .2 }] })
        .to(on, { keyframes: [{ opacity: .7, duration: .05 }, { opacity: .08, duration: .09 }, { opacity: .95, duration: .04 }, { opacity: .25, duration: .12 }, { opacity: 1, duration: .06 }, { opacity: .6, duration: .05, delay: .25 }, { opacity: 1, duration: .08 }] }, '+=1.2');
    });
  })();

  /* ------------------------------------------------------------------ banántövek a két alsó sarokban: ha az egér hozzájuk ér, a szár körül meglendülnek (rugó), görgetésre kicsit lemaradnak */
  (function () {
    var box = $('.bls'); if (!box) return;
    var L = $$('.bl', box).map(function (el) {
      // a levél tengelye = forgatás + a kép saját dőlése (--ax: a banan2 csúcsa kb. 25 fokkal oldalra áll)
      return { el: el, m: $('.bl__m', el), r: parseFloat(el.style.getPropertyValue('--r')) + (parseFloat(el.style.getPropertyValue('--ax')) || 0), a: 0, v: 0, last: '' };
    });
    var on = false, run = false;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { on = es[0].isIntersecting; box.classList.toggle('is-on', on); }, { rootMargin: '200px 0px' }).observe(box);
    else box.classList.add('is-on');
    if (reduced || !canHover) return;
    function tick() {
      var dr = Math.min(3, gsap.ticker.deltaRatio()), moving = false;
      L.forEach(function (o) {
        if (o.a === 0 && o.v === 0) return;
        o.v += -o.a * .035 * dr; o.v *= Math.pow(.92, dr); o.a += o.v * dr;
        o.a = Math.max(-16, Math.min(16, o.a));
        if (Math.abs(o.a) < .02 && Math.abs(o.v) < .02) o.a = o.v = 0; else moving = true;
        var t = 'rotate(' + o.a.toFixed(2) + 'deg)'; if (t !== o.last) { o.last = t; o.m.style.transform = t; }
      });
      if (!moving) { run = false; gsap.ticker.remove(tick); }
    }
    function kick() { if (!run) { run = true; gsap.ticker.add(tick); } }
    var px = -1e4, py = -1e4;
    document.addEventListener('pointermove', function (e) {
      if (!on || (e.pointerType && e.pointerType !== 'mouse')) { px = -1e4; return; }
      var x = e.clientX, y = e.clientY, dx = x - px, dy = y - py, first = px < -1e3; px = x; py = y; if (first) return;
      dx = Math.max(-60, Math.min(60, dx)); dy = Math.max(-60, Math.min(60, dy));
      var hit = false;
      L.forEach(function (o) {
        var img = $('img', o.el);
        // a szár töve a képernyőn = a levél left/top pontja a dobozban
        var b = o.el.offsetParent.getBoundingClientRect(), P = [b.left + o.el.offsetLeft, b.top + o.el.offsetTop], len = img.offsetHeight * .95;
        var ra = (o.r + o.a) * Math.PI / 180, ux = Math.sin(ra), uy = -Math.cos(ra);
        var qx = x - P[0], qy = y - P[1], t = Math.max(0, Math.min(len, qx * ux + qy * uy));
        var nx = qx - ux * t, ny = qy - uy * t, d = Math.sqrt(nx * nx + ny * ny), R = img.offsetWidth * .32 + 16;
        if (d > R) return;
        var f = (1 - d / R) * (.25 + .75 * t / len), push = dx * Math.cos(ra) + dy * Math.sin(ra);
        o.v += push * f * .09; hit = true;
      });
      if (hit) kick();
    }, { passive: true });
    if (lenis) lenis.on('scroll', function (l) {
      if (!on) return; var vel = Math.max(-30, Math.min(30, l.velocity || 0)); if (Math.abs(vel) < .8) return;
      L.forEach(function (o, i) { o.v += Math.sin(o.r * Math.PI / 180) * vel * (.006 + i * .002); }); kick();
    });
  })();

  /* ------------------------------------------------------------------ kurzor: kis pont, linkek fölött vékony kör, fotón nagyobb pont (csak egérrel) */
  if (canHover) {
    var cur = document.createElement('div');
    cur.className = 'cursor'; cur.setAttribute('aria-hidden', 'true'); window.__cursor = cur;
    document.body.appendChild(cur);
    // kis lámpa: halvány kék fény követi az egeret a sötét részeken, kicsit lomhábban, mint a kurzor
    var lamp = document.createElement('div'); lamp.className = 'lamp'; lamp.setAttribute('aria-hidden', 'true'); document.body.appendChild(lamp);
    var gx = -400, gy = -400;
    var tx = -100, ty = -100, cx = -100, cy = -100, craf = 0, seen = false;
    var k = reduced ? 1 : 0.2;
    var cloop = function () {
      cx += (tx - cx) * k; cy += (ty - cy) * k;
      cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      gx += (tx - gx) * (reduced ? 1 : .085); gy += (ty - gy) * (reduced ? 1 : .085);
      lamp.style.transform = 'translate3d(' + gx.toFixed(1) + 'px,' + gy.toFixed(1) + 'px,0)';
      craf = (Math.abs(tx - cx) + Math.abs(ty - cy) + Math.abs(tx - gx) + Math.abs(ty - gy) > 0.15) ? requestAnimationFrame(cloop) : 0;
    };
    var kick = function () { if (!craf) craf = requestAnimationFrame(cloop); };
    document.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!seen) { seen = true; cx = tx; cy = ty; gx = tx; gy = ty; html.classList.add('has-cursor'); cur.classList.add('is-on'); lamp.classList.add('is-on'); }
      kick();
    }, { passive: true });
    document.addEventListener('mouseover', function (e) {
      var el = e.target; if (!el.closest) return;
      var link = !!el.closest('a, button, [role="tab"], [role="radio"], label');
      var photo = !link && !!el.closest('.tour__ph, .tour__sl, .ph, .intro__ph, .menu__photo, .coffee__photo');
      var light = !!el.closest('[data-cur="light"]');
      cur.classList.toggle('is-link', link); cur.classList.toggle('is-photo', photo);
      cur.classList.toggle('is-light', light); lamp.classList.toggle('is-light', light);
    });
    document.documentElement.addEventListener('mouseleave', function () { cur.classList.remove('is-on'); lamp.classList.remove('is-on'); });
    document.documentElement.addEventListener('mouseenter', function () { if (seen) { cur.classList.add('is-on'); lamp.classList.add('is-on'); } });
  }

  /* ------------------------------------------------------------------ étlap oldal: görgetéskor a tartalomjegyzék és a fotó követi a részt; érkező hivatkozásnál a sorra ugrik */
  (function () {
    if (!epList) return;
    var secs = $$('.ec', epList);
    secs.forEach(function (sec, i) {
      // a fejléc (és telefonon a tartalomjegyzék) alatti sávhoz mérve, a következő rész elejéig: a rövid részek és a rések is sorra kerülnek
      var nx = secs[i + 1];
      ScrollTrigger.create({ trigger: sec, start: 'top 160px', endTrigger: nx || sec, end: nx ? 'top 160px' : 'bottom 160px', onToggle: function (st) { if (st.isActive) setCur(i); } });
    });
    setCur(0, true);
    var h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
    if (!h) return;
    requestAnimationFrame(function () {
      ScrollTrigger.refresh();
      var el = document.getElementById(h); if (!el) return;
      if (/^m-/.test(h)) { flashRow(el, true); return; }
      var y = el.getBoundingClientRect().top + scrollY - (innerWidth < 1024 ? 132 : 96);
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
    });
  })();

  /* ------------------------------------------------------------------ rendezvény oldal: az ajánlatkérő a levelezőprogramban nyit meg egy kitöltött levelet (az oldal semmit nem tárol, nem küld) */
  (function () {
    var f = $('#ask'); if (!f) return;
    var loc = { hu: 'hu-HU', de: 'de-DE', en: 'en-GB' };
    function fmtDate(v) {
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v); if (!m) return v;
      try { return new Intl.DateTimeFormat(loc[lang], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]))); } catch (e) { return v; }
    }
    // a dátum ne lehessen múltbeli
    var d = new Date(), iso = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    if (f.elements.date) f.elements.date.min = iso;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (n) { return f.elements[n] ? String(f.elements[n].value || '').trim() : ''; };
      var lines = [t('ask.hello'), '', t('ask.body'), ''];
      [['occ', 'ask.occ'], ['date', 'ask.date'], ['n', 'ask.n'], ['name', 'ask.name']].forEach(function (x) {
        var val = v(x[0]); if (val) lines.push(t(x[1]) + ': ' + (x[0] === 'date' ? fmtDate(val) : val));
      });
      if (v('msg')) lines.push('', v('msg'));
      var subj = t('up.subject') + (v('date') ? ', ' + fmtDate(v('date')) : '');
      location.href = 'mailto:cafeflowsopron@gmail.com?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  })();

  /* ------------------------------------------------------------------ függöny-lábléc: csak egérrel, és ha a lábléc kisebb a képernyőnél */
  var foot = $('#foot');
  function curtain() { html.classList.toggle('is-curtain', !!foot && canHover && foot.offsetHeight < innerHeight - 40); }
  curtain();
  ScrollTrigger.addEventListener('refreshInit', curtain);

  // csak valódi méretváltásnál mérünk újra (a telefon címsora is küld resize-t)
  var lastW = innerWidth, lastH = innerHeight;
  ScrollTrigger.config({ ignoreMobileResize: true });
  window.addEventListener('resize', function () {
    if (innerWidth !== lastW || Math.abs(innerHeight - lastH) > 160) { lastW = innerWidth; lastH = innerHeight; ScrollTrigger.refresh(); }
  });
  ScrollTrigger.refresh();
  window.__flowReady = true;
})();

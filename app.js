/* ==========================================================================
   MIAVERO™ — Official Website Interactivity (bymiavero.com)
   Supports both tabs:
     - index.html (data-page="home"): Brand Home + Workshop Teasers
     - titulky.html (data-page="subtitles"): MIAVERO™ Subtitles + Live Demo
   ========================================================================== */

(function () {
  "use strict";

  const PAGE = document.documentElement.getAttribute("data-page") || "home";

  const I18N = {
    cs: {
      homePageTitle: "MIAVERO™ — Vytvořeno s láskou a slabostí pro detaily | bymiavero.com",
      homePageDesc: "MIAVERO™ — nezávislá česká softwarová dílna. Aplikace, prohlížečová rozšíření, jazykové a překladové nástroje vytvořené s láskou a slabostí pro detaily.",
      subPageTitle: "MIAVERO™ Titulky — White-label titulky v jakémkoli jazyce pro Patreon a tvůrce | bymiavero.com",
      subPageDesc: "MIAVERO™ Titulky — vlastní white-label rozšíření prohlížeče pro titulky (.srt / .vtt) na Patreonu, Herohero, Forendors i vlastních webech. V jakémkoli jazyce pro jakýkoli jazyk.",

      "header.homeSub": "Softwarová dílna",
      "header.sub": "Titulky pro tvůrce",
      "nav.home": "O MIAVERO™",
      "nav.subtitles": "Titulky",
      "nav.badgeLive": "Produkt",
      "nav.workshop": "Z dílny",
      "nav.demo": "Živá ukázka",
      "nav.packages": "Balíčky",
      "nav.contact": "Kontakt",
      "nav.cta": "Poptat verzi",
      "nav.ctaSubtitles": "MIAVERO™ Titulky",

      /* Home Page */
      "home.eyebrow": "MIAVERO™ · Nezávislá softwarová dílna",
      "home.title": "Software tvořený ze zvědavosti — <span class=\"accent-serif\">s láskou a slabostí pro detaily</span>",
      "home.lead": "MIAVERO™ (Mia + vero = pravdivý, čistý, ryzí) je moje osobní dílna, kde vznikají užitečné aplikace, prohlížečová rozšíření a jazykové nástroje. Bez zbytečného balastu, se stoprocentním respektem k soukromí a radostí z každého malého detailu.",
      "home.ctaPrimary": "Prozkoumat MIAVERO™ Titulky",
      "home.ctaSecondary": "Kdo za tím stojí",
      "home.meta1": "Důraz na soukromí",
      "home.meta2": "Pro jakýkoli jazyk",
      "home.meta3": "Postupně rostoucí ekosystém",
      "home.atelierSub": "Co vzniká v naší dílně",
      "home.atelierQuote": "„Vytvořeno s láskou a slabostí pro detaily.“",
      "home.item1Title": "MIAVERO™ Titulky",
      "home.item1Sub": "White-label titulky na Patreon & web v jakémkoli jazyce",
      "home.item2Title": "Živé překlady",
      "home.item2Sub": "Překlad zpráv i hovorů s důrazem na přirozený význam",
      "home.item3Title": "Jazykové & studijní aplikace",
      "home.item3Sub": "Učení, výslovnost a studijní pomůcky i bez internetu",
      "home.statusLive": "Dostupné →",
      "home.statusSoon": "Připravujeme",

      "pillars.kicker": "Čemu se MIAVERO™ věnuje",
      "pillars.title": "Tři oblasti, které nás baví posouvat dál",
      "pillars.desc": "Spojujeme moderní technologie a AI s obyčejnou lidskou srozumitelností — tak, aby aplikace pomáhaly každému bez složitého nastavování.",
      "pillars.p1Title": "Aplikace & rozšíření prohlížeče",
      "pillars.p1Desc": "Lehké a spolehlivé desktopové, mobilní i prohlížečové nástroje, které řeší reálné každodenní potřeby bez zbytečných reklam a sledování.",
      "pillars.p2Title": "Jazyky, překlady & vzdělávání",
      "pillars.p2Desc": "Od vícejazyčných titulků přes chytré překladače až po studijní a jazykové aplikace — boříme jazykové bariéry v jakémkoli jazyce.",
      "pillars.p3Title": "Řešení na míru & white-label",
      "pillars.p3Desc": "Umíme nástroj obléknout do vaší vlastní značky, domény i libovolného jazyka — s čistým designem a jednoduchým průvodcem pro uživatele.",

      "founder.kicker": "Kdo za MIAVERO™ stojí",
      "founder.title": "Žádná korporace. Jen nadšený blázen, co rád zkouší nové věci.",
      "founder.quote": "„Jsem jen pouhý blázen, který se pořád učí, zkouší nové věci a tvoří software hlavně proto, že ho to upřímně baví.“",
      "founder.p1": "Za značkou MIAVERO™ nestojí velké oddělení ani neosobní korporát — stojím za ní já, Mia. Vývoj aplikací, rozšíření a chytrých pomocníků je můj velký koníček a místo, kde si můžu hrát s nápady a zjišťovat, co všechno dnešní technologie dokážou.",
      "founder.p2": "Většina věcí tady vznikla jednoduše proto, že jsem sama (nebo někdo v mém okolí) narazila na drobnost, která nefungovala podle představ — a řekla si: „A co kdybych si to zkusila udělat po svém, čistě a pořádně?“ Proto na každém produktu najdete podpis „Vytvořeno s láskou a slabostí pro detaily“.",
      "founder.v1Title": "Zvědavost & neustálé učení",
      "founder.v1Desc": "Každý projekt je pro mě nová výzva, na které se učím nové postupy a posouvám vlastní hranice.",
      "founder.v2Title": "Čistota & respekt k soukromí",
      "founder.v2Desc": "Tvořím nástroje tak, jak je chci sama používat — lokálně, rychle, bez zbytečného sbírání dat.",
      "founder.v3Title": "Osobní přístup bez přetvářky",
      "founder.v3Desc": "Když napíšete na miavero@bymiavero.com, píšete přímo mně — ne automatickému robotovi.",

      "workshop.kicker": "Aktuálně z dílny MIAVERO™",
      "workshop.title": "První hotový produkt — a co chystáme dál",
      "workshop.desc": "Začínáme s prohlížečovým rozšířením pro tvůrce na Patreonu a postupně budeme na tento web přidávat další nástroje z našeho vývoje.",
      "workshop.featBadge": "Hotový produkt · K dispozici",
      "workshop.featTitle": "MIAVERO™ Titulky pro Patreon a tvůrce",
      "workshop.featDesc": "Vlastní white-label rozšíření pro Chrome, Edge i Brave, se kterým si vaši fanoušci pustí titulky (.srt / .vtt) jedním přetažením na video. Celý program i titulky můžeme připravit v jakémkoli jazyce pro jakýkoli jazyk — vůbec nejsme omezeni jen na angličtinu či češtinu.",
      "workshop.anyLangChip": "+ jakýkoli jazyk na světě",
      "workshop.featCta": "Otevřít záložku Titulky & živou ukázku",
      "workshop.previewSub": "Ukázka panelu na videu",
      "workshop.tryLink": "Vyzkoušet živě →",
      "workshop.u1Title": "Živé překlady",
      "workshop.u1Desc": "Nástroje pro rychlý překlad zpráv i živých hovorů v reálném čase s kontrolou přirozeného tónu a zpětným překladem.",
      "workshop.u2Title": "Jazykové učení",
      "workshop.u2Desc": "Mobilní a studijní aplikace pro procvičování mluvení, výslovnosti a slovíček — přehledně a klidně i 100 % offline.",
      "workshop.u3Title": "Soukromé & chytré nástroje",
      "workshop.u3Desc": "Další experimenty z dílny MIAVERO™ — šifrované aplikace a osobní pomocníci navržení bez cloudového šmírování.",

      "homeContact.kicker": "Napište mi",
      "homeContact.title": "Máte nápad, otázku nebo zájem o spolupráci?",
      "homeContact.desc": "Ať už vás zaujaly MIAVERO™ Titulky, nebo máte vlastní nápad na nástroj na míru, ozvěte se — odpovídám osobně.",
      "homeContact.directDesc": "Napište česky nebo anglicky přímo na e-mail. Ráda se ozvu zpět a probereme, co by vám mohlo pomoct.",
      "homeContact.subHint": "Hledáte podrobnosti, živou ukázku a poptávku přímo k titulkům? Přepněte se do záložky MIAVERO™ Titulky.",
      "homeContact.subBtn": "Přejít na záložku Titulky →",
      "homeForm.topic": "Téma zprávy",
      "homeForm.t1": "MIAVERO™ Titulky pro tvůrce",
      "homeForm.t2": "Nápad / vývoj aplikace na míru",
      "homeForm.t3": "Dotaz k připravovaným projektům",
      "homeForm.t4": "Jen pozdravit / obecný dotaz",
      "homeForm.msgPh": "Napište, s čím vám můžu pomoct...",
      "homeForm.submit": "Odeslat zprávu",
      "homeForm.copyBtn": "Zkopírovat text zprávy",
      "homeForm.mailSubject": "Zpráva z webu MIAVERO™ — ",

      /* Subtitles Page */
      "hero.eyebrow": "MIAVERO™ Subtitles · Jakýkoli jazyk na světě",
      "hero.title": "Titulky pro vaše videa na Patreonu — <span class=\"accent-serif\">v jakémkoli jazyce</span>",
      "hero.lead": "Vlastní prohlížečové rozšíření pro Chrome, Edge i Brave, díky kterému si vaši fanoušci na Patreonu, Herohero nebo vašem webu pustí titulky (.srt / .vtt) jedním přetažením. Celý program i návod umíme připravit v jakémkoli jazyce pro jakýkoli jazyk — bez omezení jen na angličtinu či češtinu.",
      "hero.ctaPrimary": "Vyzkoušet živou ukázku",
      "hero.ctaSecondary": "Poptat vlastní verzi",
      "hero.meta1": "100 % lokální & soukromé",
      "hero.meta2": "Jakýkoli jazyk rozhraní i titulků",
      "hero.meta3": "Chrome · Edge · Brave",
      "hero.cardTitle": "MIAVERO™ Titulky",
      "hero.cardSub": "White-label edice pro tvůrce",
      "hero.cardEpisode": "Patreon · Epizoda 01",
      "hero.cardCaption": "„Každý skvělý příběh si zaslouží, aby mu rozuměli diváci v každém jazyce.“",
      "hero.cardCapsule": "CC · ZAP · 0.0 s",
      "hero.cardDrag": "Přetahovatelný panel + zkratky",
      "hero.stat1Title": "Jakýkoli jazyk",
      "hero.stat1Desc": "Rozhraní, návod i titulky v libovolném jazyce",
      "hero.stat2Title": "Celá série",
      "hero.stat2Desc": "Hromadné nahrání .srt / .vtt stop najednou",
      "hero.stat3Title": "Vlastní značka",
      "hero.stat3Desc": "Název, barvy i průvodce instalací na míru",

      "demo.kicker": "Interaktivní náhled",
      "demo.title": "Vyzkoušejte si MIAVERO™ Titulky přímo tady",
      "demo.desc": "Přepište název na svůj Patreon profil, přetáhněte panel po videu, přepněte libovolnou jazykovou stopu nebo upravte vzhled titulků. Přesně takto bude rozšíření vypadat u vašich fanoušků.",
      "demo.tabPlayer": "1. Panel na videu",
      "demo.tabPopup": "2. Popup v prohlížeči",
      "demo.btnCollapse": "Sbalit / rozbalit panel",
      "demo.btnReset": "Vrátit panel do rohu",
      "demo.rebrandLabel": "Vyzkoušejte vlastní název tvůrce:",
      "demo.stageHint": "Klikněte na ▶ pro živé titulky · Chyťte hlavičku panelu (⋮⋮) a přetáhněte ho kamkoli",

      "dock.tabSubs": "Titulky",
      "dock.tabStyle": "Vzhled & čas",
      "dock.trackLabel": "Vybraná stopa titulků",
      "dock.uploadBtn": "+ Přidat stopu nebo celou sérii",
      "dock.pool": "Knihovna série: 12 souborů",
      "dock.offsetLabel": "Posun časování",
      "dock.sizeLabel": "Velikost písma",
      "dock.posLabel": "Výška na obraze",
      "dock.bgLabel": "Styl pozadí",
      "dock.bgCinema": "Kino",
      "dock.bgFrosted": "Sklo",
      "dock.bgOutline": "Obrys",
      "dock.colorLabel": "Barva textu",
      "dock.colorWhite": "Bílá",
      "dock.colorGold": "Zlatá",
      "dock.colorAmber": "Jantar",
      "dock.hint": "Přetáhněte .srt / .vtt na video · C zap/vyp · [ ] časování",
      "dock.onBtn": "● Titulky ZAPNUTY",
      "dock.offBtn": "○ Titulky VYPNUTY",
      "dock.capsuleOn": "CC · ZAP",
      "dock.capsuleOff": "CC · VYP",
      "dock.statusActive": "Aktivní: ",
      "dock.statusPaused": "Titulky pozastaveny (zkratka C)",
      "dock.statusUpload": "Ukázka: v ostré verzi se zde otevře výběr .srt / .vtt souborů v libovolném jazyce",

      "popup.cardHeading": "Popup okno v horní liště prohlížeče",
      "popup.btnOpenOverlay": "Otevřít panel na videu",
      "popup.openClient": "Otevřít ",
      "popup.trackPrefix": "Aktivní stopa: ",
      "popup.shortcuts": "Zkratky na videu: <b style=\"color:#eed7a4;\">C</b> zapne/vypne titulky, <b style=\"color:#eed7a4;\">[</b> / <b style=\"color:#eed7a4;\">]</b> posouvá časování.",
      "popup.notesHeading": "Co vaši fanoušci ocení hned první minutu",
      "popup.note1Title": "Přímý odkaz na váš profil",
      "popup.note1Desc": "Jedním klikem z lišty prohlížeče otevřou váš Patreon, Herohero nebo vlastní členský web.",
      "popup.note2Title": "Sbalitelná kapsle neruší obraz",
      "popup.note2Desc": "Panel se jediným klikem zmenší do jemné pilulky „CC · ZAP“, kterou lze přesunout do libovolného rohu.",
      "popup.note3Title": "Vizuální průvodce instalací v jakémkoli jazyce",
      "popup.note3Desc": "Součástí každé verze je přehledný HTML průvodce krok za krokem v jazyce vašeho publika.",

      "features.kicker": "Klíčové vlastnosti",
      "features.title": "Navrženo pro tvůrce i jejich diváky z celého světa",
      "features.desc": "Žádné univerzální polotovary. Každé rozšíření sestavujeme na míru vaší komunitě s důrazem na čistý vzhled, jednoduchost a naprosté soukromí.",
      "features.f1Title": "White-label pod vaší značkou",
      "features.f1Desc": "Vlastní název rozšíření, jméno tvůrce, odkaz na váš profil, volitelná akcentní barva i správné uvedení autorských práv k vašim videím.",
      "features.f2Title": "Přesná synchronizace & kino styl",
      "features.f2Desc": "Divák si jedním klikem upraví velikost písma, výšku na obraze, styl pozadí (Kino, Sklo, Obrys), barvu textu i jemný posun časování po 0,1 s.",
      "features.f3Title": "Drag & Drop i knihovna celé série",
      "features.f3Desc": "Soubor .srt nebo .vtt stačí přetáhnout přímo na video, nebo nahrát celou sérii najednou — rozšíření pamatuje stopy i preferovaný vzhled.",
      "features.f4Title": "Cílení výhradně na vaše stránky",
      "features.f4Desc": "Rozšíření se aktivuje jen na vašem Patreon profilu, Herohero, Forendors nebo vlastním webu. Nežádá žádná zbytečná oprávnění na cizích stránkách.",
      "features.f5Title": "100 % lokální, bez sledování",
      "features.f5Desc": "Žádná analytika, žádné externí servery ani sdílení dat diváků. Vše běží lokálně v prohlížeči podle moderního standardu Chrome Manifest V3.",
      "features.f6Title": "V jakémkoli jazyce pro jakýkoli jazyk",
      "features.f6Desc": "Program není omezen na angličtinu ani češtinu — celé rozhraní, ovládací panel, návod i samotné UTF-8 titulky připravíme v jakémkoli jazyce (FR, DE, ES, IT, PL, UK, JA, KO a další).",

      "packages.kicker": "Varianty dodání",
      "packages.title": "Dva balíčky podle toho, jak chcete rozšíření sdílet",
      "packages.desc": "Ať už potřebujete rychlý balíček pro své patrony ještě tento týden, nebo oficiální vydání v Chrome Web Store na jedno kliknutí.",
      "packages.priceQuote": "Individuální nacenění na poptávku",
      "packages.stdBadge": "Rychlé předání",
      "packages.stdTitle": "Standard · ZIP balíček",
      "packages.stdSub": "Ideální pro uzavřenou komunitu na Patreonu nebo členský web s přímým stažením v příspěvku.",
      "packages.stdItem1": "White-label rozšíření s vaším názvem a odkazem na profil",
      "packages.stdItem2": "Nastavení pro váš Patreon nebo vlastní doménu",
      "packages.stdItem3": "Rozhraní i vizuální průvodce instalací v libovolném zvoleném jazyce",
      "packages.stdItem4": "Hotový ZIP archiv připravený k okamžitému sdílení patronům",
      "packages.stdCta": "Poptat balíček Standard",
      "packages.proBadge": "Doporučeno pro větší komunity",
      "packages.proTitle": "Pro · Chrome Web Store edice",
      "packages.proSub": "Nejvyšší pohodlí pro fanoušky — instalace na 1 kliknutí bez zapínání režimu pro vývojáře.",
      "packages.proItem1": "Vše z balíčku Standard + možnost více jazykových verzí současně",
      "packages.proItem2": "Balíček připravený přesně dle požadavků Chrome Web Store (Manifest V3)",
      "packages.proItem3": "Přísně omezená oprávnění jen na vaše domény pro hladké schválení",
      "packages.proItem4": "Možnost kombinace Patreon + vlastní web / Herohero / Forendors",
      "packages.proCta": "Poptat balíček Pro",

      "steps.kicker": "Jak probíhá spolupráce",
      "steps.title": "Od poptávky k hotovým titulkům ve 3 krocích",
      "steps.s1Title": "Pošlete svůj profil a požadované jazyky",
      "steps.s1Desc": "Napíšete nám odkaz na váš Patreon či web, jakýkoli jazyk rozhraní (nebo více jazyků) a zda chcete výchozí styl MIAVERO™ či vlastní barvu.",
      "steps.s2Title": "Sestavení a otestování na míru",
      "steps.s2Desc": "Připravíme čistý, samostatný balíček rozšíření, otestujeme cílení vašich stránek a vyladíme vizuální průvodce pro fanoušky.",
      "steps.s3Title": "Předání hotového řešení",
      "steps.s3Desc": "Obdržíte hotový ZIP archiv nebo balíček připravený pro Chrome Web Store — a vaši fanoušci mohou sledovat videa s titulky okamžitě.",

      "contact.kicker": "Nezávazná poptávka",
      "contact.title": "Chcete vlastní verzi titulků pro svůj Patreon?",
      "contact.desc": "Napište nám přímo na e-mail nebo vyplňte krátký formulář níže — ozveme se s konkrétním návrhem a ukázkou pro váš profil v jakémkoli jazyce.",
      "contact.directTitle": "Přímý kontakt",
      "contact.directDesc": "Stačí poslat odkaz na váš Patreon profil nebo web a napsat, v jakém jazyce si rozšíření přejete. Odpovídáme česky i anglicky.",
      "contact.copyEmail": "Zkopírovat",
      "contact.copied": "Zkopírováno ✓",
      "contact.webLabel": "Oficiální web",
      "contact.note": "Potřebujete rozšíření nejen pro Patreon, ale i pro Herohero, Forendors nebo vlastní členskou sekci — a v jakémkoli jazyce? Žádný problém.",

      "form.name": "Vaše jméno / značka",
      "form.namePh": "Např. Filmové studio Sever",
      "form.email": "Váš e-mail",
      "form.emailPh": "vas@email.cz",
      "form.platform": "Platforma / odkaz",
      "form.platformPh": "patreon.com/vasprofil",
      "form.package": "Preferovaný balíček",
      "form.pkgPro": "Pro (Chrome Web Store edice)",
      "form.pkgStd": "Standard (ZIP balíček)",
      "form.pkgCustom": "Zatím nevím / poradit",
      "form.langEdition": "Požadovaný jazyk programu / titulků (libovolný)",
      "form.langPh": "Např. čeština, angličtina, francouzština, španělština, japonština...",
      "form.message": "Krátká poznámka",
      "form.messagePh": "Napište, co pro své fanoušky potřebujete...",
      "form.submit": "Odeslat poptávku",
      "form.copyBtn": "Zkopírovat text poptávky",
      "form.sending": "Odesílám…",
      "form.missing": "Vyplňte prosím alespoň své jméno (nebo značku) a kontaktní e-mail.",
      "form.invalidEmail": "Zkontrolujte prosím formát e-mailové adresy (např. jmeno@domena.cz).",
      "form.sentOk": "<strong>Děkujeme! Zpráva byla odeslána</strong> přímo na <strong>miavero@bymiavero.com</strong>. Ozvu se vám co nejdříve.",
      "form.sendErr": "Odeslání se teď nepodařilo. Můžete zprávu poslat jedním klikem přes <a href=\"mailto:miavero@bymiavero.com\" style=\"text-decoration:underline;font-weight:700;\">miavero@bymiavero.com</a> nebo použít tlačítko <em>Zkopírovat text</em>.",
      "form.copiedOk": "Text byl zkopírován do schránky — stačí ho vložit do e-mailu na <strong>miavero@bymiavero.com</strong>.",
      "form.mailSubject": "Poptávka MIAVERO™ Titulky — ",

      "brand.sloganUpper": "VYTVOŘENO S LÁSKOU A SLABOSTÍ PRO DETAILY",
      "footer.tm": "MIAVERO™ je označení v řízení o zápis ochranné známky u ÚPV ČR. Patreon je ochrannou známkou příslušného vlastníka; MIAVERO™ je nezávislý vývojář softwaru.",
      "demo.defaultClient": "Filmové studio Sever",
      "demo.defaultProduct": "MIAVERO Titulky",
      "demo.episodeSuffix": " — 1. epizoda · Patreon"
    },

    en: {
      homePageTitle: "MIAVERO™ — Created with love & a soft spot for details | bymiavero.com",
      homePageDesc: "MIAVERO™ — an independent Czech software workshop building thoughtful apps, browser extensions, and language tools created with love & a soft spot for details.",
      subPageTitle: "MIAVERO™ Subtitles — Custom Subtitles in Any Language for Patreon & Creators | bymiavero.com",
      subPageDesc: "MIAVERO™ Subtitles — custom white-label browser extension for .srt / .vtt subtitles on Patreon and member sites. Available in any language for any language.",

      "header.homeSub": "Software workshop",
      "header.sub": "Subtitles for creators",
      "nav.home": "About MIAVERO™",
      "nav.subtitles": "Subtitles",
      "nav.badgeLive": "Product",
      "nav.workshop": "Workshop",
      "nav.demo": "Live Demo",
      "nav.packages": "Packages",
      "nav.contact": "Contact",
      "nav.cta": "Request build",
      "nav.ctaSubtitles": "MIAVERO™ Subtitles",

      /* Home Page */
      "home.eyebrow": "MIAVERO™ · Independent software workshop",
      "home.title": "Software built out of curiosity — <span class=\"accent-serif\">with love &amp; a soft spot for details</span>",
      "home.lead": "MIAVERO™ (Mia + vero = true, pure, genuine) is my personal workshop where practical apps, browser extensions, and language tools come to life. Zero bloat, complete respect for privacy, and genuine care for every small detail.",
      "home.ctaPrimary": "Explore MIAVERO™ Subtitles",
      "home.ctaSecondary": "Who's behind it",
      "home.meta1": "Privacy-first design",
      "home.meta2": "Built for any language",
      "home.meta3": "Growing indie ecosystem",
      "home.atelierSub": "Inside our workshop",
      "home.atelierQuote": "“Created with love & a soft spot for details.”",
      "home.item1Title": "MIAVERO™ Subtitles",
      "home.item1Sub": "White-label Patreon & web subtitles in any language",
      "home.item2Title": "Live Translation",
      "home.item2Sub": "Fast message & real-time call translation tools",
      "home.item3Title": "Language & Study Apps",
      "home.item3Sub": "Speaking practice, vocabulary & offline-ready study guides",
      "home.statusLive": "Available →",
      "home.statusSoon": "Coming soon",

      "pillars.kicker": "What MIAVERO™ focuses on",
      "pillars.title": "Three areas we love exploring and crafting",
      "pillars.desc": "Blending modern software and AI with human simplicity — creating tools that help people right away without complicated setup.",
      "pillars.p1Title": "Apps & Browser Extensions",
      "pillars.p1Desc": "Lightweight, dependable desktop, mobile, and browser tools that solve real everyday problems without ads or tracking.",
      "pillars.p2Title": "Languages, Translation & Learning",
      "pillars.p2Desc": "From multilingual subtitles and smart translators to language learning apps — breaking down language barriers in any language.",
      "pillars.p3Title": "Bespoke & White-Label Tools",
      "pillars.p3Desc": "Tailored to your own brand, domain, and any language you need — complete with clean visuals and friendly user guides.",

      "founder.kicker": "Who is behind MIAVERO™",
      "founder.title": "No big corporation. Just a curious enthusiast who loves trying new things.",
      "founder.quote": "“I'm simply an enthusiastic tinkerer who keeps learning, experimenting with new things, and building software as a genuine passion project.”",
      "founder.p1": "Behind MIAVERO™ there is no corporate board or faceless agency — it's just me, Mia. Building apps, browser extensions, and clever helpers is my favorite hobby and a playground to discover what modern technology can do.",
      "founder.p2": "Most projects here started simply because I (or someone close to me) ran into a small everyday frustration and thought: “What if I tried building it cleanly, thoughtfully, and my own way?” That's why every release carries the signature “Created with love & a soft spot for details”.",
      "founder.v1Title": "Curiosity & constant learning",
      "founder.v1Desc": "Every project is a fresh adventure where I learn new techniques and push my own craft forward.",
      "founder.v2Title": "Cleanliness & respect for privacy",
      "founder.v2Desc": "I design software the way I want to use it myself — local, fast, and free from unnecessary data collection.",
      "founder.v3Title": "Personal, human approach",
      "founder.v3Desc": "When you email miavero@bymiavero.com, you're writing directly to me — never an automated ticket bot.",

      "workshop.kicker": "From the MIAVERO™ Workshop",
      "workshop.title": "Our first public product — and what's coming next",
      "workshop.desc": "We're kicking off with our custom subtitles extension for Patreon creators, with more tools from our workshop joining this site soon.",
      "workshop.featBadge": "Flagship Product · Available now",
      "workshop.featTitle": "MIAVERO™ Subtitles for Patreon & Creators",
      "workshop.featDesc": "A custom white-label extension for Chrome, Edge, and Brave that lets your fans play .srt / .vtt subtitles with a single drag-and-drop. The entire interface, guide, and captions can be crafted in any language for any language — never limited to English.",
      "workshop.anyLangChip": "+ any language worldwide",
      "workshop.featCta": "Open Subtitles tab & live demo",
      "workshop.previewSub": "Video overlay preview",
      "workshop.tryLink": "Try live demo →",
      "workshop.u1Title": "Live Translation",
      "workshop.u1Desc": "Tools for quick message translation and real-time voice call translation with natural tone checks and back-translation.",
      "workshop.u2Title": "Language Learning",
      "workshop.u2Desc": "Mobile and study apps for practicing pronunciation, speaking, and vocabulary — clear, calm, and working even 100% offline.",
      "workshop.u3Title": "Private & Smart Tools",
      "workshop.u3Desc": "More experiments from the MIAVERO™ workshop — encrypted apps and personal assistants built without cloud snooping.",

      "homeContact.kicker": "Say Hello",
      "homeContact.title": "Have an idea, question, or custom request?",
      "homeContact.desc": "Whether you're curious about MIAVERO™ Subtitles or have your own idea for a tailored tool, drop me a line — I reply personally.",
      "homeContact.directDesc": "Write directly by email in English or Czech. I'll gladly get back to you and talk through what could help.",
      "homeContact.subHint": "Looking for full details, the interactive demo, and packages for Subtitles? Switch to the MIAVERO™ Subtitles tab.",
      "homeContact.subBtn": "Go to Subtitles tab →",
      "homeForm.topic": "Topic",
      "homeForm.t1": "MIAVERO™ Subtitles for creators",
      "homeForm.t2": "Custom app idea / collaboration",
      "homeForm.t3": "Question about upcoming projects",
      "homeForm.t4": "Just saying hi / general question",
      "homeForm.msgPh": "Tell me what you have in mind...",
      "homeForm.submit": "Send message",
      "homeForm.copyBtn": "Copy message text",
      "homeForm.mailSubject": "Message from MIAVERO™ website — ",

      /* Subtitles Page */
      "hero.eyebrow": "MIAVERO™ Subtitles · Built for any language",
      "hero.title": "Custom subtitles for your Patreon videos — <span class=\"accent-serif\">in any language</span>",
      "hero.lead": "A dedicated browser extension for Chrome, Edge, and Brave that lets your supporters on Patreon or your own member site load .srt / .vtt subtitles with one drag-and-drop. The entire app and setup guide can be tailored in any language for any language — never limited to English.",
      "hero.ctaPrimary": "Try the live demo",
      "hero.ctaSecondary": "Request custom version",
      "hero.meta1": "100% local & private",
      "hero.meta2": "Any UI & subtitle language",
      "hero.meta3": "Chrome · Edge · Brave",
      "hero.cardTitle": "MIAVERO™ Subtitles",
      "hero.cardSub": "White-label creator edition",
      "hero.cardEpisode": "Patreon · Episode 01",
      "hero.cardCaption": "“Every great story deserves to be understood by audiences in every language.”",
      "hero.cardCapsule": "CC · ON · 0.0 s",
      "hero.cardDrag": "Draggable overlay + hotkeys",
      "hero.stat1Title": "Any language",
      "hero.stat1Desc": "Interface, guide & captions in any language",
      "hero.stat2Title": "Full series",
      "hero.stat2Desc": "Batch-load .srt / .vtt subtitle libraries",
      "hero.stat3Title": "Your brand",
      "hero.stat3Desc": "Custom name, colors & visual setup guide",

      "demo.kicker": "Interactive Preview",
      "demo.title": "Test MIAVERO™ Subtitles right here",
      "demo.desc": "Type your own creator name, drag the floating panel across the video, switch between global subtitle tracks, or customize styling. This is the exact experience your fans get.",
      "demo.tabPlayer": "1. Video Overlay Panel",
      "demo.tabPopup": "2. Browser Toolbar Popup",
      "demo.btnCollapse": "Collapse / expand panel",
      "demo.btnReset": "Reset panel position",
      "demo.rebrandLabel": "Try live white-label branding:",
      "demo.stageHint": "Click ▶ for live captions · Grab the header (⋮⋮) to drag the panel anywhere",

      "dock.tabSubs": "Subtitles",
      "dock.tabStyle": "Style & sync",
      "dock.trackLabel": "Active subtitle track",
      "dock.uploadBtn": "+ Add track or full series",
      "dock.pool": "Series library: 12 files",
      "dock.offsetLabel": "Timing offset",
      "dock.sizeLabel": "Font size",
      "dock.posLabel": "Vertical position",
      "dock.bgLabel": "Backdrop style",
      "dock.bgCinema": "Cinema",
      "dock.bgFrosted": "Frosted",
      "dock.bgOutline": "Outline",
      "dock.colorLabel": "Text color",
      "dock.colorWhite": "White",
      "dock.colorGold": "Gold",
      "dock.colorAmber": "Amber",
      "dock.hint": "Drop .srt / .vtt onto video · C toggle · [ ] timing",
      "dock.onBtn": "● Subtitles ON",
      "dock.offBtn": "○ Subtitles OFF",
      "dock.capsuleOn": "CC · ON",
      "dock.capsuleOff": "CC · OFF",
      "dock.statusActive": "Active: ",
      "dock.statusPaused": "Subtitles paused (press C)",
      "dock.statusUpload": "Preview: in the live extension this opens the .srt / .vtt picker for any language",

      "popup.cardHeading": "Browser toolbar popup",
      "popup.btnOpenOverlay": "Open video overlay panel",
      "popup.openClient": "Open ",
      "popup.trackPrefix": "Active track: ",
      "popup.shortcuts": "Video shortcuts: <b style=\"color:#eed7a4;\">C</b> toggles subtitles, <b style=\"color:#eed7a4;\">[</b> / <b style=\"color:#eed7a4;\">]</b> adjusts timing.",
      "popup.notesHeading": "What your supporters love from minute one",
      "popup.note1Title": "One-click link back to your page",
      "popup.note1Desc": "Fans jump straight to your Patreon or member portal directly from the browser toolbar.",
      "popup.note2Title": "Minimal pill capsule stays out of the way",
      "popup.note2Desc": "One click collapses the panel into a sleek “CC · ON” pill that can be dragged to any corner.",
      "popup.note3Title": "Visual setup guide in any language",
      "popup.note3Desc": "Every delivery includes a friendly step-by-step HTML guide localized for your audience.",

      "features.kicker": "Core Capabilities",
      "features.title": "Built for creators and global audiences",
      "features.desc": "No bloated generic plugins. Each build is tailored to your brand with crisp typography, effortless controls, and strict privacy.",
      "features.f1Title": "White-label under your brand",
      "features.f1Desc": "Your extension title, creator display name, homepage button, optional accent palette, and clean copyright attribution.",
      "features.f2Title": "Cinema styling & 0.1 s timing sync",
      "features.f2Desc": "Viewers adjust font size, vertical placement, backdrop (Cinema, Frosted, Outline), caption color, and timing offset effortlessly.",
      "features.f3Title": "Drag & drop + full series library",
      "features.f3Desc": "Drop a single .srt or .vtt file onto the video or import an entire season at once — preferences and tracks are remembered locally.",
      "features.f4Title": "Scoped only to your pages",
      "features.f4Desc": "Activates exclusively on your Patreon profile or approved member website. Zero unnecessary permissions on unrelated sites.",
      "features.f5Title": "100% local, zero tracking",
      "features.f5Desc": "No analytics, no third-party servers, and no viewer telemetry. Everything runs cleanly inside the browser on Chrome Manifest V3.",
      "features.f6Title": "In any language for any language",
      "features.f6Desc": "Never limited to English or Czech — the full interface, controls, setup guide, and UTF-8 captions can be delivered in any language worldwide (FR, DE, ES, IT, PL, UK, JA, KO, and more).",

      "packages.kicker": "Delivery Editions",
      "packages.title": "Two editions tailored to how you share with fans",
      "packages.desc": "Whether you want a fast ZIP package for patrons this week or an official 1-click Chrome Web Store release.",
      "packages.priceQuote": "Custom quote on request",
      "packages.stdBadge": "Fast delivery",
      "packages.stdTitle": "Standard · ZIP Package",
      "packages.stdSub": "Ideal for private Patreon tiers or member sites with direct download inside your post.",
      "packages.stdItem1": "White-label extension with your product name & creator link",
      "packages.stdItem2": "Configured strictly for your Patreon or custom website",
      "packages.stdItem3": "Interface & visual step-by-step setup guide in any chosen language",
      "packages.stdItem4": "Ready-to-share ZIP package delivered to your inbox",
      "packages.stdCta": "Request Standard edition",
      "packages.proBadge": "Recommended for growing communities",
      "packages.proTitle": "Pro · Chrome Web Store Edition",
      "packages.proSub": "Maximum convenience for fans — 1-click install directly from the store with no developer mode.",
      "packages.proItem1": "Everything in Standard + optional multi-language editions together",
      "packages.proItem2": "Store-ready Manifest V3 package structured for Chrome Web Store review",
      "packages.proItem3": "Minimal domain-scoped host permissions for smooth approval",
      "packages.proItem4": "Supports Patreon + your own member site / course portal together",
      "packages.proCta": "Request Pro edition",

      "steps.kicker": "How It Works",
      "steps.title": "From inquiry to custom subtitles in 3 steps",
      "steps.s1Title": "Share your creator link & desired languages",
      "steps.s1Desc": "Send us your Patreon or site URL, any interface language (or multiple languages), and whether you prefer the MIAVERO™ theme or custom accent colors.",
      "steps.s2Title": "Custom build & verification",
      "steps.s2Desc": "We compile a clean standalone extension package, verify domain matching, and tailor the visual onboarding guide for your community.",
      "steps.s3Title": "Ready for your supporters",
      "steps.s3Desc": "You receive the finished ZIP archive or Chrome Web Store package — and your fans can watch with subtitles right away.",

      "contact.kicker": "Get in Touch",
      "contact.title": "Ready for your own Patreon subtitles extension?",
      "contact.desc": "Email us directly or fill in the short form below — we will reply with a tailored proposal and preview in any language you need.",
      "contact.directTitle": "Direct contact",
      "contact.directDesc": "Just send your Patreon or website link and tell us which language(s) you'd like. We reply in English and Czech.",
      "contact.copyEmail": "Copy",
      "contact.copied": "Copied ✓",
      "contact.webLabel": "Official website",
      "contact.note": "Need subtitles across both Patreon and your own member portal — in any language? No problem at all.",

      "form.name": "Your name / brand",
      "form.namePh": "e.g. Northlight Cinema",
      "form.email": "Your email",
      "form.emailPh": "you@domain.com",
      "form.platform": "Platform / creator URL",
      "form.platformPh": "patreon.com/yourpage",
      "form.package": "Preferred edition",
      "form.pkgPro": "Pro (Chrome Web Store edition)",
      "form.pkgStd": "Standard (ZIP package)",
      "form.pkgCustom": "Not sure yet / advise me",
      "form.langEdition": "Desired app / subtitle language(s) — any language",
      "form.langPh": "e.g. English, French, Spanish, German, Japanese, Czech...",
      "form.message": "Short note",
      "form.messagePh": "Tell us a little about your channel and audience...",
      "form.submit": "Send inquiry",
      "form.copyBtn": "Copy inquiry text",
      "form.sending": "Sending…",
      "form.missing": "Please enter at least your name (or brand) and contact email.",
      "form.invalidEmail": "Please double-check your email address format (e.g. name@domain.com).",
      "form.sentOk": "<strong>Thank you! Your message was sent</strong> directly to <strong>miavero@bymiavero.com</strong>. I'll get back to you soon.",
      "form.sendErr": "Sending didn't go through right now. You can email <a href=\"mailto:miavero@bymiavero.com\" style=\"text-decoration:underline;font-weight:700;\">miavero@bymiavero.com</a> directly or use the copy button.",
      "form.copiedOk": "Copied to clipboard — just paste it into an email to <strong>miavero@bymiavero.com</strong>.",
      "form.mailSubject": "MIAVERO™ Subtitles Inquiry — ",

      "brand.sloganUpper": "CREATED WITH LOVE & A SOFT SPOT FOR DETAILS",
      "footer.tm": "MIAVERO™ is a pending trademark with the Industrial Property Office of the Czech Republic (ÚPV). Patreon is a trademark of its respective owner; MIAVERO™ is an independent software developer.",
      "demo.defaultClient": "Northlight Cinema",
      "demo.defaultProduct": "MIAVERO Subtitles",
      "demo.episodeSuffix": " — Episode 01 · Patreon"
    }
  };

  const SAMPLE_CAPTIONS = {
    cs: [
      "„Každý skvělý příběh si zaslouží, aby mu\nrozuměli diváci v každém jazyce.“",
      "„Stačí přetáhnout soubor .srt přímo na video\na titulky okamžitě běží.“",
      "„Vzhled, velikost i časování si každý divák\ndoladí přesně podle sebe.“"
    ],
    en: [
      "“Every great story deserves to be understood\nby audiences in every language.”",
      "“Simply drop an .srt file onto the video\nand your subtitles play instantly.”",
      "“Each viewer can tune font size, backdrop,\nand timing in seconds.”"
    ],
    fr: [
      "« Chaque belle histoire mérite d’être comprise\npar des spectateurs dans toutes les langues. »",
      "« Glissez simplement un fichier .srt sur la vidéo\net vos sous-titres s’affichent aussitôt. »",
      "« Taille, style et synchronisation s’ajustent\nen un instant selon vos préférences. »"
    ],
    de: [
      "„Jede großartige Geschichte verdient es,\nin jeder Sprache verstanden zu werden.“",
      "„Ziehe einfach eine .srt-Datei auf das Video\nund die Untertitel laufen sofort.“",
      "„Schriftgröße, Stil und Timing lassen sich\nin Sekunden perfekt anpassen.“"
    ],
    es: [
      "«Cada gran historia merece ser comprendida\npor el público en cualquier idioma.»",
      "«Solo arrastra un archivo .srt sobre el video\ny los subtítulos aparecen al instante.»",
      "«Cada espectador ajusta tamaño, estilo\ny sincronización en segundos.»"
    ],
    ja: [
      "「すべての素晴らしい物語は、世界中の言葉で\n届けられる価値があります。」",
      "「.srtファイルを動画にドラッグするだけで、\n字幕がすぐに表示されます。」",
      "「文字サイズや背景、タイミングも\n好みに合わせて自由に調整できます。」"
    ]
  };

  let currentLang = "cs";
  let currentTheme = "dark";
  let demoEnabled = true;
  let demoOffset = 0;
  let demoSize = 24;
  let demoPos = 58;
  let demoTrack = "cs";
  let demoLineIdx = 0;
  let demoPlaying = false;
  let demoTimer = null;
  let demoSeconds = 862;
  let userEditedClient = false;
  let userEditedProduct = false;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || I18N.cs[key] || key;

  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    const metaTheme = $("#metaThemeColor");
    if (metaTheme) metaTheme.setAttribute("content", currentTheme === "light" ? "#f7f4ee" : "#0b1016");
    const sun = $("#iconSun");
    const moon = $("#iconMoon");
    if (sun && moon) {
      sun.classList.toggle("hidden", currentTheme === "light");
      moon.classList.toggle("hidden", currentTheme === "dark");
    }
    try { localStorage.setItem("mv_theme", currentTheme); } catch (_) {}
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "cs";
    document.documentElement.lang = currentLang;

    document.title = PAGE === "subtitles" ? t("subPageTitle") : t("homePageTitle");
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", PAGE === "subtitles" ? t("subPageDesc") : t("homePageDesc"));

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[currentLang][key] !== undefined) el.textContent = I18N[currentLang][key];
    });

    $$("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (I18N[currentLang][key] !== undefined) el.innerHTML = I18N[currentLang][key];
    });

    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (I18N[currentLang][key] !== undefined) el.setAttribute("placeholder", I18N[currentLang][key]);
    });

    $$(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
    });

    if (PAGE === "subtitles") {
      const clientIn = $("#clientNameInput");
      const prodIn = $("#productNameInput");
      if (clientIn && !userEditedClient) clientIn.value = t("demo.defaultClient");
      if (prodIn && !userEditedProduct) prodIn.value = t("demo.defaultProduct");

      const trackSel = $("#trackSelect");
      if (trackSel && (demoTrack === "cs" || demoTrack === "en")) {
        demoTrack = currentLang === "en" ? "en" : "cs";
        trackSel.value = demoTrack;
      }
      syncDemoBranding();
      syncDemoSubtitleUI();
    }

    try { localStorage.setItem("mv_lang", currentLang); } catch (_) {}
  }

  /* ========================================================================
     Interactive Demo (titulky.html only)
     ======================================================================== */
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function syncDemoBranding() {
    const clientName = ($("#clientNameInput")?.value || "").trim() || t("demo.defaultClient");
    const productName = ($("#productNameInput")?.value || "").trim() || t("demo.defaultProduct");

    $$('[data-bind="clientName"]').forEach((el) => { el.textContent = clientName; });
    $$('[data-bind="productName"]').forEach((el) => { el.textContent = productName; });

    const headerTitle = $("#stageHeaderTitle");
    if (headerTitle) headerTitle.textContent = clientName + t("demo.episodeSuffix");
    const dockCredit = $("#dockCredit");
    if (dockCredit) dockCredit.textContent = `v1.0.0 · © 2026 ${clientName}`;
    const popupMeta = $("#popupMeta");
    if (popupMeta) popupMeta.textContent = `${clientName} · v1.0.0`;
    const popupHomeBtn = $("#popupHomeBtn");
    if (popupHomeBtn) popupHomeBtn.textContent = t("popup.openClient") + clientName;
    const popupCredit = $("#popupCredit");
    if (popupCredit) popupCredit.textContent = `© 2026 ${clientName}`;
  }

  function syncDemoSubtitleUI() {
    const subLine = $("#subLine");
    const subZone = $("#subZone");
    const mainBtn = $("#mainToggleBtn");
    const popupBtn = $("#popupToggleBtn");
    const capDot = $("#capsuleDot");
    const capTxt = $("#capsuleTxt");
    const dockStatus = $("#dockStatus");
    const popupTrackStatus = $("#popupTrackStatus");
    const trackSel = $("#trackSelect");

    const trackText = trackSel ? trackSel.options[trackSel.selectedIndex].text : "[CS] 01. Epizoda.srt";
    const lines = SAMPLE_CAPTIONS[demoTrack] || SAMPLE_CAPTIONS.cs;

    if (subLine) {
      subLine.textContent = lines[demoLineIdx % lines.length];
      subLine.style.display = demoEnabled ? "inline-block" : "none";
      subLine.style.fontSize = `${demoSize}px`;
    }
    if (subZone) subZone.style.bottom = `${demoPos}px`;

    const btnLabel = demoEnabled ? t("dock.onBtn") : t("dock.offBtn");
    [mainBtn, popupBtn].forEach((btn) => {
      if (!btn) return;
      btn.textContent = btnLabel;
      btn.classList.toggle("is-off", !demoEnabled);
    });

    if (capDot) capDot.classList.toggle("on", demoEnabled);
    if (capTxt) capTxt.textContent = demoEnabled ? t("dock.capsuleOn") : t("dock.capsuleOff");

    if (dockStatus) {
      dockStatus.textContent = demoEnabled ? t("dock.statusActive") + trackText : t("dock.statusPaused");
    }
    if (popupTrackStatus) popupTrackStatus.textContent = t("popup.trackPrefix") + trackText;

    const valOff = $("#valOff");
    if (valOff) {
      const sign = demoOffset > 0 ? "+" : "";
      valOff.textContent = `${sign}${demoOffset.toFixed(1)} s`;
    }
    const valSize = $("#valSize");
    if (valSize) valSize.textContent = `${demoSize} px`;
    const valPos = $("#valPos");
    if (valPos) {
      const pct = Math.round(((demoPos - 26) / 360) * 100);
      valPos.textContent = `${Math.max(2, Math.min(85, pct))}%`;
    }
  }

  function toggleDemoEnabled() {
    demoEnabled = !demoEnabled;
    syncDemoSubtitleUI();
  }

  function setDemoPlayback(play) {
    demoPlaying = play;
    const playBtn = $("#demoPlayBtn");
    if (playBtn) {
      playBtn.textContent = demoPlaying ? "⏸" : "▶";
      playBtn.classList.toggle("playing", demoPlaying);
    }
    if (demoTimer) { clearInterval(demoTimer); demoTimer = null; }
    if (demoPlaying) {
      demoTimer = setInterval(() => {
        demoSeconds = (demoSeconds + 1) % 2285;
        const curEl = $("#demoCurTime");
        const fillEl = $("#demoScrubFill");
        if (curEl) curEl.textContent = formatTime(demoSeconds);
        if (fillEl) fillEl.style.width = `${Math.min(100, (demoSeconds / 2285) * 100)}%`;
        if (demoSeconds % 3 === 0) {
          demoLineIdx = (demoLineIdx + 1) % 3;
          syncDemoSubtitleUI();
        }
      }, 1000);
    }
  }

  function resetDockPosition() {
    const dock = $("#demoDock");
    if (!dock) return;
    dock.classList.remove("is-moved");
    dock.style.left = "";
    dock.style.top = "";
    dock.style.right = "";
    dock.style.bottom = "";
  }

  function setupDockDragging() {
    const dock = $("#demoDock");
    const stage = $("#demoStage");
    if (!dock || !stage) return;

    let dragState = null;

    function onPointerDown(ev) {
      if (ev.target.closest("button, select, input")) return;
      const stageRect = stage.getBoundingClientRect();
      const dockRect = dock.getBoundingClientRect();
      dragState = {
        pointerId: ev.pointerId,
        startX: ev.clientX,
        startY: ev.clientY,
        origLeft: dockRect.left - stageRect.left,
        origTop: dockRect.top - stageRect.top
      };
      dock.classList.add("dragging", "is-moved");
      dock.style.left = `${dragState.origLeft}px`;
      dock.style.top = `${dragState.origTop}px`;
      dock.style.right = "auto";
      dock.style.bottom = "auto";
      ev.currentTarget.setPointerCapture(ev.pointerId);
    }

    function onPointerMove(ev) {
      if (!dragState) return;
      const dx = ev.clientX - dragState.startX;
      const dy = ev.clientY - dragState.startY;
      const maxLeft = Math.max(8, stage.clientWidth - dock.offsetWidth - 8);
      const maxTop = Math.max(8, stage.clientHeight - dock.offsetHeight - 8);
      dock.style.left = `${Math.max(8, Math.min(maxLeft, dragState.origLeft + dx))}px`;
      dock.style.top = `${Math.max(8, Math.min(maxTop, dragState.origTop + dy))}px`;
    }

    function onPointerUp() {
      if (!dragState) return;
      dock.classList.remove("dragging");
      dragState = null;
    }

    ["#demoHead", "#demoCapsule"].forEach((sel) => {
      const handle = $(sel);
      if (!handle) return;
      handle.addEventListener("pointerdown", onPointerDown);
      handle.addEventListener("pointermove", onPointerMove);
      handle.addEventListener("pointerup", onPointerUp);
      handle.addEventListener("pointercancel", onPointerUp);
      handle.addEventListener("dblclick", resetDockPosition);
    });
  }

  /* ========================================================================
     Forms & Clipboard Helpers
     ======================================================================== */
  async function copyToClipboard(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }

  function buildSubtitlesInquiryText() {
    const name = ($("#fName")?.value || "").trim();
    const email = ($("#fEmail")?.value || "").trim();
    const platform = ($("#fPlatform")?.value || "").trim() || "-";
    const pkg = $("#fPackage")?.value || "-";
    const langEd = ($("#fLang")?.value || "").trim() || "-";
    const msg = ($("#fMessage")?.value || "").trim() || "-";

    if (currentLang === "en") {
      return [
        "Hello MIAVERO™,",
        "",
        "I would like to inquire about a custom MIAVERO™ Subtitles extension:",
        "",
        `Name / Brand: ${name || "-"}`,
        `Contact Email: ${email || "-"}`,
        `Platform / URL: ${platform}`,
        `Preferred Edition: ${pkg}`,
        `Language(s): ${langEd}`,
        "",
        "Notes:",
        msg,
        "",
        "Sent via https://bymiavero.com/titulky.html"
      ].join("\n");
    }

    return [
      "Dobrý den MIAVERO™,",
      "",
      "mám zájem o nezávaznou poptávku rozšíření MIAVERO™ Titulky na míru:",
      "",
      `Jméno / značka: ${name || "-"}`,
      `Kontaktní e-mail: ${email || "-"}`,
      `Platforma / odkaz: ${platform}`,
      `Preferovaný balíček: ${pkg}`,
      `Požadovaný jazyk: ${langEd}`,
      "",
      "Poznámka:",
      msg,
      "",
      "Odesláno z webu https://bymiavero.com/titulky.html"
    ].join("\n");
  }

  function buildHomeContactText() {
    const name = ($("#hName")?.value || "").trim();
    const email = ($("#hEmail")?.value || "").trim();
    const topic = $("#hTopic")?.value || "-";
    const msg = ($("#hMessage")?.value || "").trim() || "-";

    if (currentLang === "en") {
      return [
        "Hello Mia / MIAVERO™,",
        "",
        `Name / Brand: ${name || "-"}`,
        `Contact Email: ${email || "-"}`,
        `Topic: ${topic}`,
        "",
        "Message:",
        msg,
        "",
        "Sent via https://bymiavero.com/"
      ].join("\n");
    }

    return [
      "Ahoj / Dobrý den MIAVERO™,",
      "",
      `Jméno / značka: ${name || "-"}`,
      `Kontaktní e-mail: ${email || "-"}`,
      `Téma: ${topic}`,
      "",
      "Zpráva:",
      msg,
      "",
      "Odesláno z webu https://bymiavero.com/"
    ].join("\n");
  }

  const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
  const WEB3FORMS_KEY = "809b472a-dde9-494b-ba5e-20af86d2cdf5";

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
  }

  async function sendDirectForm(payload, submitBtn, defaultLabelKey, feedbackEl, formEl) {
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = t("form.sending");
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        signal: controller.signal,
        body: JSON.stringify(Object.assign({
          access_key: WEB3FORMS_KEY,
          from_name: "MIAVERO™ Web (bymiavero.com)",
          botcheck: ""
        }, payload))
      });
      const data = await res.json().catch(() => ({}));
      const ok = res.ok && (data.success === true || data.success === "true");
      if (ok) {
        if (feedbackEl) {
          feedbackEl.innerHTML = t("form.sentOk");
          feedbackEl.classList.remove("hidden");
        }
        if (formEl) formEl.reset();
      } else {
        throw new Error(data.message || "Web3Forms error");
      }
    } catch (_) {
      if (feedbackEl) {
        feedbackEl.innerHTML = t("form.sendErr");
        feedbackEl.classList.remove("hidden");
      }
    } finally {
      clearTimeout(timer);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = t(defaultLabelKey);
      }
    }
  }

  function init() {
    let savedTheme = "dark";
    try {
      const stored = localStorage.getItem("mv_theme");
      if (stored === "light" || stored === "dark") savedTheme = stored;
    } catch (_) {}
    applyTheme(savedTheme);

    let initialLang = "cs";
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = params.get("lang");
      const storedLang = localStorage.getItem("mv_lang");
      if (qLang === "en" || qLang === "cs") initialLang = qLang;
      else if (storedLang === "en" || storedLang === "cs") initialLang = storedLang;
    } catch (_) {}
    applyLanguage(initialLang);

    // Header shared controls
    $$(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
    });

    $("#themeToggle")?.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });

    const mobileBtn = $("#mobileMenuBtn");
    const mobileDrawer = $("#mobileDrawer");
    mobileBtn?.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });
    $$("#mobileDrawer a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileBtn?.setAttribute("aria-expanded", "false");
      });
    });

    // Copy email button (present on both pages)
    $("#copyEmailBtn")?.addEventListener("click", async (ev) => {
      const btn = ev.currentTarget;
      const ok = await copyToClipboard("miavero@bymiavero.com");
      if (ok) {
        btn.textContent = t("contact.copied");
        setTimeout(() => { btn.textContent = t("contact.copyEmail"); }, 2200);
      }
    });

    // Home page form
    if (PAGE === "home") {
      const hFeedback = $("#homeFormFeedback");
      const hForm = $("#homeContactForm");
      const hSubmit = $("#homeSubmitBtn");
      hForm?.addEventListener("submit", async (ev) => {
        ev.preventDefault();
        if (($("#hHoney")?.value || "").trim()) return;
        const name = ($("#hName")?.value || "").trim();
        const email = ($("#hEmail")?.value || "").trim();
        if (!name || !email) {
          if (hFeedback) { hFeedback.innerHTML = t("form.missing"); hFeedback.classList.remove("hidden"); }
          return;
        }
        if (!isValidEmail(email)) {
          if (hFeedback) { hFeedback.innerHTML = t("form.invalidEmail"); hFeedback.classList.remove("hidden"); }
          return;
        }
        const topic = $("#hTopic")?.value || "-";
        const msg = ($("#hMessage")?.value || "").trim() || "-";
        await sendDirectForm({
          subject: t("homeForm.mailSubject") + name,
          replyto: email,
          name: name,
          email: email,
          topic: topic,
          message: msg,
          source: "https://bymiavero.com/"
        }, hSubmit, "homeForm.submit", hFeedback, hForm);
      });

      $("#copyHomeFormBtn")?.addEventListener("click", async () => {
        const ok = await copyToClipboard(buildHomeContactText());
        if (ok && hFeedback) { hFeedback.innerHTML = t("form.copiedOk"); hFeedback.classList.remove("hidden"); }
      });
    }

    // Subtitles page interactive demo + inquiry form
    if (PAGE === "subtitles") {
      $$(".demo-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          const view = tab.getAttribute("data-view");
          $$(".demo-tab").forEach((b) => b.classList.toggle("active", b === tab));
          $("#view-player")?.classList.toggle("hidden", view !== "player");
          $("#view-popup")?.classList.toggle("hidden", view !== "popup");
        });
      });

      $("#popupBackBtn")?.addEventListener("click", () => $$(".demo-tab")[0]?.click());

      $("#clientNameInput")?.addEventListener("input", () => { userEditedClient = true; syncDemoBranding(); });
      $("#productNameInput")?.addEventListener("input", () => { userEditedProduct = true; syncDemoBranding(); });

      const dock = $("#demoDock");
      $("#toggleCollapseDemo")?.addEventListener("click", () => dock?.classList.toggle("collapsed"));
      $("#dockMinBtn")?.addEventListener("click", () => dock?.classList.add("collapsed"));
      $("#capsuleExpand")?.addEventListener("click", () => dock?.classList.remove("collapsed"));
      $("#resetPosDemo")?.addEventListener("click", resetDockPosition);

      $$(".mvsub-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          const which = tab.getAttribute("data-docktab");
          $$(".mvsub-tab").forEach((b) => b.classList.toggle("active", b === tab));
          $("#pane-subs")?.classList.toggle("hidden", which !== "subs");
          $("#pane-style")?.classList.toggle("hidden", which !== "style");
        });
      });

      $("#mainToggleBtn")?.addEventListener("click", toggleDemoEnabled);
      $("#capsuleToggle")?.addEventListener("click", toggleDemoEnabled);
      $("#popupToggleBtn")?.addEventListener("click", toggleDemoEnabled);

      $("#trackSelect")?.addEventListener("change", (ev) => {
        demoTrack = ev.target.value;
        syncDemoSubtitleUI();
      });

      $("#demoUploadBtn")?.addEventListener("click", () => {
        const dockStatus = $("#dockStatus");
        if (dockStatus) dockStatus.textContent = t("dock.statusUpload");
      });

      $("#demoPlayBtn")?.addEventListener("click", () => setDemoPlayback(!demoPlaying));
      $("#demoScrubTrack")?.addEventListener("click", (ev) => {
        const rect = ev.currentTarget.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
        demoSeconds = Math.round(ratio * 2285);
        demoLineIdx = Math.floor(ratio * 3) % 3;
        const curEl = $("#demoCurTime");
        const fillEl = $("#demoScrubFill");
        if (curEl) curEl.textContent = formatTime(demoSeconds);
        if (fillEl) fillEl.style.width = `${ratio * 100}%`;
        syncDemoSubtitleUI();
      });

      $$("[data-off]").forEach((btn) => {
        btn.addEventListener("click", () => {
          demoOffset = Math.round((demoOffset + parseFloat(btn.getAttribute("data-off"))) * 10) / 10;
          syncDemoSubtitleUI();
        });
      });
      $("#valOff")?.addEventListener("click", () => { demoOffset = 0; syncDemoSubtitleUI(); });

      $$("[data-size]").forEach((btn) => {
        btn.addEventListener("click", () => {
          demoSize = Math.max(14, Math.min(40, demoSize + parseInt(btn.getAttribute("data-size"), 10)));
          syncDemoSubtitleUI();
        });
      });

      $$("[data-pos]").forEach((btn) => {
        btn.addEventListener("click", () => {
          demoPos = Math.max(38, Math.min(260, demoPos + parseInt(btn.getAttribute("data-pos"), 10)));
          syncDemoSubtitleUI();
        });
      });

      $$("[data-bg]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const bg = btn.getAttribute("data-bg");
          $$("[data-bg]").forEach((b) => b.classList.toggle("active", b === btn));
          const subLine = $("#subLine");
          if (!subLine) return;
          subLine.classList.remove("bg-frosted", "bg-outline");
          if (bg === "frosted") subLine.classList.add("bg-frosted");
          if (bg === "outline") subLine.classList.add("bg-outline");
        });
      });

      $$("[data-color]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const color = btn.getAttribute("data-color");
          $$("[data-color]").forEach((b) => b.classList.toggle("active", b === btn));
          const subLine = $("#subLine");
          if (subLine) subLine.style.color = color;
        });
      });

      document.addEventListener("keydown", (ev) => {
        const tag = (ev.target && ev.target.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        if (ev.key === "c" || ev.key === "C") toggleDemoEnabled();
        else if (ev.key === "[") { demoOffset = Math.round((demoOffset - 0.1) * 10) / 10; syncDemoSubtitleUI(); }
        else if (ev.key === "]") { demoOffset = Math.round((demoOffset + 0.1) * 10) / 10; syncDemoSubtitleUI(); }
      });

      setupDockDragging();

      $$(".select-pkg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pkg = btn.getAttribute("data-pkg");
          const sel = $("#fPackage");
          if (sel && pkg) sel.value = pkg;
        });
      });

      const feedback = $("#formFeedback");
      const subForm = $("#inquiryForm");
      const subSubmit = $("#subSubmitBtn");
      subForm?.addEventListener("submit", async (ev) => {
        ev.preventDefault();
        if (($("#fHoney")?.value || "").trim()) return;
        const name = ($("#fName")?.value || "").trim();
        const email = ($("#fEmail")?.value || "").trim();
        if (!name || !email) {
          if (feedback) { feedback.innerHTML = t("form.missing"); feedback.classList.remove("hidden"); }
          return;
        }
        if (!isValidEmail(email)) {
          if (feedback) { feedback.innerHTML = t("form.invalidEmail"); feedback.classList.remove("hidden"); }
          return;
        }
        await sendDirectForm({
          subject: t("form.mailSubject") + name,
          replyto: email,
          name: name,
          email: email,
          platform: ($("#fPlatform")?.value || "").trim() || "-",
          package: $("#fPackage")?.value || "-",
          language: ($("#fLang")?.value || "").trim() || "-",
          message: ($("#fMessage")?.value || "").trim() || "-",
          source: "https://bymiavero.com/titulky.html"
        }, subSubmit, "form.submit", feedback, subForm);
      });

      $("#copyFormBtn")?.addEventListener("click", async () => {
        const ok = await copyToClipboard(buildSubtitlesInquiryText());
        if (ok && feedback) { feedback.innerHTML = t("form.copiedOk"); feedback.classList.remove("hidden"); }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

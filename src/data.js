// Contenuti reali CORE829 (fonte: core829.net). Nessun dato inventato.

/** I 15 progetti online di CORE829, con screenshot e logo ufficiali. m = esiste lo screenshot mobile reale. */
export const CLIENTS = {
  onespec:   { name: 'OneSpec',               url: 'https://www.onespec.eu/',               domain: 'onespec.eu',               img: 'onespec-eu',               logo: 'onespec', m: '#0d7e5f' },
  winex:     { name: 'Winex',                 url: 'https://www.winex.ro/it',               domain: 'winex.ro',                 img: 'winex-ro',                 logo: 'winex', m: '#f9f9fa' },
  andromedia:{ name: 'Andromedia Web',        url: 'https://andromediaweb-it.vercel.app/',  domain: 'andromediaweb-it.vercel.app', img: 'andromediaweb-it-vercel-app', logo: 'andromedia', m: '#f8f8f8' },
  doctorhaus:{ name: 'Doctor Haus',           url: 'https://doctor-haus.com',               domain: 'doctor-haus.com',          img: 'doctor-haus-com',          logo: 'doctor-haus', m: '#cfd5d6' },
  revive:    { name: 'Revive App',            url: 'https://getrevive.app',                 domain: 'getrevive.app',            img: 'getrevive-app',            logo: 'revive' },
  bidwyz:    { name: 'Bidwyz',                url: 'https://bidwyz.com',                    domain: 'bidwyz.com',               img: 'bidwyz-com',               logo: 'bidwyz' },
  dbyoung:   { name: 'DBYoung',               url: 'https://www.dbyoung.it',                domain: 'dbyoung.it',               img: 'dbyoung-it',               logo: 'dbyoung', m: '#120905' },
  eventsdb:  { name: 'Eventi DBYoung',        url: 'https://events.dbyoung.it',             domain: 'events.dbyoung.it',        img: 'events-dbyoung-it',        logo: 'events-dbyoung', m: '#18140f' },
  giemme:    { name: 'Giemme Doors & Service',url: 'https://giemmedoors.it',                domain: 'giemmedoors.it',           img: 'giemmedoors-it',           logo: 'giemme-doors' },
  canapa:    { name: 'Dottor Canapa',         url: 'https://dottorcanapa.com/',             domain: 'dottorcanapa.com',         img: 'dottorcanapa-com',         logo: 'dottor-canapa' },
  sara:      { name: 'Sara Calligrafia',      url: 'https://saracalligrafia.com/',          domain: 'saracalligrafia.com',      img: 'saracalligrafia-com',      logo: 'sara-calligrafia', m: '#ffffff' },
  office:    { name: 'The Office Agency',     url: 'https://theofficeagency.it/',           domain: 'theofficeagency.it',       img: 'theofficeagency-it',       logo: 'the-office-agency' },
  quartoatto:{ name: 'QuartoAtto',            url: 'https://quartoatto.com/',               domain: 'quartoatto.com',           img: 'quartoatto-com',           logo: 'quartoatto' },
  ceraunavolta:{ name: "C'era Una Volta",     url: 'https://gelateriaceraunavolta.com/',    domain: 'gelateriaceraunavolta.com',img: 'gelateriaceraunavolta-com',logo: 'cera-una-volta' },
  recon:     { name: 'Recon',                 url: null,                                    domain: 'recon',                    img: 'recon',                    logo: null },
};

/**
 * Carosello hero: [cliente, dispositivo, sfondo].
 * phone = screenshot mobile reale; laptop / browser = screenshot desktop reale.
 */
export const RING = [
  ['doctorhaus', 'phone', 't-soft'],
  ['revive', 'laptop', 't-red'],
  ['dbyoung', 'phone', 't-ink'],
  ['quartoatto', 'browser', 't-grey'],
  ['onespec', 'phone', 't-soft'],
  ['bidwyz', 'laptop', 't-ink'],
  ['eventsdb', 'phone', 't-red'],
  ['giemme', 'browser', 't-soft'],
  ['andromedia', 'phone', 't-grey'],
  ['canapa', 'laptop', 't-soft'],
  ['winex', 'phone', 't-ink'],
  ['office', 'browser', 't-red'],
  ['sara', 'phone', 't-soft'],
  ['recon', 'laptop', 't-grey'],
  ['ceraunavolta', 'browser', 't-ink'],
];

/** Ordine nella galleria finale. */
export const SHOWCASE = ['doctorhaus', 'revive', 'quartoatto', 'bidwyz', 'giemme', 'dbyoung', 'onespec', 'canapa', 'recon', 'eventsdb', 'andromedia', 'sara', 'winex', 'office', 'ceraunavolta'];

/** Cartelle per settore: ogni cartella apre 3 screenshot reali. */
export const FOLDERS = [
  { key: 'f_saas',   tint: '#7b6cff', items: ['revive', 'bidwyz', 'recon'] },
  { key: 'f_retail', tint: '#ff2743', items: ['quartoatto', 'canapa', 'ceraunavolta'] },
  { key: 'f_home',   tint: '#e8a64a', items: ['doctorhaus', 'giemme', 'winex'] },
  { key: 'f_events', tint: '#c9a46b', items: ['dbyoung', 'eventsdb', 'sara'] },
  { key: 'f_b2b',    tint: '#20b486', items: ['onespec', 'andromedia', 'office'] },
];

/** Servizi (da core829.net/it/servizi). link = pagina reale del servizio. */
export const SERVICES = [
  { k: 's1', img: 'onespec-eu',        link: 'https://core829.net/it/servizi' },
  { k: 's2', img: 'getrevive-app',     link: 'https://core829.net/it/servizi/webdesign' },
  { k: 's3', img: 'giemmedoors-it',    link: 'https://core829.net/it/servizi/webdesign' },
  { k: 's4', img: 'bidwyz-com',        link: 'https://core829.net/it/servizi/webapp' },
  { k: 's5', img: 'quartoatto-com',    link: 'https://ecommerce.core829.net' },
  { k: 's6', img: 'dottorcanapa-com',  link: 'https://core829.net/it/servizi/seo' },
  { k: 's7', img: 'recon',             link: 'https://cyber.core829.net' },
  { k: 's8', img: 'dbyoung-it',        link: 'https://core829.net/it/servizi/marketing' },
  { k: 's9', img: 'events-dbyoung-it', link: 'https://core829.net/it/contatti' },
];

/**
 * Style Lab: dieci linguaggi visivi. score = [leggibilità, accessibilità, performance, longevità] su 5,
 * secondo il giudizio del nostro team (dichiarato come tale nella pagina).
 */
export const STYLES = [
  { id: 'minimal', score: [5, 5, 5, 5], css: `.card {
  background: #ffffff;
  border: 1px solid #e4e4e7;
  border-radius: 12px;
}
.button {
  background: #141416;
  color: #ffffff;
  border-radius: 8px;
}` },
  { id: 'material', score: [5, 5, 5, 3], css: `.card {
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 1px 3px rgba(0,0,0,.12),
              0 6px 16px rgba(0,0,0,.08);
}
.button {
  background: #6750a4;
  color: #ffffff;
  border-radius: 20px;
}` },
  { id: 'neumorphism', score: [2, 1, 4, 2], css: `.card {
  background: #e6e7ee;
  border-radius: 24px;
  box-shadow:  9px  9px 18px #c3c4ca,
              -9px -9px 18px #ffffff;
}
.button:active {
  box-shadow: inset  5px  5px 10px #c3c4ca,
              inset -5px -5px 10px #ffffff;
}` },
  { id: 'glass', score: [3, 3, 3, 4], css: `.card {
  background: rgba(255,255,255,.14);
  border: 1px solid rgba(255,255,255,.32);
  border-radius: 20px;
  backdrop-filter: blur(18px) saturate(1.6);
}` },
  { id: 'liquid', score: [3, 2, 2, 4], css: `.glass {
  background: rgba(255,255,255,.06);
  border-radius: 28px;
  backdrop-filter: blur(3px) saturate(1.9)
                   brightness(1.08);
  box-shadow:
    inset 0 1px 1px rgba(255,255,255,.75),
    inset 0 -1px 1px rgba(255,255,255,.2),
    0 12px 32px rgba(0,0,0,.22);
}` },
  { id: 'brutal', score: [4, 4, 5, 4], css: `.card {
  background: #ffe14d;
  border: 3px solid #000000;
  border-radius: 10px;
  box-shadow: 6px 6px 0 #000000;
}
.button:hover {
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0 #000000;
}` },
  { id: 'clay', score: [4, 3, 4, 3], css: `.card {
  background: #f1dcff;
  border-radius: 32px;
  box-shadow:
    0 18px 30px -10px rgba(120,60,160,.35),
    inset -8px -8px 16px rgba(120,60,160,.18),
    inset  8px  8px 16px rgba(255,255,255,.75);
}` },
  { id: 'skeuo', score: [4, 4, 3, 2], css: `.button {
  background: linear-gradient(#fdfdfd, #d6d6dc);
  border: 1px solid #9a9aa2;
  border-radius: 10px;
  box-shadow: inset 0 1px 0 #ffffff,
              0 2px 3px rgba(0,0,0,.3);
}` },
  { id: 'aurora', score: [4, 4, 3, 4], css: `.hero {
  background:
    radial-gradient(40% 50% at 20% 30%, #7b6cff, transparent),
    radial-gradient(40% 50% at 80% 60%, #ff2743, transparent),
    #0d0d12;
}
.card {
  background: rgba(13,13,18,.55);
  border: 1px solid rgba(255,255,255,.08);
}` },
  { id: 'neon', score: [3, 2, 4, 3], css: `.card {
  background: #0b0b12;
  border: 1px solid #22f3ff;
  border-radius: 14px;
  box-shadow: 0 0 0 1px rgba(34,243,255,.2),
              0 0 24px rgba(34,243,255,.35);
}
.title { text-shadow: 0 0 12px #22f3ff; }` },
];

/** Testi per lingua. L'italiano dei nodi statici è nell'HTML; qui ci sono i contenuti dinamici + l'inglese. */
export const T = {
  it: {
    tw_hero: ['lancio.', 'sito web.', 'brand.', 'prodotto.'],
    tw_about: ['siamo CORE829.', 'siamo designer.', 'siamo ingegneri.', 'siamo il tuo team.'],
    tw_cta: ['Progettiamola.', 'Costruiamola.', 'Lanciamola.'],
    f_saas: ['Web App & SaaS', 'Piattaforme, dashboard e marketplace'],
    f_retail: ['Retail & Food', 'Boutique, shop online e locali'],
    f_home: ['Casa & Industria', 'Produttori, serramenti e abitazioni'],
    f_events: ['Eventi & Creativi', 'Artisti, location e cerimonie'],
    f_b2b: ['Agenzie & B2B', 'Configuratori e servizi alle imprese'],
    f_next: ['Il prossimo è il tuo', 'Questa cartella ha ancora tre posti'],
    f_open: 'Apri',
    f_count: 'progetti',
    f_next_cta: 'Parliamone',
    svc: {
      s1: ['Discovery & Strategia', 'Prima le domande', 'Capiamo chi sono i tuoi clienti e cosa deve succedere sul sito. Obiettivi misurabili prima di qualsiasi pixel.', ['Analisi', 'Obiettivi', 'Roadmap']],
      s2: ['UI/UX su misura', 'Esperienza utente', 'Interfacce disegnate su chi le userà davvero. Prototipi cliccabili, test, revisioni: finché è semplice.', ['Wireframe', 'Prototipi', 'Revisioni']],
      s3: ['Brand & Design system', 'Coerenza ovunque', 'Componenti, tipografia e colori che restano coerenti su ogni pagina e ogni canale, anche fra due anni.', ['Design system', 'Componenti', 'Brand']],
      s4: ['Sviluppo Web & WebApp', 'Full-stack su misura', 'Piattaforme B2B e B2C, gestionali e CRM verticali costruiti sui processi reali, non su quelli ideali.', ['Full-stack', 'RBAC', 'API', 'Pagamenti']],
      s5: ['E-commerce', 'Costruito per vendere', 'Il tuo brand, un catalogo chiaro e un checkout in pochi passaggi. Pagamenti e spedizioni già collegati.', ['Catalogo', 'Checkout', 'Spedizioni']],
      s6: ['SEO tecnica', 'Farsi trovare', 'Core Web Vitals, schema markup e una struttura che i motori di ricerca capiscono al primo colpo.', ['Core Web Vitals', 'Schema', 'On-page']],
      s7: ['Sicurezza & Performance', 'Standard enterprise', 'Header di sicurezza OWASP, validazione lato server, zero chiavi esposte. Pagine leggere, caricamento rapido.', ['OWASP', 'Performance', 'Cybersecurity']],
      s8: ['Marketing a 360°', 'Organico e Paid', 'Social, contenuti e campagne su Meta Ads e Google Ads con un\'unica strategia, misurata sul fatturato.', ['Meta Ads', 'Google Ads', 'Content']],
      s9: ['Foto & Video', 'Dal nostro studio', 'Foto e video di prodotto e copertura dei tuoi eventi, pronti per il sito e per i social.', ['Prodotto', 'Eventi', 'Social']],
    },
    collab: [
      ['Progetto chiuso', 'Sai già cosa ti serve? Ti diamo un prezzo fisso, tempi chiari e milestone. Niente sorprese a metà strada.', ['Perimetro definito e condiviso', 'Roadmap e milestone chiare', 'Prezzo concordato a monte']],
      ['Retainer mensile', 'Vuoi un team tecnico che resti? Ogni mese sviluppiamo, manuteniamo e miglioriamo, con priorità decise insieme.', ['Priorità continue di sviluppo', 'Manutenzione e monitoraggio', 'SLA concordati']],
      ['Partnership', 'Hai un prodotto con potenziale? Lo costruiamo insieme e condividiamo il rischio, perché crediamo nei numeri quanto te.', ['Allineamento su metriche di successo', 'Investimento condiviso', 'Focus su crescita e trazione']],
    ],
    values: ['Precisione, dal codice alle virgole', 'Meno parole, meno passaggi, più risultati', 'Qualità enterprise, nei tempi promessi', 'Un unico referente, nessuna sorpresa'],
    quote_subject: 'Richiesta preventivo — CORE829 Design',
    book: 'it',
    lab_names: { minimal: 'Minimal', material: 'Material', neumorphism: 'Neumorphism', glass: 'Glassmorphism', liquid: 'Liquid Glass', brutal: 'Neo-brutalism', clay: 'Claymorphism', skeuo: 'Skeuomorfismo', aurora: 'Aurora', neon: 'Neon' },
    lab: {
      minimal: ['Scuola svizzera, anni \'50 · oggi Linear, Stripe', 'Griglia, tipografia e spazio bianco fanno tutto il lavoro. La gerarchia nasce da dimensioni, peso e allineamento, non dagli effetti.', 'Siti corporate, SaaS e portfolio: quando deve parlare il contenuto.', 'Brand giocosi o per bambini: rischia di sembrare freddo.'],
      material: ['Google, 2014', 'Superfici che si comportano come fogli di carta: l\'elevazione dice cosa sta sopra cosa e ogni tocco ha una risposta visibile.', 'App e gestionali con tante interazioni e tanti stati.', 'Brand di lusso: ha un\'aria molto "Google".'],
      neumorphism: ['Dribbble, 2019–2020', 'Elementi estrusi dallo stesso materiale dello sfondo, con luce in alto a sinistra e ombra in basso a destra. Morbido e tattile, ma con pochissimo contrasto.', 'Piccoli widget, domotica, concept.', 'Form e interfacce critiche: i controlli si distinguono a fatica. Serio problema di accessibilità.'],
      glass: ['macOS Big Sur e Windows Fluent, 2020', 'Pannelli di vetro smerigliato: sfocano ciò che c\'è dietro e lasciano passare il colore. Profondità senza peso.', 'Modali, barre di navigazione e overlay sopra foto o gradienti.', 'Sfondi piatti (il vetro sparisce) e testi lunghi: il contrasto cambia con lo sfondo.'],
      liquid: ['Apple, iOS 26 (2025)', 'L\'evoluzione del vetro: più trasparente, con bordi che catturano la luce e riflessi che si muovono con te. Sembra un materiale, non un effetto.', 'Controlli flottanti, tab bar e player: elementi sopra i contenuti.', 'Pagine dense di testo e dispositivi lenti: è l\'effetto più pesante da disegnare.'],
      brutal: ['Gumroad, Figma, 2021–2022', 'Bordi neri spessi, ombre piene senza sfocatura, colori saturi e testi grossi. Sembra fatto a mano di proposito, ed è proprio il punto.', 'Brand giovani, creator e prodotti che vogliono farsi notare.', 'Settori dove la fiducia conta più del carattere, come banche e sanità.'],
      clay: ['Dribbble, 2021', 'Forme gonfie come plastilina: angoli molto tondi, luci e ombre interne e un\'ombra esterna morbida. 3D senza 3D.', 'App per bambini, fintech consumer, onboarding.', 'Interfacce professionali dense: occupa tanto spazio.'],
      skeuo: ['iPhone OS fino a iOS 6, 2007–2013', 'Imita i materiali veri: metallo, pelle, vetro lucido. Ogni controllo ti dice come si usa perché somiglia a un oggetto reale.', 'Strumenti audio, giochi, prodotti che vogliono un tocco artigianale.', 'Prodotti che devono crescere in fretta: ogni dettaglio va disegnato e mantenuto.'],
      aurora: ['Stripe e Linear, 2021 → oggi', 'Sfumature morbide che si muovono piano dietro superfici pulite. Danno energia e un\'aria tech premium senza bisogno di illustrazioni.', 'Hero di SaaS, lanci di prodotto, AI.', 'Quando ogni sezione ha il suo gradiente: diventa rumore.'],
      neon: ['Gaming e cultura cyber, 2018 → oggi', 'Fondo scuro, colori fluorescenti e bagliori come tubi al neon. Notturno, tecnico, con tanta personalità.', 'Gaming, eventi, musica elettronica, tool per sviluppatori.', 'Letture lunghe e pubblico ampio: il bagliore stanca la vista.'],
    },
    lab_score: ['Leggibilità', 'Accessibilità', 'Performance', 'Longevità'],
    lab_use: 'Usalo per',
    lab_avoid: 'Evitalo per',
    lab_copy: 'Copia il CSS',
    lab_copied: 'Copiato ✓',
    lab_play: 'Riproduci',
    lab_pause: 'Pausa',
  },
  en: {
    tw_hero: ['launch.', 'website.', 'brand.', 'product.'],
    tw_about: ["we're CORE829.", "we're designers.", "we're engineers.", "we're your team."],
    tw_cta: ["Let's design it.", "Let's build it.", "Let's launch it."],
    f_saas: ['Web Apps & SaaS', 'Platforms, dashboards and marketplaces'],
    f_retail: ['Retail & Food', 'Boutiques, online shops and venues'],
    f_home: ['Home & Industry', 'Manufacturers, window frames and homes'],
    f_events: ['Events & Creatives', 'Artists, venues and ceremonies'],
    f_b2b: ['Agencies & B2B', 'Configurators and business services'],
    f_next: ['The next one is yours', 'This folder still has three spots'],
    f_open: 'Open',
    f_count: 'projects',
    f_next_cta: "Let's talk",
    svc: {
      s1: ['Discovery & Strategy', 'Questions first', 'We learn who your customers are and what the site needs to achieve. Measurable goals before a single pixel.', ['Analysis', 'Goals', 'Roadmap']],
      s2: ['Custom UI/UX', 'User experience', 'Interfaces designed for the people who will actually use them. Clickable prototypes, tests, reviews: until it feels simple.', ['Wireframes', 'Prototypes', 'Reviews']],
      s3: ['Brand & Design system', 'Consistent everywhere', 'Components, type and colour that stay consistent on every page and every channel, even two years from now.', ['Design system', 'Components', 'Brand']],
      s4: ['Web & WebApp development', 'Custom full-stack', 'B2B and B2C platforms, management tools and vertical CRMs built on real processes, not ideal ones.', ['Full-stack', 'RBAC', 'API', 'Payments']],
      s5: ['E-commerce', 'Built to sell', 'Your brand, a clear catalogue and a checkout in a few steps. Payments and shipping already connected.', ['Catalogue', 'Checkout', 'Shipping']],
      s6: ['Technical SEO', 'Get found', 'Core Web Vitals, schema markup and a structure search engines understand at first glance.', ['Core Web Vitals', 'Schema', 'On-page']],
      s7: ['Security & Performance', 'Enterprise standards', 'OWASP security headers, server-side validation, zero exposed keys. Light pages, fast loading.', ['OWASP', 'Performance', 'Cybersecurity']],
      s8: ['360° Marketing', 'Organic and Paid', 'Social, content and paid campaigns on Meta Ads and Google Ads, under one strategy and measured on revenue.', ['Meta Ads', 'Google Ads', 'Content']],
      s9: ['Photo & Video', 'From our studio', 'Product photo and video and coverage of your events, ready for your website and social channels.', ['Product', 'Events', 'Social']],
    },
    collab: [
      ['Fixed project', 'Already know what you need? You get a fixed price, clear timing and milestones. No surprises halfway through.', ['Defined, shared scope', 'Clear roadmap and milestones', 'Price agreed upfront']],
      ['Monthly retainer', 'Want a tech team that sticks around? Every month we build, maintain and improve, with priorities set together.', ['Continuous development priorities', 'Maintenance and monitoring', 'Agreed SLAs']],
      ['Partnership', 'Got a product with potential? We build it together and share the risk, because we believe in the numbers as much as you do.', ['Alignment on success metrics', 'Shared investment', 'Focus on growth and traction']],
    ],
    values: ['Precision, from code to commas', 'Fewer words, fewer steps, more results', 'Enterprise quality, on the promised date', 'One point of contact, no surprises'],
    quote_subject: 'Quote request — CORE829 Design',
    book: 'en',
    lab_names: { minimal: 'Minimal', material: 'Material', neumorphism: 'Neumorphism', glass: 'Glassmorphism', liquid: 'Liquid Glass', brutal: 'Neo-brutalism', clay: 'Claymorphism', skeuo: 'Skeuomorphism', aurora: 'Aurora', neon: 'Neon' },
    lab: {
      minimal: ['Swiss school, 1950s · today Linear, Stripe', 'Grid, type and white space do all the work. Hierarchy comes from size, weight and alignment, not from effects.', 'Corporate sites, SaaS and portfolios: when the content should talk.', 'Playful or kids\' brands: it can feel cold.'],
      material: ['Google, 2014', 'Surfaces that behave like sheets of paper: elevation tells you what sits on top of what, and every touch gets a visible response.', 'Apps and dashboards with lots of interactions and states.', 'Luxury brands: it looks very "Google".'],
      neumorphism: ['Dribbble, 2019–2020', 'Elements extruded from the same material as the background, lit from the top left and shaded bottom right. Soft and tactile, but with very little contrast.', 'Small widgets, smart-home panels, concepts.', 'Forms and critical UI: controls are hard to tell apart. A serious accessibility issue.'],
      glass: ['macOS Big Sur and Windows Fluent, 2020', 'Frosted glass panels: they blur what\'s behind and let colour through. Depth without weight.', 'Modals, navigation bars and overlays on top of photos or gradients.', 'Flat backgrounds (the glass disappears) and long text: contrast changes with the background.'],
      liquid: ['Apple, iOS 26 (2025)', 'The evolution of glass: clearer, with edges that catch the light and highlights that move with you. It feels like a material, not an effect.', 'Floating controls, tab bars and players: things that sit above content.', 'Text-heavy pages and slow devices: it\'s the heaviest effect to render.'],
      brutal: ['Gumroad, Figma, 2021–2022', 'Thick black borders, solid unblurred shadows, saturated colours and big type. It looks hand-made on purpose, and that\'s the point.', 'Young brands, creators and products that want to stand out.', 'Sectors where trust matters more than character, like banking and healthcare.'],
      clay: ['Dribbble, 2021', 'Puffy shapes like modelling clay: very round corners, inner lights and shadows and a soft outer shadow. 3D without 3D.', 'Kids\' apps, consumer fintech, onboarding.', 'Dense professional interfaces: it takes a lot of space.'],
      skeuo: ['iPhone OS up to iOS 6, 2007–2013', 'Imitates real materials: metal, leather, glossy glass. Every control tells you how to use it because it looks like a real object.', 'Audio tools, games, products that want a crafted feel.', 'Products that must scale fast: every detail has to be drawn and maintained.'],
      aurora: ['Stripe and Linear, 2021 → today', 'Soft gradients drifting slowly behind clean surfaces. Energy and a premium tech feel without any illustration.', 'SaaS heroes, product launches, AI.', 'When every section gets its own gradient: it turns into noise.'],
      neon: ['Gaming and cyber culture, 2018 → today', 'Dark backgrounds, fluorescent colours and glows like neon tubes. Nocturnal, technical, full of personality.', 'Gaming, events, electronic music, developer tools.', 'Long reads and broad audiences: the glow tires the eyes.'],
    },
    lab_score: ['Readability', 'Accessibility', 'Performance', 'Longevity'],
    lab_use: 'Use it for',
    lab_avoid: 'Avoid it for',
    lab_copy: 'Copy the CSS',
    lab_copied: 'Copied ✓',
    lab_play: 'Play',
    lab_pause: 'Pause',
    // Nodi statici
    nav_work: 'Work', nav_services: 'Services', nav_lab: 'Style Lab', nav_method: 'Process', nav_about: 'About', nav_book: 'Book', nav_cta: 'Request a quote',
    hero_eyebrow: 'CORE829 · Design studio', hero_l1: 'From idea', hero_l2: 'to',
    hero_lead: 'We design websites and interfaces that look like you, not like a template. Every pixel has a job: show who you are and get visitors to take action.',
    hero_note: 'all real sites, live right now',
    cta_book: 'Book a call', hero_work: 'See the work', toast: 'Part of CORE829 · Software, AI and Marketing',
    logos_title: "Brands that trusted us", stat1: 'Enterprise clients served', stat2: 'Projects live', stat3: 'Services under one roof', stat4: 'Ways to work together',
    work_eyebrow: 'Clients & Case Studies', work_title: 'Real projects. Real clients. Live today.',
    work_lead: 'Fifteen live sites, from a window configurator to an artisan gelato shop. Open a folder: inside is the work as it is online now.',
    work_all: 'All projects on core829.net', work_note: 'go on, open one',
    svc_eyebrow: 'What we do', svc_title: 'Everything you need, under one roof.',
    svc_lead: 'Strategy, design, code and marketing speak the same language because the same team does them. No hand-offs, no broken telephone.', svc_dot: 'Explore',
    lab_eyebrow: 'Free resource · Style Lab', lab_title: 'Ten interface styles, tested live.',
    lab_lead: 'Neumorphism, glassmorphism, liquid glass… everyone talks about them, but how do they behave on a real button, card or player? Pick a style and watch the same components change their skin. Free, no sign-up.',
    lab_note: 'free, take the CSS', lab_auto: 'Auto tour', lab_judgement: 'Our team\'s opinion, after years of real projects.',
    lab_tbl: 'Quick comparison', lab_tbl_style: 'Style',
    lab_now: 'Now playing', lab_track: 'From idea to launch', lab_artist: 'CORE829 Studio',
    lab_product: 'Orbit lamp', lab_product_sub: 'Brushed aluminium', lab_add: 'Add',
    lab_visits: 'Visits', lab_week: 'this week · demo', lab_settings: 'Settings', lab_notif: 'Notifications', lab_dark: 'Night mode', lab_bright: 'Brightness', lab_search: 'Search…',
    m_eyebrow: 'How we work', m_title: 'Four steps. No surprises.',
    m_lead: 'First we understand, then we design, then we build. Always in that order. That way you always know what\'s happening, and who\'s accountable for it.',
    st1_t: 'Discovery', st2_t: 'Design & Build', st3_t: 'Delivery', st4_t: 'Growth',
    st1: 'We sit down with you (online works too) and ask a lot of questions. Who your customers are, what the site needs to achieve, how we\'ll know it works. Measurable goals before any pixel.',
    st2: 'Wireframes, then design, then code. We show you the work at every stage, not just at the end: fixing a draft is cheap, fixing a finished site isn\'t.',
    st3: 'Tests on real phones, speed, technical SEO, security. Then we go live together, with a plan B ready just in case.',
    st4: 'On launch day we look at numbers, not compliments. We measure, fix and improve, so the site grows with your business.',
    a_eyebrow: 'About us', a_hello: 'Hello,', a_role: 'Design · Development · Marketing — one team',
    a_p1: 'We\'re the CORE829 team: designers, developers and creatives under one roof. We built the studio to bring together two things that rarely live in the same room: the precision of people who write software and the eye of people who design.',
    a_p2: 'We work with Italian and European companies from Roman, Romania. Every project has one point of contact who follows it from the first message to launch day, and beyond.',
    a_sign: 'The CORE829 team',
    a_more: 'More about CORE829', a_badge_role: 'Founder · Leadership', a_badge_top: 'Founder', values_title: 'What we care about',
    c_eyebrow: 'How we can work together', c_link: 'No off-the-shelf packages: every quote is written for you',
    reveal: "Launch day isn't the end of the work. It's when the real work starts: <em>we stay with you after go-live</em>, keep the site fast, secure and up to date, and help it grow.",
    care_band: 'Maintenance plan active', care1: 'Monitoring', care2: 'Updates', care4: 'Continuous improvements',
    after1_eyebrow: 'After launch', after1_title: 'After launch, we stay.',
    after1_p: 'Monitoring, updates, backups and small continuous improvements, done by the same people who built the site. They know every line because they wrote it.',
    tag_maint: 'Maintenance', tag_sec: 'Security',
    after2_eyebrow: 'Growth', after2_title: 'Then we bring the people.', organic: 'Organic',
    after2_p: 'A beautiful site with no visitors is a painting in the basement. Organic social, content and paid campaigns on Meta Ads and Google Ads, all landing on pages designed to convert.',
    faq_title: 'The questions we get asked most.',
    faq_lead: 'Something else on your mind? Write to <a href="mailto:hello@core829.net">hello@core829.net</a>. We reply within 24–48 business hours.',
    q1: 'What kind of projects do you take on?', a1: 'Full-stack web apps, custom websites, B2B automations, desktop software and integrated AI solutions. We cover the whole cycle: design, development, deployment and marketing.',
    q2: 'Do you use templates?', a2: 'No. Every site starts from a blank page and your brand identity. We use our own component system to work fast, but what you get is designed for you.',
    q3: 'How long does a project take?', a3: 'It depends on scope. The most common projects (websites and web apps) take 4 to 12 weeks. You get timelines and milestones in writing with the quote.',
    q4: 'How much does a website cost?', a4: 'It depends on what you really need, which is why we don\'t sell fixed packages. After a first call we send a written quote, item by item. Reference prices are on <a href="https://core829.net/en/prezzi">core829.net</a>.',
    q5: 'Do you work outside Italy?', a5: 'Yes, fully online, with clients across Europe. We are a company registered in Romania and work in Italian, English and Romanian.',
    q6: 'What happens after launch?', a6: 'If you want, we stay: monitoring, updates, backups and continuous improvements. The maintenance plan is optional and agreed with you.',
    cta_note: 'We reply within 24–48 business hours', cta_l1: 'Got an idea?',
    cta_form_pre: 'Prefer a form? It goes straight to our team.', cta_form: 'Fill in the form on core829.net',
    f_web: 'Web design', f_webapp: 'Web apps',
    cta_lead: 'Write us a couple of lines: what you do, what you\'d like, by when. We\'ll reply within 24–48 business hours with the right questions and a first plan.', cta_mail: 'Write to sales@core829.net',
    foot_claim: 'The design studio of CORE829 SRL. We design and build custom digital products, from idea to launch.',
    foot_made: 'Designed and hand-coded by CORE829 · Roman, RO',
    f_seo: 'SEO', f_mkt: '360° Marketing', f_all: 'All services', f_company: 'Company', f_prices: 'Pricing', f_examples: 'Design examples',
    f_careers: 'Careers', f_contacts: 'Contact', f_write: 'Write to us', f_top: 'Back to top', f_rights: 'All rights reserved.', f_terms: 'Terms of Service',
  },
};

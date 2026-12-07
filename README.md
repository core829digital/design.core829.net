# design.core829.net

Sito vetrina dello studio di design di **CORE829 SRL**: web design, web app, e-commerce, SEO e marketing. Tutti i contenuti (clienti, servizi, metodo, contatti, dati societari) sono presi da [core829.net](https://core829.net).

Oltre al portfolio, la pagina contiene lo **Style Lab**: una risorsa gratuita e interattiva che mostra gli stessi componenti (player, card prodotto, statistiche, impostazioni) in dieci stili di interfaccia: Minimal, Material, Neumorphism, Glassmorphism, Liquid Glass, Neo-brutalism, Claymorphism, Skeuomorfismo, Aurora e Neon. Per ogni stile ci sono quando usarlo, quando evitarlo, un giudizio del team e il CSS da copiare.

## Stack

- **Vite 8**: dev server con ricarica automatica e build di produzione minificata.
- **JavaScript e CSS vanilla**, senza framework. Tutte le animazioni girano in un unico loop `requestAnimationFrame`.
- **Lenis**: smooth scroll.
- **Font self-hosted** (Inter variable, JetBrains Mono e Caveat per le note scritte a mano, tramite `@fontsource`). Nessuna chiamata a Google Fonts, quindi il sito è conforme al GDPR.
- **Lingue**: italiano e inglese (pulsante IT/EN nella navbar). L'italiano è la lingua principale; l'inglese si attiva dal pulsante EN oppure con `?lang=en` nell'indirizzo.
- **`prefers-reduced-motion`**: con questa impostazione attiva tutte le animazioni vengono disattivate e i contenuti restano visibili e statici.

## Struttura

```
index.html          markup, meta SEO, JSON-LD, sprite SVG delle icone
src/main.js         animazioni e interazioni (preloader, carosello 3D, corda, badge, split, wordmark…)
src/style.css       design system (token brand core829.net, layout, responsive)
src/data.js         dati: clienti, anello hero, cartelle progetti, servizi, stili dello Style Lab, testi IT/EN
public/brand/       simbolo e icona CORE829 ufficiali
public/work/        screenshot dei siti dei clienti (webp 1440 / 720)
public/work/m/      screenshot mobile reali (390 px) usati nei telefoni della hero
public/logos/       loghi dei clienti
```

## Anteprima in locale

Requisiti: Node.js 20.19 o superiore.

```bash
npm install
npm run dev
```

Il browser si apre su `http://localhost:5173`. Ogni modifica si vede subito.

## Build di produzione

```bash
npm run build     # genera la cartella dist/
npm run preview   # anteprima della build
```

Il contenuto di `dist/` è statico e funziona con percorsi relativi. Si può pubblicare su Vercel, Netlify, Cloudflare Pages o qualsiasi hosting, puntando lì il sottodominio `design.core829.net`.

## Modifiche rapide

- **Colori del brand**: variabili `:root` in cima a `src/style.css` (`--accent`, `--ink`, `--paper`…).
- **Clienti, servizi, testi**: `src/data.js`. I testi inglesi della pagina sono in `T.en`.
- **Stili dello Style Lab**: array `STYLES` in `src/data.js` (punteggi e CSS mostrato) e variabili `.lab[data-style=…]` in `src/style.css`.
- **Dispositivi della hero**: array `RING` in `src/data.js` (cliente, tipo di dispositivo, tinta).
- **Nuovo progetto in portfolio**: aggiungi lo screenshot in `public/work/` (`nome-1440.webp` e `nome-720.webp`), poi la voce in `CLIENTS` e in `FOLDERS` / `SHOWCASE`.

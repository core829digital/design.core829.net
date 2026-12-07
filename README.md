# design.core829.net

Sito vetrina dello studio di design di **CORE829 SRL**: siti web, UI/UX, brand identity, SEO, marketing e servizi foto/video per eventi.

## Stack

- **HTML5 + CSS + JavaScript vanilla** — un solo file `index.html`, nessun framework, nessuna dipendenza a runtime.
- **Vite** — solo come strumento di sviluppo (dev server con ricarica automatica) e build di produzione minificata.
- Font: Bricolage Grotesque + Inter (Google Fonts).
- Lingue: italiano / inglese (pulsante IT/EN nella navbar; inglese automatico per browser non IT/RO).

## Anteprima in locale

Requisiti: Node.js 20.19 o superiore.

```bash
npm install
npm run dev
```

Si apre il browser su `http://localhost:5173`. Ogni modifica a `index.html` si aggiorna subito.

## Build di produzione

```bash
npm run build     # genera la cartella dist/
npm run preview   # anteprima della build
```

Il contenuto di `dist/` è statico: si può pubblicare su Vercel, Netlify, Cloudflare Pages o qualsiasi hosting, puntando il sottodominio `design.core829.net`.

## Personalizzazione rapida

- **Colori del brand**: in cima al `<style>` in `index.html`, blocco `BRAND TOKENS` (`--accent`, `--ink`, `--paper`).
- **Email di contatto**: link `mailBtn` nella sezione `#contact`.
- **Testi inglesi**: oggetto `EN` nello script in fondo alla pagina.

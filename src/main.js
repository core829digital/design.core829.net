import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import '@fontsource-variable/inter';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/caveat/latin-500.css';
import './style.css';
import { CLIENTS, RING, SHOWCASE, FOLDERS, SERVICES, STYLES, T } from './data.js';

/* =========================================================================
   Utilità
   ========================================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const img = (name, w = 720) => `work/${name}-${w}.webp`;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
let VW = innerWidth;
let VH = innerHeight;

/* =========================================================================
   Lingua
   ========================================================================= */
const IT_HTML = new Map();
$$('[data-i18n]').forEach((el) => IT_HTML.set(el, el.innerHTML));
const qsLang = new URLSearchParams(location.search).get('lang');
// L'italiano è sempre la lingua principale: l'inglese si attiva solo dal pulsante EN o con ?lang=en.
let lang = qsLang === 'en' ? 'en' : 'it';
const L = () => T[lang];
const tr = (it, en) => (lang === 'it' ? it : en);

// I link a core829.net puntano alla stessa pagina nella lingua attiva (/it/... oppure /en/...).
// Va chiamata dopo aver costruito anche i contenuti dinamici (servizi, cartelle...).
function localizeLinks() {
  $$('a[href*="//core829.net/it"], a[data-href-it]').forEach((a) => {
    a.dataset.hrefIt ??= a.getAttribute('href');
    a.href = lang === 'en' ? a.dataset.hrefIt.replace('//core829.net/it', '//core829.net/en') : a.dataset.hrefIt;
  });
}

function applyStatic() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    el.innerHTML = lang === 'en' && T.en[k] != null ? T.en[k] : IT_HTML.get(el);
  });
  const btn = $('#langBtn');
  btn.textContent = lang === 'it' ? 'EN' : 'IT';
  btn.setAttribute('aria-label', lang === 'it' ? 'Switch to English' : "Passa all'italiano");
  $$('[data-book]').forEach((a) => (a.href = `https://bookings.core829.net/book/intro-call?lang=${L().book}`));
  $('#quoteLink').href = `mailto:sales@core829.net?subject=${encodeURIComponent(L().quote_subject)}`;
  $('#labSearch').placeholder = tr('Cerca…', 'Search…');
  $('#labSearch').setAttribute('aria-label', tr('Cerca', 'Search'));
  $$('[data-aria-en]').forEach((el) => {
    el.dataset.ariaIt ??= el.getAttribute('aria-label');
    el.setAttribute('aria-label', lang === 'en' ? el.dataset.ariaEn : el.dataset.ariaIt);
  });
  $('#labAuto').title = tr('Tour automatico', 'Auto tour');
  $('#labBig').textContent = tr('12.480', '12,480');
  splitHeads();
}

/* Titoli h2: ogni parola in una maschera, per l'ingresso a cascata. */
function splitHeads() {
  $$('.split-h').forEach((h) => {
    let wi = 0;
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const o = document.createElement('span');
          o.className = 'wd';
          const i = document.createElement('span');
          i.textContent = part;
          i.style.setProperty('--wi', wi++);
          o.appendChild(i);
          frag.appendChild(o);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('wd')) walk(n);
    });
    walk(h);
  });
}

/* =========================================================================
   Contenuti dinamici (da data.js)
   ========================================================================= */
function buildRing() {
  $('#ring').innerHTML = RING.map(([k, kind, tint]) => {
    const c = CLIENTS[k];
    const desk = `<img src="${img(c.img)}" alt="" loading="eager" decoding="async">`;
    let dev;
    if (kind === 'phone') {
      const top = c.m || '#ffffff';
      const dark = parseInt(top.slice(1, 3), 16) * 0.299 + parseInt(top.slice(3, 5), 16) * 0.587 + parseInt(top.slice(5, 7), 16) * 0.114 < 140;
      dev = `<div class="dev-phone"><div class="ph-screen"><div class="ph-status${dark ? ' dark' : ''}" style="background:${top}"><span>9:41</span><span class="isl"></span><span class="ico"><i></i><i></i><i></i><b></b></span></div><img src="work/m/${c.img}.webp" alt="" loading="eager" decoding="async"><div class="ph-bar"><span class="ph-url">${esc(c.domain)}</span></div></div></div>`;
    } else if (kind === 'laptop') {
      dev = `<div class="dev-laptop"><div class="scr">${desk}</div><div class="base"></div></div>`;
    } else {
      dev = `<div class="dev-browser"><div class="bar"><i></i><i></i><i></i><span>${esc(c.domain)}</span></div>${desk}</div>`;
    }
    const cap = kind === 'laptop' ? `<span class="cap">${esc(c.domain)}</span>` : '';
    return `<div class="tile ${tint} k-${kind}">${dev}${cap}</div>`;
  }).join('');
}

function buildLogos() {
  const list = Object.values(CLIENTS).filter((c) => c.logo);
  const one = (hidden) => list.map((c) => `<a href="${c.url}" target="_blank" rel="noopener"${hidden ? ' aria-hidden="true" tabindex="-1"' : ''}><img src="logos/${c.logo}.webp" alt="${hidden ? '' : esc(c.name)}" loading="lazy" height="32"></a>`).join('');
  $('#logosTrack').innerHTML = one(false) + one(true);
}

function buildFolders() {
  const t = L();
  const html = FOLDERS.map((f) => {
    const [title, sub] = t[f.key];
    const shots = f.items.map((k) => `<div class="f-shot"><img src="${img(CLIENTS[k].img)}" alt="${esc(CLIENTS[k].name)}" loading="lazy" decoding="async"></div>`).join('');
    const list = f.items.map((k) => {
      const c = CLIENTS[k];
      return c.url ? `<a href="${c.url}" target="_blank" rel="noopener">${esc(c.name)} ↗</a>` : `<a href="#contatti">${esc(c.name)}</a>`;
    }).join('');
    const tab = `<span class="f-tab mono"><b>${String(f.items.length).padStart(2, '0')}</b> ${esc(t.f_count)}</span>`;
    return `<article class="folder rv" style="--tint:${f.tint}">${tab}<div class="f-shots">${shots}</div><div class="f-front"><h3>${esc(title)}</h3><p>${esc(sub)}</p><div class="f-list">${list}</div><button class="f-btn" type="button" aria-label="${esc(t.f_open)}: ${esc(title)}" aria-pressed="false"><svg><use href="#i-arrow"/></svg></button></div></article>`;
  }).join('');
  const [nt, ns] = t.f_next;
  const plus = '<div class="f-shot"><svg><use href="#i-plus"/></svg></div>';
  const next = `<article class="folder next rv" style="--tint:#ff2743"><div class="f-shots">${plus}${plus}${plus}</div><div class="f-front"><h3>${esc(nt)}</h3><p>${esc(ns)}</p><div class="f-list"><a href="#contatti">${esc(t.f_next_cta)} →</a></div><a class="f-btn" href="#contatti" aria-label="${esc(t.f_next_cta)}"><svg><use href="#i-arrow"/></svg></a></div></article>`;
  const box = $('#folders');
  box.innerHTML = html + next;
  const cols = VW > 1100 ? 3 : VW > 760 ? 2 : 1;
  $$('.folder', box).forEach((el, i) => { el.style.setProperty('--d', `${(i % cols) * 0.08}s`); io.observe(el); });
  // Su touch non esiste l'hover: il pulsante apre/chiude la cartella.
  $$('button.f-btn', box).forEach((btn) => btn.addEventListener('click', () => {
    const f = btn.closest('.folder');
    const open = !f.classList.contains('open');
    f.classList.toggle('open', open);
    btn.setAttribute('aria-pressed', String(open));
  }));
}

function buildServices() {
  const t = L();
  $('#svcList').innerHTML = SERVICES.map((s, i) => {
    const [title, sub, desc, tags] = t.svc[s.k];
    return `<li class="svc-row rv" data-i="${i}"><a href="${s.link}"><span class="svc-n">${String(i + 1).padStart(2, '0')}</span><span class="svc-t"><h3>${esc(title)}</h3><span>${esc(sub)}</span></span><span class="svc-d"><p>${esc(desc)}</p><span class="svc-tags">${tags.map((g) => `<span>${esc(g)}</span>`).join('')}</span></span><span class="svc-go"><svg><use href="#i-arrow"/></svg></span></a></li>`;
  }).join('');
  $('#svcReel').innerHTML = SERVICES.map((s) => `<img src="${img(s.img)}" alt="" loading="lazy" decoding="async">`).join('');
  $$('#svcList .rv').forEach((el) => io.observe(el));
}

function buildValues() {
  const row = L().values.map((v) => `<span>${esc(v)}</span>`).join('');
  $('#valuesTrack').innerHTML = row + row.replace(/<span>/g, '<span aria-hidden="true">');
}

function buildGallery() {
  const one = (hidden) => SHOWCASE.map((k) => {
    const c = CLIENTS[k];
    const inner = `<img src="${img(c.img)}" alt="${hidden ? '' : esc(c.name)}" loading="lazy" decoding="async"><span>${esc(c.domain)}</span>`;
    const h = hidden ? ' aria-hidden="true" tabindex="-1"' : '';
    return c.url ? `<a href="${c.url}" target="_blank" rel="noopener"${h}>${inner}</a>` : `<a href="#contatti"${h}>${inner}</a>`;
  }).join('');
  $('#galleryTrack').innerHTML = one(false) + one(true);
}

/* =========================================================================
   Typewriter (parola che si cancella e si riscrive, con evidenziatore)
   ========================================================================= */
class Typewriter {
  constructor(el, key) {
    this.el = el;
    this.key = key;
    this.run = 0;
  }
  words() { return L()[`tw_${this.key}`]; }
  start() {
    const id = ++this.run;
    const hl = $('.tw-hl', this.el);
    const words = this.words();
    hl.textContent = words[0];
    if (REDUCED) return;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      let i = 0;
      for (;;) {
        await wait(2300);
        if (id !== this.run) return;
        let w = hl.textContent;
        while (w.length) { w = w.slice(0, -1); hl.textContent = w; await wait(42); if (id !== this.run) return; }
        await wait(260);
        i = (i + 1) % words.length;
        const next = words[i];
        for (let n = 1; n <= next.length; n++) { hl.textContent = next.slice(0, n); await wait(78 + Math.random() * 40); if (id !== this.run) return; }
      }
    })();
  }
}
const typers = $$('[data-tw]').map((el) => new Typewriter(el, el.dataset.tw));

/* =========================================================================
   Reveal on scroll + contatori
   ========================================================================= */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
$$('.rv, .rv-note, .stats').forEach((el) => io.observe(el));

const countIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const el = e.target;
    const to = +el.dataset.count;
    if (REDUCED) { el.textContent = to; return; }
    const t0 = performance.now();
    const step = (t) => { const p = clamp((t - t0) / 1400); el.textContent = Math.round(easeOut(p) * to); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}, { threshold: 0.6 });
$$('[data-count]').forEach((el) => countIO.observe(el));

/* =========================================================================
   Lenis
   ========================================================================= */
const lenis = REDUCED ? null : new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.4 });
let scrollY = window.scrollY;
let velocity = 0;
if (lenis) {
  lenis.stop();
  lenis.on('scroll', (l) => { scrollY = l.scroll; velocity = l.velocity; });
} else {
  addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });
}
function scrollToTarget(target, offset = -90) {
  if (typeof target === 'string') target = target === '#top' ? 0 : $(target);
  if (target == null) return;
  if (lenis) lenis.scrollTo(target, { offset: target === 0 ? 0 : offset, duration: 1.6 });
  else if (target === 0) scrollTo({ top: 0 });
  else target.scrollIntoView();
}

/* =========================================================================
   Navigazione: link attivo con pillola che scorre, barra di avanzamento
   ========================================================================= */
const nav = $('#nav');
const burger = $('#burger');
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const hash = a.getAttribute('href');
  if (hash.length < 2) return;
  e.preventDefault();
  nav.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  scrollToTarget(hash);
});
burger.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
});
$('#langBtn').addEventListener('click', () => setLang(lang === 'it' ? 'en' : 'it'));

const navLinks = $$('.nav-links a');
const navInd = $('#navInd');
const sections = navLinks.map((a) => $(a.getAttribute('href')));
let lastY = 0;
let activeIdx = -2;
let hoverLink = null;
let maxScroll = 1;
function placeInd(a) {
  if (!a) { navInd.style.setProperty('--o', '0'); return; }
  navInd.style.setProperty('--x', `${a.offsetLeft}px`);
  navInd.style.setProperty('--w', `${a.offsetWidth}px`);
  navInd.style.setProperty('--o', '1');
}
navLinks.forEach((a) => {
  a.addEventListener('pointerenter', () => { hoverLink = a; placeInd(a); });
  a.addEventListener('pointerleave', () => { hoverLink = null; placeInd(navLinks[activeIdx]); });
});
function updateNav() {
  const dy = scrollY - lastY;
  if (Math.abs(dy) > 4) {
    nav.classList.toggle('hide', dy > 0 && scrollY > 240 && !nav.classList.contains('open'));
    lastY = scrollY;
  }
  let idx = -1;
  sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < VH * 0.4) idx = i; });
  if (idx === sections.length - 1 && $('#collabCard').getBoundingClientRect().top < VH * 0.4) idx = -1;
  if (idx !== activeIdx) {
    activeIdx = idx;
    navLinks.forEach((a, i) => a.classList.toggle('active', i === idx));
    if (!hoverLink) placeInd(navLinks[idx]);
  }
  $('#navProgress').style.setProperty('--p', clamp(scrollY / maxScroll).toFixed(4));
  $('#toast').classList.toggle('show', document.body.classList.contains('ready') && scrollY < VH * 0.6);
}
const measureScroll = () => { maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight); };
new ResizeObserver(measureScroll).observe(document.body);

/* Pulsanti magnetici (solo con mouse) */
function initMagnetic() {
  if (!FINE || REDUCED) return;
  $$('.btn-duo').forEach((el) => {
    el.dataset.mag = '';
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.translate = `${(x * 0.18).toFixed(1)}px ${(y * 0.32).toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });
}

/* =========================================================================
   Hero: carosello 3D curvo (cilindro visto dall'interno)
   ========================================================================= */
const ring = { offset: 0, tiles: [], tw: 260, gap: 18, R: 1000 };
function layoutRing() {
  ring.tiles = $$('#ring .tile');
  const wrap = $('.ring-wrap');
  const boxH = wrap.clientHeight - 2 * (parseFloat(getComputedStyle(wrap).getPropertyValue('--bleed')) || 0);
  ring.th = Math.min(boxH * 0.9, clamp(VW * 0.2, 170, 290) * 1.16);
  ring.tw = ring.th / 1.16;
  ring.gap = ring.tw * 0.07;
  ring.R = clamp(VW * 0.78, 620, 1180);
  $('#ring').style.setProperty('--tw', `${ring.tw}px`);
  $('#ring').style.setProperty('--th', `${ring.th}px`);
}
function drawRing(dt) {
  const s = ring.tw + ring.gap;
  const total = s * ring.tiles.length;
  if (!REDUCED) ring.offset = (ring.offset + dt * (34 + Math.abs(velocity) * 22)) % total;
  for (let i = 0; i < ring.tiles.length; i++) {
    let x = ((i * s - ring.offset) % total + total) % total;
    if (x > total / 2) x -= total;
    const a = x / ring.R;
    const el = ring.tiles[i];
    if (Math.abs(a) > 1.3) { el.style.opacity = '0'; continue; }
    el.style.opacity = '1';
    el.style.transform = `translate3d(${(ring.R * Math.sin(a)).toFixed(1)}px,0,${(ring.R * (1 - Math.cos(a)) * 0.82).toFixed(1)}px) rotateY(${(-a).toFixed(4)}rad)`;
  }
}

/* =========================================================================
   Servizi: anteprima che segue il cursore
   ========================================================================= */
const pv = { el: $('#svcPreview'), dot: $('#svcDot'), reel: $('#svcReel'), x: -999, y: 0, tx: -999, ty: 0, dx: -999, dy: 0, on: false, s: 0 };
if (FINE) {
  const list = $('#svcList');
  list.addEventListener('pointerover', (e) => {
    const row = e.target.closest('.svc-row');
    if (!row) return;
    const i = +row.dataset.i;
    pv.reel.style.transform = `translateY(${-i * 100}%)`;
    if (!pv.on) { pv.x = pv.tx; pv.y = pv.ty; }
    pv.on = true;
    pv.el.classList.add('on');
  });
  list.addEventListener('pointerleave', () => { pv.on = false; pv.el.classList.remove('on'); });
  addEventListener('pointermove', (e) => { pv.tx = e.clientX; pv.ty = e.clientY; }, { passive: true });
}
function drawPreview() {
  if (!FINE) return;
  if (!pv.on && pv.s < 0.002) return;
  pv.x = lerp(pv.x, pv.tx, 0.14);
  pv.y = lerp(pv.y, pv.ty, 0.14);
  pv.dx = lerp(pv.dx, pv.tx, 0.4);
  pv.dy = lerp(pv.dy, pv.ty, 0.4);
  pv.s = lerp(pv.s, pv.on ? 1 : 0, 0.16);
  const rot = clamp((pv.tx - pv.x) * 0.06, -10, 10);
  pv.el.style.transform = `translate3d(${pv.x + 28}px,${pv.y - 100}px,0) rotate(${rot}deg) scale(${0.4 + pv.s * 0.6})`;
  pv.dot.style.transform = `translate3d(${pv.dx}px,${pv.dy}px,0) scale(${pv.s})`;
}

/* =========================================================================
   STYLE LAB — gli stessi componenti, dieci stili
   ========================================================================= */
const SWATCH = { minimal: '#141416', material: '#6750a4', neumorphism: '#c3c4ca', glass: '#7b6cff', liquid: '#3c8bff', brutal: '#ffd21f', clay: '#9b5de5', skeuo: '#2f6fde', aurora: '#a594ff', neon: '#22f3ff' };
const lab = { el: $('#lab'), info: $('.lab-info'), i: 0, auto: !REDUCED, timer: 0, dur: 7000, visible: false, playing: !REDUCED, t: 42, sec: -1, len: 209 };

function hlCSS(css) {
  return css.split('\n').map((line) => {
    const b = line.indexOf('{');
    const sel = b > -1 ? line.slice(0, b) : '';
    const rest = b > -1 ? line.slice(b) : line;
    const body = esc(rest).replace(/(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:px|%|deg|s)?)|([a-z-]+)(?=:)/g, (m, c, n, p) => (c ? `<span class="t-col">${c}</span>` : n ? `<span class="t-num">${n}</span>` : `<span class="t-prop">${p}</span>`));
    return (sel ? `<span class="t-sel">${esc(sel)}</span>` : '') + body;
  }).join('\n');
}

function buildLab() {
  const t = L();
  const tabs = $('#labTabs');
  tabs.innerHTML = '<span class="lab-ind" id="labInd" aria-hidden="true"></span>' + STYLES.map((s, i) => `<button type="button" role="tab" aria-selected="${i === lab.i}" data-i="${i}">${esc(t.lab_names[s.id])}</button>`).join('');
  $$('button', tabs).forEach((b) => b.addEventListener('click', () => { stopAuto(); setStyle(+b.dataset.i); }));
  const head = `<thead><tr><th scope="col">${tr('Stile', 'Style')}</th>${t.lab_score.map((s) => `<th scope="col">${esc(s)}</th>`).join('')}</tr></thead>`;
  const rows = STYLES.map((s, i) => `<tr data-i="${i}"><td><button type="button" style="--sw:${SWATCH[s.id]}">${esc(t.lab_names[s.id])}</button></td>${s.score.map((v, k) => `<td><span class="dots" role="img" aria-label="${esc(t.lab_score[k])}: ${v}/5">${[0, 1, 2, 3, 4].map((n) => `<i class="${n < v ? 'on' : ''}"></i>`).join('')}</span></td>`).join('')}</tr>`).join('');
  $('#labTable').innerHTML = `${head}<tbody>${rows}</tbody>`;
  $$('#labTable tbody button').forEach((b) => b.addEventListener('click', () => {
    stopAuto();
    setStyle(+b.closest('tr').dataset.i);
    scrollToTarget(lab.el, -110);
  }));
  setStyle(lab.i, true);
}

function moveLabInd() {
  const btn = $$('#labTabs button')[lab.i];
  const ind = $('#labInd');
  if (!btn || !ind) return;
  ind.style.setProperty('--x', `${btn.offsetLeft}px`);
  ind.style.setProperty('--w', `${btn.offsetWidth}px`);
  const tabs = $('#labTabs');
  tabs.classList.toggle('ovf', tabs.scrollWidth > tabs.clientWidth + 1);
  tabs.scrollTo({ left: btn.offsetLeft - tabs.clientWidth / 2 + btn.offsetWidth / 2, behavior: REDUCED ? 'auto' : 'smooth' });
  labTabsEdge();
}
function labTabsEdge() {
  const tabs = $('#labTabs');
  tabs.classList.toggle('at-end', tabs.scrollLeft + tabs.clientWidth >= tabs.scrollWidth - 2);
  tabs.classList.toggle('at-start', tabs.scrollLeft <= 2);
}

function setStyle(i, silent = false) {
  lab.i = i;
  const s = STYLES[i];
  const t = L();
  lab.el.dataset.style = s.id;
  $$('#labTabs button').forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
  moveLabInd();
  const [meta, desc, use, avoid] = t.lab[s.id];
  $('#labMeta').textContent = meta;
  $('#labName').textContent = t.lab_names[s.id];
  $('#labDesc').textContent = desc;
  $('#labUse').textContent = use;
  $('#labAvoid').textContent = avoid;
  $('#labScores').innerHTML = s.score.map((v, k) => `<div class="lab-score"><span>${esc(t.lab_score[k])}</span><span class="seg">${[0, 1, 2, 3, 4].map((n) => `<i style="--n:${n}" class="${n < v ? `on${v <= 2 ? ' low' : ''}` : ''}"></i>`).join('')}</span><b>${v}/5</b></div>`).join('');
  $('#labCode').innerHTML = hlCSS(s.css);
  $$('#labTable tbody tr').forEach((r, k) => r.classList.toggle('cur', k === i));
  if (!silent && !REDUCED) {
    lab.el.classList.remove('swap');
    lab.info.classList.remove('flip');
    void lab.el.offsetWidth;
    lab.el.classList.add('swap');
    lab.info.classList.add('flip');
  }
  const ind = $('#labInd');
  ind.classList.remove('run');
  void ind.offsetWidth;
  if (lab.auto && lab.visible) ind.classList.add('run');
}

function schedule() {
  clearTimeout(lab.timer);
  if (!lab.auto || !lab.visible) return;
  lab.timer = setTimeout(() => { setStyle((lab.i + 1) % STYLES.length); schedule(); }, lab.dur);
}
function stopAuto() {
  lab.auto = false;
  clearTimeout(lab.timer);
  lab.el.classList.remove('auto');
  $('#labAuto').setAttribute('aria-pressed', 'false');
  $('#labInd')?.classList.remove('run');
}
function initLab() {
  lab.el.style.setProperty('--dur', `${lab.dur}ms`);
  $('#labTabs').addEventListener('scroll', labTabsEdge, { passive: true });
  labTabsEdge();
  lab.el.classList.toggle('auto', lab.auto);
  $('#labAuto').setAttribute('aria-pressed', String(lab.auto));
  $('#labAuto').addEventListener('click', () => {
    if (lab.auto) { stopAuto(); return; }
    lab.auto = true;
    lab.el.classList.add('auto');
    $('#labAuto').setAttribute('aria-pressed', 'true');
    setStyle((lab.i + 1) % STYLES.length);
    schedule();
  });
  new IntersectionObserver(([e]) => {
    lab.visible = e.isIntersecting;
    if (lab.visible) { setStyle(lab.i, true); schedule(); } else clearTimeout(lab.timer);
  }, { threshold: 0.35 }).observe($('#labStage'));

  // Player
  const play = $('#labPlay');
  const setPlay = (on) => {
    lab.playing = on;
    play.setAttribute('aria-pressed', String(on));
    play.setAttribute('aria-label', on ? L().lab_pause : L().lab_play);
    lab.el.classList.toggle('paused', !on);
  };
  setPlay(lab.playing);
  play.addEventListener('click', () => setPlay(!lab.playing));
  $('#labPrev').addEventListener('click', () => { lab.t = 0; });
  $('#labNext').addEventListener('click', () => { lab.t = 0; setPlay(true); });
  // Aggiungi al carrello: feedback breve
  const add = $('#labAdd');
  add.addEventListener('click', () => {
    const span = $('span', add);
    add.classList.add('added');
    span.textContent = tr('Aggiunto ✓', 'Added ✓');
    clearTimeout(add._t);
    add._t = setTimeout(() => { add.classList.remove('added'); span.textContent = L().lab_add || 'Aggiungi'; }, 1400);
  });
  // Slider: riempimento
  const range = $('.lc-range input');
  const fill = () => range.style.setProperty('--v', `${range.value}%`);
  range.addEventListener('input', fill);
  fill();
  // Copia CSS
  const copy = $('#labCopy');
  copy.addEventListener('click', async () => {
    const css = STYLES[lab.i].css;
    try { await navigator.clipboard.writeText(css); } catch {
      const r = document.createRange();
      r.selectNodeContents($('#labCode'));
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(r);
    }
    const label = $('span', copy);
    copy.classList.add('ok');
    label.textContent = L().lab_copied;
    clearTimeout(copy._t);
    copy._t = setTimeout(() => { copy.classList.remove('ok'); label.textContent = L().lab_copy; }, 1600);
  });
  // Liquid glass: riflesso che segue il puntatore
  const stage = $('#labStage');
  const cards = $$('.lc', stage);
  stage.addEventListener('pointermove', (e) => {
    if (lab.el.dataset.style !== 'liquid') return;
    cards.forEach((c) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--lx', `${(e.clientX - r.left).toFixed(0)}px`);
      c.style.setProperty('--ly', `${(e.clientY - r.top).toFixed(0)}px`);
    });
  });
  // Interagire con i componenti ferma il tour automatico
  $$('input, .lc-btn, .lc-play, .lc-ic', stage).forEach((el) => el.addEventListener('pointerdown', stopAuto));
}
function drawLab(dt) {
  if (!lab.visible) return;
  if (lab.playing) lab.t = (lab.t + dt) % lab.len;
  $('#labProg').parentElement.style.setProperty('--pp', (lab.t / lab.len).toFixed(4));
  const sec = Math.floor(lab.t);
  if (sec !== lab.sec) {
    lab.sec = sec;
    $('#labTime').textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  }
}

/* =========================================================================
   Corda: si disegna con lo scroll attraverso le tappe e regge il badge
   ========================================================================= */
const zone = $('#ropeZone');
const rope = { svg: $('#rope'), fg: $('#ropeFg'), bg: $('#ropeBg'), head: $('#ropeHead'), len: 0, samples: [], pins: [], steps: $$('.step'), shown: 0, badgeLen: 0, ready: false };
function buildRope() {
  const zr = zone.getBoundingClientRect();
  const W = zone.clientWidth;
  const H = zone.scrollHeight;
  const rel = (el) => { const r = el.getBoundingClientRect(); return { x: r.left - zr.left + r.width / 2, y: r.top - zr.top + r.height / 2 }; };
  const head = $('.method-head').getBoundingClientRect();
  const narrow = VW < 760;
  const pins = $$('.ms-pin').map(rel);
  const start = narrow ? { x: pins[0].x, y: head.bottom - zr.top + 10 } : { x: Math.min(W * 0.72, head.right - zr.left + 220), y: head.top - zr.top + 40 };
  const pivotEl = $('#badgePivot').getBoundingClientRect();
  const end = { x: pivotEl.left - zr.left, y: pivotEl.top - zr.top };
  // Quando la corda riparte verso destra (il testo sta a destra del pin), prima scende dritta
  // lungo il pin e gira sotto il paragrafo, così non lo attraversa mai.
  const stepEls = $$('.step');
  const segLoops = [0, 1, 0, 1, 1]; // anse originali: start→p1, p1→p2, p2→p3, p3→p4, p4→badge
  let pts = [start, pins[0]];
  let loops = [segLoops[0]];
  for (let i = 0; i < pins.length; i++) {
    const next = i < pins.length - 1 ? pins[i + 1] : end;
    if (next.x > pins[i].x + 40) {
      const last = i === pins.length - 1;
      const by = stepEls[i].getBoundingClientRect().bottom - zr.top + (last ? 70 : 34);
      const below = { x: pins[i].x, y: last ? by : Math.min(by, next.y - 60) };
      pts.push(below);
      loops.push(0);
    }
    pts.push(next);
    loops.push(segLoops[i + 1]);
  }
  if (narrow) {
    // Su telefono la corda scende nel margine sinistro e attraversa solo lo spazio sopra il badge.
    const turn = { x: 8, y: pins[3].y + 90 };
    const gutter = { x: 8, y: end.y - 70 };
    pts = [start, ...pins, turn, gutter, end];
    loops = [0, 1, 0, 1, 0, 0, 0];
  }
  const r = narrow ? 26 : 52;
  const poly = [];
  for (let s = 0; s < pts.length - 1; s++) {
    const a = pts[s];
    const b = pts[s + 1];
    const dy = Math.max(60, b.y - a.y);
    const c1 = { x: a.x, y: a.y + dy * 0.55 };
    const c2 = { x: b.x, y: b.y - dy * 0.55 };
    const seglen = Math.hypot(b.x - a.x, b.y - a.y) + dy;
    const n = Math.max(40, Math.round(seglen / 3));
    const dir = b.x > a.x ? 1 : -1;
    for (let k = s === 0 ? 0 : 1; k <= n; k++) {
      const t = k / n;
      const u = 1 - t;
      let x = u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x;
      let y = u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y;
      if (loops[s] && t > 0.38 && t < 0.62) {
        const th = ((t - 0.38) / 0.24) * Math.PI * 2;
        x += r * Math.sin(th) * dir;
        y -= r * (1 - Math.cos(th));
      }
      poly.push([x, y]);
    }
  }
  const d = 'M' + poly.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
  rope.svg.setAttribute('width', W);
  rope.svg.setAttribute('height', H);
  rope.svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  rope.fg.setAttribute('d', d);
  rope.bg.setAttribute('d', d);
  rope.len = rope.fg.getTotalLength();
  rope.fg.style.strokeDasharray = `${rope.len} ${rope.len}`;
  // campioni: lunghezza -> y massima raggiunta (la corda ha anse, quindi y non è monotona)
  rope.samples = [];
  let maxY = -Infinity;
  for (let l = 0; l <= rope.len; l += 6) {
    const p = rope.fg.getPointAtLength(l);
    maxY = Math.max(maxY, p.y);
    rope.samples.push([l, maxY]);
  }
  maxY = Math.max(maxY, rope.fg.getPointAtLength(rope.len).y);
  rope.samples.push([rope.len, maxY]);
  const lenAtY = (y) => { let lo = 0, hi = rope.samples.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (rope.samples[m][1] <= y) lo = m; else hi = m - 1; } return rope.samples[lo][0]; };
  rope.pinLens = pins.map((p) => lenAtY(p.y + 2));
  rope.badgeLen = rope.len - 8;
  rope.lenAtY = lenAtY;
  rope.ready = true;
}
function drawRope() {
  if (!rope.ready) return;
  const zr = zone.getBoundingClientRect();
  if (zr.top > VH * 1.2 || zr.bottom < -VH * 0.5) return;
  const target = REDUCED ? rope.len : rope.lenAtY(VH * 0.62 - zr.top);
  rope.shown = REDUCED ? target : lerp(rope.shown, target, 0.2);
  const l = clamp(rope.shown, 0, rope.len);
  rope.fg.style.strokeDashoffset = (rope.len - l).toFixed(1);
  const p = rope.fg.getPointAtLength(l);
  rope.head.setAttribute('cx', p.x.toFixed(1));
  rope.head.setAttribute('cy', p.y.toFixed(1));
  rope.head.style.opacity = l > 2 && l < rope.len - 2 ? '1' : '0';
  rope.steps.forEach((s, i) => s.classList.toggle('on', l >= rope.pinLens[i] - 4));
  badge.attached = l >= rope.badgeLen;
}

/* =========================================================================
   Badge: pendolo smorzato, trascinabile, reagisce alla velocità di scroll
   ========================================================================= */
const badge = { el: $('#badge'), card: $('.badge-card'), th: 0, w: 0, drag: false, attached: false, drop: 0, last: 0 };
(function initBadge() {
  const el = badge.el;
  const pivot = () => { const r = $('#badgePivot').getBoundingClientRect(); return { x: r.left, y: r.top }; };
  el.addEventListener('pointerdown', (e) => { badge.drag = true; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', (e) => {
    if (!badge.drag) return;
    const p = pivot();
    const th = clamp(-Math.atan2(e.clientX - p.x, e.clientY - p.y), -1.2, 1.2);
    const now = performance.now();
    const dt = Math.max(16, now - (badge.last || now - 16)) / 1000;
    badge.w = (th - badge.th) / dt;
    badge.th = th;
    badge.last = now;
  });
  const up = () => { badge.drag = false; badge.last = 0; };
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
})();
function drawBadge(dt, t) {
  if (!badge.drag) {
    const idle = REDUCED ? 0 : Math.sin(t * 1.1) * 0.35;
    const kick = REDUCED ? 0 : clamp(velocity, -40, 40) * 0.05;
    const acc = -26 * badge.th - 2.1 * badge.w + idle + kick;
    badge.w += acc * dt;
    badge.th += badge.w * dt;
  }
  badge.drop = lerp(badge.drop, badge.attached || REDUCED ? 1 : 0, 0.08);
  const y = (1 - badge.drop) * -60;
  badge.el.style.opacity = (0.15 + badge.drop * 0.85).toFixed(3);
  badge.el.style.transform = `translateY(${y.toFixed(1)}px) rotate(${badge.th.toFixed(4)}rad)`;
  badge.card.style.setProperty('--sh', `${(-20 + badge.th * 180).toFixed(1)}%`);
}

/* =========================================================================
   Collaborazione: card scura che si espande + selettore a pillole
   ========================================================================= */
const collab = { card: $('#collabCard'), i: 0, timer: 0, t0: 0, paused: false, dur: 6000 };
function buildCollab() {
  const models = L().collab;
  $('#collabStage').innerHTML = models.map(([, desc, bullets], i) => `<div class="collab-slide${i === collab.i ? ' on' : ''}" role="tabpanel" id="cm${i}"><blockquote>${esc(desc)}</blockquote><ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join('<li aria-hidden="true">·</li>')}</ul></div>`).join('');
  $('#collabPills').innerHTML = models.map(([name], i) => `<button type="button" role="tab" aria-controls="cm${i}" aria-selected="${i === collab.i}"><i>${i + 1}</i><span>${esc(name)}</span></button>`).join('');
  $$('#collabPills button').forEach((b, i) => b.addEventListener('click', () => { showCollab(i); restartCollab(); }));
}
function showCollab(i) {
  collab.i = i;
  collab.t0 = performance.now();
  $$('.collab-slide').forEach((s, k) => s.classList.toggle('on', k === i));
  $$('#collabPills button').forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.style.setProperty('--cp', '0'); });
}
function restartCollab() {
  clearInterval(collab.timer);
  collab.t0 = performance.now();
  if (REDUCED) return;
  collab.timer = setInterval(() => showCollab((collab.i + 1) % 3), collab.dur);
}
collab.card.addEventListener('pointerenter', () => { clearInterval(collab.timer); collab.paused = true; });
collab.card.addEventListener('pointerleave', () => { collab.paused = false; restartCollab(); });
function drawCollab(now) {
  if (REDUCED) return;
  const pill = $$('#collabPills button')[collab.i];
  if (!pill) return;
  pill.style.setProperty('--cp', collab.paused ? '0' : clamp((now - collab.t0) / collab.dur).toFixed(3));
}

/* =========================================================================
   Testo che si illumina parola per parola
   ========================================================================= */
const reveal = { el: $('#revealText'), words: [] };
function splitReveal() {
  const wrap = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) wrap(n);
    });
  };
  wrap(reveal.el);
  reveal.words = $$('.w', reveal.el);
}

/* =========================================================================
   Card "dopo il lancio": checklist ciclica + imbuto marketing
   ========================================================================= */
function initAfter() {
  const items = $$('#careVis li');
  let k = 0;
  let timer = 0;
  const tickCare = () => {
    if (k < items.length) { items[k].classList.add('ok'); k++; timer = setTimeout(tickCare, 750); } else { timer = setTimeout(() => { items.forEach((li) => li.classList.remove('ok')); k = 0; timer = setTimeout(tickCare, 600); }, 1800); }
  };
  const vis = new IntersectionObserver(([e]) => {
    clearTimeout(timer);
    if (e.isIntersecting) { if (REDUCED) items.forEach((li) => li.classList.add('ok')); else tickCare(); }
  }, { threshold: 0.3 });
  vis.observe($('#careVis'));

  const box = $('#funnelDots');
  const placeDots = () => {
    const w = box.clientWidth;
    const sx = w / 320;
    const xs = [48, 92, 138, 182, 228, 272, 118, 205];
    box.innerHTML = xs.map((x, i) => {
      const x0 = x * sx;
      const cx = 160 * sx;
      const path = `path('M ${x0.toFixed(1)} 6 C ${x0.toFixed(1)} 70, ${cx.toFixed(1)} 100, ${cx.toFixed(1)} 168')`;
      return `<i class="${i % 3 === 1 ? 'r' : ''}" style="offset-path:${path};--dl:${(i * 0.45).toFixed(2)}s"></i>`;
    }).join('');
  };
  placeDots();
  new ResizeObserver(placeDots).observe(box);
  new IntersectionObserver(([e]) => $('#funnelVis').classList.toggle('funnel-vis-on', e.isIntersecting), { threshold: 0.2 }).observe($('#funnelVis'));
}

/* =========================================================================
   FAQ: carte impilate, una aperta alla volta
   ========================================================================= */
$$('.faq-q').forEach((q) => q.addEventListener('click', () => {
  const card = q.parentElement;
  const open = !card.classList.contains('is-open');
  $$('.faq-card').forEach((c) => { c.classList.remove('is-open'); $('.faq-q', c).setAttribute('aria-expanded', 'false'); });
  if (open) { card.classList.add('is-open'); q.setAttribute('aria-expanded', 'true'); }
}));

/* =========================================================================
   Split: le parole si separano, la card scura cresce e diventa la CTA
   ========================================================================= */
const split = { sec: $('#contatti'), card: $('#splitCard'), l: $('.sw-l'), r: $('.sw-r'), m: $('.sw-mark') };
function drawSplit(rect) {
  if (REDUCED) return;
  const total = split.sec.offsetHeight - VH;
  const p = clamp(-rect.top / total);
  const a = easeInOut(clamp(p / 0.46));
  const narrow = VW < 760;
  const Wf = Math.min(1240, VW - 2 * Math.max(VW * 0.05, 20));
  const Hf = Math.min(VH * (narrow ? 0.84 : 0.8), 760);
  const shift = a * VW * 0.5;
  split.l.style.transform = `translateX(${(-shift).toFixed(1)}px)`;
  split.r.style.transform = `translateX(${shift.toFixed(1)}px)`;
  split.m.style.transform = `scale(${(1 - a * 0.85).toFixed(3)}) rotate(${(a * 180).toFixed(1)}deg)`;
  split.m.style.opacity = (1 - a).toFixed(3);
  const st = split.card.style;
  st.setProperty('--cw', `${lerp(10, Wf, a).toFixed(1)}px`);
  st.setProperty('--ch', `${lerp(VH * 0.22, Hf, a).toFixed(1)}px`);
  st.setProperty('--cr', `${lerp(6, narrow ? 28 : 44, a).toFixed(1)}px`);
  // Il contenuto entra mentre la card si apre (effetto finestra), non dopo: niente "card vuota".
  st.setProperty('--co', clamp((p - 0.24) / 0.22).toFixed(3));
}

/* =========================================================================
   Footer: wordmark a trattini che ruotano verso il cursore
   ========================================================================= */
const field = { cv: $('#field'), pts: [], mx: -9999, my: -9999, active: false, visible: false, energy: 0 };
function buildField() {
  const cv = field.cv;
  const W = cv.parentElement.clientWidth;
  const cell = W < 700 ? 6 : 9;
  const off = document.createElement('canvas');
  const octx = off.getContext('2d');
  let fs = 100;
  octx.font = `700 ${fs}px "Inter Variable", Inter, sans-serif`;
  const word = 'CORE829';
  fs = Math.floor(fs * (W * 0.96) / octx.measureText(word).width);
  const H = Math.round(fs * 0.8);
  off.width = W;
  off.height = H;
  octx.font = `700 ${fs}px "Inter Variable", Inter, sans-serif`;
  octx.textBaseline = 'alphabetic';
  octx.textAlign = 'center';
  octx.fillStyle = '#000';
  octx.fillText(word, W / 2, H * 0.94);
  const data = octx.getImageData(0, 0, W, H).data;
  field.pts = [];
  for (let y = cell / 2; y < H; y += cell) {
    for (let x = cell / 2; x < W; x += cell) {
      if (data[(Math.round(y) * W + Math.round(x)) * 4 + 3] > 120) field.pts.push({ x, y, a: 0, k: 0 });
    }
  }
  const dpr = Math.min(devicePixelRatio || 1, 2);
  cv.width = W * dpr;
  cv.height = H * dpr;
  cv.style.height = `${H}px`;
  field.ctx = cv.getContext('2d');
  field.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  field.W = W;
  field.H = H;
  field.cell = cell;
  field.energy = 1;
}
function drawField() {
  if (!field.visible || !field.ctx || field.energy < 0.002) return;
  const { ctx, W, H, cell } = field;
  ctx.clearRect(0, 0, W, H);
  const R = cell * 18;
  let energy = 0;
  ctx.lineCap = 'round';
  for (const p of field.pts) {
    const dx = field.mx - p.x;
    const dy = field.my - p.y;
    const d = Math.hypot(dx, dy);
    const target = field.active ? clamp(1 - d / R) : 0;
    p.k = lerp(p.k, target, 0.12);
    const ang = p.k > 0.01 ? Math.atan2(dy, dx) : 0;
    let da = ang - p.a;
    da = Math.atan2(Math.sin(da), Math.cos(da));
    p.a += da * (0.08 + p.k * 0.3);
    if (p.k < 0.01) p.a *= 0.9;
    energy += p.k + Math.abs(p.a) * 0.05;
    const len = cell * (0.42 + p.k * 0.9);
    const c = Math.cos(p.a) * len * 0.5;
    const s = Math.sin(p.a) * len * 0.5;
    ctx.strokeStyle = p.k > 0.02 ? `rgba(255,${Math.round(lerp(120, 39, p.k))},${Math.round(lerp(140, 67, p.k))},${(0.45 + p.k * 0.55).toFixed(2)})` : 'rgba(168,168,173,.55)';
    ctx.lineWidth = cell < 8 ? 1.4 : 2;
    ctx.beginPath();
    ctx.moveTo(p.x - c, p.y - s);
    ctx.lineTo(p.x + c, p.y + s);
    ctx.stroke();
  }
  field.energy = field.active ? 1 : energy;
}
field.cv.addEventListener('pointermove', (e) => { const r = field.cv.getBoundingClientRect(); field.mx = e.clientX - r.left; field.my = e.clientY - r.top; field.active = true; field.energy = 1; });
field.cv.addEventListener('pointerleave', () => { field.active = false; });
new IntersectionObserver(([e]) => { field.visible = e.isIntersecting; field.energy = 1; }, { threshold: 0 }).observe(field.cv);

/* =========================================================================
   Ciclo principale
   ========================================================================= */
let prev = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - prev) / 1000);
  prev = now;
  if (lenis) lenis.raf(now);
  // letture
  const cRect = collab.card.getBoundingClientRect();
  const rRect = reveal.el.getBoundingClientRect();
  const sRect = split.sec.getBoundingClientRect();
  const heroVisible = scrollY < VH * 1.2;
  // scritture
  if (heroVisible) drawRing(dt);
  drawPreview();
  drawRope();
  drawBadge(dt, now / 1000);
  drawLab(dt);
  drawCollab(now);
  if (!REDUCED && cRect.top < VH && cRect.bottom > 0) {
    const p = clamp((VH - cRect.top) / (VH * 0.75));
    const e = easeOut(p);
    collab.card.style.setProperty('--s', (0.86 + 0.14 * e).toFixed(4));
    collab.card.style.setProperty('--r', `${(72 - 40 * e).toFixed(1)}px`);
  }
  if (!REDUCED && rRect.top < VH && rRect.bottom > 0) {
    const rp = clamp((VH * 0.82 - rRect.top) / (rRect.height + VH * 0.3));
    const lit = Math.floor(rp * reveal.words.length * 1.08);
    reveal.words.forEach((w, i) => w.classList.toggle('lit', i < lit));
  }
  if (sRect.top < VH && sRect.bottom > 0) drawSplit(sRect);
  drawField();
  updateNav();
  if (!lenis) velocity *= 0.9;
  requestAnimationFrame(frame);
}

/* =========================================================================
   Lingua: ricostruzione completa
   ========================================================================= */
function setLang(l) {
  lang = l;
  const u = new URL(location.href);
  if (l === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');
  history.replaceState(null, '', u);
  applyStatic();
  buildFolders();
  buildServices();
  buildValues();
  buildCollab();
  buildLab();
  localizeLinks();
  splitReveal();
  if (REDUCED) reveal.words.forEach((w) => w.classList.add('lit'));
  $('#labPlay').setAttribute('aria-label', lab.playing ? L().lab_pause : L().lab_play);
  typers.forEach((t) => t.start());
  requestAnimationFrame(() => { buildRope(); placeInd(navLinks[activeIdx]); moveLabInd(); });
}

/* =========================================================================
   Preloader e avvio
   ========================================================================= */
function buildTiles() {
  const cols = VW < 700 ? 5 : 9;
  const rows = 6;
  const tiles = $('#tiles');
  tiles.style.setProperty('--cols', cols);
  let html = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) html += `<i style="--td:${((c + r) * 0.045 + Math.random() * 0.06).toFixed(3)}s"></i>`;
  tiles.innerHTML = html;
}

async function boot() {
  applyStatic();
  buildRing();
  buildLogos();
  buildFolders();
  buildServices();
  buildValues();
  buildCollab();
  buildGallery();
  buildLab();
  localizeLinks();
  initLab();
  splitReveal();
  initAfter();
  initMagnetic();
  buildTiles();
  layoutRing();
  $('#year').textContent = new Date().getFullYear();
  if (REDUCED) reveal.words.forEach((w) => w.classList.add('lit'));

  // Avanzamento reale del preloader: font + immagini del carosello
  const loader = $('#loader');
  const count = $('#loaderCount');
  const assets = $$('#ring img');
  let done = 0;
  const total = assets.length + 1;
  const bump = () => { done++; count.textContent = String(Math.round((done / total) * 100)).padStart(2, '0'); };
  const waits = assets.map((im) => (im.complete ? Promise.resolve() : new Promise((r) => { im.addEventListener('load', r, { once: true }); im.addEventListener('error', r, { once: true }); })).then(bump));
  waits.push(document.fonts.ready.then(bump));
  const minTime = new Promise((r) => setTimeout(r, REDUCED ? 0 : 1200));
  const maxTime = new Promise((r) => setTimeout(r, 4000));
  await Promise.race([Promise.all([Promise.all(waits), minTime]), maxTime]);
  count.textContent = '100';

  buildField();
  buildRope();
  measureScroll();
  moveLabInd();
  requestAnimationFrame(frame);

  const finish = () => {
    loader.classList.add('done');
    document.body.classList.remove('is-loading');
    if (lenis) lenis.start();
  };
  document.body.classList.add('ready');
  typers.forEach((t) => t.start());
  restartCollab();
  if (REDUCED) { finish(); return; }
  loader.classList.add('tiling');
  setTimeout(finish, 1300);
}

let rT = 0;
addEventListener('resize', () => {
  clearTimeout(rT);
  rT = setTimeout(() => {
    VW = innerWidth;
    VH = innerHeight;
    layoutRing();
    buildField();
    buildRope();
    measureScroll();
    moveLabInd();
    placeInd(navLinks[activeIdx]);
  }, 150);
});
new ResizeObserver(() => { if (rope.ready) buildRope(); }).observe(zone);
addEventListener('load', () => { buildRope(); measureScroll(); });
document.fonts.ready.then(() => { moveLabInd(); placeInd(navLinks[activeIdx]); });

boot();

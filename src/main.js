import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import '@fontsource-variable/inter';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './style.css';
import { CLIENTS, SHOWCASE, FOLDERS, SERVICES, T } from './data.js';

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
let lang = qsLang === 'en' || qsLang === 'it' ? qsLang : (navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en';
const L = () => T[lang];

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
}

/* =========================================================================
   Contenuti dinamici (da data.js)
   ========================================================================= */
function buildRing() {
  const kinds = ['laptop', 'phone', 'float', 'laptop', 'phone', 'float'];
  const tints = ['t-ink', 't-soft', 't-red', 't-grey', 't-ink', 't-soft'];
  $('#ring').innerHTML = SHOWCASE.map((k, i) => {
    const c = CLIENTS[k];
    const kind = kinds[i % kinds.length];
    const tint = tints[(i * 5) % tints.length];
    const src = img(c.img);
    const dev = kind === 'laptop'
      ? `<div class="dev-laptop"><div class="scr"><img src="${src}" alt="" loading="eager" decoding="async"></div><div class="base"></div></div>`
      : kind === 'phone'
        ? `<div class="dev-phone"><img src="${src}" alt="" loading="eager" decoding="async"></div>`
        : `<div class="dev-float"><div class="bar"><i></i><i></i><i></i></div><img src="${src}" alt="" loading="eager" decoding="async"></div>`;
    return `<div class="tile ${tint}">${dev}<span class="cap">${esc(c.domain)}</span></div>`;
  }).join('');
}

function buildLogos() {
  const list = Object.values(CLIENTS).filter((c) => c.logo);
  const one = (hidden) => list.map((c) => `<a href="${c.url}" target="_blank" rel="noopener"${hidden ? ' aria-hidden="true" tabindex="-1"' : ''}><img src="logos/${c.logo}.webp" alt="${hidden ? '' : esc(c.name)}" loading="lazy" height="34"></a>`).join('');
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
    return `<article class="folder rv" style="--tint:${f.tint}"><div class="f-shots">${shots}</div><div class="f-front"><h3>${esc(title)}</h3><p>${esc(sub)}</p><div class="f-list">${list}</div><button class="f-btn" type="button" aria-label="${esc(t.f_open)}: ${esc(title)}" aria-pressed="false"><svg><use href="#i-arrow"/></svg></button></div></article>`;
  }).join('');
  const [nt, ns] = t.f_next;
  const plus = '<div class="f-shot"><svg><use href="#i-plus"/></svg></div>';
  const next = `<article class="folder next rv" style="--tint:#ff2743"><div class="f-shots">${plus}${plus}${plus}</div><div class="f-front"><h3>${esc(nt)}</h3><p>${esc(ns)}</p><div class="f-list"><a href="#contatti">${esc(t.f_next_cta)} →</a></div><a class="f-btn" href="#contatti" aria-label="${esc(t.f_next_cta)}"><svg><use href="#i-arrow"/></svg></a></div></article>`;
  const box = $('#folders');
  box.innerHTML = html + next;
  $$('.folder', box).forEach((el, i) => { el.style.setProperty('--d', `${(i % 2) * 0.08}s`); io.observe(el); });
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
    this.hl = $('.tw-hl', el);
    this.key = key;
    this.run = 0;
  }
  words() { return L()[`tw_${this.key}`]; }
  start() {
    const id = ++this.run;
    const words = this.words();
    this.hl.textContent = words[0];
    if (REDUCED) return;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      let i = 0;
      for (;;) {
        await wait(2300);
        if (id !== this.run) return;
        let w = this.hl.textContent;
        while (w.length) { w = w.slice(0, -1); this.hl.textContent = w; await wait(42); if (id !== this.run) return; }
        await wait(260);
        i = (i + 1) % words.length;
        const next = words[i];
        for (let n = 1; n <= next.length; n++) { this.hl.textContent = next.slice(0, n); await wait(78 + Math.random() * 40); if (id !== this.run) return; }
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
$$('.rv').forEach((el) => io.observe(el));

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
function scrollToTarget(hash) {
  const target = hash === '#top' ? 0 : $(hash);
  if (target == null) return;
  if (lenis) lenis.scrollTo(target, { offset: hash === '#top' ? 0 : -90, duration: 1.6 });
  else if (target === 0) scrollTo({ top: 0 });
  else target.scrollIntoView();
}

/* =========================================================================
   Navigazione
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
const sections = navLinks.map((a) => $(a.getAttribute('href')));
let lastY = 0;
function updateNav() {
  const dy = scrollY - lastY;
  if (Math.abs(dy) > 4) {
    nav.classList.toggle('hide', dy > 0 && scrollY > 240 && !nav.classList.contains('open'));
    lastY = scrollY;
  }
  let idx = -1;
  sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < VH * 0.4) idx = i; });
  navLinks.forEach((a, i) => a.classList.toggle('active', i === idx));
  $('#toast').classList.toggle('show', document.body.classList.contains('ready') && scrollY < VH * 0.6);
}

/* =========================================================================
   Hero: carosello 3D curvo (cilindro visto dall'interno)
   ========================================================================= */
const ring = { offset: 0, tiles: [], tw: 260, gap: 18, R: 1000 };
function layoutRing() {
  ring.tiles = $$('#ring .tile');
  const boxH = $('.ring-wrap').clientHeight;
  ring.th = Math.min(boxH * 0.86, clamp(VW * 0.19, 168, 272) * 1.16);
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
  $('#svcReel').style.display = 'block';
}
function drawPreview() {
  if (!FINE) return;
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
  let pts = [start, ...pins, end];
  let loops = [0, 1, 0, 1, 1];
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
const badge = { el: $('#badge'), th: 0, w: 0, drag: false, attached: false, drop: 0, last: 0 };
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
}

/* =========================================================================
   Collaborazione: card scura che si espande + selettore a pillole
   ========================================================================= */
const collab = { card: $('#collabCard'), i: 0, timer: 0 };
function buildCollab() {
  const models = L().collab;
  $('#collabStage').innerHTML = models.map(([, desc, bullets], i) => `<div class="collab-slide${i === collab.i ? ' on' : ''}" role="tabpanel" id="cm${i}"><blockquote>${esc(desc)}</blockquote><ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join('<li aria-hidden="true">·</li>')}</ul></div>`).join('');
  $('#collabPills').innerHTML = models.map(([name], i) => `<button type="button" role="tab" aria-controls="cm${i}" aria-selected="${i === collab.i}"><i>${i + 1}</i><span>${esc(name)}</span></button>`).join('');
  $$('#collabPills button').forEach((b, i) => b.addEventListener('click', () => { showCollab(i); restartCollab(); }));
}
function showCollab(i) {
  collab.i = i;
  $$('.collab-slide').forEach((s, k) => s.classList.toggle('on', k === i));
  $$('#collabPills button').forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
}
function restartCollab() {
  clearInterval(collab.timer);
  if (REDUCED) return;
  collab.timer = setInterval(() => showCollab((collab.i + 1) % 3), 6000);
}
collab.card.addEventListener('pointerenter', () => clearInterval(collab.timer));
collab.card.addEventListener('pointerleave', restartCollab);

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
  st.setProperty('--co', clamp((p - 0.42) / 0.16).toFixed(3));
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
  if (!REDUCED) {
    const p = clamp((VH - cRect.top) / (VH * 0.75));
    const e = easeOut(p);
    collab.card.style.setProperty('--s', (0.86 + 0.14 * e).toFixed(4));
    collab.card.style.setProperty('--r', `${(72 - 40 * e).toFixed(1)}px`);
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
  applyStatic();
  buildFolders();
  buildServices();
  buildValues();
  buildCollab();
  splitReveal();
  if (REDUCED) reveal.words.forEach((w) => w.classList.add('lit'));
  typers.forEach((t) => t.start());
  requestAnimationFrame(buildRope);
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
  splitReveal();
  initAfter();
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
  }, 150);
});
new ResizeObserver(() => { if (rope.ready) buildRope(); }).observe(zone);
addEventListener('load', () => { buildRope(); });

boot();

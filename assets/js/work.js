// Work Index (work/) and the three category screens (work/?room=uxui|branding|advertising).
// `room` is kept only as the URL parameter name for compatibility; nothing on screen says room.
// One HTML shell; the `room` query is the single source of state (pushState + popstate kept in sync).
import { PROJECTS, ROOMS, SITE, page, projectsInRoom, unroomedProjects, normalizeRoom, pad2, plural } from './data.js';
import { rollLinks, reduced } from './util.js';
import { resetWipe } from './transition.js';
import { visual, wireCards } from './cards.js';
import { galleryItem, catFeature, projHref } from './objects.js';
import { initWorkNav } from './work-nav.js';

const $ = (s, r = document) => r.querySelector(s);
const main = $('#workIndex');
document.querySelectorAll('[data-wordmark]').forEach((el) => { el.textContent = SITE.wordmark; });

const years = PROJECTS.map((p) => +p.year).filter(Boolean);
const YEARS = `${Math.min(...years)}–${Math.max(...years)}`;
const roomHref = (id) => (id === 'all' ? page('work/') : page(`work/?room=${id}`));

// ── state from URL ─────────────────────────────────────────
function readRoom() {
  const raw = new URLSearchParams(location.search).get('room');
  const id = normalizeRoom(raw);
  if (raw && raw !== id) { // unknown / legacy value → clean URL, keep hash
    const u = new URL(location.href);
    if (id === 'all') u.searchParams.delete('room'); else u.searchParams.set('room', id);
    history.replaceState(null, '', u);
  }
  return id;
}

// ── markup ─────────────────────────────────────────────────
const tabs = (active) => `<nav class="wi-tabs" aria-label="분야 선택"><div class="wi-tabs__in">
  <a href="${roomHref('all')}" data-room="all"${active === 'all' ? ' aria-current="page"' : ''}>All <sup>${pad2(PROJECTS.length)}</sup></a>
  ${ROOMS.map((r) => `<a href="${roomHref(r.id)}" data-room="${r.id}"${active === r.id ? ' aria-current="page"' : ''}><span class="wi-tabs__no">${r.index}</span>${r.label} <sup>${pad2(projectsInRoom(r.id).length)}</sup></a>`).join('')}
</div></nav>`;

// Work Index — Design Objects (V2): an editorial gallery of the six works (default) or an ordered 2-column grid.
const MODE_KEY = 'ej:work-mode';
let mode = (() => { try { return sessionStorage.getItem(MODE_KEY) === 'grid' ? 'grid' : 'gallery'; } catch { return 'gallery'; } })();

function renderAll() {
  const list = [...PROJECTS, ...unroomedProjects().filter((p) => !PROJECTS.includes(p))];
  return `
  ${tabs('all')}
  <section class="wi-bar" aria-labelledby="wiTitle">
    <h1 class="wi-title" id="wiTitle">All Works</h1>
    <div class="wi-bar__txt"><p>UX/UI Design · Branding · Advertising — 세 개의 분야로 정리한 여섯 개의 프로젝트.</p><p class="mono">${YEARS} / ${plural(PROJECTS.length)}</p></div>
    <div class="wi-mode" role="group" aria-label="보기 방식">
      <button type="button" data-mode="gallery" aria-pressed="${mode === 'gallery'}">Gallery</button>
      <button type="button" data-mode="grid" aria-pressed="${mode === 'grid'}">Grid</button>
    </div>
  </section>
  <div class="gx${mode === 'grid' ? ' is-grid' : ''}" id="gallery">
    <ul class="gx__track" tabindex="0" aria-label="작업 ${list.length}개 — 가로로 스크롤, 좌우 화살표 키로 이동">${list.map((p, k) => galleryItem(p, k)).join('')}</ul>
    <div class="gx__ctl wi-ctl"><p class="mono gx__hint"><span class="gx__hint-d">Drag · Scroll sideways · ← → keys</span><span class="gx__hint-t">Swipe sideways</span></p>
      <div class="gx__btns"><button type="button" data-step="-1" aria-label="이전 작업">←</button><button type="button" data-step="1" aria-label="다음 작업">→</button></div></div>
  </div>`;
}

function renderRoom(id) {
  const k = ROOMS.findIndex((r) => r.id === id);
  const r = ROOMS[k];
  const prev = ROOMS[k - 1], next = ROOMS[k + 1];
  const ps = projectsInRoom(id);
  const body = ps.length === 1 ? catFeature(r) : `<ul class="wa">${ps.map((p, i) => `<li class="wa__it"><a class="wa__a" href="${projHref(p)}" data-slug="${p.slug}">
      ${visual(p, { eager: i < 2, ratio: AD_RATIO[p.slug] || 'r-16x10', sizes: '(min-width:768px) 56vw, 100vw' })}
      <span class="wa__cap"><span class="wa__t">${p.title}<small>${p.titleKo}</small></span><span class="mono wa__m">${[p.year, p.category, p.type].filter(Boolean).join(' · ')}</span><span class="wa__h">${p.headline}</span></span></a></li>`).join('')}</ul>`;
  return `
  ${tabs(id)}
  <section class="wc-head" aria-labelledby="wiTitle">
    <h1 class="wi-title" id="wiTitle">${r.label}</h1>
    <p class="wc-desc">${r.description}<b>${plural(ps.length)} · ${YEARS}</b></p>
  </section>
  <div class="wc-body">${body}</div>
  <nav class="wi-nav" aria-label="다른 분야">
    ${prev ? `<a href="${roomHref(prev.id)}" data-room="${prev.id}"><span class="mono">← ${prev.index}</span><b>${prev.label}</b></a>` : `<a href="${roomHref('all')}" data-room="all"><span class="mono">← Index</span><b>All Works</b></a>`}
    ${next ? `<a href="${roomHref(next.id)}" data-room="${next.id}" class="is-next"><span class="mono">${next.index} →</span><b>${next.label}</b></a>` : `<a href="${roomHref('all')}" data-room="all" class="is-next"><span class="mono">Index →</span><b>All Works</b></a>`}
  </nav>`;
}
// advertising frames: each keeps its project colour; ratios vary for an editorial rhythm (logos never cropped)
const AD_RATIO = { gunsan: 'r-4x3', mobicrew: 'r-16x10', 'world-trophy': 'r-16x10', ddangyo: 'r-16x9' };

// ── gallery behaviour: buttons, keys, mouse drag, gentle perspective by position ──
let galleryCleanup = null;
function wireGallery() {
  galleryCleanup?.(); galleryCleanup = null;
  const g = main.querySelector('.gx');
  if (!g) return;
  const track = g.querySelector('.gx__track');
  const items = [...track.children];
  const [prevB, nextB] = g.querySelectorAll('[data-step]');
  const step = () => Math.max(240, track.clientWidth * 0.7);
  const sync = () => {
    if (g.classList.contains('is-grid')) return;
    const max = track.scrollWidth - track.clientWidth - 2;
    prevB.disabled = track.scrollLeft <= 2; nextB.disabled = track.scrollLeft >= max;
    if (reduced) return;
    const mid = innerWidth / 2;
    items.forEach((it) => { // tilt towards the centre of the screen, max ±5°
      const r = it.getBoundingClientRect();
      const t = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / mid));
      it.style.setProperty('--ry', `${(-t * 5).toFixed(2)}deg`);
    });
  };
  const scrollBy = (dir) => track.scrollBy({ left: dir * step(), behavior: reduced ? 'auto' : 'smooth' });
  g.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => scrollBy(+b.dataset.step)));
  track.addEventListener('keydown', (e) => {
    if (g.classList.contains('is-grid')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); scrollBy(e.key === 'ArrowRight' ? 1 : -1); }
  });
  // vertical wheel stays vertical (page scroll is never hijacked); trackpads scroll sideways natively
  let down = false, moved = false, sx = 0, sl = 0;
  track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button !== 0 || g.classList.contains('is-grid')) return; down = true; moved = false; sx = e.clientX; sl = track.scrollLeft; });
  const move = (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 6) { moved = true; track.classList.add('is-drag'); } if (moved) track.scrollLeft = sl - dx; };
  const up = () => { if (!down) return; down = false; setTimeout(() => track.classList.remove('is-drag'), 0); };
  addEventListener('pointermove', move); addEventListener('pointerup', up);
  track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  track.addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', sync);
  sync();
  // view mode
  g.parentElement.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
    mode = b.dataset.mode;
    try { sessionStorage.setItem(MODE_KEY, mode); } catch {}
    g.classList.toggle('is-grid', mode === 'grid');
    main.querySelectorAll('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.mode === mode)));
    items.forEach((it) => it.style.removeProperty('--ry'));
    track.scrollLeft = 0; sync();
  }));
  galleryCleanup = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('resize', sync); };
}

// ── render / navigation ────────────────────────────────────
let current = null;
let busy = false;
const nav = initWorkNav({ current: null });

function setCurrentNav(id) {
  nav?.panel.querySelectorAll('.work-nav__item').forEach((a) => {
    const room = new URL(a.href).searchParams.get('room') || 'all';
    if (room === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

function render(id) {
  current = id;
  const room = ROOMS.find((r) => r.id === id);
  document.title = `${room ? room.label : 'Work Index'} — ${SITE.wordmark}`;
  document.body.dataset.room = id;
  main.innerHTML = room ? renderRoom(id) : renderAll();
  rollLinks(main);
  setCurrentNav(id);
  wireGallery();
  if (!reduced) { // short settle (≤0.7s); clearProps keeps inline custom properties (--cv-bg, --r …)
    gsap.from(main.querySelectorAll('.wi-bar > *, .wc-head > *'), { opacity: 0, y: 14, duration: 0.5, stagger: 0.05, ease: 'power3.out', clearProps: 'opacity,transform' });
    gsap.from(main.querySelectorAll('.gx__fig, .wc-art .ob, .wa__a'), { opacity: 0, y: 28, duration: 0.65, stagger: 0.06, delay: 0.05, ease: 'power3.out', clearProps: 'opacity,transform' });
  }
}

function go(id, { push = true } = {}) {
  if (busy || id === current) return;
  busy = true;
  const done = () => {
    if (push) history.pushState({ room: id }, '', roomHref(id));
    render(id);
    if (lenis) lenis.scrollTo(0, { immediate: true }); else scrollTo(0, 0);
    main.focus({ preventScroll: true });
    if (!reduced) gsap.fromTo(main, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'opacity,transform' });
    busy = false;
  };
  if (reduced) { done(); return; }
  gsap.to(main, { opacity: 0, duration: 0.15, ease: 'power1.in', onComplete: done });
}

const plain = (e) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
main.addEventListener('click', (e) => {
  if (!plain(e)) return; // new tab / window: normal link
  const r = e.target.closest('a[data-room]');
  if (r) { e.preventDefault(); go(r.dataset.room); }
});
wireCards(main);
// links to rooms inside the header panel stay on this page too
nav?.panel.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a || !plain(e) || new URL(a.href).pathname !== location.pathname) return;
  e.preventDefault();
  nav.open(false);
  go(new URL(a.href).searchParams.get('room') ? normalizeRoom(new URL(a.href).searchParams.get('room')) : 'all');
});
addEventListener('popstate', () => { busy = false; const id = readRoom(); if (id !== current) { render(id); scrollTo(0, 0); } });
addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  busy = false; resetWipe(); gsap.set(main, { clearProps: 'opacity,transform' });
  const id = readRoom(); if (id !== current) render(id);
});

// ── boot ───────────────────────────────────────────────────
rollLinks();
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.09 });
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const first = readRoom();
history.replaceState({ room: first }, '', location.href);
try { sessionStorage.removeItem('ej:room'); } catch {} // leftover from the removed door entrance
render(first);
if (location.hash.length > 1) { const t = document.querySelector(location.hash); t?.scrollIntoView(); }

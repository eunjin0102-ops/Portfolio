// Home — Orbit Gallery.
// First screen: the name and one line in the centre, six project objects on one orbit around it
// (objects.js markup, orbit.js motion). Object → project detail. Categories live in the WORK menu
// and the Work pages only. About and Contact follow.
// The old loader, category preview stack and Selected Work card list were removed (backup: portfolio-backups/).
import { PROJECTS, ROOMS, SITE, asset, page, projectsInRoom, normalizeRoom, pad2, plural } from './data.js';
import { split, rollLinks, reduced, finePointer } from './util.js';
import { resetWipe } from './transition.js';
import { initWorkNav } from './work-nav.js';
import { homeCanvas, catHref } from './objects.js';
import { initOrbit } from './orbit.js';

gsap.registerPlugin(ScrollTrigger);
const $ = (s, r = document) => r.querySelector(s);
const html = document.documentElement;
try { sessionStorage.removeItem('ej:room'); } catch {} // leftover from the removed door entrance

// ── Content from data.js ───────────────────────────────────
document.querySelectorAll('[data-wordmark]').forEach((el) => { el.textContent = SITE.wordmark; });
const years = PROJECTS.map((p) => +p.year).filter(Boolean);
const YEARS = `${Math.min(...years)}–${Math.max(...years)}`;
$('[data-hero-name]').textContent = SITE.heroName || SITE.aboutName;
$('[data-hero-role]').textContent = SITE.heroRole || SITE.role;
$('[data-hero-line]').innerHTML = (SITE.heroLines || [SITE.heroLine]).map((l) => `<span>${l}</span>`).join(' ');
$('[data-years]').textContent = YEARS;
$('[data-count-projects]').textContent = plural(PROJECTS.length);

// first screen: the object canvas
$('#homeCanvas').innerHTML = homeCanvas();

// About
const PENDING = '<span class="pending">추후 입력</span>';
$('[data-about-name]').textContent = SITE.aboutName;
$('[data-about-lead]').innerHTML = SITE.aboutLead;
$('[data-about-lead]').setAttribute('data-split', '');
$('[data-about-body]').textContent = SITE.aboutBody;
if (SITE.portrait) { const f = $('#aboutPortrait'); f.hidden = false; f.innerHTML = `<img src="${asset(SITE.portrait)}" alt="${SITE.aboutName} 프로필 사진" loading="lazy">`; }
$('#aboutCaps').innerHTML = ROOMS.map((r) => {
  const ps = projectsInRoom(r.id);
  return `<li><a href="${catHref(r.id)}" class="about__caplink"><span class="about__cap">${r.label}</span><span class="about__capn mono">${pad2(ps.length)}</span><span class="about__capp">${r.index} · ${ps.map((p) => p.title).join(' · ')}</span></a></li>`;
}).join('');
$('#aboutFacts').innerHTML = SITE.facts.map((f) => `<div><dt class="mono">${f.label}</dt><dd>${f.value ?? PENDING}</dd></div>`).join('');
$('#aboutIndex').innerHTML = PROJECTS.map((p) => `<li><a href="${page(`work/${p.slug}/`)}" class="about__row" data-cursor="Open">
  <span class="mono">${p.index}</span><span class="about__rt">${p.title}<small>${p.titleKo}</small></span><span class="mono about__rc">${ROOMS.find((r) => r.filters.includes(p.filter))?.label ?? p.category}</span><span class="mono about__ry">${p.year}</span><i aria-hidden="true">→</i></a></li>`).join('');

// Contact — each row is one link (whole row clickable); pending rows are plain text, never links
$('[data-contact-title]').textContent = SITE.contactTitle;
$('[data-contact-lead]').textContent = SITE.contactLead;
const row = (label, value, href, ext) => href
  ? `<li><a class="ftr__row" href="${href}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''} aria-label="${label}: ${value}${ext ? ' (새 탭)' : ''}">
      <span class="mono ftr__k">${label}</span><span class="ftr__v">${value}</span><i class="ftr__go" aria-hidden="true">↗</i></a></li>`
  : `<li><div class="ftr__row"><span class="mono ftr__k">${label}</span>${PENDING}</div></li>`;
$('#contactLinks').innerHTML = [
  row('Email', SITE.email, SITE.email && `mailto:${SITE.email}`),
  ...SITE.socials.map((s) => row(s.label, s.display || s.label, s.url, true)),
].join('');

rollLinks();
split($('[data-about-lead]'));

// ── Smooth scroll ──────────────────────────────────────────
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 0.9 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
initWorkNav();
const scrollToEl = (target, immediate = false) => {
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { duration: 1.4, immediate, force: true, offset: -8 }); else target.scrollIntoView();
};
document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  const target = $(a.getAttribute('href'));
  if (!target) return;
  e.preventDefault();
  scrollToEl(target);
  history.replaceState(null, '', a.getAttribute('href'));
  target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true });
}));

// ── Deep links: #about, #contact, #works, legacy #rooms/#archive and ?filter=<category> ──
function deepLink() {
  const params = new URLSearchParams(location.search);
  const legacy = params.get('filter');
  if (legacy) { // old home filter links now open the category screen
    const id = normalizeRoom(legacy);
    if (id !== 'all') { location.replace(catHref(id)); return; }
    const u = new URL(location.href); u.searchParams.delete('filter'); history.replaceState(null, '', u);
  }
  const target = location.hash.length > 1 && document.querySelector(location.hash);
  if (target && target.id !== 'hero') scrollToEl(target, true);
}

// ── Entrance: short settle (0.6s), never blocks or hides the page ──
function enter() {
  if (reduced) return;
  gsap.from('.oh-name > *, .oh-line > span', { opacity: 0, y: 14, duration: 0.6, stagger: 0.06, ease: 'power3.out' });
  gsap.from('.oo, .od', { opacity: 0, duration: 0.6, stagger: 0.05, delay: 0.05, ease: 'power2.out', clearProps: 'opacity' }); // position: orbit.js
  gsap.from('.oh-all, .oh-hint, .oh-sel', { opacity: 0, duration: 0.5, delay: 0.45, ease: 'power2.out', clearProps: 'opacity' });
}

// ── Objects: hover / keyboard focus switches each object's own micro-interaction on (.is-on) ──
// Touch has no hover: a single tap goes straight to the project (short exit motion, then navigate).
function objects() {
  const stage = $('#homeCanvas');
  const hero = $('#hero');
  stage.querySelectorAll('.oo').forEach((a) => {
    a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') a.classList.add('is-on'); });
    a.addEventListener('pointerleave', () => a.classList.remove('is-on'));
    a.addEventListener('focus', () => { if (a.matches(':focus-visible')) a.classList.add('is-on'); });
    a.addEventListener('blur', () => a.classList.remove('is-on'));
    a.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (reduced) return; // plain navigation
      e.preventDefault();
      a.classList.add('is-chosen');
      stage.classList.add('is-leaving');
      hero.classList.add('is-leaving');
      setTimeout(() => { location.href = a.href; }, 460);
    });
  });
  // back/forward cache: never come back to a half-left screen
  addEventListener('pageshow', () => {
    stage.classList.remove('is-leaving');
    hero.classList.remove('is-leaving');
    stage.querySelectorAll('.is-chosen, .is-on').forEach((el) => el.classList.remove('is-chosen', 'is-on'));
  });
}

// ── About / Contact scroll motion (unchanged) ──
function scrollScenes() {
  if (reduced) return;
  const lead = $('.about__lead');
  gsap.from(lead.querySelectorAll('.ch'), { yPercent: 110, duration: 1.1, stagger: 0.014, ease: 'expo.out', scrollTrigger: { trigger: lead, start: 'top 85%' } });
  gsap.from('.about__body, .about__caps, .about__facts', { opacity: 0, y: 32, duration: 1.1, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.about__grid', start: 'top 85%' } });
  gsap.from('.about__index li', { opacity: 0, y: 20, duration: 0.9, stagger: 0.06, ease: 'power3.out', scrollTrigger: { trigger: '.about__index', start: 'top 85%' } });
  gsap.from('.ftr__row', { opacity: 0, y: 20, duration: 0.9, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.ftr__rows', start: 'top 92%' } });
}

addEventListener('pageshow', (e) => { if (e.persisted) resetWipe(); });

// ── Boot ──────────────────────────────────────────────────
try { sessionStorage.setItem('ej:intro', '1'); } catch {}
enter();
objects();
initOrbit($('#homeCanvas'), { reduced, finePointer });
scrollScenes();
requestAnimationFrame(() => { ScrollTrigger.refresh(); deepLink(); });

// Detail page shell: hero → head → project chapters (assets/js/projects/<slug>.js) → credits → next.
import { PROJECTS, SITE, asset, page, roomForProject } from './data.js';
import { initWorkNav } from './work-nav.js';
import { split, rollLinks, createCursor, magnetic, reduced, finePointer, isMobile, clamp } from './util.js';
import { openProject, arrivedViaTransition, resetWipe } from './transition.js';

gsap.registerPlugin(ScrollTrigger);
const slug = document.body.dataset.project;
const i = PROJECTS.findIndex((p) => p.slug === slug);
const p = PROJECTS[i];
const next = PROJECTS[(i + 1) % PROJECTS.length];
const via = arrivedViaTransition(slug);
const room = roomForProject(p);

document.title = `${p.title} — ${SITE.wordmark}`;
document.body.classList.add(`p-${slug}`);
document.querySelectorAll('[data-wordmark]').forEach((el) => { el.textContent = SITE.wordmark; });
document.documentElement.style.setProperty('--tone', p.tone);

// when opened from a specific image (archive wall), that image stays on screen as the hero for this visit
const heroSrc = via?.src || p.hero.src;
const heroContain = via?.src ? via.alpha : !!(p.hero.alpha || p.hero.fit === 'contain');
const ov = !via?.src && p.hero.overlay; // brand title layered over the hero (mobicrew, world trophy, gmf)

/** Helpers handed to every project module. */
const h = {
  p, asset, reduced, finePointer, isMobile, clamp, split,
  /** <img> with intrinsic size (prevents layout shift) and lazy loading. */
  img(file, alt, w, hgt, attrs = '') {
    return `<img src="${asset(`assets/projects/${p.slug}/${file}`)}" alt="${alt}" width="${w}" height="${hgt}" loading="lazy" decoding="async" ${attrs}>`;
  },
  label(n, text) { return `<p class="ch-label mono"><span>${n}</span><span>${text}</span></p>`; },
};

const mod = await import(`./projects/${slug}.js`);
const chapter = mod.render(h);

document.getElementById('detail').innerHTML = `
  <section class="d-hero ${heroContain ? 'is-contain' : ''} ${ov ? `has-overlay ov-${ov.pos}` : ''}" aria-label="${p.title} 대표 이미지" style="${p.hero.bg ? `--hero-bg:${p.hero.bg}` : ''}">
    <div class="d-hero__media"><img class="d-hero__img" src="${asset(heroSrc)}" alt="${p.title} — 대표 작업 이미지" fetchpriority="high">${ov ? `<img class="d-hero__ov" src="${asset(ov.src)}" alt="${ov.alt}" width="${ov.w}" height="${ov.h}">` : ''}</div>
    <p class="d-hero__cue mono" aria-hidden="true"><span>${p.index} / 0${PROJECTS.length}</span><span>Scroll</span></p>
  </section>
  <section class="d-head">
    ${room ? `<a class="mono d-room" href="${page(`work/?room=${room.id}`)}"><i aria-hidden="true">←</i> ${room.label}</a>` : ''}
    <p class="mono d-idx">${p.index} / 0${PROJECTS.length} — ${room ? room.label : p.category}${room && !room.label.startsWith(p.category) ? ` · ${p.category}` : ''}</p>
    <h1 class="d-title"><span data-split>${p.title}</span></h1>
    <p class="d-headline" data-split>${p.headline}</p>
    <dl class="d-meta mono">
      <div><dt>Year</dt><dd>${p.year}</dd></div>
      <div><dt>Category</dt><dd>${room ? room.label : p.category}${room && !room.label.startsWith(p.category) ? ` <span class="d-tag">${p.category}</span>` : ''}</dd></div>
      <div><dt>Type</dt><dd>${p.type ?? '<span class="pending">확인 예정</span>'}</dd></div>
      <div><dt>Role</dt><dd>${p.role}</dd></div>
    </dl>
    <div class="d-overview">
      <p class="mono">Overview</p>
      <p class="d-summary" data-reveal>${p.summary}</p>
    </div>
  </section>
  <div class="chapters">${chapter.html}</div>
  <section class="d-credits">
    <p class="mono">Contribution &amp; Credits</p>
    <dl>${chapter.credits.map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <p class="d-note mono">${p.note}</p>
  </section>
  <nav class="d-next" aria-label="다음 프로젝트">
    <p class="d-backs mono">
      ${room ? `<a class="d-back" href="${page(`work/?room=${room.id}`)}">← Back to ${room.label}</a>` : ''}
      <a class="d-back" href="${page('work/')}">All Works</a>
    </p>
    <a class="d-nextlink" href="${page(`work/${next.slug}/`)}" data-cursor="Next">
      <span class="mono">Next project — ${next.index}</span>
      <span class="d-nexttitle" data-split>${next.title}</span>
      <span class="d-nextimg"><img src="${asset(next.hero.small)}" alt="" loading="lazy"></span>
    </a>
  </nav>`;

rollLinks();
initWorkNav({ current: room?.id ?? null });
const cursor = createCursor();
document.querySelectorAll('[data-split]').forEach((el) => split(el));

let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.09 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
h.lenis = lenis;
h.cursor = cursor;

// ── shared motion ─────────────────────────────────────────
const media = document.querySelector('.d-hero__media');
if (!via && !reduced) gsap.from(media, { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.inOut' });
if (!reduced) {
  gsap.to(media, { clipPath: 'inset(8% 6% 8% 6%)', ease: 'none', scrollTrigger: { trigger: '.d-hero', start: 'top top', end: 'bottom top', scrub: true } });
  if (ov) gsap.from('.d-hero__ov', { opacity: 0, y: 24, duration: 1, delay: via ? 0.1 : 0.7, ease: 'power3.out' });
  gsap.to('.d-hero__media .d-hero__img', { scale: 1.1, ease: 'none', scrollTrigger: { trigger: '.d-hero', start: 'top top', end: 'bottom top', scrub: true } });
  // kinetic headings: characters rise in when they enter
  document.querySelectorAll('.d-head [data-split], .chapters [data-split], .d-nexttitle').forEach((el) => {
    gsap.from(el.querySelectorAll('.ch'), { yPercent: 110, duration: 1.2, stagger: 0.012, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  // reveal: a mask opens upward while content settles
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)', y: 40 }, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  // depth: elements drift at different speeds
  document.querySelectorAll('[data-speed]').forEach((el) => {
    const s = parseFloat(el.dataset.speed);
    gsap.fromTo(el, { yPercent: s * 30 }, { yPercent: -s * 30, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}
mod.init?.(document.querySelector('.chapters'), h);
magnetic(document.querySelectorAll('[data-magnetic]'), 0.25);

// next project: same image-to-page transition as the home page
const nl = document.querySelector('.d-nextlink');
nl.addEventListener('click', (e) => {
  e.preventDefault();
  const r = nl.querySelector('.d-nextimg img').getBoundingClientRect();
  openProject(next, r.width ? r : null);
});
if (finePointer && !reduced) {
  const ni = nl.querySelector('.d-nextimg');
  nl.addEventListener('pointermove', (e) => {
    const r = nl.getBoundingClientRect();
    gsap.to(ni, { x: e.clientX - r.left, y: e.clientY - r.top, duration: 0.6, ease: 'power3.out' });
  });
}
addEventListener('pageshow', (e) => { if (e.persisted) resetWipe(); });
addEventListener('load', () => ScrollTrigger.refresh());

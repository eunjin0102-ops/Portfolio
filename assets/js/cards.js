// Shared Selected Work markup (home #works, Work Index, category screens).
// One rule set: single-project categories get one large feature card,
// multi-project categories get a 2-column grid. Every card is ONE link to the detail page.
import { PROJECTS, ROOMS, asset, page, projectsInRoom, pad2, plural } from './data.js';
import { openProject } from './transition.js';

export const projHref = (p) => page(`work/${p.slug}/`);
export const catHref = (id) => (id === 'all' ? page('work/') : page(`work/?room=${id}`));
export const catOf = (p) => ROOMS.find((r) => r.filters.includes(p.filter));
const widthOf = (src) => +(/-(\d+)\.webp$/.exec(src)?.[1] || 0);

/** <img> with srcset when a smaller variant exists. */
function img(src, small, w, h, alt, { eager = false, sizes = '100vw', cls = '' } = {}) {
  const set = small && small !== src ? `srcset="${asset(small)} ${widthOf(small)}w, ${asset(src)} ${widthOf(src)}w" sizes="${sizes}"` : '';
  return `<img class="${cls}" src="${asset(small || src)}" ${set} alt="${alt}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

/** The project's representative visual (card.* overrides hero.*). */
export function visual(p, { eager = false, sizes = '(min-width:1024px) 50vw, 100vw', ratio = '' } = {}) {
  const c = p.card || {};
  const bg = c.bg || p.hero.bg || p.tone;
  if (c.layers) {
    return `<figure class="cv is-layers cv--${p.slug} ${ratio}" style="--cv-bg:${bg}">
      ${c.layers.map((l) => img(l.src, null, l.w, l.h, '', { cls: l.cls, eager })).join('')}
      <figcaption class="sr">${p.title} 대표 이미지</figcaption></figure>`;
  }
  const src = c.src || p.hero.src;
  const small = c.small || p.hero.small;
  const w = c.w || 1600, h = c.h || Math.round(1600 / p.hero.aspect);
  const fit = c.fit || (p.hero.alpha || p.hero.fit === 'contain' ? 'contain' : 'cover');
  return `<figure class="cv is-${fit} ${ratio}" style="--cv-bg:${bg}" data-fit="${fit}">
    ${img(src, small, w, h, `${p.title} 대표 이미지`, { eager, sizes, cls: 'cv__img' })}</figure>`;
}

const tagline = (p) => [p.year, p.category, p.type].filter(Boolean).join(' · ');

/** Large card for a category holding a single project. */
export function featureCard(p, { eager = false, level = 3 } = {}) {
  const hN = `h${level}`;
  const prev = (p.previews || []).map((v) => `<span class="sw-prev__item">${img(v.src, null, v.w, v.h, v.alt)}</span>`).join('');
  return `<a class="sw-feature" href="${projHref(p)}" data-slug="${p.slug}" data-cursor="Open">
    <span class="sw-feature__media">${visual(p, { eager, ratio: 'r-4x3', sizes: '(min-width:1024px) 62vw, 100vw' })}</span>
    <span class="sw-feature__info">
      <span class="mono sw-idx">${p.index} / ${pad2(PROJECTS.length)}</span>
      <${hN} class="sw-title">${p.title}<small>${p.titleKo}</small></${hN}>
      <span class="sw-headline">${p.headline}</span>
      <span class="mono sw-meta">${tagline(p)}</span>
      <span class="sw-role">${p.role}</span>
      ${prev ? `<span class="sw-prev" aria-hidden="true">${prev}</span>` : ''}
      <span class="mono sw-go">View project <i aria-hidden="true">→</i></span>
    </span></a>`;
}

/** Card inside a multi-project grid. */
export function gridCard(p, { eager = false, level = 3 } = {}) {
  const hN = `h${level}`;
  return `<a class="sw-card" href="${projHref(p)}" data-slug="${p.slug}" data-cursor="Open">
    ${visual(p, { eager, ratio: 'r-16x10', sizes: '(min-width:768px) 46vw, 100vw' })}
    <span class="sw-card__cap">
      <span class="mono sw-idx">${p.index}</span>
      <${hN} class="sw-title">${p.title}<small>${p.titleKo}</small></${hN}>
      <span class="mono sw-meta">${tagline(p)}</span>
      <span class="sw-card__go" aria-hidden="true">→</span>
    </span></a>`;
}

/** Works of one category, following the shared card rule. */
export function works(id, { eager = false, level = 3 } = {}) {
  const ps = projectsInRoom(id);
  if (ps.length === 1) return `<div class="sw-one">${featureCard(ps[0], { eager, level })}</div>`;
  return `<ul class="sw-grid">${ps.map((p, i) => `<li>${gridCard(p, { eager: eager && i < 2, level })}</li>`).join('')}</ul>`;
}

/** One category block: numbered heading + works. */
export function group(r, { headingId, level = 2, link = true, eager = false } = {}) {
  const ps = projectsInRoom(r.id);
  const hN = `h${level}`;
  return `<section class="sw-group" id="cat-${r.id}" aria-labelledby="${headingId || `h-${r.id}`}">
    <header class="sw-group__head">
      <span class="mono sw-group__no">${r.index}</span>
      <${hN} class="sw-group__title" id="${headingId || `h-${r.id}`}">${r.label}</${hN}>
      <p class="sw-group__desc">${r.description}</p>
      <span class="mono sw-group__n">${plural(ps.length)}</span>
      ${link ? `<a class="mono sw-group__link" href="${catHref(r.id)}" data-room="${r.id}">View category <i aria-hidden="true">→</i></a>` : ''}
    </header>
    ${works(r.id, { eager, level: level + 1 })}
  </section>`;
}

/** Click → image grows into the detail page (falls back to a normal link). */
export function wireCards(root, { onBusy } = {}) {
  let busy = false;
  root.addEventListener('click', (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[data-slug]');
    if (!a) return;
    const p = PROJECTS.find((x) => x.slug === a.dataset.slug);
    const fig = a.querySelector('.cv, [data-fig]');
    if (!p || !fig) return;
    e.preventDefault();
    if (busy) return;
    busy = true; onBusy?.();
    // the detail hero grows out of the card frame (contain heroes keep their brand background)
    try { openProject(p, fig.getBoundingClientRect()); } catch { location.href = a.href; }
    setTimeout(() => { if (location.href !== a.href) location.href = a.href; }, 1800); // safety net
  });
  addEventListener('pageshow', (e) => { if (e.persisted) busy = false; });
}

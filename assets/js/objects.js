// Home Object Gallery (V3) + Work gallery and category collages (V2).
// Home uses symbolic objects (assets/objects/, navigation artwork only).
// Work/category layers are existing project images (cutout or mockup) from assets/projects/.
// Positions are % of the art box: x/y = left/top, w = width; height follows the image ratio.
// d = parallax depth (0 back … 1 front), s = hover spread in px [x, y].
import { PROJECTS, ROOMS, asset, page, projectsInRoom, plural } from './data.js';

const A = (slug, file) => `assets/projects/${slug}/${file}.webp`;
export const projHref = (p) => page(`work/${p.slug}/`);
export const catHref = (id) => (id === 'all' ? page('work/') : page(`work/?room=${id}`));
export const catOf = (p) => ROOMS.find((r) => r.filters.includes(p.filter));

// ── Home: Orbit Gallery ────────────────────────────────────
// Six symbolic objects (home-only navigation artwork, assets/objects/) on ONE elliptical orbit.
// Order = clockwise from the top; positions come from the angle only (orbit.js), never fixed x/y.
// ar = image width / height, k = visual size factor (balances tall vs. wide objects), r = resting tilt.
const O = (file) => `assets/objects/${file}.webp`;
export const ORBIT = ['bbangsil', 'ddangyo', 'mobicrew', 'gmf', 'gunsan', 'world-trophy'];
export const HOME_OBJECTS = {
  bbangsil: { w: 717, h: 498, k: 1.05, r: -4 },
  ddangyo: { w: 893, h: 900, k: 1.02, r: -3 },
  mobicrew: { w: 900, h: 424, k: 1, r: -2 },
  gmf: { w: 900, h: 581, k: 1.02, r: 4 },
  gunsan: { w: 900, h: 696, k: 0.98, r: 3 },
  'world-trophy': { w: 466, h: 900, k: 0.82, r: 6 },
};

/** Inner layers of one object — some are split into parts so they can move separately. */
function objectArt(slug) {
  const img = (file, cls = '') => `<img class="oo__l ${cls}" src="${asset(O(file))}" alt="" decoding="async" draggable="false">`;
  switch (slug) {
    case 'bbangsil': // bread puffs up, warm steam rises
      return `${img('object-bbangsil', 'oo__main')}
        <svg class="fx-steam" viewBox="0 0 120 80" aria-hidden="true"><path d="M38 76c-8-12 8-20 0-32s6-22 2-34"/><path d="M60 78c-9-14 9-22 0-36s7-24 1-38"/><path d="M82 76c-8-12 8-20 0-32s6-22 2-34"/></svg>`;
    case 'gmf': // planet turns, a small moon runs along the ring
      return `${img('object-gmf', 'oo__main')}
        <svg class="fx-orbit" viewBox="0 0 900 581" aria-hidden="true"><g transform="translate(448 286) rotate(10.5)"><circle class="fx-moon" r="22"/></g></svg>`;
    case 'gunsan': // case pops open, a postcard of the campaign slides out
      return `<span class="fx-card" aria-hidden="true"><img src="${asset(O('object-gunsan-postcard'))}" alt="" draggable="false"></span>${img('object-gunsan', 'oo__main')}`;
    case 'mobicrew': // headlights switch on, short roll forward
      return `${img('object-mobicrew', 'oo__main')}<span class="fx-beam" aria-hidden="true"></span><span class="fx-lamp" aria-hidden="true"></span><span class="fx-lamp is-fog" aria-hidden="true"></span>`;
    case 'world-trophy': // crown flips over and becomes the trophy base
      return `${img('object-world-trophy-cone', 'fx-cone')}${img('object-world-trophy-crown', 'fx-crown')}`;
    case 'ddangyo': // handset lifts, coiled cord stretches
      return `${img('object-ddangyo-base', 'fx-base')}${img('object-ddangyo-cord', 'fx-cord')}${img('object-ddangyo-handset', 'fx-handset')}`;
    default:
      return img(`object-${slug}`, 'oo__main');
  }
}

/** Home orbit: six project objects + small orbit dots (positioned every frame by orbit.js). */
export function homeCanvas() {
  const ps = ORBIT.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(Boolean);
  const objs = ps.map((p) => {
    const o = HOME_OBJECTS[p.slug];
    const cat = catOf(p)?.label ?? p.category;
    return `<a class="oo oo--${p.slug}" href="${projHref(p)}" data-slug="${p.slug}" data-ar="${(o.w / o.h).toFixed(4)}" data-k="${o.k}"
      style="--r:${o.r}deg" aria-label="${esc(`${p.title} ${p.titleKo} — ${cat} 프로젝트 보기`)}">
      <span class="oo__art" style="--ar:${o.w} / ${o.h}" aria-hidden="true">${objectArt(p.slug)}</span>
      <span class="oo__cap" aria-hidden="true"><b>${p.title}<small>${p.titleKo}</small></b><span class="mono">${cat}</span></span>
    </a>`;
  }).join('');
  const dots = ps.map((p) => `<span class="od" style="--c:${p.tone}" aria-hidden="true"></span>`).join('');
  return dots + objs;
}

// ── Category screens with one project: a larger collage ─────
export const CAT_COLLAGE = {
  uxui: { ratio: 0.7, layers: [
    { src: A('bbangsil', 'my-bakeries-563'), w: 563, h: 1364, x: 5, y: 18, wd: 16, r: -5, d: 0.35, s: [-10, 4], cls: 'is-screen', alt: '마이빵집 화면 — 지금 살 수 있는 빵, 품절 임박, 출시 예정' },
    { src: A('bbangsil', 'filter-selected-561'), w: 561, h: 1242, x: 68, y: 4, wd: 15, r: 4, d: 0.45, s: [8, -6], cls: 'is-screen', alt: '홈 필터 — 빵 종류 선택 화면' },
    { src: A('bbangsil', 'sort-options-561'), w: 561, h: 1242, x: 82, y: 38, wd: 14, r: 7, d: 0.3, s: [10, 6], cls: 'is-screen', alt: '홈 정렬 — 추천순, 거리순, 마감 임박순' },
    { src: A('bbangsil', 'obj-hero-angled-1000'), w: 1000, h: 1080, x: 26, y: 8, wd: 42, r: 0, d: 1, s: [0, -4], main: true, alt: '빵실 앱 스마트폰 목업' },
  ] },
  branding: { ratio: 0.7, layers: [
    { src: A('gmf', 'poster-800'), w: 800, h: 1130, x: 3, y: 2, wd: 26, r: -4, d: 0.35, s: [-10, -4], cls: 'is-print', alt: '그랜드 민트 페스티벌 2026 메인 포스터' },
    { src: A('gmf', 'website-mockup-1200'), w: 1200, h: 716, x: 58, y: 0, wd: 40, r: 3, d: 0.4, s: [10, -6], alt: '노트북 웹사이트 목업' },
    { src: A('gmf', 'leaflet-folded-800'), w: 800, h: 747, x: 26, y: 16, wd: 46, r: 0, d: 1, s: [0, -4], main: true, alt: '접지 리플렛 목업' },
    { src: A('gmf', 'wristbands-1200'), w: 1200, h: 281, x: 50, y: 76, wd: 46, r: -3, d: 0.7, s: [8, 8], alt: '입장 팔찌 목업' },
  ] },
};

// ── Work gallery: one object per project (real thumbnails) ──
// h = height in svh, y = vertical offset in svh, r = tilt in deg; cut = transparent cutout (no frame)
export const GALLERY = {
  gunsan: { src: A('gunsan', 'stairs-800'), w: 800, h: 603, hh: 30, y: 6, r: -2 },
  bbangsil: { src: A('bbangsil', 'obj-hero-angled-560'), w: 560, h: 605, hh: 40, y: 0, r: 0, cut: true },
  gmf: { src: A('gmf', 'poster-800'), w: 800, h: 1130, hh: 40, y: 9, r: 2 },
  mobicrew: { src: A('mobicrew', 'wrapped-car-800'), w: 800, h: 481, hh: 22, y: 20, r: -1, cut: true },
  'world-trophy': { src: A('world-trophy', 'cone-closed-513'), w: 513, h: 1350, hh: 44, y: 2, r: 2, cut: true },
  ddangyo: { src: A('ddangyo', 'film-05-800'), w: 800, h: 450, hh: 24, y: 14, r: -2 },
};

const esc = (s) => String(s ?? '').replace(/"/g, '&quot;');

/** Absolutely positioned layers inside an art box. */
export function layers(list, { eager = false } = {}) {
  return list.map((l) => `<img class="ob ${l.cls || ''}${l.main ? ' is-main' : ''}" src="${asset(l.src)}" alt="${esc(l.alt || '')}" width="${l.w}" height="${l.h}"
    style="--x:${l.x}%;--y:${l.y}%;--wd:${l.wd}%;--r:${l.r}deg;--d:${l.d};--sx:${l.s[0]}px;--sy:${l.s[1]}px" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`).join('');
}

const meta = (p) => [catOf(p)?.label ?? p.category, p.year].filter(Boolean).join(' · ');

/** Work Index gallery item. */
export function galleryItem(p, k) {
  const g = GALLERY[p.slug] || { src: p.hero.small || p.hero.src, w: 800, h: Math.round(800 / p.hero.aspect), hh: 30, y: 6, r: 0 };
  return `<li class="gx__it${g.cut ? ' is-cut' : ''}${g.w < g.h ? ' is-tall' : ''}" style="--hh:${g.hh};--y:${g.y};--r:${g.r}deg;--ar:${(g.w / g.h).toFixed(4)}">
    <a class="gx__a" href="${projHref(p)}" data-slug="${p.slug}">
      <span class="gx__fig" data-fig><img src="${asset(g.src)}" alt="${esc(`${p.title} ${p.titleKo} 대표 이미지`)}" width="${g.w}" height="${g.h}" ${k < 4 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></span>
      <span class="gx__cap"><span class="gx__t">${p.title}<small>${p.titleKo}</small></span><span class="mono gx__m">${meta(p)}</span></span>
    </a></li>`;
}

/** Category screen with a single project: collage + adjacent text. */
export function catFeature(r) {
  const p = projectsInRoom(r.id)[0];
  const c = CAT_COLLAGE[r.id];
  const art = c
    ? `<span class="wc-art" style="--ratio:${c.ratio}" data-fig>${layers(c.layers, { eager: true })}</span>`
    : `<span class="wc-art is-single" data-fig><img src="${asset(p.hero.src)}" alt="${esc(`${p.title} 대표 이미지`)}"></span>`;
  return `<a class="wc-feature" href="${projHref(p)}" data-slug="${p.slug}">
    ${art}
    <span class="wc-info">
      <span class="mono wc-meta">${[p.year, p.category, p.type].filter(Boolean).join(' · ')}</span>
      <h2 class="wc-name">${p.title}<small>${p.titleKo}</small></h2>
      <span class="wc-headline">${p.headline}</span>
      <span class="wc-summary">${p.summary || ''}</span>
      <span class="mono wc-role">${p.role}</span>
      <span class="mono wc-go">View project <i aria-hidden="true">→</i></span>
    </span></a>`;
}

export { PROJECTS };

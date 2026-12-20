// ─────────────────────────────────────────────────────────────
// Site content. Edit this file to change names, copy and images.
// Values set to null are intentionally not rendered.
// ─────────────────────────────────────────────────────────────

/** Site root, resolved from this file's location (works on GitHub Pages project sites). */
export const ROOT = new URL('../../', import.meta.url);
export const asset = (p) => new URL(p, ROOT).href;
export const page = (p) => new URL(p, ROOT).href;

export const SITE = {
  wordmark: 'EJ.',            // header wordmark (pending final decision)
  aboutName: 'EUNJIN JANG',   // shown in the About section
  role: 'Multidisciplinary Designer',
  tagline: '관찰에서 시작해, 경험으로 완성하는 디자인.',
  // ── Home first screen (SPEC v2 suggested copy — not final, edit freely) ──
  heroName: 'EUNJIN JANG',
  heroRole: 'Visual Designer',
  heroLine: '일상에서 발견한 문제를 새로운 경험으로 설계합니다.',
  heroLines: ['일상에서 발견한 문제를', '새로운 경험으로 설계합니다.'], // intended line break (Design Objects V2)
  taglineEn: 'From insight to experience.',

  // ── About ── (HTML allowed in aboutLead for line breaks)
  aboutLead: '익숙한 장면을 오래 관찰하고,<br>사람이 머무는 경험으로 바꿉니다.',
  aboutBody: '서비스 기획부터 UX/UI, 브랜드 아이덴티티, 캠페인, 모션까지 — 문제를 발견하는 관찰에서 출발해 사람이 실제로 마주하는 화면과 공간으로 완성합니다.',
  portrait: null,             // e.g. 'assets/about/portrait.webp' — null = no image slot shown
  // Facts: value null = shown as "추후 입력"
  facts: [
    { label: 'Education', value: null },
    { label: 'Location', value: null },
    { label: 'Experience', value: null },
    { label: 'Tools', value: null },
  ],

  // ── Contact ── rows with url null are shown as "추후 입력", never as a link
  contactTitle: 'Let’s work together.',
  contactLead: '새로운 프로젝트와 다양한 협업을 기다립니다.',
  email: 'eunjinjang526@gmail.com',
  socials: [                  // display = text shown in the row; url opens in a new tab
    { label: 'Instagram', display: '@0l02ee', url: 'https://www.instagram.com/0l02ee/' },
    { label: 'Behance', display: 'behance.net/e3ba0455', url: 'https://www.behance.net/e3ba0455' },
  ],
  resume: null,               // not shown on the site (Contact lists Email, Instagram, Behance only)
};

const P = (slug, name, w) => `assets/projects/${slug}/${name}-${w}.webp`;
const F = P; // SPEC v2 assets (tools/build_assets_v2.py) use the same naming rule

/**
 * Projects in display order.
 * hero: main image used in the 3D exhibition and as detail hero.
 * gallery: every image of the project shown in the archive wall.
 * aspect = width / height of the source image.
 */
export const PROJECTS = [
  {
    slug: 'gunsan', summary: '익숙한 디지털 UI를 ‘멈춤’의 언어로 바꾼, 2030 세대를 위한 군산 캠페인 제안입니다. 전원이 꺼진 도시의 장면에서 출발해 토글, 방해금지 모드, 일시정지의 시각 언어로 이어지는 OOH 시리즈를 기획하고 디자인했습니다.', index: '01', title: 'Gunsan', titleKo: '군산',
    headline: '멈춰도 괜찮은 곳, 군산.',
    category: 'Campaign', filter: 'campaign', year: '2026', type: null,
    role: 'Planning · Design',
    tone: '#2B2B2E',
    note: 'OOH 목업 · 캠페인 제안 (실제 집행 아님)',
    hero: { src: P('gunsan', 'stairs', 1444), small: P('gunsan', 'stairs', 800), aspect: 1444 / 1089 },
    gallery: [
      ['stairs', 1444, 1089], ['bus-stop', 1145, 1374], ['platform', 1448, 1086], ['escalator', 1450, 1085],
      ['train', 1448, 1086], ['train-vertical', 1086, 1448], ['dooh-lighthouse', 1536, 1024],
    ],
  },
  {
    slug: 'bbangsil', summary: '원하는 빵을 사러 갔다가 헛걸음하는 문제에서 출발한 베이커리 데이터 서비스입니다. 메뉴별 굽는 시간표, 판매·품절 상태, 사전 알림을 통해 갓 나온 빵을 만날 시간을 알려줍니다. 서비스 기획부터 UX, UI, MVP 디자인까지 전 과정을 담당했습니다.', index: '02', title: 'Bbangsil', titleKo: '빵실',
    headline: '맛있는 빵을 찾는 것을 넘어, 갓 나온 빵을 만날 수 있는 시간까지.',
    category: 'UX/UI', filter: 'uxui', year: '2026', type: null,
    role: 'Service Planning · UX · UI · MVP',
    tone: '#FF8A1F',
    note: '서비스 콘셉트 · MVP 디자인',
    card: { src: P('bbangsil', 'hero-angled', 1600), small: P('bbangsil', 'hero-angled', 800), w: 3000, h: 2946, fit: 'contain', bg: '#F2E9DB' },
    previews: [
      { src: F('bbangsil', 'my-bakeries', 563), w: 563, h: 1364, alt: '마이빵집 — 지금 구매 가능·품절 임박·출시 예정 화면' },
      { src: F('bbangsil', 'filter-selected', 561), w: 561, h: 1242, alt: '홈 필터 — 빵 종류 선택 완료 화면' },
      { src: F('bbangsil', 'sort-options', 561), w: 561, h: 1242, alt: '홈 정렬 — 추천순·거리순·마감 임박순' },
    ],
    hero: { src: P('bbangsil', 'hero-angled', 1600), small: P('bbangsil', 'hero-angled', 800), aspect: 3000 / 2946, alpha: true },
    gallery: [
      ['hero-angled', 3000, 2946, true], ['home', 1467, 3000, true], ['store', 1467, 3000, true],
      ['product', 1467, 3000, true], ['owner', 1467, 3000, true],
      ['screen-01', 748, 1656], ['screen-02', 750, 1828], ['screen-03', 750, 1818], ['screen-04', 750, 1818], ['screen-05', 750, 1828],
    ],
  },
  {
    slug: 'gmf', summary: '2025년에 제작한 그랜드 민트 페스티벌 2026 리브랜딩 제안입니다. 민트초코 행성, 레트로 퓨처리즘, 픽셀 아트, 게임 인터페이스를 메타포로 브랜드 아이덴티티와 비주얼 콘셉트를 기획했습니다.', index: '03', title: 'Grand Mint Festival', titleKo: '그랜드 민트 페스티벌',
    headline: '민트초코 행성으로 떠나는 레트로 퓨처리즘 리브랜딩 제안.',
    category: 'Branding', filter: 'branding', year: '2025', type: null,
    role: 'Brand Identity · Visual Concept',
    tone: '#0F3B3F',
    note: '비공식 리브랜딩 제안 (학업 프로젝트)',
    hero: { src: P('gmf', 'poster', 1600), small: P('gmf', 'poster', 800), aspect: 3513 / 4961, fit: 'contain',
      overlay: { src: F('gmf', 'pixel-wordmark', 1502), w: 1502, h: 210, alt: '2026 GRAND Mint FESTIVAL 픽셀 워드마크', pos: 'gmf' } },
    card: { src: P('gmf', 'poster', 1600), small: P('gmf', 'poster', 800), w: 3513, h: 4961, fit: 'contain', bg: '#0F3B3F' },
    previews: [
      { src: F('gmf', 'leaflet-folded', 800), w: 1238, h: 1156, alt: '접힌 리플렛 목업' },
      { src: F('gmf', 'street-banner', 800), w: 2321, h: 3274, alt: '가로등 양면 배너' },
      { src: F('gmf', 'website-mockup', 1200), w: 2540, h: 1516, alt: '노트북 웹사이트 목업' },
    ],
    gallery: [['poster', 3513, 4961], ['board', 8741, 6142]],
  },
  {
    slug: 'mobicrew', summary: '첫 운전을 앞둔 사람을 위한 팀 캠페인입니다. 초보 친화 차량 발견 → 운전 처방 → 차량 굿즈 사용 → 운전 후 공유 카드로 이어지는 4단계 여정에 캐릭터 IP, 굿즈 목업, 앱 UI, SNS 콘텐츠를 적용했습니다. 디자인 결과물을 담당했습니다.', index: '04', title: 'Mobicrew', titleKo: '모비크루',
    headline: '네 첫 운전, 모비크루가 지킬게.',
    category: 'Campaign', filter: 'campaign', year: '2026', type: 'Team',
    role: 'Design Deliverables (Team Campaign)',
    tone: '#7B4BD6',
    note: '공모전 제안 · 실제 제휴/집행 아님 · AI 활용 목업 (ChatGPT)',
    hero: { src: F('mobicrew', 'wrapped-car', 1283), small: F('mobicrew', 'wrapped-car', 800), aspect: 1283 / 772, alpha: true, bg: '#5B33B5',
      overlay: { src: F('mobicrew', 'campaign-title', 710), w: 710, h: 485, alt: '네 첫 운전, 모비크루가 지킬게 — 캠페인 타이틀', pos: 'mobicrew' } },
    card: { bg: '#5B33B5', layers: [
      { src: F('mobicrew', 'wrapped-car', 800), w: 1283, h: 772, cls: 'is-car' },
      { src: F('mobicrew', 'campaign-title', 710), w: 710, h: 485, cls: 'is-title' },
    ] },
    gallery: [['board', 5656, 4000]],
  },
  {
    slug: 'world-trophy', summary: '콘을 계속 들고 있어야 하는 불편함을 스스로에게 상을 주는 의식으로 바꾼 팀 캠페인 제안입니다. 트로피 형태의 패키지·홀더와 QR로 이름을 띄우는 LED 명패 시상대를 제안했고, 디자인 결과물을 담당했습니다.', index: '05', title: 'World Trophy', titleKo: '월드트로피',
    headline: '세워봐, 너만의 월드클래스.',
    category: 'Campaign', filter: 'campaign', year: '2026', type: 'Team',
    role: 'Design Deliverables (Team Campaign)',
    tone: '#3A2416',
    note: '콘셉트 제안 · 실제 설치 아님 · AI 활용 목업 (Midjourney, ChatGPT)',
    hero: { src: F('world-trophy', 'cone-closed', 513), small: F('world-trophy', 'cone-closed', 513), aspect: 513 / 1350, alpha: true, bg: '#2A1A10',
      overlay: { src: F('world-trophy', 'campaign-title', 769), w: 769, h: 402, alt: '세워봐 너만의 월드클래스 — 캠페인 타이틀', pos: 'wt' } },
    card: { bg: '#2A1A10', layers: [
      { src: F('world-trophy', 'trophy-open', 412), w: 412, h: 1154, cls: 'is-product' },
      { src: F('world-trophy', 'campaign-title', 769), w: 769, h: 402, cls: 'is-title' },
    ] },
    gallery: [['board', 5656, 4000]],
  },
  {
    slug: 'ddangyo', summary: '‘땡긴다’는 말에서 착안한 탄성 있는 모션으로 브랜드 혜택을 리듬감 있게 전하는 개인 모션 프로젝트입니다. 광고 콘셉트 기획, 모션 그래픽, 키네틱 타이포그래피, 일러스트, 영상 제작을 진행했습니다. (수수료 2% · 당일 정산 · 광고비 0원은 프로젝트 메시지)', index: '06', title: 'Ddangyo', titleKo: '땡겨요',
    headline: '땡기는 리듬으로 전하는 브랜드 혜택, 모션 광고 콘셉트.',
    category: 'Motion', filter: 'motion', year: '2026', type: 'Personal',
    role: 'Concept · Motion Graphics · Kinetic Type · Video',
    tone: '#F0682A',
    note: '개인 모션 프로젝트 · 영상 속 수치(2% · 당일 정산 · 0원)는 광고 콘셉트 메시지입니다',
    vimeo: null, // optional: 'https://player.vimeo.com/video/…' — the local file below plays regardless
    video: { src: 'assets/projects/ddangyo/brand-film.mp4', poster: F('ddangyo', 'film-05', 1600), w: 1920, h: 1080, duration: '0:27' },
    hero: { src: F('ddangyo', 'film-05', 1600), small: F('ddangyo', 'film-05', 800), aspect: 1920 / 1080 },
    gallery: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => [`frame-0${n}`, 2304, 1292]),
  },
];

export const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'uxui', label: 'UX·UI' },
  { id: 'branding', label: 'Branding' },
  { id: 'campaign', label: 'Campaign' },
  { id: 'motion', label: 'Motion' },
];

/** Path of the small (≤800px / board 1200px) variant produced by tools/build_assets.py. */
export function smallFile(slug, name, w, h) {
  const size = w < 800 ? w : (w >= 2000 && name === 'board' ? 1200 : (h > w * 1.6 ? 600 : 800));
  return `assets/projects/${slug}/${name}-${size}.webp`;
}

/** Path of the large variant (detail pages, full-screen transitions). */
export function largeFile(slug, name, w, h) {
  const size = w < 800 ? w : (w >= 2000 ? (name === 'board' ? 2400 : 1600) : (h > w * 1.6 ? 1200 : Math.min(w, 1600)));
  return `assets/projects/${slug}/${name}-${size}.webp`;
}

/** Flat list of every image for the archive wall (small variants). */
export function archiveItems() {
  const out = [];
  for (const p of PROJECTS) {
    for (const [name, w, h, alpha] of p.gallery) {
      out.push({ project: p, name, src: smallFile(p.slug, name, w, h), large: largeFile(p.slug, name, w, h), aspect: w / h, alpha: !!alpha });
    }
  }
  return out;
}

// ─────────────────────────────────────────────────────────────
// Exhibition rooms — the top-level categories ("One Exhibition, Three Rooms").
// A project's room is derived from its `filter`; PROJECTS order and fields stay untouched.
// Counts are always computed, never typed by hand.
// ─────────────────────────────────────────────────────────────
export const ROOMS = [
  { id: 'uxui', index: '01', label: 'UX/UI Design', description: '서비스 기획과 사용자 경험 설계', coverSlug: 'bbangsil', filters: ['uxui'] },
  { id: 'branding', index: '02', label: 'Branding', description: '브랜드 세계관과 시각적 아이덴티티', coverSlug: 'gmf', filters: ['branding'] },
  { id: 'advertising', index: '03', label: 'Advertising', description: '광고 기획, 비주얼 디자인 및 모션', coverSlug: 'gunsan', filters: ['campaign', 'motion'] },
];

/**
 * CATEGORIES — the same three groups, as shown in the UI (no "room"/exhibition wording on screen).
 * `room` stays as the internal id only because the URLs (work/?room=…) must keep working.
 * preview = the large visual on the home first screen.
 */
export const CATEGORIES = ROOMS;
const CAT_PREVIEW = {
  uxui: { src: P('bbangsil', 'hero-angled', 1600), w: 3000, h: 2946, fit: 'contain', bg: '#F2E9DB', alt: '빵실 앱 메인 화면 목업' },
  branding: { src: P('gmf', 'poster', 1600), w: 3513, h: 4961, fit: 'contain', bg: '#0F3B3F', alt: '그랜드 민트 페스티벌 2026 메인 포스터' },
  advertising: { src: P('gunsan', 'stairs', 1444), w: 1444, h: 1089, fit: 'cover', bg: '#1d1d1f', alt: '군산 캠페인 OOH 목업 — 계단' },
};
ROOMS.forEach((r) => { r.preview = CAT_PREVIEW[r.id]; });

/** Room of a project, or undefined (warned once, still listed under "All"). */
const warned = new Set();
export function roomForProject(project) {
  const room = ROOMS.find((r) => r.filters.includes(project.filter));
  if (!room && !warned.has(project.slug)) { warned.add(project.slug); console.warn(`[rooms] "${project.slug}" has filter "${project.filter}" that no room maps — shown only under All.`); }
  return room;
}
/** Projects of a room in the original PROJECTS order; 'all' returns every project. */
export function projectsInRoom(id) {
  if (id === 'all') return PROJECTS;
  const room = ROOMS.find((r) => r.id === id);
  return room ? PROJECTS.filter((p) => room.filters.includes(p.filter)) : [];
}
/** Projects that belong to no room (data mistakes) — listed separately so nothing disappears. */
export const unroomedProjects = () => PROJECTS.filter((p) => !roomForProject(p));
/** Normalises a room / legacy filter id: 'campaign'|'motion' → 'advertising', unknown → 'all'. */
export function normalizeRoom(id) {
  if (!id) return 'all';
  if (ROOMS.some((r) => r.id === id)) return id;
  const byFilter = ROOMS.find((r) => r.filters.includes(id));
  return byFilter ? byFilter.id : 'all';
}
export const pad2 = (n) => String(n).padStart(2, '0');
export const roomCount = (id) => projectsInRoom(id).length;
export const plural = (n, word = 'Project') => `${pad2(n)} ${word}${n === 1 ? '' : 's'}`;

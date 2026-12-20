// GRAND MINT FESTIVAL — a game-like HUD frames the page; the brand world (mint-choco planet,
// retro futurism, pixel art) is shown first, then each application is presented from its original file:
// Print (leaflet: folded → side A → side B) → Digital → Festival Experience → Outdoor → full board (reference).
const LEAFLET = [
  { id: 'folded', label: 'Folded', title: '접힌 리플렛', desc: '표지 · 접지 상태', file: 'leaflet-folded', w: 1238, h: 1156, big: 1238 },
  { id: 'a', label: 'Side A', title: 'A면', desc: 'Welcome to the Mint-Choco Planet · Stage Guide · 스탬프 · SNS 이벤트', file: 'leaflet-side-a', w: 2764, h: 1284, big: 2400 },
  { id: 'b', label: 'Side B', title: 'B면', desc: 'Festival Info · 방문 전 체크리스트 · Line Up · 표지', file: 'leaflet-side-b', w: 2674, h: 1281, big: 2400 },
];

export function render(h) {
  const L = (f) => h.img(`${f.file}-${f.id === 'folded' ? 1238 : 1200}.webp`, `리플렛 ${f.title} — ${f.desc}`, f.w, f.h, f.id === 'folded' ? '' : `srcset="${h.asset(`assets/projects/gmf/${f.file}-1200.webp`)} 1200w, ${h.asset(`assets/projects/gmf/${f.file}-2400.webp`)} 2400w" sizes="(min-width:1024px) 80vw, 100vw"`);
  const html = `
  <section class="chap gmf-concept">
    <div class="gmf-hud" aria-hidden="true">
      <span class="mono">Stage 03</span><span class="gmf-hud__bar"><b></b></span><span class="mono gmf-hud__pct">000%</span>
    </div>
    ${h.label('01', 'Concept')}
    <p class="ch-statement" data-split>민트초코 행성으로 접속하는 페스티벌.</p>
    <p class="ch-body" data-reveal>GMF 2026을 위한 비공식 리브랜딩 제안입니다. ‘민트초코 플래닛’이라는 세계관 위에 레트로 퓨처리즘과 픽셀 아트, 게임 인터페이스를 메타포로 더해, 포스터를 보는 순간 페스티벌이라는 게임에 접속하는 듯한 경험을 의도했습니다.</p>
  </section>

  <section class="chap gmf-system" aria-label="Design system">
    ${h.label('02', 'Design system')}
    <figure class="gmf-mark" data-reveal>${h.img('pixel-wordmark-1502.webp', '2026 GRAND Mint FESTIVAL 픽셀 워드마크', 1502, 210)}</figure>
    <div class="gmf-swatches">
      <div class="gmf-sw" style="--c:#31B49F"><i></i><span class="mono">Mint</span><code>#31B49F</code></div>
      <div class="gmf-sw" style="--c:#053746"><i></i><span class="mono">Deep teal</span><code>#053746</code></div>
      <div class="gmf-sw" style="--c:#CDEAF0"><i></i><span class="mono">Ice</span><code>#CDEAF0</code></div>
    </div>
    <dl class="gmf-type mono"><div><dt>Type</dt><dd>Retro Gaming · Neo 둥근모</dd></div><div><dt>Motif</dt><dd>Pixel · Retro futurism · Game UI</dd></div></dl>
    <p class="ch-tag mono">컬러 값은 보드의 컬러 칩에서 추출</p>
  </section>

  <section class="chap gmf-print" aria-labelledby="gmfPrintT">
    ${h.label('03', 'Print — Leaflet')}
    <p class="ch-statement" id="gmfPrintT" data-split>민트초코 플래닛 탐험 가이드</p>
    <div class="gmf-leaflet">
      <div class="gmf-leaflet__bar">
        <div class="gmf-leaflet__tabs" role="group" aria-label="리플렛 보기 전환">
          ${LEAFLET.map((f, k) => `<button type="button" class="mono" data-leaf="${f.id}" aria-pressed="${k === 0}">${String(k + 1).padStart(2, '0')} ${f.label}</button>`).join('')}
        </div>
        <a class="gmf-zoom mono" id="gmfZoom" href="${h.asset(`assets/projects/gmf/${LEAFLET[0].file}-${LEAFLET[0].big}.webp`)}" target="_blank" rel="noopener">원본 크기로 보기 ↗</a>
      </div>
      <div class="gmf-leaflet__stage">
        ${LEAFLET.map((f, k) => `<figure class="gmf-leaf is-${f.id}${k === 0 ? ' is-on' : ''}" data-leaf="${f.id}" ${k === 0 ? '' : 'aria-hidden="true"'}>${L(f)}</figure>`).join('')}
      </div>
      <p class="gmf-leaflet__cap"><b id="gmfLeafT">${LEAFLET[0].title}</b><span id="gmfLeafD">${LEAFLET[0].desc}</span></p>
    </div>
    <p class="ch-tag mono">작업물 속 날짜 · 라인업 · 장소는 제안용 내용이며 실제 행사 정보가 아닙니다</p>
  </section>

  <section class="chap gmf-digital" aria-labelledby="gmfDigitalT">
    ${h.label('04', 'Digital')}
    <p class="ch-statement" id="gmfDigitalT" data-split>페스티벌 웹사이트</p>
    <figure class="gmf-laptop" data-reveal>${h.img('website-mockup-2400.webp', '노트북 화면의 GMF 2026 웹사이트 목업 — 라인업 화면', 2540, 1516, `srcset="${h.asset('assets/projects/gmf/website-mockup-1200.webp')} 1200w, ${h.asset('assets/projects/gmf/website-mockup-2400.webp')} 2400w" sizes="(min-width:1024px) 84vw, 100vw"`)}<figcaption class="mono">Website — Line-up</figcaption></figure>
  </section>

  <section class="chap gmf-exp" aria-labelledby="gmfExpT">
    ${h.label('05', 'Festival experience')}
    <p class="ch-statement" id="gmfExpT" data-split>페스티벌 경험을 확장하는 굿즈</p>
    <div class="gmf-exp__grid">
      <figure class="gmf-band" data-reveal>${h.img('wristbands-2057.webp', '입장 손목밴드 2종', 2057, 481, `srcset="${h.asset('assets/projects/gmf/wristbands-1200.webp')} 1200w, ${h.asset('assets/projects/gmf/wristbands-2057.webp')} 2057w" sizes="(min-width:1024px) 60vw, 100vw"`)}<figcaption class="mono">Wristband · 2 types</figcaption></figure>
      <figure class="gmf-frame" data-speed="0.4">${h.img('photo-frame-1050.webp', '인생네컷 4컷 포토 프레임', 1050, 1566)}<figcaption class="mono">Photo frame · 4 cuts</figcaption></figure>
    </div>
  </section>

  <section class="chap gmf-out" aria-labelledby="gmfOutT">
    <div class="gmf-out__grid">
      <figure class="gmf-banner" data-reveal>${h.img('street-banner-1600.webp', '가로등 양면 배너 목업', 2321, 3274, `srcset="${h.asset('assets/projects/gmf/street-banner-800.webp')} 800w, ${h.asset('assets/projects/gmf/street-banner-1600.webp')} 1600w" sizes="(min-width:1024px) 50vw, 100vw"`)}</figure>
      <div class="gmf-out__txt">
        ${h.label('06', 'Outdoor')}
        <p class="ch-statement" id="gmfOutT" data-split>가로등 배너</p>
        <p class="mono gmf-out__cap">Street banner · double-sided</p>
      </div>
    </div>
  </section>

  <section class="chap gmf-ref" aria-label="Reference">
    <details class="gmf-board-ref">
      <summary><span class="mono">07 — Reference</span><b>Full board 보기</b><i aria-hidden="true">+</i></summary>
      <figure>${h.img('board-2400.webp', 'GMF 2026 리브랜딩 제안 보드 전체 (개인정보를 가린 사본)', 2400, 1686)}<figcaption class="mono">제안 보드 전체 — 개인정보(학번)를 가린 공개용 사본</figcaption></figure>
    </details>
  </section>`;
  return {
    html,
    credits: [
      ['Role', '브랜드 아이덴티티 디자인 · 비주얼 콘셉트 기획'],
      ['Outputs', '메인 포스터 · 스트리트 배너 · 손목밴드 · 포토프레임 · 웹/모바일 라인업 배너 · 리플렛'],
      ['Note', '실제 페스티벌 주최 측과 무관한 비공식 리브랜딩 제안(학업 프로젝트)입니다. 공개용 보드는 개인정보를 가린 사본입니다.'],
    ],
  };
}

export function init(root, h) {
  const { reduced } = h;
  document.body.classList.add('is-dark');

  // HUD progress follows the whole page scroll, like a stage loading bar
  const bar = document.querySelector('.gmf-hud__bar b');
  const pct = document.querySelector('.gmf-hud__pct');
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (st) => { bar.style.transform = `scaleX(${st.progress})`; pct.textContent = `${String(Math.round(st.progress * 100)).padStart(3, '0')}%`; } });

  // leaflet: three real states, switched by buttons (clip reveal); every state stays reachable by keyboard
  const btns = [...root.querySelectorAll('.gmf-leaflet__tabs button')];
  const figs = [...root.querySelectorAll('.gmf-leaf')];
  const zoom = root.querySelector('#gmfZoom');
  const tEl = root.querySelector('#gmfLeafT'), dEl = root.querySelector('#gmfLeafD');
  let cur = 'folded';
  const show = (id) => {
    if (id === cur) return;
    cur = id;
    const f = LEAFLET.find((x) => x.id === id);
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.leaf === id)));
    figs.forEach((fig) => {
      const on = fig.dataset.leaf === id;
      fig.classList.toggle('is-on', on);
      if (on) fig.removeAttribute('aria-hidden'); else fig.setAttribute('aria-hidden', 'true');
      if (on && !reduced) gsap.fromTo(fig, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'expo.inOut', clearProps: 'clipPath' });
    });
    tEl.textContent = f.title; dEl.textContent = f.desc;
    zoom.href = h.asset(`assets/projects/gmf/${f.file}-${f.big}.webp`);
  };
  btns.forEach((b) => b.addEventListener('click', () => show(b.dataset.leaf)));
  root.querySelector('.gmf-leaflet__tabs').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const k = btns.findIndex((b) => b.dataset.leaf === cur);
    const n = btns[(k + (e.key === 'ArrowRight' ? 1 : btns.length - 1)) % btns.length];
    n.focus(); show(n.dataset.leaf);
  });

  if (!reduced) {
    gsap.from('.gmf-mark img', { clipPath: 'inset(0 100% 0 0)', duration: 1.4, ease: 'steps(12)', scrollTrigger: { trigger: '.gmf-mark', start: 'top 85%' } });
    gsap.from('.gmf-band img', { xPercent: -8, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.gmf-band', start: 'top 85%' } });
  }
}

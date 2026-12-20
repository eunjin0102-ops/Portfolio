// MOBICREW — a horizontal "drive": the four-stage journey scrolls sideways like a road,
// (SPEC v2: every stage now uses the original files — map / prescription / 5 goods / driving report)
// with a progress line and phones that tilt towards the pointer.
export function render(h) {
  // in-car goods only (2×2: freshener · holder / pillow · charger). The beginner sticker is not an in-car item.
  const goods = [
    ['goods-air-freshener-135.webp', 135, '차량용 방향제'],
    ['goods-phone-holder-135.webp', 135, '휴대폰 거치대'],
    ['goods-neck-pillow-135.webp', 135, '목 쿠션'],
    ['goods-charger-134.webp', 134, '차량용 충전기'],
  ];
  const phone = (f, alt) => h.img(f, alt, 380, 750);
  const stages = [
    ['01', '초보 친화 차량 발견', '앱 지도에서 초보 운전자가 타기 좋은 차량과 안심 구역을 찾습니다.',
      `<figure class="mc-stage__img mc-phone" data-tilt>${phone('socar-map-380.webp', 'STEP 1 앱 화면 — 지도에서 초보 안심 차량 찾기')}</figure>
       <figure class="mc-stage__car">${h.img('wrapped-car-800.webp', '모비크루 캐릭터 래핑 차량', 1283, 772)}</figure>`, 'pair'],
    ['02', '운전 처방 받기', '출발 전, 오늘의 주행에 맞춘 모비크루의 이동 처방전을 받습니다.',
      `<figure class="mc-stage__img mc-phone" data-tilt>${phone('travel-prescription-380.webp', 'STEP 2 앱 화면 — 오늘의 이동 처방전')}</figure>`, 'phone'],
    ['03', '모비크루 차량용 굿즈', '초보 운전자의 주행 경험을 함께하는 캐릭터 굿즈입니다.',
      `<ul class="mc-goods">${goods.map(([f, w, n]) => `<li><figure class="mc-goods__img">${h.img(f, n, w, w)}</figure><span class="mono">${n}</span></li>`).join('')}</ul>`, 'goods'],
    ['04', '운전 후 공유 카드', '주행이 끝나면 오늘의 드라이빙 리포트를 카드로 받아 SNS에 공유합니다.',
      `<figure class="mc-stage__img mc-phone" data-tilt>${phone('driving-report-380.webp', 'STEP 4 앱 화면 — 드라이빙 리포트 카드')}</figure>`, 'phone'],
  ];
  const html = `
  <section class="chap mc-intro">
    ${h.label('01', 'Character IP')}
    <div class="mc-intro__grid">
      <p class="ch-statement" data-split>첫 운전 옆자리에, 모비크루.</p>
      <figure class="mc-title" data-reveal>${h.img('campaign-title-710.webp', '네 첫 운전, 모비크루가 지킬게 — 캐릭터 4종과 캠페인 타이틀', 710, 485)}</figure>
      <figure class="mc-car">${h.img('wrapped-car-1283.webp', '모비크루 캐릭터 래핑 차량 목업 (캐스퍼)', 1283, 772, `srcset="${h.asset('assets/projects/mobicrew/wrapped-car-800.webp')} 800w, ${h.asset('assets/projects/mobicrew/wrapped-car-1283.webp')} 1283w" sizes="(min-width:768px) 58vw, 100vw"`)}</figure>
    </div>
    <p class="ch-body" data-reveal>첫 운전을 앞둔 사람의 여정을 모비크루 캐릭터가 함께하는 네 단계로 설계했습니다. 캐릭터 IP를 차량, 굿즈, 앱 UI, SNS 콘텐츠에 적용했습니다.</p>
  </section>

  <section class="chap mc-drive" aria-label="Four-stage journey">
    <div class="mc-drive__pin">
      <div class="mc-road" aria-hidden="true"><i><b></b></i>${stages.map((s) => `<span>${s[0]}</span>`).join('')}</div>
      <ol class="mc-track">
        ${stages.map(([n, t, b, media, kind]) => `<li class="mc-stage is-${kind}">
          <div class="mc-stage__txt"><p class="mono">Stage ${n}</p><h3>${t}</h3><p>${b}</p></div>
          <div class="mc-stage__media">${media}</div></li>`).join('')}
      </ol>
    </div>
    <p class="ch-tag mono mc-tag">앱 화면 · 굿즈 · 차량은 캠페인 제안용 목업입니다</p>
  </section>

  <section class="chap mc-board">
    ${h.label('02', 'Reference — Board')}
    <figure data-reveal>${h.img('board-2400.webp', '모비크루 캠페인 제안 보드 전체', 2400, 1697)}</figure>
  </section>`;
  return {
    html,
    credits: [
      ['Team', '팀 캠페인 기획 — 본인은 디자인 결과물 담당'],
      ['Outputs', '캐릭터 IP 적용 · 차량 랩핑 · 차량용 굿즈 목업 · 앱 UI · SNS 공유 카드'],
      ['AI', '굿즈 및 차 이미지 목업 제작에 ChatGPT 활용 (보드 표기 기준)'],
      ['Note', '공모전 제안이며 실제 브랜드 제휴 또는 집행을 의미하지 않습니다.'],
    ],
  };
}

export function init(root, h) {
  const { reduced, finePointer, isMobile } = h;
  document.body.classList.add('is-dark');
  const track = root.querySelector('.mc-track');
  const stages = root.querySelectorAll('.mc-stage');
  const marks = root.querySelectorAll('.mc-road span');

  // the wrapped car rolls in once (short, then rests)
  if (!reduced) gsap.from('.mc-car img', { xPercent: 12, opacity: 0, duration: 0.65, ease: 'power3.out', scrollTrigger: { trigger: '.mc-car', start: 'top 85%' } });

  // horizontal drive (desktop & tablet); stacked on phones
  const mm = gsap.matchMedia();
  mm.add('(min-width: 768px)', () => {
    if (reduced) return;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.mc-drive', start: 'top top', end: () => `+=${track.scrollWidth - innerWidth + innerHeight}`, pin: '.mc-drive__pin', scrub: 1, invalidateOnRefresh: true,
        // active stage = the one nearest the viewport centre (stages differ in width, so progress*4 drifts)
        onUpdate: () => {
          const mid = innerWidth / 2;
          let k = 0, best = Infinity;
          stages.forEach((s, j) => { const r = s.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - mid); if (d < best) { best = d; k = j; } });
          marks.forEach((m, j) => m.classList.toggle('is-on', j <= k));
        },
      },
    });
    tl.to(track, { x: () => -(track.scrollWidth - innerWidth), ease: 'none' }, 0)
      .fromTo('.mc-road b', { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0);
    stages.forEach((s) => {
      gsap.fromTo(s.querySelector('.mc-stage__media'), { rotate: 6, y: 60 }, { rotate: 0, y: 0, ease: 'none', scrollTrigger: { trigger: s, containerAnimation: tl, start: 'left right', end: 'center center', scrub: true } });
    });
  });

  // phones tilt towards the pointer
  if (finePointer && !reduced) {
    root.querySelectorAll('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(el, { rotateY: x * 14, rotateX: -y * 14, transformPerspective: 900, duration: 0.6, ease: 'power3.out' });
      });
      el.addEventListener('pointerleave', () => gsap.to(el, { rotateY: 0, rotateX: 0, duration: 1, ease: 'elastic.out(1,0.5)' }));
    });
  }
}

// BBANGSIL — the page is laid out like the app's "bread timetable": a timeline runs through it,
// phones change as you move through the customer journey, and the owner/customer link is shown as a concept flow.
export function render(h) {
  const steps = [
    ['home', '01', 'Discover', '근처 빵집 찾기', '지도 위 빵집과 인기 빵을 한 화면에서 보고, 판매 중인 메뉴와 남은 수량을 바로 확인합니다.'],
    ['store', '02', 'Store', '오늘의 빵 시간표', '매장 상세에서 메뉴별로 언제 나오는지, 지금 판매 중인지, 몇 개 남았는지를 시간표로 보여줍니다.'],
    ['product', '03', 'Product', '갓 나온 빵 알림', '원하는 빵의 상세 정보를 보고, 나오는 시간에 맞춰 미리 알림을 받을 수 있습니다.'],
    ['owner', '04', 'Owner', '사장님 메뉴 관리', '사장님은 시간대별 메뉴를 등록하고 판매 중 · 품절 상태를 토글 한 번으로 바꿉니다.'],
  ];
  const screens = [
    ['screen-01-748.webp', 748, 1656, '마이빵집 홈 화면'],
    ['screen-02-750.webp', 750, 1828, '빵집 상세 페이지 화면'],
    ['screen-03-750.webp', 750, 1818, '사장님 원터치 관리 화면'],
    ['screen-04-750.webp', 750, 1818, '앱 화면'],
    ['screen-05-750.webp', 750, 1828, '앱 화면'],
  ];
  const html = `
  <section class="chap bb-problem">
    ${h.label('01', 'Problem')}
    <p class="ch-statement" data-split>빵을 사러 갔다가 헛걸음한 경험.</p>
    <p class="ch-body" data-reveal>원하는 빵을 사러 갔다가 헛걸음하는 경험에서 출발했습니다. 빵이 ‘있는지’가 아니라 ‘언제 나오는지’를 알려주는 것, 그것이 빵실의 핵심 질문입니다.</p>
  </section>

  <section class="chap bb-flow" aria-label="Customer journey">
    <div class="bb-flow__pin">
      <div class="bb-time" aria-hidden="true"><i class="bb-time__line"><b></b></i></div>
      <ol class="bb-steps">
        ${steps.map(([, n, en, ko, body]) => `<li class="bb-step">
          <p class="mono bb-step__n">${n} — ${en}</p>
          <h3 class="bb-step__t">${ko}</h3>
          <p class="bb-step__b">${body}</p></li>`).join('')}
      </ol>
      <div class="bb-phones">
        ${steps.map(([f, , , ko]) => `<figure class="bb-phone">${h.img(`${f}-1200.webp`, `빵실 앱 — ${ko} 화면 목업`, 1467, 3000)}</figure>`).join('')}
      </div>
    </div>
  </section>

  <section class="chap bb-avail" aria-labelledby="bbAvailT">
    ${h.label('02', 'Availability')}
    <div class="bb-avail__grid">
      <figure class="bb-screen bb-avail__shot">${h.img('my-bakeries-563.webp', '마이빵집 화면 — 지금 살 수 있는 빵, 품절 임박, 출시 예정 상태', 563, 1364)}<figcaption class="mono">마이빵집</figcaption></figure>
      <div class="bb-avail__txt">
        <p class="ch-statement" id="bbAvailT" data-split>있는지보다, 지금 살 수 있는지.</p>
        <ul class="bb-states">
          <li><span class="bb-chip is-sale">판매중</span><div><b>지금 구매 가능</b><p>즐겨 찾는 빵집에서 지금 바로 살 수 있는 빵과 남은 수량을 먼저 보여줍니다.</p></div></li>
          <li><span class="bb-chip is-low">품절임박</span><div><b>품절 임박</b><p>얼마 남지 않은 빵은 따로 표시해 서둘러야 할 때를 알려줍니다.</p></div></li>
          <li><span class="bb-chip is-soon">출시 예정</span><div><b>출시 예정</b><p>아직 나오지 않은 빵은 몇 시간 후에 나오는지 함께 보여줍니다.</p></div></li>
        </ul>
      </div>
    </div>
  </section>

  <section class="chap bb-find" aria-labelledby="bbFindT">
    ${h.label('03', 'Filter & Sort')}
    <p class="ch-statement" id="bbFindT" data-split>원하는 빵을 찾는 필터와 정렬</p>
    <ol class="bb-find__row">
      <li><figure class="bb-screen">${h.img('filter-default-561.webp', '홈 필터 — 빵 종류를 고르기 전 화면', 561, 1242)}</figure><p class="mono">01 — Filter</p><p>빵 종류 선택 전 · 모든 칩이 회색</p></li>
      <li><figure class="bb-screen">${h.img('filter-selected-561.webp', '홈 필터 — 빵 종류 선택 후 화면, 고른 칩이 주황색으로 바뀌고 선택 목록이 표시됨', 561, 1242)}</figure><p class="mono">02 — Selected</p><p>고른 종류가 주황색으로 바뀌고 아래에 선택 목록이 쌓입니다</p></li>
      <li><figure class="bb-screen">${h.img('sort-options-561.webp', '홈 정렬 — 추천순, 거리순, 마감 임박순', 561, 1242)}</figure><p class="mono">03 — Sort</p><p>추천순 · 거리순 · 마감 임박순</p></li>
    </ol>
    <p class="ch-tag mono">화면 예시 · 프로토타입 — 실제 매장 데이터와 연동된 화면이 아닙니다</p>
  </section>

  <section class="chap bb-concept" aria-labelledby="bbConceptT">
    ${h.label('04', 'Concept flow')}
    <p class="ch-statement" id="bbConceptT" data-split>사장님의 토글 한 번이, 고객의 알림이 되도록.</p>
    <div class="bb-diagram" role="img" aria-label="서비스 콘셉트 흐름: 사장님이 판매 상태를 바꾸면 빵 시간표가 갱신되고 고객에게 알림이 갑니다.">
      <div class="bb-node"><span class="mono">Owner</span><b>판매 상태 변경</b><i class="bb-mini-toggle" aria-hidden="true"></i></div>
      <svg class="bb-link" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10 H200" /></svg>
      <div class="bb-node"><span class="mono">Timetable</span><b>빵 시간표 갱신</b></div>
      <svg class="bb-link" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10 H200" /></svg>
      <div class="bb-node"><span class="mono">Customer</span><b>갓 나온 빵 알림</b></div>
    </div>
    <p class="ch-tag mono">서비스 콘셉트 흐름 — 실제 운영 중인 백엔드가 아닙니다</p>
  </section>

  <section class="chap bb-screens" aria-label="Screens">
    ${h.label('05', 'Screens')}
    <p class="bb-screens__hint mono" aria-hidden="true">Drag →</p>
    <div class="bb-strip" tabindex="0" aria-label="빵실 화면 5장, 가로로 스크롤" data-cursor="Drag">
      ${screens.map(([f, w, hh, alt], k) => `<figure>${h.img(f, `빵실 ${alt}`, w, hh)}<figcaption class="mono">S—0${k + 1}</figcaption></figure>`).join('')}
    </div>
  </section>`;
  return {
    html,
    credits: [
      ['Role', '서비스 기획 · UX/서비스 디자인 · UI 디자인 · MVP 디자인 (전 과정)'],
      ['Outputs', '고객용 앱 (홈 · 매장 상세 · 상품 상세) · 사장님 메뉴 관리 · 화면 5종'],
      ['Note', '고객–사장님 연결은 서비스 콘셉트이며, 실제 운영 서비스를 의미하지 않습니다.'],
    ],
  };
}

export function init(root, h) {
  const { reduced } = h;
  // header: solid surface once the hero has scrolled away (labels then never sit under a transparent EJ.)
  const hdr = document.querySelector('.hdr');
  if (hdr) {
    ScrollTrigger.create({
      trigger: '.d-hero', start: 'bottom 80px',
      onEnter: () => hdr.classList.add('is-solid'), onLeaveBack: () => hdr.classList.remove('is-solid'),
    });
  }
  const steps = [...root.querySelectorAll('.bb-step')];
  const phones = [...root.querySelectorAll('.bb-phone')];
  const setStep = (k) => {
    steps.forEach((s, j) => s.classList.toggle('is-on', j === k));
    phones.forEach((ph, j) => ph.classList.toggle('is-on', j === k));
  };
  setStep(0);

  // pinned walkthrough: timeline line fills, phones swap like an app being used
  ScrollTrigger.create({
    trigger: '.bb-flow', start: 'top top', end: () => `+=${steps.length * (h.isMobile() ? 70 : 80)}%`,
    pin: '.bb-flow__pin', scrub: reduced ? true : 0.8,
    onUpdate: (st) => {
      const k = Math.min(steps.length - 1, Math.floor(st.progress * steps.length));
      setStep(k);
      root.querySelector('.bb-time__line b').style.transform = `scaleY(${st.progress})`;
      if (!reduced) phones.forEach((ph, j) => { ph.style.setProperty('--d', String(j - st.progress * steps.length + 0.5)); });
    },
  });

  // concept diagram: links draw in, the owner's toggle flips, then the notification lights up
  if (!reduced) {
    gsap.timeline({ scrollTrigger: { trigger: '.bb-diagram', start: 'top 75%' } })
      .from('.bb-node', { y: 30, opacity: 0, stagger: 0.15, duration: 0.8, ease: 'expo.out' })
      .add(() => root.querySelector('.bb-mini-toggle').classList.add('is-on'), 0.6)
      .fromTo('.bb-link path', { strokeDashoffset: 200 }, { strokeDashoffset: 0, stagger: 0.35, duration: 0.7, ease: 'power2.inOut' }, 0.8)
      .add(() => root.querySelectorAll('.bb-node')[2].classList.add('is-ping'), 1.8);
  } else {
    root.querySelector('.bb-mini-toggle').classList.add('is-on');
  }

  // availability + filter/sort: screens settle in, the selected filter lands a beat later (before → after)
  if (!reduced) {
    gsap.from(root.querySelectorAll('.bb-states li'), { x: 30, opacity: 0, stagger: 0.12, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.bb-states', start: 'top 80%' } });
    gsap.from('.bb-avail__shot', { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.bb-avail', start: 'top 70%' } });
    gsap.from(root.querySelectorAll('.bb-find__row li'), { y: 80, opacity: 0, stagger: 0.18, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.bb-find__row', start: 'top 80%' } });
  }

  // screens: drag-to-scroll strip with inertia (native scroll on touch)
  const strip = root.querySelector('.bb-strip');
  let down = false, sx = 0, sl = 0, v = 0, last = 0;
  strip.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = strip.scrollLeft; last = e.clientX; strip.setPointerCapture(e.pointerId); });
  strip.addEventListener('pointermove', (e) => { if (!down) return; strip.scrollLeft = sl - (e.clientX - sx); v = e.clientX - last; last = e.clientX; });
  strip.addEventListener('pointerup', () => {
    down = false;
    if (!reduced) gsap.to(strip, { scrollLeft: strip.scrollLeft - v * 12, duration: 0.9, ease: 'power3.out' });
  });
  if (!reduced) {
    gsap.from(strip.querySelectorAll('figure'), { y: 120, rotate: (k) => (k % 2 ? 4 : -4), opacity: 0, stagger: 0.08, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: strip, start: 'top 85%' } });
  }
}

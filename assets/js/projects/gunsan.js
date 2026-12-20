// GUNSAN — "OFF → ON": the page itself powers down, gets switched on, goes into focus mode,
// pauses, and logs out. The switch is a portfolio interaction that demonstrates the campaign concept.
export function render(h) {
  const html = `
  <section class="chap gs-insight">
    ${h.label('01', 'Insight')}
    <p class="ch-statement" data-split>익숙한 디지털 UI를, 잠시 멈춰도 된다는 신호로.</p>
    <p class="ch-body" data-reveal>2030 세대에게 가장 익숙한 언어는 화면 속 인터페이스입니다. 전원 버튼, 토글, 방해금지 모드처럼 매일 누르는 UI를 군산으로 떠나는 ‘멈춤’의 신호로 바꾸어, 바쁜 일상 속 이동 동선 위에 놓이는 OOH 캠페인으로 제안했습니다.</p>
  </section>

  <section class="chap gs-off" aria-label="Power off">
    <div class="gs-off__pin">
      <div class="gs-off__text">
        ${h.label('02', 'Power off')}
        <p class="ch-statement" data-split>밀어서 일상 멈추기</p>
        <p class="ch-body">어두운 도시의 버스정류장과 승강장. 화면 속 잠금 해제 슬라이더처럼 보이는 메시지가 출퇴근 동선 위에서 ‘전원 끄기’를 권합니다.</p>
        <div class="gs-slide" aria-hidden="true"><i class="gs-slide__knob"></i><span>밀어서 일상 멈추기</span></div>
      </div>
      <figure class="gs-off__a">${h.img('bus-stop-1145.webp', '비 내리는 서울시청 버스정류장 광고 목업 — 밀어서 일상 멈추기', 1145, 1374)}</figure>
      <figure class="gs-off__b">${h.img('platform-1448.webp', '지하철 승강장 광고판 목업 — 밀어서 일상 멈추기', 1448, 1086)}</figure>
    </div>
  </section>

  <section class="chap gs-switch" aria-labelledby="gsSwitchLabel">
    ${h.label('03', 'Switch')}
    <div class="gs-switch__ui">
      <span class="gs-switch__state mono" aria-hidden="true">일상</span>
      <button class="gs-toggle" type="button" role="switch" aria-checked="false" id="gsToggle" aria-labelledby="gsSwitchLabel" data-cursor="Switch">
        <i class="gs-toggle__knob"></i>
      </button>
      <span class="gs-switch__state mono" aria-hidden="true">군산</span>
    </div>
    <p class="gs-switch__label" id="gsSwitchLabel">일상 OFF · 군산 ON</p>
    <figure class="gs-switch__img">${h.img('escalator-1450.webp', '지하철 에스컬레이터 옆 광고 목업 — 일상 OFF, 군산 ON 토글과 초원사진관', 1450, 1085)}</figure>
    <p class="gs-switch__caption mono">일상의 스위치를 잠시 끕니다 — 토글을 눌러 보세요</p>
    <p class="ch-tag mono">포트폴리오 인터랙션 · 캠페인 콘셉트 시연</p>
  </section>

  <section class="chap gs-focus" aria-label="Focus mode">
    <div class="gs-focus__pin">
      <div class="gs-focus__text">
        ${h.label('04', 'Focus mode')}
        <p class="ch-statement" data-split>방해받지 않는 곳, 군산.</p>
        <ul class="gs-modes" aria-label="광고 속 집중 모드 목록">
          <li><span class="gs-modes__ic" aria-hidden="true">☾</span>방해금지 모드<i aria-hidden="true">···</i></li>
          <li><span class="gs-modes__ic" aria-hidden="true">◍</span>개인 시간<i aria-hidden="true">···</i></li>
          <li class="is-on"><span class="gs-modes__ic" aria-hidden="true">❦</span>군산<i aria-hidden="true">···</i></li>
        </ul>
      </div>
      <figure class="gs-focus__img">${h.img('train-vertical-1086.webp', '지하철 객실 세로 광고 목업 — 방해금지 모드, 개인 시간, 군산', 1086, 1448)}</figure>
    </div>
    <figure class="gs-focus__wide" data-reveal>${h.img('train-1448.webp', '지하철 객실 내부 광고 목업 — 방해받지 않는 곳, 군산', 1448, 1086)}</figure>
  </section>

  <section class="chap gs-pause" aria-label="Pause">
    <div class="gs-pause__pin">
      <div class="gs-pause__track">${h.img('stairs-1444.webp', '지하철 계단 연속 광고 목업 — 군산 풍경 위 일시정지 UI', 1444, 1089)}</div>
      <div class="gs-player" aria-hidden="true">
        <span class="gs-player__btn">❚❚</span>
        <span class="gs-player__bar"><b></b></span>
        <span class="gs-player__time mono">00:00</span>
      </div>
      <div class="gs-pause__text">
        ${h.label('05', 'Pause')}
        <p class="ch-statement" data-split>멈춰도 괜찮은 곳, 군산.</p>
      </div>
    </div>
  </section>

  <section class="chap gs-logout">
    ${h.label('06', 'Log out')}
    <figure data-reveal>${h.img('dooh-lighthouse-1536.webp', '도심 DOOH 광고 목업 — 일상은 잠시 로그아웃, 등대 이미지', 1536, 1024)}</figure>
    <p class="ch-statement gs-logout__t" data-split>일상은 잠시 로그아웃.</p>
  </section>`;
  return {
    html,
    credits: [
      ['Role', '캠페인 기획 및 디자인 전 과정'],
      ['Outputs', '버스정류장 · 승강장 · 에스컬레이터 · 객실 · 계단 · 도심 DOOH 광고 목업'],
      ['Note', '모든 이미지는 캠페인 제안용 목업이며 실제 집행된 광고가 아닙니다.'],
    ],
  };
}

export function init(root, h) {
  const { reduced } = h;
  document.body.classList.add('is-dark');

  // ── Power off: images dim as if the city is switched off ──
  const off = root.querySelector('.gs-off');
  if (!reduced) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: off, start: 'top top', end: '+=140%', scrub: 1, pin: '.gs-off__pin' } });
    tl.fromTo('.gs-off__a', { yPercent: 30 }, { yPercent: -10, ease: 'none' }, 0)
      .fromTo('.gs-off__b', { yPercent: 70 }, { yPercent: -20, ease: 'none' }, 0)
      .fromTo('.gs-slide__knob', { x: 0 }, { x: () => root.querySelector('.gs-slide').clientWidth - 44, ease: 'power1.inOut' }, 0.1)
      .to('.gs-off__a img, .gs-off__b img', { filter: 'brightness(.35) grayscale(1)', ease: 'none' }, 0.45)
      .to('.gs-slide span', { opacity: 0, ease: 'none', duration: 0.2 }, 0.35);
  }

  // ── Switch: the page turns from night to day ──
  const sw = root.querySelector('#gsToggle');
  const sec = root.querySelector('.gs-switch');
  const set = (on) => {
    sw.setAttribute('aria-checked', String(on));
    sec.classList.toggle('is-on', on);
    document.body.classList.toggle('gs-day', on);
  };
  sw.addEventListener('click', () => set(sw.getAttribute('aria-checked') !== 'true'));

  // ── Focus mode: modes stack in one by one while the image is pinned ──
  const modes = root.querySelectorAll('.gs-modes li');
  if (!reduced) {
    const ft = gsap.timeline({ scrollTrigger: { trigger: '.gs-focus', start: 'top top', end: '+=120%', scrub: 1, pin: '.gs-focus__pin' } });
    modes.forEach((m, k) => ft.fromTo(m, { opacity: 0, y: 40, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, ease: 'power2.out', duration: 0.5 }, k * 0.4));
    ft.fromTo('.gs-focus__img', { scale: 0.86, rotate: -2 }, { scale: 1, rotate: 0, ease: 'none', duration: 1.3 }, 0);
  }

  // ── Pause: a playback bar scrubs across the stair series ──
  if (!reduced) {
    const track = root.querySelector('.gs-pause__track');
    const time = root.querySelector('.gs-player__time');
    gsap.timeline({
      scrollTrigger: {
        trigger: '.gs-pause', start: 'top top', end: '+=180%', scrub: 1, pin: '.gs-pause__pin',
        onUpdate: (st) => { const s = Math.round(st.progress * 30); time.textContent = `00:${String(s).padStart(2, '0')}`; },
      },
    })
      .fromTo(track, { x: 0 }, { x: () => -(track.scrollWidth - innerWidth), ease: 'none' }, 0)
      .fromTo('.gs-player__bar b', { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0);
  }
}

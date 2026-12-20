// WORLD TROPHY — an award stage: three ritual steps rise like podium plates, then a spotlight
// (follows the pointer; sweeps by itself on touch) lights up the award seat and its details.
export function render(h) {
  // STEP numbers verified against the text printed inside each graphic
  const steps = [
    ['ritual-step-01-270.webp', 290, '뚜껑을 뒤집고'],
    ['ritual-step-02-270.webp', 285, '콘을 꽂으면 나만의 트로피로 변신!'],
    ['ritual-step-03-270.webp', 285, '오프라인에서 여유를 즐기는 체험까지!'],
  ];
  const html = `
  <section class="chap wt-insight">
    ${h.label('01', 'Insight')}
    <p class="ch-statement" data-split>들고 있어야 하는 불편함을, 세워두는 순간의 의식으로.</p>
    <p class="ch-body" data-reveal>콘 아이스크림은 다 먹을 때까지 손에서 내려놓을 수 없습니다. 이 불편함을 스스로에게 상을 주는 순간으로 바꾸어, 콘을 트로피처럼 세우는 패키지와 시상대를 제안했습니다.</p>
  </section>

  <section class="chap wt-ritual" aria-label="Ritual">
    ${h.label('02', 'Ritual')}
    <div class="wt-ritual__grid">
      <div class="wt-morph" role="group" aria-label="패키지 변형 — 뚜껑을 덮은 상태에서 트로피 상태로">
        <figure class="wt-morph__a">${h.img('cone-closed-513.webp', '뚜껑이 위에 씌워진 월드콘 브라우니 패키지', 513, 1350)}<figcaption class="mono">Before — 뚜껑을 덮은 패키지</figcaption></figure>
        <figure class="wt-morph__b">${h.img('trophy-open-412.webp', '뒤집은 뚜껑을 받침으로 콘을 꽂아 세운 트로피 형태', 412, 1154)}<figcaption class="mono">After — 콘을 세운 트로피</figcaption></figure>
        <i class="wt-morph__base" aria-hidden="true"></i>
      </div>
      <ol class="wt-podium">
        ${steps.map(([f, hh, t], k) => `<li style="--k:${k}"><figure>${h.img(f, `STEP ${k + 1} — ${t}`, 270, hh)}</figure><p class="mono">Step ${k + 1}</p><p class="wt-podium__t">${t}</p></li>`).join('')}
      </ol>
    </div>
    <p class="ch-tag mono">STEP 문구는 그래픽 원문 기준</p>
  </section>

  <section class="chap wt-stage" aria-label="Award seat">
    <div class="wt-stage__pin">
      <div class="wt-stage__scene">
        <figure class="wt-seat">${h.img('award-seat-586.webp', '월드클래스 어워드석 — 등받이 LED 명패와 팔걸이 콘 홀더가 있는 의자', 586, 968)}</figure>
        <figure class="wt-cone">${h.img('trophy-open-412.webp', '', 412, 1154)}</figure>
        <div class="wt-light" aria-hidden="true"></div>
      </div>
      <div class="wt-stage__text">
        ${h.label('03', 'Award seat')}
        <p class="ch-statement" data-split>월드클래스 어워드석</p>
        <ul class="wt-notes">
          <li><figure>${h.img('seat-holder-detail-165.webp', '어워드석 팔걸이의 콘 홀더 확대', 165, 168)}</figure><p><b>콘 홀더</b> 콘을 홀더에 꽂으면 무게 감지 센서가 작동해 LED 명패가 켜지는 구조입니다.</p></li>
          <li><span class="wt-qr" aria-hidden="true">QR</span><p><b>LED 명패</b> QR을 스캔해 이름과 한 줄 메시지를 입력하면 LED 명패에 표시됩니다.</p></li>
        </ul>
        <p class="ch-tag mono">QR · LED 기능은 제안 내용이며 실제 동작하는 서비스가 아닙니다</p>
      </div>
    </div>
    <p class="wt-hint mono" aria-hidden="true">Move to light the stage</p>
  </section>

  <section class="chap wt-board">
    ${h.label('04', 'Reference — Board')}
    <figure data-reveal>${h.img('board-2400.webp', '월드트로피 캠페인 제안 보드 전체', 2400, 1697)}</figure>
  </section>`;
  return {
    html,
    credits: [
      ['Team', '팀 캠페인 기획 — 본인은 디자인 결과물 담당'],
      ['Outputs', '트로피 패키지 · 콘 홀더 · QR 개인화 LED 명패 시상대'],
      ['AI', '패키지 및 시상대 목업 이미지 제작에 Midjourney · ChatGPT 활용 (보드 표기 기준)'],
      ['Note', '콘셉트 제안이며 실제 설치되거나 집행된 캠페인이 아닙니다.'],
    ],
  };
}

export function init(root, h) {
  const { reduced, finePointer } = h;
  document.body.classList.add('is-dark');

  // podium plates rise one after another
  if (!reduced) {
    gsap.from(root.querySelectorAll('.wt-podium li'), { yPercent: 40, opacity: 0, stagger: 0.15, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.wt-podium', start: 'top 80%' } });
  }

  // before → after: the closed package hands over to the trophy (short crossfade + lift, scroll-linked, no pin)
  const morph = root.querySelector('.wt-morph');
  if (!reduced) {
    gsap.timeline({ scrollTrigger: { trigger: morph, start: 'top 65%', end: 'bottom 55%', scrub: 0.6 } })
      .to('.wt-morph__a', { opacity: 0, y: -18, ease: 'power2.inOut' }, 0)
      .fromTo('.wt-morph__b', { opacity: 0, y: 18 }, { opacity: 1, y: 0, ease: 'power2.inOut' }, 0.15);
  } else {
    morph.classList.add('is-static');
  }

  // spotlight: a radial mask that follows the pointer (or sweeps by itself)
  const scene = root.querySelector('.wt-stage__scene');
  const pos = { x: 50, y: 40, r: reduced ? 200 : 26 };
  const apply = () => { scene.style.setProperty('--x', pos.x + '%'); scene.style.setProperty('--y', pos.y + '%'); scene.style.setProperty('--r', pos.r + '%'); };
  apply();
  if (reduced) { scene.classList.add('is-lit'); return; }

  ScrollTrigger.create({
    trigger: '.wt-stage', start: 'top top', end: '+=120%', pin: '.wt-stage__pin', scrub: true,
    onUpdate: (st) => { pos.r = 26 + st.progress * 60; apply(); },   // the light opens up as you stay
  });
  if (finePointer) {
    scene.addEventListener('pointermove', (e) => {
      const r = scene.getBoundingClientRect();
      gsap.to(pos, { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, duration: 0.8, ease: 'power3.out', onUpdate: apply });
    });
  } else {
    gsap.to(pos, { x: 78, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, onUpdate: apply });
    gsap.to(pos, { y: 62, duration: 4.1, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }
}

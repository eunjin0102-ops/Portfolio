// DDANGYO — elastic. The word can literally be pulled ("땡기다") and springs back; the stills run as a
// scroll-scrubbed film strip; the project messages land with an elastic rhythm.
// frames extracted from the original film at these times (seconds) — clicking a frame seeks the video there
const FRAMES = [
  [3.5, '시작!'], [6.5, '2%'], [9.5, '당일 정산'], [11.5, '광고비 0원'],
  [16.0, '땡겨요가 알아서 착!'], [17.5, '조리에만'], [19.5, '딱! 집중'], [24.5, '대한민국 바른배달'],
];
const mmss = (t) => `0:${String(Math.floor(t)).padStart(2, '0')}`;

export function render(h) {
  const v = h.p.video;
  const vimeo = h.p.vimeo;
  const html = `
  <section class="chap dg-video" aria-label="Film">
    ${h.label('01', 'Film')}
    <div class="dg-player">
      <video class="dg-vid" controls playsinline preload="metadata" poster="${h.asset(v.poster)}" width="${v.w}" height="${v.h}" aria-label="땡겨요 모션 광고 영상 (${v.duration})">
        <source src="${h.asset(v.src)}" type="video/mp4">
      </video>
      <p class="dg-fallback mono" hidden>영상을 불러오지 못했습니다 — 아래 프레임으로 내용을 확인할 수 있습니다.</p>
    </div>
    <p class="dg-vmeta mono"><span>${v.duration} · 1920×1080 · 사운드 포함</span>${vimeo ? `<a href="${vimeo}" target="_blank" rel="noopener">Vimeo에서 보기 ↗</a>` : ''}</p>
  </section>

  <section class="chap dg-pull" aria-labelledby="dgPullT">
    ${h.label('02', 'Elastic')}
    <p class="ch-body" id="dgPullT">‘땡긴다’에서 착안한 탄성 모션. 글자를 잡아당겨 보세요.</p>
    <div class="dg-word" data-cursor="Pull" aria-label="땡겨요">${[...'땡겨요'].map((c) => `<span class="dg-ch" aria-hidden="true">${c}</span>`).join('')}</div>
    <button class="dg-kick mono" type="button">당기기 ↺</button>
    <p class="ch-tag mono">포트폴리오 인터랙션 · ‘땡긴다’ 탄성 모션 시연</p>
  </section>

  <section class="chap dg-strip" aria-label="Frames">
    <div class="dg-strip__pin">
      <div class="dg-strip__head">${h.label('03', 'Frames')}<p class="mono dg-count"><span id="dgF">01</span> / 08</p></div>
      <ol class="dg-film">
        ${FRAMES.map(([t, cap], k) => `<li><button type="button" class="dg-frame" data-t="${t}" aria-label="${mmss(t)} — ${cap} 장면부터 영상 재생"><figure>${h.img(`film-0${k + 1}-1600.webp`, '', 1600, 900, `srcset="${h.asset(`assets/projects/ddangyo/film-0${k + 1}-800.webp`)} 800w, ${h.asset(`assets/projects/ddangyo/film-0${k + 1}-1600.webp`)} 1600w" sizes="(min-width:768px) 40vw, 78vw"`)}</figure><span class="mono"><b>${mmss(t)}</b> ${cap}</span></button></li>`).join('')}
      </ol>
      <p class="ch-tag mono">원본 영상에서 추출한 프레임 · 클릭하면 해당 장면부터 재생</p>
    </div>
  </section>

  <section class="chap dg-msg" aria-label="Project messages">
    ${h.label('04', 'Messages')}
    <ul class="dg-msg__list">
      <li><span class="dg-msg__k mono">01</span><b data-dg-split>수수료 2%</b></li>
      <li><span class="dg-msg__k mono">02</span><b data-dg-split>당일 정산</b></li>
      <li><span class="dg-msg__k mono">03</span><b data-dg-split>광고비 0원</b></li>
    </ul>
    <p class="ch-tag mono">광고 콘셉트 메시지 — 실제 서비스 조건을 보증하는 문구가 아닙니다</p>
  </section>`;
  return {
    html,
    credits: [
      ['Role', '광고 콘셉트 기획 · 모션 그래픽 · 키네틱 타이포그래피 · 일러스트 · 영상 제작'],
      ['Type', '개인 모션 프로젝트'],
      ['Note', '영상과 프레임은 원본 영상 파일 기준입니다. 외부 영상 링크(Vimeo)는 아직 연결하지 않았습니다.'],
    ],
  };
}

export function init(root, h) {
  const { reduced, finePointer } = h;
  document.body.classList.add('is-peach');

  // video: native controls; frames seek into it. Nothing autoplays.
  const vid = root.querySelector('.dg-vid');
  const fail = () => { root.querySelector('.dg-fallback').hidden = false; };
  vid.addEventListener('error', fail, true);
  vid.querySelector('source').addEventListener('error', fail);
  root.querySelectorAll('.dg-frame').forEach((b) => b.addEventListener('click', () => {
    const t = +b.dataset.t;
    const go = () => { vid.currentTime = t; vid.play().catch(() => {}); };
    vid.readyState >= 1 ? go() : vid.addEventListener('loadedmetadata', go, { once: true });
    if (vid.readyState < 1) vid.load();
    const y = vid.getBoundingClientRect().top + scrollY - 96;
    h.lenis ? h.lenis.scrollTo(y) : scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
  }));

  // elastic word: drag to stretch, release to spring back
  const word = root.querySelector('.dg-word');
  const chars = [...word.querySelectorAll('.dg-ch')];
  const spring = () => gsap.to(chars, { scaleY: 1, scaleX: 1, x: 0, y: 0, skewX: 0, duration: reduced ? 0 : 1.6, ease: 'elastic.out(1.1, 0.22)', stagger: 0.04 });
  let start = null;
  word.addEventListener('pointerdown', (e) => { start = { x: e.clientX, y: e.clientY }; word.setPointerCapture(e.pointerId); gsap.killTweensOf(chars); });
  word.addEventListener('pointermove', (e) => {
    if (!start || reduced) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    const r = word.getBoundingClientRect();
    chars.forEach((c, k) => {
      const cr = c.getBoundingClientRect();
      const near = 1 - Math.min(1, Math.abs(cr.left + cr.width / 2 - start.x) / r.width);
      const pull = 0.35 + near * 0.65;
      gsap.set(c, { x: dx * pull * 0.5, y: dy * pull * 0.5, scaleY: 1 + Math.max(-0.4, dy * pull / 220), scaleX: 1 + Math.abs(dx) * pull / 600, skewX: -dx * pull / 18 });
    });
  });
  const release = () => { if (!start) return; start = null; spring(); };
  word.addEventListener('pointerup', release);
  word.addEventListener('pointercancel', release);
  root.querySelector('.dg-kick').addEventListener('click', () => {
    if (reduced) return;
    gsap.timeline().to(chars, { scaleY: 1.55, y: -30, duration: 0.25, ease: 'power2.out', stagger: 0.04 }).add(spring);
  });
  if (!reduced) {
    gsap.from(chars, { yPercent: 120, scaleY: 1.8, duration: 1.6, ease: 'elastic.out(1, 0.35)', stagger: 0.08, scrollTrigger: { trigger: word, start: 'top 80%' } });
  }

  // film strip scrubbed by scroll
  const film = root.querySelector('.dg-film');
  const cnt = root.querySelector('#dgF');
  const items = [...film.children];
  if (!reduced) {
    ScrollTrigger.create({
      trigger: '.dg-strip', start: 'top top', end: () => `+=${film.scrollWidth}`, pin: '.dg-strip__pin', scrub: 1, invalidateOnRefresh: true,
      animation: gsap.to(film, { x: () => -(film.scrollWidth - innerWidth * 0.6), ease: 'none' }),
      onUpdate: (st) => {
        const k = Math.min(items.length - 1, Math.round(st.progress * (items.length - 1)));
        cnt.textContent = String(k + 1).padStart(2, '0');
        items.forEach((it, j) => it.classList.toggle('is-on', j === k));
      },
    });
  }

  // messages: elastic landing
  if (!reduced) {
    root.querySelectorAll('.dg-msg__list b').forEach((b) => {
      h.split(b);
      gsap.fromTo(b.querySelectorAll('.ch'), { yPercent: 140, scaleY: 1.7 }, { yPercent: 0, scaleY: 1, duration: 1.4, ease: 'elastic.out(1, 0.4)', stagger: 0.05, scrollTrigger: { trigger: b, start: 'top 85%' } });
    });
  }
}

// Home orbit — six objects on one ellipse, moved by a weighted angular velocity.
//
// Position: angle_i = -90° + i·60° + ang. `ang` is unbounded (cos/sin wrap it), so the loop is endless
//           and never jumps. Equal 60° spacing keeps objects apart; the ring is sized from the stage so
//           every object and caption stays on screen and clear of the centre text.
// Motion:   the pointer never sets the angle — it sets a TARGET SPEED:
//             · centre 20% of the width = dead zone (target 0)
//             · beyond it the speed grows gradually toward the edges (ease-in curve),
//               left half turns one way, right half the other
//           the real speed follows the target through damping (time constant) plus an acceleration cap,
//           so there is no sudden start, stop or reversal. One requestAnimationFrame loop drives it all.
// Hover:    hovering an object brings the ring smoothly to rest; leaving it lets the ring pick up again.
// Touch:    horizontal swipe turns the ring with momentum (vertical page scroll stays native, pan-y);
//           on narrow screens the ring then eases into the nearest resting slot so nothing sits on the text.
// Keyboard: ←/→ give the ring a push of one slot.

export function initOrbit(stage, { reduced = false, finePointer = true } = {}) {
  const items = [...stage.querySelectorAll('.oo')];
  const dots = [...stage.querySelectorAll('.od')];
  const n = items.length;
  if (!n) return null;
  const STEP = 360 / n;
  const DEG = Math.PI / 180;

  // tuning (degrees, seconds)
  const MAX_SPEED = 34;      // °/s at the very edge
  const DEAD = 0.2;          // centre dead zone = 20% of the width (±10% around the centre)
  const TAU_MOVE = 0.55;     // how slowly the speed follows the pointer (weight)
  const TAU_HOVER = 0.22;    // how quickly the ring settles when an object is hovered
  const MAX_ACCEL = 60;      // °/s² — caps any change of speed, including reversals
  const FRICTION = 0.9;      // s — momentum after a swipe / key push fades with this time constant

  const st = { W: 0, H: 0, rx: 0, ry: 0, ang: 0, vel: 0, target: 0, spread: reduced ? 1 : 0.35, mobile: false };
  let pointerInside = false, px = 0.5;     // mouse x in the stage, 0…1
  let touch = null;                        // active swipe
  let swipeMoved = 0;
  let coasting = false;                    // after a swipe / key push: free momentum instead of steering
  let settling = false;                    // narrow screens: spring into the nearest slot

  // ── layout ────────────────────────────────────────────────
  function measure() {
    const r = stage.getBoundingClientRect();
    st.W = r.width; st.H = r.height;
    st.mobile = st.W < 768;
    const S = Math.min(st.W, st.H) * (st.mobile ? 0.24 : 0.22); // one size unit; equal visual area per object
    let mw = 0, mh = 0;
    items.forEach((el) => {
      const ar = +el.dataset.ar, k = +el.dataset.k || 1;
      const w = S * k * Math.sqrt(ar), h = (S * k) / Math.sqrt(ar);
      el.style.width = `${w.toFixed(1)}px`;
      mw = Math.max(mw, w); mh = Math.max(mh, h);
    });
    const capRoom = st.mobile ? 46 : 38;
    st.rx = Math.max(40, st.W / 2 - mw * 0.56 - (st.mobile ? 4 : 28));
    st.ry = Math.max(40, st.H / 2 - mh * 0.56 - capRoom);
  }

  function render() {
    const { W, H, rx, ry, ang, spread } = st;
    items.forEach((el, i) => {
      const th = (-90 + i * STEP + ang) * DEG;
      const depth = (Math.sin(th) + 1) / 2; // 0 = back (top) … 1 = front (bottom)
      const x = W / 2 + Math.cos(th) * rx * spread;
      const y = H / 2 + Math.sin(th) * ry * spread;
      el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) translate(-50%,-50%) scale(${(0.9 + 0.12 * depth).toFixed(4)})`;
      el.style.zIndex = String(10 + Math.round(depth * 10));
      el.classList.toggle('cap-up', Math.sin(th) < -0.15); // caption on the outer side of the ring
    });
    dots.forEach((el, i) => {
      const th = (-90 + (i + 0.5) * STEP + ang) * DEG;
      el.style.transform = `translate3d(${(W / 2 + Math.cos(th) * rx * spread).toFixed(2)}px,${(H / 2 + Math.sin(th) * ry * spread).toFixed(2)}px,0) translate(-50%,-50%)`;
    });
  }

  // ── pointer → target speed ────────────────────────────────
  const smooth = (t) => t * t * (3 - 2 * t);            // smoothstep
  function speedFromPointer(x01) {
    const d = (x01 - 0.5) * 2;                           // -1 … 1 from the centre
    const a = Math.abs(d);
    if (a <= DEAD) return 0;
    const t = Math.min(1, (a - DEAD) / (1 - DEAD));      // 0 at the dead-zone edge … 1 at the screen edge
    return Math.sign(d) * MAX_SPEED * smooth(t) * (0.35 + 0.65 * t); // gentle start, stronger toward the edge
  }
  // hover holds the ring; a short grace after leaving keeps a ring that drifted while stopping from flickering
  let holdUntil = 0;
  const hovering = (now) => {
    if (items.some((el) => el.classList.contains('is-on'))) { holdUntil = now + 280; return true; }
    return now < holdUntil;
  };

  // ── one rAF loop ──────────────────────────────────────────
  let last = performance.now(), running = true, raf = 0, dirty = true;
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); // clamp: a background tab never jumps
    last = now;

    if (touch) {
      // finger drives the ring directly; speed is measured for the release
    } else if (hovering(now)) {
      st.target = 0; coasting = false;
      approach(TAU_HOVER, dt);
    } else if (coasting) {
      // momentum fades; on narrow screens a spring then takes over (and stays on) to land in a slot
      if (st.mobile && (settling || Math.abs(st.vel) < 10)) { settling = true; settleToSlot(dt); }
      else st.vel *= Math.exp(-dt / FRICTION);
      const done = st.mobile ? Math.abs(st.vel) < 0.05 && slotDistance() < 0.05 : Math.abs(st.vel) < 0.05;
      if (done) { if (st.mobile) st.ang = nearestSlot(); st.vel = 0; coasting = false; settling = false; dirty = true; }
      // a mouse back over the stage takes over again once the push has faded
      if (pointerInside && Math.abs(st.vel) < 6) coasting = false;
    } else {
      st.target = !reduced && finePointer && pointerInside ? speedFromPointer(px) : 0;
      approach(TAU_MOVE, dt);
    }

    if (!touch) st.ang += st.vel * dt;
    if (st.vel !== 0 || dirty) { render(); dirty = false; }
    if (running) raf = requestAnimationFrame(frame);
  }
  function approach(tau, dt) {
    const want = st.vel + (st.target - st.vel) * (1 - Math.exp(-dt / tau)); // damping
    const maxDv = MAX_ACCEL * dt;                                           // acceleration cap
    st.vel += Math.max(-maxDv, Math.min(maxDv, want - st.vel));
    if (Math.abs(st.vel) < 0.01 && st.target === 0) st.vel = 0;
  }
  const nearestSlot = () => Math.round(st.ang / STEP) * STEP;
  const slotDistance = () => Math.abs(nearestSlot() - st.ang);
  function settleToSlot(dt) { // critically damped spring toward the nearest slot (narrow screens only)
    const k = 22, c = 2 * Math.sqrt(k);
    st.vel += ((nearestSlot() - st.ang) * k - st.vel * c) * dt;
  }

  // pause the loop while the hero is off screen
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !running) { running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
    else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
  }).observe(stage);

  // ── mouse: position only (no drag needed) ─────────────────
  if (finePointer && !reduced) {
    stage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = stage.getBoundingClientRect();
      px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      pointerInside = true;
    });
    stage.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') pointerInside = false; });
  }

  // ── touch / pen: horizontal swipe with momentum ───────────
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || e.button !== 0) return;
    touch = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, t: performance.now(), on: false, v: 0 };
    swipeMoved = 0;
  });
  stage.addEventListener('pointermove', (e) => {
    if (!touch || e.pointerId !== touch.id) return;
    const dx = e.clientX - touch.x;
    swipeMoved = Math.max(swipeMoved, Math.abs(e.clientX - touch.x0));
    if (!touch.on) {
      if (Math.abs(e.clientY - touch.y0) > Math.abs(e.clientX - touch.x0) && Math.abs(e.clientY - touch.y0) > 8) { touch = null; return; } // vertical: let the page scroll
      if (swipeMoved < 8) return;
      touch.on = true;
      coasting = false; settling = false; st.vel = 0; // the finger takes over from any momentum
      stage.classList.add('is-drag');
      items.forEach((el) => el.classList.remove('is-on'));
    }
    const now = performance.now();
    const deg = (dx / Math.max(st.rx, 1)) / DEG * 0.8;
    st.ang += deg;
    const inst = deg / Math.max((now - touch.t) / 1000, 0.008);
    touch.v = touch.v * 0.7 + inst * 0.3;                // smoothed release speed
    touch.x = e.clientX; touch.t = now; dirty = true;
  });
  const endTouch = (e) => {
    if (!touch || e.pointerId !== touch.id) return;
    if (touch.on) {
      st.vel = reduced ? 0 : Math.max(-90, Math.min(90, touch.v)); // momentum, capped
      settling = false;
      coasting = true;
      stage.classList.remove('is-drag');
    }
    touch = null;
  };
  stage.addEventListener('pointerup', endTouch);
  stage.addEventListener('pointercancel', endTouch);
  // a swipe never opens a project
  stage.addEventListener('click', (e) => { if (swipeMoved > 8) { e.preventDefault(); e.stopImmediatePropagation(); swipeMoved = 0; } }, true);
  stage.addEventListener('dragstart', (e) => e.preventDefault()); // links/images must not start a native drag

  // ── keyboard: ←/→ push the ring by about one slot ─────────
  stage.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const dir = e.key === 'ArrowLeft' ? -1 : 1;
    if (reduced) { st.ang = nearestSlot() + dir * STEP; dirty = true; return; }
    st.vel = dir * (STEP / FRICTION); coasting = true; // displacement ≈ vel·τ ≈ one slot
  });

  new ResizeObserver(() => { measure(); dirty = true; }).observe(stage);
  measure();
  render();
  raf = requestAnimationFrame(frame);

  // entrance: the ring opens out from the centre (0.95s), never blocks the page
  if (!reduced && window.gsap) {
    gsap.to(st, { spread: 1, duration: 0.95, ease: 'expo.out', onUpdate: () => { dirty = true; } });
  }
  return st;
}

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
export const isMobile = () => innerWidth < 768;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Split an element's text into word masks and character spans.
 * Keeps <br> and the original text for screen readers (aria-label).
 * Chapter titles (.ch-statement) also group each comma clause into one inline-block (.cl), so a
 * two-line title breaks at the comma (a meaning unit) instead of leaving one word behind.
 */
export function split(el) {
  if (el.dataset.splitDone) return el.querySelectorAll('.ch');
  const label = el.textContent.replace(/\s+/g, ' ').trim();
  const clauses = el.classList.contains('ch-statement');
  const nodes = [...el.childNodes];
  el.textContent = '';
  const words = (text, into) => text.split(/(\s+)/).forEach((word) => {
    if (!word) return;
    if (/^\s+$/.test(word)) { into.appendChild(document.createTextNode(' ')); return; }
    const mask = document.createElement('span');
    mask.className = 'mask';
    mask.setAttribute('aria-hidden', 'true');
    for (const c of word) {
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = c;
      mask.appendChild(s);
    }
    into.appendChild(mask);
  });
  for (const node of nodes) {
    if (node.nodeName === 'BR') { el.appendChild(document.createElement('br')); continue; }
    const text = node.textContent;
    const parts = clauses ? text.split(/(?<=,)\s+/) : [text];
    if (parts.length < 2) { words(text, el); continue; }
    parts.forEach((part, k) => {
      if (k) el.appendChild(document.createTextNode(' '));
      const cl = document.createElement('span');
      cl.className = 'cl';
      words(part.trim(), cl);
      el.appendChild(cl);
    });
  }
  el.setAttribute('aria-label', label);
  el.dataset.splitDone = '1';
  return el.querySelectorAll('.ch');
}

/** Duplicate-label "roll" hover for nav links. */
export function rollLinks(root = document) {
  root.querySelectorAll('[data-roll]').forEach((a) => {
    if (a.dataset.rollDone) return;
    const t = a.textContent.trim();
    a.innerHTML = `<span class="roll__a">${t}</span><span class="roll__b" aria-hidden="true">${t}</span>`;
    a.dataset.rollDone = '1';
  });
}

/** Custom cursor (desktop fine pointers only). Returns an API to set labels. */
export function createCursor() {
  const el = document.getElementById('cursor');
  const label = document.getElementById('cursorLabel');
  const api = { x: innerWidth / 2, y: innerHeight / 2, set() {}, setLabel() {} };
  if (!finePointer || !el) return api;
  document.documentElement.classList.add('has-cursor');
  const dot = el.querySelector('.cursor__dot');
  const ring = el.querySelector('.cursor__ring');
  let rx = api.x, ry = api.y;
  let forced = null;
  addEventListener('pointermove', (e) => { api.x = e.clientX; api.y = e.clientY; }, { passive: true });
  document.addEventListener('pointerleave', () => el.classList.add('is-hidden'));
  document.addEventListener('pointerenter', () => el.classList.remove('is-hidden'));
  const update = (txt) => {
    el.classList.toggle('is-label', !!txt);
    if (txt) label.textContent = txt;
  };
  api.setLabel = (txt) => { forced = txt || null; update(forced); };
  document.addEventListener('pointerover', (e) => {
    if (forced) return;
    const t = e.target.closest('[data-cursor], a, button');
    el.classList.toggle('is-link', !!t && !t.dataset.cursor);
    update(t?.dataset.cursor || '');
  });
  gsap.ticker.add(() => {
    const k = reduced ? 1 : 0.18;
    rx += (api.x - rx) * k; ry += (api.y - ry) * k;
    dot.style.transform = `translate3d(${api.x}px,${api.y}px,0)`;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
  });
  return api;
}

/** Slight magnetic pull towards the pointer. */
export function magnetic(els, strength = 0.3) {
  if (!finePointer || reduced) return;
  els.forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * strength, y: (e.clientY - r.top - r.height / 2) * strength, duration: 0.6, ease: 'power3.out' });
    });
    el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1,0.4)' }));
  });
}

export function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

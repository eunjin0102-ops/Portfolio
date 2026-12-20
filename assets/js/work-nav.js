// Shared header "Work" disclosure (home, Work Index, detail pages).
// The WORK text stays a real link to the Work Index; a separate button opens the room list.
// Plain links inside a disclosure — no ARIA menu roles.
import { ROOMS, PROJECTS, page, pad2, roomCount, plural } from './data.js';

export function initWorkNav({ current = null } = {}) {
  const link = document.querySelector('.hdr [data-nav="work"]');
  if (!link || link.dataset.navDone) return null;
  link.dataset.navDone = '1';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'work-nav__btn';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'workNavPanel');
  btn.setAttribute('aria-label', '작업 분야 목록 열기');
  btn.innerHTML = '<svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';
  const wrap = document.createElement('span');
  wrap.className = 'work-nav';
  link.replaceWith(wrap);
  wrap.append(link, btn);

  // the panel lives outside the blended header so it keeps real colours
  const panel = document.createElement('div');
  panel.className = 'work-nav__panel';
  panel.id = 'workNavPanel';
  panel.hidden = true;
  const item = (href, idx, label, desc, n, id) => `<li><a class="work-nav__item" href="${href}"${current === id ? ' aria-current="page"' : ''}>
      <span class="mono work-nav__idx">${idx}</span><span class="work-nav__label">${label}<small>${desc}</small></span><span class="mono work-nav__n">${n}</span></a></li>`;
  panel.innerHTML = `<p class="mono work-nav__title">Work — By category</p><ul>
    ${item(page('work/'), 'All', 'All Works', '전체 작업 목록', plural(PROJECTS.length), 'all')}
    ${ROOMS.map((r) => item(page(`work/?room=${r.id}`), r.index, r.label, r.description, plural(roomCount(r.id)), r.id)).join('')}
  </ul>`;
  (document.querySelector('.hdr') || document.body.firstElementChild).after(panel);

  const open = (v, focusBack = false) => {
    btn.setAttribute('aria-expanded', String(v));
    btn.setAttribute('aria-label', v ? '작업 분야 목록 닫기' : '작업 분야 목록 열기');
    panel.hidden = !v;
    wrap.classList.toggle('is-open', v);
    if (!v && focusBack) btn.focus();
  };
  btn.addEventListener('click', () => open(btn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) open(false, panel.contains(document.activeElement) || document.activeElement === btn);
  });
  document.addEventListener('pointerdown', (e) => {
    if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) open(false);
  });
  // the panel sits after the header in the DOM, so carry keyboard focus across explicitly:
  // Tab on the open button → first item; Shift+Tab on the first item → button; Tab past the last item → next header link
  const items = () => [...panel.querySelectorAll('a')];
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && !e.shiftKey && !panel.hidden) { e.preventDefault(); items()[0]?.focus(); }
  });
  panel.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const list = items();
    if (e.shiftKey && document.activeElement === list[0]) { e.preventDefault(); btn.focus(); }
    else if (!e.shiftKey && document.activeElement === list[list.length - 1]) {
      const after = [...document.querySelectorAll('.hdr a, .hdr button')].find((el) => wrap.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING && !wrap.contains(el));
      if (after) { e.preventDefault(); open(false); after.focus(); }
    }
  });
  // tabbing out of the panel closes it
  panel.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !panel.contains(e.relatedTarget) && e.relatedTarget !== btn) open(false);
  });
  addEventListener('pageshow', () => open(false));
  return { open, panel, button: btn };
}

export { pad2 };

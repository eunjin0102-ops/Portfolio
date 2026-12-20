import { asset, page } from './data.js';
import { reduced } from './util.js';

const KEY = 'ej:transition';

/**
 * Grow a project image from its on-screen rect to full screen, then navigate.
 * The detail page picks the same image up full-bleed, so the two pages read as one move.
 */
export function openProject(project, rect, { before, src, alpha } = {}) {
  const url = page(`work/${project.slug}/`);
  try { sessionStorage.setItem(KEY, JSON.stringify({ slug: project.slug, src: src || null, alpha: !!alpha })); } catch {}
  const wipe = document.getElementById('wipe');
  if (!wipe || reduced || !rect) { location.href = url; return; }
  const img = wipe.querySelector('img');
  img.src = asset(src || project.hero.src);
  const contain = src ? !!alpha : !!(project.hero.alpha || project.hero.fit === 'contain');
  wipe.classList.toggle('is-contain', contain);
  Object.assign(wipe.style, { visibility: 'visible', background: 'transparent' });
  Object.assign(img.style, { position: 'fixed', left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px', height: rect.height + 'px', padding: 0, objectFit: contain ? 'contain' : 'cover' });
  before?.();
  const tl = gsap.timeline({ onComplete: () => { location.href = url; } });
  tl.to(wipe, { backgroundColor: contain ? (project.hero.bg || project.tone) : '#0d0d0c', duration: 0.6, ease: 'power2.out' }, 0)
    .to(img, { left: 0, top: 0, width: innerWidth, height: innerHeight, duration: 1.05, ease: 'expo.inOut' }, 0)
    .to(img, contain ? { padding: '6vh 6vw', duration: 1.05, ease: 'expo.inOut' } : {}, 0);
}

/** Called on bfcache restore so the overlay never sticks around. */
export function resetWipe() {
  const wipe = document.getElementById('wipe');
  if (!wipe) return;
  wipe.style.visibility = 'hidden';
  wipe.style.background = 'transparent';
}

/** Returns { src, alpha } when this page was opened by openProject(), else null. */
export function arrivedViaTransition(slug) {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    sessionStorage.removeItem(KEY);
    return v && v.slug === slug ? v : null;
  } catch { return null; }
}

// ── Room entry (home entrance door → work/?room=…) ─────────
// Separate key from the project transition so the two never collide.
const ROOM_KEY = 'ej:room';
const ROOM_TTL = 8000; // ms — a stale entry (e.g. opened later from history) is ignored

/** Remember that the visitor walked through a door, so the room page can continue the motion. */
export function markRoomEntry(id) {
  try { sessionStorage.setItem(ROOM_KEY, JSON.stringify({ room: id, t: Date.now() })); } catch {}
}
/** True once if this page load is the continuation of a door entry into `id`. Consumes the entry. */
export function arrivedInRoom(id) {
  try {
    const v = JSON.parse(sessionStorage.getItem(ROOM_KEY) || 'null');
    sessionStorage.removeItem(ROOM_KEY);
    return !!(v && v.room === id && typeof v.t === 'number' && Date.now() - v.t < ROOM_TTL);
  } catch { return false; }
}

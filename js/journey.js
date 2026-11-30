// The home journey: one jacket stays on screen and travels through the story.
// Each section has a pose for the jacket (where it sits, how big, how it turns, whether it comes apart).
// Between two sections the pose is blended by scroll position, then smoothed frame by frame.
import { reduceMotion } from './data.js?v=10';
import { lang } from './i18n.js?v=10';

const journey = document.querySelector('[data-journey]');
const jacket = journey.querySelector('[data-jjacket]');
const sections = [...journey.querySelectorAll('[data-key]')];
const dots = document.querySelector('[data-jdots]');
const eyeLayer = journey.querySelector('[data-eyes]');
const eyeDots = [...journey.querySelectorAll('[data-eye]')];
const pieceName = journey.querySelector('[data-piece-name]');
const stage = journey.querySelector('.jstage');
const slots = sections.map((s) => s.querySelector('[data-jslot]'));

const EYES = ['eye-pink', 'eye-sea-green', 'eye-silver', 'eye-black'];
const EYE_NAME = { 'eye-pink': 'Pink eye', 'eye-sea-green': 'Sea green eye', 'eye-silver': 'Silver eye', 'eye-black': 'Black eye' };

// Poses: x, y = centre of the jacket in % of the screen; h = height as a share of the screen height;
// ry, rz = turn and tilt in degrees; ex = how far the layers come apart (0–1).
const POSES = {
  desktop: {
    hero: { x: 50, y: 64, h: 0.56, ry: 0, rz: 0, ex: 0 },
    closer: { x: 67, y: 54, h: 0.92, ry: -16, rz: -5, ex: 0 },
    story: { x: 46, y: 55, h: 0.46, ry: 14, rz: 3, ex: 0 },
    timeline: { x: 57, y: 53, h: 0.56, ry: -10, rz: -2, ex: 0 },
    apart: { x: 25, y: 55, h: 0.6, ry: 0, rz: 0, ex: 1 },
    impact: { x: 78, y: 50, h: 0.56, ry: -8, rz: 6, ex: 0 },
  },
  tablet: {
    hero: { x: 50, y: 64, h: 0.48, ry: 0, rz: 0, ex: 0 },
    closer: { x: 71, y: 52, h: 0.46, ry: -14, rz: -5, ex: 0 },
    story: { x: 27, y: 54, h: 0.42, ry: 12, rz: 3, ex: 0 },
    timeline: { x: 76, y: 52, h: 0.4, ry: -10, rz: -2, ex: 0 },
    apart: { x: 27, y: 50, h: 0.42, ry: 0, rz: 0, ex: 1 },
    impact: { x: 70, y: 27, h: 0.32, ry: -8, rz: 6, ex: 0 },
  },
  phone: {
    hero: { x: 50, y: 61, h: 0.38, ry: 0, rz: 0, ex: 0 },
    closer: { x: 52, y: 30, h: 0.44, ry: -14, rz: -4, ex: 0 },
    story: { x: 48, y: 29, h: 0.4, ry: 12, rz: 3, ex: 0 },
    timeline: { x: 52, y: 29, h: 0.4, ry: -10, rz: -2, ex: 0 },
    apart: { x: 40, y: 29, h: 0.36, ry: 0, rz: 0, ex: 1 },
    impact: { x: 52, y: 29, h: 0.4, ry: -8, rz: 6, ex: 0 },
  },
};
const KEYS = ['x', 'y', 'h', 'ry', 'rz', 'ex'];

// Phones: the jacket moves with the page and lands in each section's free space (.jslot), so text never covers it.
// x = where it sits across the screen (%); fill = jacket height as a share of its space (default 1); from = the side it swings in from (1 right, -1 left); it swings out
// towards the side the next section's jacket comes from.
const PHONE = {
  hero: { x: 50, ry: 0, rz: 0, ex: 0, from: 0 },
  closer: { x: 54, ry: -12, rz: -3, ex: 0, from: 1 },
  story: { x: 44, ry: 12, rz: 3, ex: 0, from: -1 },
  timeline: { x: 56, ry: -10, rz: -2, ex: 0, from: 1 },
  apart: { x: 45, ry: 0, rz: 0, ex: 1, from: -1, fill: 0.72 }, // smaller: the parts spread out
  impact: { x: 52, ry: -8, rz: 6, ex: 0, from: 1 },
};
const isPhone = () => matchMedia('(max-width: 760px)').matches;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const poses = () => (matchMedia('(max-width: 760px)').matches ? POSES.phone
  : matchMedia('(max-width: 900px)').matches ? POSES.tablet : POSES.desktop);

let anchors = [];
function measure() {
  anchors = sections.map((s) => {
    const r = s.getBoundingClientRect();
    return r.top + scrollY + r.height / 2 - innerHeight / 2;
  });
}

// The pose the scroll position asks for, and the section closest to the middle of the screen.
function target() {
  const set = poses();
  const y = scrollY;
  let i = 0;
  while (i < anchors.length - 1 && y > anchors[i + 1]) i += 1;
  const a = set[sections[i].dataset.key];
  // after the last section the jacket leaves with it (lift = pixels scrolled past its pose)
  if (i === anchors.length - 1) return { pose: a, active: i, lift: Math.max(0, y - anchors[i]) };
  if (y <= anchors[0]) return { pose: a, active: 0, lift: 0 };
  const b = set[sections[i + 1].dataset.key];
  // hold each pose for a moment around its section, then travel
  const raw = clamp((y - anchors[i]) / (anchors[i + 1] - anchors[i]));
  const t = smooth(clamp((raw - 0.18) / 0.64));
  const pose = {};
  KEYS.forEach((k) => { pose[k] = a[k] + (b[k] - a[k]) * t; });
  return { pose, active: raw < 0.5 ? i : i + 1, lift: 0 };
}

const cur = { ...POSES.desktop.hero };
let first = true;

let lift = 0;
function apply() {
  const vw = innerWidth;
  const vh = innerHeight;
  const scale = cur.h / 0.8; // the jacket box is 80% of the screen height
  const dx = (cur.x / 100 - 0.5) * vw;
  const dy = (cur.y / 100 - 0.5) * vh - lift;
  jacket.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(4)}) rotateY(${cur.ry.toFixed(2)}deg) rotateZ(${cur.rz.toFixed(2)}deg)`;
  jacket.style.setProperty('--x', cur.ex.toFixed(3));
  jacket.classList.toggle('is-apart', cur.ex > 0.02);
}

// One phone frame: everything follows the scroll position directly (no easing), so the jacket stays locked to its space.
function phoneFrame() {
  const vw = innerWidth;
  const vh = innerHeight;
  const top0 = journey.getBoundingClientRect().top;
  const H = jacket.offsetHeight;
  const W = jacket.offsetWidth;
  const n = slots.length;
  const band = (k) => {
    const r = slots[k].getBoundingClientRect();
    return { y: r.top - top0 + r.height / 2, yc: r.top + r.height / 2, h: r.height };
  };
  // swings in while its space rises from the bottom of the screen to just below the middle ...
  const enter = (b) => clamp((vh * 0.98 - b.yc) / (vh * 0.42));
  // ... and swings out once its space has risen into the top quarter
  const leave = (b) => clamp((vh * 0.24 - b.yc) / (vh * 0.3));
  let i = 0;
  let b = band(0);
  while (i < n - 1) {
    const next = band(i + 1);
    if (leave(b) < 1 && enter(next) < 0.5) break;
    i += 1;
    b = next;
  }
  const p = PHONE[sections[i].dataset.key];
  const e = i === 0 ? 1 : smooth(enter(b));
  const l = i === n - 1 ? 0 : smooth(leave(b));
  const out = i < n - 1 ? PHONE[sections[i + 1].dataset.key].from : 0;
  const s = ((b.h * (p.fill || 1)) / H) * (0.8 + 0.2 * e) * (1 - 0.2 * l);
  const side = (d) => vw / 2 + d * (vw / 2 + (W * s) / 2 + 30); // just off the screen on that side
  let cx = (p.x / 100) * vw;
  cx += (side(p.from) - cx) * (1 - e);
  cx += (side(out) - cx) * l;
  const ry = p.ry + p.from * 38 * (1 - e) - out * 38 * l;
  const rz = p.rz - p.from * 7 * (1 - e) + out * 7 * l;
  const ex = p.ex * e * (1 - l);
  // the jacket scales around a point 40% down its box, so shift it to keep it centred on its space
  const ty = b.y + 0.1 * H * (1 - s);
  jacket.style.transform = `translate3d(${(cx - vw / 2).toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${s.toFixed(4)}) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
  jacket.style.setProperty('--x', ex.toFixed(3));
  jacket.classList.toggle('is-apart', ex > 0.02);
  stage.style.perspectiveOrigin = `50% ${b.y.toFixed(0)}px`; // turn in 3D around the jacket, not the middle of the page
  return i;
}

let activeIdx = -1;
function setActive(i) {
  if (i === activeIdx) return;
  activeIdx = i;
  const id = sections[i].id;
  dots.querySelectorAll('[data-dot]').forEach((d) => {
    if (d.dataset.dot === id) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
  });
  dots.classList.toggle('on-pink', sections[i].dataset.key === 'impact');
  if (sections[i].dataset.key === 'hero') startCycle(); else stopCycle();
}

/* ---------- The eye: cycles on the first screen; pick one in "Look closer" ---------- */
let eye = 'eye-pink';
let picked = false;
let cycle = null;
function showEye(id) {
  eye = id;
  eyeLayer.querySelectorAll('img').forEach((im, k) => im.classList.toggle('is-on', EYES[k] === id));
  eyeDots.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.eye === id)));
  pieceName.textContent = `Grey denim · ${EYE_NAME[id]}`;
}
function startCycle() {
  if (picked || cycle || reduceMotion()) return;
  cycle = setInterval(() => showEye(EYES[(EYES.indexOf(eye) + 1) % EYES.length]), 1700);
}
function stopCycle() { clearInterval(cycle); cycle = null; }
eyeDots.forEach((b) => b.addEventListener('click', () => { picked = true; stopCycle(); showEye(b.dataset.eye); }));
// load the other eyes once the page is in, so the cycle never shows a gap
addEventListener('load', () => eyeLayer.querySelectorAll('img[loading="lazy"]').forEach((im) => { im.loading = 'eager'; }), { once: true });

/* ---------- The figures count up once ---------- */
const stats = journey.querySelector('[data-stats]');
function countUp() {
  const nums = [...stats.querySelectorAll('[data-count-to]')];
  const start = performance.now();
  const fmt = (n, el) => (el.dataset.format === 'kg' ? `+${Math.round(n).toLocaleString(lang === 'es' ? 'es-ES' : 'en-GB')}` : String(Math.round(n)));
  const step = (now) => {
    const t = clamp((now - start) / 1400);
    const e = 1 - (1 - t) ** 3;
    nums.forEach((el) => { el.textContent = fmt(Number(el.dataset.countTo) * e, el); });
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- Loop ---------- */
let running = false;
let last = 0;
let wasPhone = false;
function frame(now) {
  if (!running) return;
  if (isPhone()) {
    wasPhone = true;
    setActive(phoneFrame());
    if (first) { first = false; jacket.classList.add('is-ready'); }
    requestAnimationFrame(frame);
    return;
  }
  if (wasPhone) { wasPhone = false; first = true; stage.style.perspectiveOrigin = ''; }
  const { pose, active, lift: l } = target();
  lift = l; // follows the page exactly, no easing
  // same easing speed at any frame rate: about 12% of the way per 60 fps frame
  const dt = last ? Math.min(now - last, 250) : 16.7;
  last = now;
  const k = first ? 1 : 1 - (1 - 0.12) ** (dt / 16.7);
  KEYS.forEach((key) => { cur[key] += (pose[key] - cur[key]) * k; });
  apply();
  setActive(active);
  if (first) { first = false; jacket.classList.add('is-ready'); }
  requestAnimationFrame(frame);
}

if (reduceMotion()) {
  // No travelling jacket: each section shows its own still jacket (CSS .reduce), figures shown as written.
  document.documentElement.classList.add('reduce');
  dots.classList.add('is-on');
  showEye('eye-pink');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) setActive(sections.indexOf(en.target)); });
  }, { threshold: 0.5 });
  sections.forEach((sec) => io.observe(sec));
} else {
  measure();
  addEventListener('resize', () => { measure(); });
  addEventListener('load', measure, { once: true });
  new IntersectionObserver(([en]) => {
    running = en.isIntersecting;
    dots.classList.toggle('is-on', en.isIntersecting);
    if (running) { last = 0; requestAnimationFrame(frame); }
    else stopCycle();
  }).observe(journey);

  let counted = false;
  new IntersectionObserver(([en]) => {
    if (en.isIntersecting && !counted) { counted = true; stats.classList.add('is-counted'); countUp(); }
  }, { threshold: 0.4 }).observe(stats);
  // the real figures stay in the HTML until the count-up starts, so nobody ever sees zeros
}

// The first screen: a jacket goes from pencil sketch to one-of-one as you scroll.
// The section is pinned (CSS position: sticky). Scroll progress p (0 → 1) drives CSS variables:
//   --c  colour sweeps down the sketch behind a pink scan line
//   --s  sleeve fringe drops in (and then sways with scroll and pointer movement)
//   --d  a pink stitch draws itself around the eye
//   sequins (canvas particles) swirl in and settle into the eye, then --e shows the real eye
//   --f  pink floods out from the eye ("One of one")
//   --h  the jacket appears worn by a model as the view pulls back ("Yours")
// Pointer movement (and phone tilt where allowed) shifts the layers by different amounts for depth.
import { reduceMotion } from './data.js?v=4';

const section = document.querySelector('[data-transform]');
const pin = section.querySelector('[data-pin]');
const jacket = section.querySelector('[data-tjacket]');
const word = section.querySelector('.transform__word');
const beats = [...section.querySelectorAll('[data-beat]')];
const steps = [...section.querySelectorAll('[data-step]')];
const bar = section.querySelector('[data-tbar]');
const num = section.querySelector('[data-tnum]');
const cue = section.querySelector('[data-tcue]');
const canvas = section.querySelector('[data-sparkle]');
const eyeImg = section.querySelector('[data-eye-src]');
const model = section.querySelector('.tl--model');

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const phase = (p, from, len) => ease(clamp((p - from) / len));

// Where each stage happens along the scroll (fractions of the pinned distance).
const T = {
  scan: [0.03, 0.15], sleeve: [0.2, 0.14], stitch: [0.37, 0.11], sparkle: [0.46, 0.2],
  eye: [0.62, 0.08], flood: [0.72, 0.08], worn: [0.82, 0.13],
};
const beatAt = (p) => (p < 0.19 ? 0 : p < 0.36 ? 1 : p < 0.71 ? 2 : p < 0.81 ? 3 : 4);

// Eye centre on the shared canvas (fractions), used for the flood and the sequins.
const EYE = { x: 0.504, y: 0.374 };

let progress = 0;
let current = -1;

function setBeat(i) {
  if (i === current) return;
  current = i;
  beats.forEach((b, k) => {
    b.classList.toggle('is-on', k === i);
    b.querySelectorAll('a').forEach((a) => { a.tabIndex = k === i ? 0 : -1; });
  });
  steps.forEach((s, k) => { s.classList.toggle('is-on', k === i); s.classList.toggle('is-done', k < i); });
  num.textContent = String(i + 1).padStart(2, '0');
  num.classList.toggle('is-pink', i === 1 || i === 2);
}

/* ---------- Sequins: particles sampled from the eye's own pixels ---------- */
const ctx = canvas.getContext('2d');
let dpr = 1;
let particles = [];
let pinBox = { w: 1, h: 1 };
let jBox = { x: 0, y: 0, w: 1, h: 1 };

function measure() {
  dpr = Math.min(2, devicePixelRatio || 1);
  const pr = pin.getBoundingClientRect();
  const jr = jacket.getBoundingClientRect();
  pinBox = { w: pr.width, h: pr.height };
  jBox = { x: jr.left - pr.left, y: jr.top - pr.top, w: jr.width, h: jr.height };
  canvas.width = Math.round(pr.width * dpr);
  canvas.height = Math.round(pr.height * dpr);
  pin.style.setProperty('--fx', `${jBox.x + EYE.x * jBox.w}px`);
  pin.style.setProperty('--fy', `${jBox.y + EYE.y * jBox.h}px`);
  particles.forEach(placeStart);
}

function placeStart(pt) {
  // scattered across (and just beyond) the screen, biased away from the centre
  const a = pt.seed * Math.PI * 2;
  const r = 0.35 + pt.seed2 * 0.75;
  pt.sx = pinBox.w / 2 + Math.cos(a) * r * pinBox.w * 0.7;
  pt.sy = pinBox.h / 2 + Math.sin(a) * r * pinBox.h * 0.7;
}

function buildParticles() {
  const W = 220;
  const H = 238;
  const off = document.createElement('canvas');
  off.width = W; off.height = H;
  const o = off.getContext('2d', { willReadFrequently: true });
  o.drawImage(eyeImg, 0, 0, W, H);
  let data;
  try { data = o.getImageData(0, 0, W, H).data; } catch { return; }
  const pool = [];
  for (let y = 0; y < H; y += 1) {
    for (let x = 0; x < W; x += 1) {
      const i = (y * W + x) * 4;
      if (data[i + 3] > 150) pool.push([x / W, y / H, data[i], data[i + 1], data[i + 2]]);
    }
  }
  const n = Math.min(pool.length, matchMedia('(max-width: 760px)').matches ? 1100 : 2200);
  particles = [];
  for (let k = 0; k < n; k += 1) {
    const [tx, ty, r, g, b] = pool[(Math.random() * pool.length) | 0];
    const pink = Math.random() < 0.3;
    const lift = 1.15;
    particles.push({
      tx, ty,
      seed: Math.random(), seed2: Math.random(),
      delay: Math.random() * 0.35,
      spin: (Math.random() < 0.5 ? -1 : 1) * (1.6 + Math.random() * 1.6),
      size: 0.8 + Math.random() * 1.8,
      tw: Math.random() * Math.PI * 2,
      color: pink
        ? (Math.random() < 0.5 ? '214,36,110' : '255,127,176')
        : `${Math.min(255, r * lift) | 0},${Math.min(255, g * lift) | 0},${Math.min(255, b * lift) | 0}`,
    });
  }
  particles.forEach(placeStart);
}

function drawParticles(time, px, py) {
  const [from, len] = T.sparkle;
  const t = clamp((progress - from) / len);
  const fade = 1 - phase(progress, T.eye[0], T.eye[1]);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, pinBox.w, pinBox.h);
  if (t <= 0 || fade <= 0 || !particles.length) return false;
  const cx = jBox.x + EYE.x * jBox.w + px * 16;
  const cy = jBox.y + EYE.y * jBox.h + py * 11;
  for (const pt of particles) {
    const k = ease(clamp((t - pt.delay) / 0.65));
    const gx = jBox.x + pt.tx * jBox.w + px * 16;
    const gy = jBox.y + pt.ty * jBox.h + py * 11;
    // swirl around the eye while flying in
    const ang = (1 - k) * pt.spin;
    const dx = (pt.sx - cx) * (1 - k) + (gx - cx) * k;
    const dy = (pt.sy - cy) * (1 - k) + (gy - cy) * k;
    const x = cx + dx * Math.cos(ang) - dy * Math.sin(ang);
    const y = cy + dx * Math.sin(ang) + dy * Math.cos(ang);
    const twinkle = 0.55 + 0.45 * Math.sin(time * 0.006 + pt.tw);
    ctx.globalAlpha = clamp(0.15 + k) * twinkle * fade;
    ctx.fillStyle = `rgb(${pt.color})`;
    const sz = pt.size * (1.6 - 0.6 * k);
    ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
  }
  ctx.globalAlpha = 1;
  return true;
}

/* ---------- Scroll → variables ---------- */
function applyScroll() {
  const r = section.getBoundingClientRect();
  const travel = section.offsetHeight - innerHeight;
  progress = clamp(-r.top / travel);
  const p = progress;
  const c = phase(p, ...T.scan);
  const h = phase(p, ...T.worn);
  jacket.style.setProperty('--c', c.toFixed(4));
  jacket.style.setProperty('--scan', (c > 0 && c < 1 ? 1 : 0).toString());
  jacket.style.setProperty('--s', phase(p, ...T.sleeve).toFixed(4));
  jacket.style.setProperty('--d', phase(p, ...T.stitch).toFixed(4));
  jacket.style.setProperty('--e', phase(p, ...T.eye).toFixed(4));
  jacket.style.setProperty('--h', h.toFixed(4));
  jacket.style.setProperty('--hm', clamp(h * 2.4).toFixed(4));
  model.style.visibility = h > 0 ? 'visible' : 'hidden'; // an invisible-but-drawn photo leaves a faint box in some browsers
  jacket.style.setProperty('--hx', clamp((h - 0.3) * 3).toFixed(4));
  const f = phase(p, ...T.flood);
  pin.style.setProperty('--f', f.toFixed(4));
  pin.classList.toggle('is-flooded', f > 0.45);
  word.style.setProperty('--w', f.toFixed(4));
  bar.style.setProperty('--p', p.toFixed(4));
  setBeat(beatAt(p));
  cue.classList.toggle('is-gone', p > 0.02);
}

/* ---------- Motion loop: fringe sway, depth, sequins ---------- */
const pointer = { x: 0, y: 0, tx: 0, ty: 0, vx: 0 };
const sway = { l: 0, r: 0, vl: 0, vr: 0 };
let lastScroll = scrollY;
let scrollVel = 0;
let running = false;

function frame(time) {
  if (!running) return;
  // scroll speed feeds the fringe; it decays quickly
  const sv = scrollY - lastScroll;
  lastScroll = scrollY;
  scrollVel = scrollVel * 0.85 + sv * 0.15;

  // smooth the pointer for depth
  pointer.x += (pointer.tx - pointer.x) * 0.08;
  pointer.y += (pointer.ty - pointer.y) * 0.08;
  jacket.style.setProperty('--px', pointer.x.toFixed(3));
  jacket.style.setProperty('--py', pointer.y.toFixed(3));
  word.style.setProperty('--px', pointer.x.toFixed(3));
  word.style.setProperty('--py', pointer.y.toFixed(3));

  // fringe: a damped spring pushed by scroll speed and sideways pointer movement, plus a light breeze
  const breeze = Math.sin(time * 0.0011) * 1.2 + Math.sin(time * 0.0023) * 0.6;
  const push = clamp(scrollVel * 0.2 + pointer.vx * 40, -6, 6);
  for (const side of ['l', 'r']) {
    const target = breeze * (side === 'l' ? 1 : 0.85) + push * (side === 'l' ? 1 : 1.15);
    const v = side === 'l' ? 'vl' : 'vr';
    sway[v] = (sway[v] + (target - sway[side]) * 0.06) * 0.9;
    sway[side] += sway[v];
  }
  pointer.vx *= 0.9;
  jacket.style.setProperty('--swl', clamp(sway.l, -7, 7).toFixed(2));
  jacket.style.setProperty('--swr', clamp(sway.r, -7, 7).toFixed(2));

  drawParticles(time, pointer.x, pointer.y);
  requestAnimationFrame(frame);
}

function start() {
  if (running) return;
  running = true;
  lastScroll = scrollY;
  requestAnimationFrame(frame);
}
function stop() { running = false; }

if (reduceMotion()) {
  // Everything rests: the finished jacket, and all five steps readable at once.
  section.classList.add('is-static');
  beats.forEach((b) => b.classList.add('is-on'));
} else {
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; applyScroll(); });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { measure(); onScroll(); });

  let lastX = 0;
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const nx = (e.clientX / innerWidth) * 2 - 1;
    pointer.tx = nx;
    pointer.ty = (e.clientY / innerHeight) * 2 - 1;
    pointer.vx += (nx - lastX) * 0.6;
    lastX = nx;
  }, { passive: true });
  // phone tilt (Android and others that allow it without asking)
  addEventListener('deviceorientation', (e) => {
    if (e.gamma == null) return;
    pointer.tx = clamp(e.gamma / 30, -1, 1);
    pointer.ty = clamp((e.beta - 45) / 30, -1, 1);
  }, { passive: true });

  new IntersectionObserver(([en]) => (en.isIntersecting ? start() : stop())).observe(section);

  const ready = () => { buildParticles(); measure(); applyScroll(); };
  if (eyeImg.complete && eyeImg.naturalWidth) ready();
  else eyeImg.addEventListener('load', ready, { once: true });
  measure();
  applyScroll();
}

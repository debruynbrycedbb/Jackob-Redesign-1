// Landing page: decals travel past the jacket and land on its back one after another.
// Pick a decal that has passed (or one that is coming) and it rolls back onto the jacket;
// automatic cycling then stops until the play button is pressed again.
import { DENIM, DECALS, KIND_LABEL, img, designUrl, reduceMotion, loadInto } from './data.js?v=5';

const ORDER = [
  'eye-black', 'back-rainbow', 'eye-sea-green', 'sleeve-silver', 'eye-pink', 'back-blue',
  'eye-silver', 'sleeve-rainbow', 'back-multicolour', 'sleeve-black', 'back-silver',
  'sleeve-blue-boho', 'back-black',
];
const N = ORDER.length;
const STEP_MS = 2800;

const stage = document.querySelector('[data-stage]');
const jacket = document.querySelector('[data-jacket]');
const bases = document.querySelector('[data-bases]');
const nameBox = document.querySelector('[data-name]');
const nameTitle = document.querySelector('[data-name-title]');
const nameKind = document.querySelector('[data-name-kind]');
const countEl = document.querySelector('[data-count]');
const cycleBtn = document.querySelector('[data-cycle]');
const cycleText = document.querySelector('[data-cycle-text]');
const makeBtn = document.querySelector('[data-make]');
const swatchBox = document.querySelector('[data-swatches]');
const showroom = document.querySelector('[data-showroom]');

document.querySelector('[data-total]').textContent = String(N).padStart(2, '0');

let current = 2; // Sea Green Eye, as in the reference
let denim = 'grey';
let playing = !reduceMotion();
let timer = null;
let inView = false; // cycle only while the showroom is on screen

/* ---------- Denim bases ---------- */
const baseImgs = {};
for (const d of DENIM) {
  const im = new Image(1100, 1188);
  im.alt = '';
  im.decoding = 'async';
  if (d.id === denim) { im.fetchPriority = 'high'; im.classList.add('is-on'); loadInto(im, img('jackets', d.id)).catch(() => {}); }
  bases.append(im);
  baseImgs[d.id] = im;

  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'swatch';
  b.style.setProperty('--c', d.swatch);
  b.setAttribute('aria-label', `${d.name} denim`);
  b.setAttribute('aria-pressed', String(d.id === denim));
  b.innerHTML = '<span></span>';
  b.addEventListener('click', () => setDenim(d.id));
  swatchBox.append(b);
}

// Swap the jacket only once the new one has loaded, so the stage is never left empty.
let shownDenim = denim;
let denimReq = 0;
function pressSwatch(id) {
  swatchBox.querySelectorAll('.swatch').forEach((b, i) => b.setAttribute('aria-pressed', String(DENIM[i].id === id)));
}
function setDenim(id) {
  denim = id;
  pressSwatch(id);
  updateMake();
  const req = ++denimReq;
  loadInto(baseImgs[id], img('jackets', id)).then(() => {
    if (req !== denimReq) return;
    shownDenim = id;
    for (const [k, im] of Object.entries(baseImgs)) im.classList.toggle('is-on', k === id);
  }).catch(() => {
    if (req !== denimReq) return;
    denim = shownDenim; // keep the jacket that is showing and put the swatch back
    pressSwatch(denim);
    updateMake();
  });
}

/* ---------- Decals ---------- */
const decals = ORDER.map((id, i) => {
  const d = DECALS[id];
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'decal';
  el.dataset.id = id;
  const [x0, y0, x1, y1] = d.bbox;
  el.style.cssText = `--x0:${x0};--y0:${y0};--x1:${x1};--y1:${y1}`;
  el.setAttribute('aria-label', `Try on ${d.name}, ${KIND_LABEL[d.kind].toLowerCase()}`);
  const im = new Image(1100, 1188);
  im.alt = '';
  im.decoding = 'async';
  const near = Math.abs(wrap(i - current)) <= 2;
  if (near) loadInto(im, img('decals', id)).catch(() => {}); else im.dataset.src = img('decals', id);
  el.append(im);
  el.addEventListener('click', () => {
    if (i === current) return;
    stop();
    go(i);
  });
  jacket.append(el);
  return el;
});

// Load the far decals and the other two denims once the first screen is in.
addEventListener('load', () => {
  decals.forEach((el) => {
    const im = el.querySelector('img');
    if (im.dataset.src) { loadInto(im, im.dataset.src).catch(() => {}); delete im.dataset.src; }
  });
  DENIM.forEach((d) => loadInto(baseImgs[d.id], img('jackets', d.id)).catch(() => {}));
}, { once: true });

function wrap(o) {
  o = ((o % N) + N) % N;
  return o > N / 2 ? o - N : o;
}

/* Where each offset sits. Desktop: a row through the jacket's back.
   Phone: the jacket on top, the other decals in a row underneath it. */
function slots() {
  const jw = jacket.offsetWidth;
  const jh = jacket.offsetHeight;
  const sw = stage.offsetWidth;
  const phone = matchMedia('(max-width: 900px)').matches;
  const cx = jw / 2; // centre of the jacket box, in jacket coordinates
  if (phone) {
    const box = Math.min(sw * 0.2, 120);
    const y = jh * 0.95 + box * 0.55;
    const gap = Math.min(sw, 560);
    const xs = { '-3': -0.62, '-2': -0.38, '-1': -0.17, 1: 0.17, 2: 0.38, 3: 0.62 };
    return { box, at: (o) => ({ x: cx + xs[o] * (Math.abs(o) === 3 ? sw : gap), y }) };
  }
  const y = jh * 0.37;
  const box = Math.min(sw * 0.085, jw * 0.36);
  const xs = { '-3': -0.6, '-2': -0.37, '-1': -0.215, 1: 0.215, 2: 0.37, 3: 0.6 };
  return { box, at: (o) => ({ x: cx + xs[o] * sw, y }) };
}

function layout() {
  const jw = jacket.offsetWidth;
  const jh = jacket.offsetHeight;
  const s = slots();
  decals.forEach((el, i) => {
    const d = DECALS[ORDER[i]];
    const [x0, y0, x1, y1] = d.bbox;
    const w = (x1 - x0) * jw;
    const h = (y1 - y0) * jh;
    const c = { x: (x0 + x1) / 2 * jw, y: (y0 + y1) / 2 * jh };
    const raw = wrap(i - current);
    const o = Math.max(-3, Math.min(3, raw));
    const isCurrent = raw === 0;
    const hidden = Math.abs(raw) > 2;
    let t = 'translate(0px, 0px) rotate(0deg) scale(1)';
    if (!isCurrent) {
      const p = s.at(o);
      const k = Math.min(s.box / w, s.box / h);
      const rot = d.kind === 'eye' ? o * 36 : 0;
      t = `translate(${(p.x - c.x).toFixed(1)}px, ${(p.y - c.y).toFixed(1)}px) rotate(${rot}deg) scale(${k.toFixed(4)})`;
    }
    el.style.transform = t;
    el.classList.toggle('is-current', isCurrent);
    el.classList.toggle('is-side', !isCurrent && !hidden);
    el.classList.toggle('is-hidden', hidden);
    el.tabIndex = isCurrent || hidden ? -1 : 0;
    el.setAttribute('aria-hidden', String(hidden));
    if (isCurrent) el.setAttribute('aria-current', 'true'); else el.removeAttribute('aria-current');
  });
}

function go(i) {
  current = ((i % N) + N) % N;
  layout();
  const d = DECALS[ORDER[current]];
  countEl.textContent = String(current + 1).padStart(2, '0');
  nameBox.classList.add('is-swapping');
  setTimeout(() => {
    nameTitle.textContent = d.name;
    nameKind.textContent = KIND_LABEL[d.kind];
    nameBox.classList.remove('is-swapping');
  }, reduceMotion() ? 0 : 300);
  updateMake();
}

function updateMake() {
  const id = ORDER[current];
  const kind = DECALS[id].kind;
  makeBtn.href = designUrl({ denim, back: kind === 'sleeve' ? '' : id, sleeve: kind === 'sleeve' ? id : '' });
  makeBtn.setAttribute('aria-label', `Make it yours: ${DECALS[id].name}, ${KIND_LABEL[kind].toLowerCase()}, on ${denim.replace('-', ' ')} denim`);
}

/* ---------- Auto cycling ---------- */
function start() {
  playing = true;
  clearInterval(timer);
  if (inView) timer = setInterval(() => go(current + 1), STEP_MS);
  cycleBtn.classList.add('is-playing'); cycleBtn.classList.remove('is-paused');
  cycleBtn.setAttribute('aria-pressed', 'false');
  cycleText.textContent = 'Designs cycle automatically';
  cycleBtn.setAttribute('aria-label', 'Pause the cycling designs');
}
function stop() {
  playing = false;
  clearInterval(timer);
  cycleBtn.classList.remove('is-playing'); cycleBtn.classList.add('is-paused');
  cycleBtn.setAttribute('aria-pressed', 'true');
  cycleText.textContent = 'Paused · Play the designs';
  cycleBtn.setAttribute('aria-label', 'Play the cycling designs');
}
cycleBtn.addEventListener('click', () => (playing ? stop() : (go(current + 1), start())));

document.addEventListener('visibilitychange', () => {
  if (document.hidden) clearInterval(timer);
  else if (playing) start();
});

// Arrow keys move through the designs when focus is on the stage.
stage.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  stop();
  go(current + (e.key === 'ArrowRight' ? 1 : -1));
});

/* ---------- Init ---------- */
stage.classList.add('no-anim');
go(current);
requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.remove('no-anim')));
let rz;
addEventListener('resize', () => {
  stage.classList.add('no-anim');
  layout();
  clearTimeout(rz);
  rz = setTimeout(() => stage.classList.remove('no-anim'), 120);
});
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  if (inView && playing) start(); else clearInterval(timer);
}, { threshold: 0.35 }).observe(showroom);
if (playing) start(); else stop();

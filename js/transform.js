// The first screen: an ordinary jacket that gets its fringe, then its eye, as you scroll.
// The section is pinned (CSS position: sticky); scroll progress drives three CSS variables:
// --s (sleeve fringe drops in), --e (eye opens and turns into place), --w (background word swaps).
import { reduceMotion } from './data.js?v=3';

const section = document.querySelector('[data-transform]');
const jacket = section.querySelector('[data-tjacket]');
const word = section.querySelector('.transform__word');
const beats = [...section.querySelectorAll('[data-beat]')];
const steps = [...section.querySelectorAll('[data-step]')];
const bar = section.querySelector('[data-tbar]');
const num = section.querySelector('[data-tnum]');
const cue = section.querySelector('[data-tcue]');

const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const phase = (p, from, len) => ease(clamp((p - from) / len));

let current = -1;
function setBeat(i) {
  if (i === current) return;
  current = i;
  beats.forEach((b, k) => b.classList.toggle('is-on', k === i));
  steps.forEach((s, k) => { s.classList.toggle('is-on', k === i); s.classList.toggle('is-done', k < i); });
  num.textContent = String(i + 1).padStart(2, '0');
}

function update() {
  const r = section.getBoundingClientRect();
  const travel = section.offsetHeight - innerHeight;
  const p = clamp(-r.top / travel);
  jacket.style.setProperty('--s', phase(p, 0.1, 0.28).toFixed(4));
  jacket.style.setProperty('--e', phase(p, 0.42, 0.26).toFixed(4));
  word.style.setProperty('--w', phase(p, 0.74, 0.14).toFixed(4));
  bar.style.setProperty('--p', p.toFixed(4));
  setBeat(p < 0.1 ? 0 : p < 0.4 ? 1 : p < 0.72 ? 2 : 3);
  cue.classList.toggle('is-gone', p > 0.03);
}

if (reduceMotion()) {
  // Everything rests in its final state, and all four steps are readable at once.
  section.classList.add('is-static');
  beats.forEach((b) => b.classList.add('is-on'));
  steps.forEach((s) => s.classList.add('is-done'));
} else {
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  update();
}

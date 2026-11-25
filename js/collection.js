// The Collection: rows of jackets. The first card is the grey jacket switching between
// eye and sleeve-fringe combinations; the others are fixed designs.
// Rule: a full back fringe never shares a jacket with an eye or a sleeve fringe.
import { DENIM, DECALS, img, designUrl, reduceMotion, CUSTOM_FROM, LEAD_TIME } from './data.js?v=1';

const PRICE = '[Price]'; // per-jacket prices to be supplied by the studio

const PRODUCTS = [
  { denim: 'grey', back: 'eye-black' },
  { denim: 'blue', back: 'back-rainbow' },
  { denim: 'light-blue', sleeve: 'sleeve-silver' },
  { denim: 'grey', back: 'eye-sea-green', sleeve: 'sleeve-rainbow' },
  { denim: 'light-blue', back: 'eye-pink' },
  { denim: 'grey', back: 'back-black' },
  { denim: 'blue', sleeve: 'sleeve-blue-boho' },
  { denim: 'blue', back: 'eye-silver', sleeve: 'sleeve-silver' },
  { denim: 'light-blue', back: 'back-multicolour' },
  { denim: 'grey', sleeve: 'sleeve-black' },
  { denim: 'grey', back: 'eye-black', sleeve: 'sleeve-blue-boho' },
  { denim: 'blue', back: 'back-silver' },
];

// Combinations shown on the first card (eye, sleeve fringe), grey denim only.
const COMBOS = [
  ['eye-sea-green', 'sleeve-silver'], ['eye-black', 'sleeve-blue-boho'], ['eye-pink', 'sleeve-black'],
  ['eye-silver', 'sleeve-rainbow'], ['eye-sea-green', 'sleeve-black'], ['eye-pink', 'sleeve-silver'],
  ['eye-black', 'sleeve-rainbow'], ['eye-silver', 'sleeve-blue-boho'],
];

const grid = document.querySelector('[data-grid]');
const denimName = (id) => DENIM.find((d) => d.id === id).name;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function describe({ back = '', sleeve = '' }) {
  const isBack = back.startsWith('back-');
  const parts = [];
  if (back && !isBack) parts.push('Eye appliqué');
  if (isBack) parts.push('Full back fringe');
  if (sleeve) parts.push('Sleeve fringe');
  return parts.join(' + ');
}
function title({ back = '', sleeve = '' }) {
  if (back && sleeve) return `${DECALS[back].name}, ${DECALS[sleeve].name.replace(' Fringe', '')} Sleeves`;
  if (back) return DECALS[back].name;
  return `${DECALS[sleeve].name.replace(' Fringe', '')} Sleeve Fringe`;
}
const layer = (folder, id, cls, lazy) =>
  `<img class="${cls}" src="${img(folder, id, true)}" width="600" height="648" alt="" decoding="async"${lazy ? ' loading="lazy"' : ''}>`;

/* ---------- Card 1: design your own, animated ---------- */
const eyes = [...new Set(COMBOS.map((c) => c[0]))];
const sleeves = [...new Set(COMBOS.map((c) => c[1]))];
grid.insertAdjacentHTML('beforeend', `
  <li class="card" style="position:relative">
    <a href="design.html?denim=grey&amp;back=${COMBOS[0][0]}&amp;sleeve=${COMBOS[0][1]}" data-live-link>
      <div class="card__media">
        <span class="card__tag mono"><span class="dot" aria-hidden="true"></span>Design yours</span>
        <div class="card__layers is-long" role="img" aria-label="Grey denim jacket switching between eye appliqué and sleeve fringe colours" data-live>
          ${layer('jackets', 'grey', 'jacket-img', false)}
          ${sleeves.map((s) => layer('decals', s, 'fade-layer', false).replace('<img ', `<img data-id="${s}" `)).join('')}
          ${eyes.map((e) => layer('decals', e, 'fade-layer', false).replace('<img ', `<img data-id="${e}" `)).join('')}
        </div>
      </div>
      <div class="card__info">
        <div class="card__row"><h2 class="card__name label">Your Jacket</h2><span class="card__price">${CUSTOM_FROM}</span></div>
        <p class="card__meta mono" data-live-meta>Grey denim · Eye appliqué + sleeve fringe</p>
        <p class="card__meta mono">${LEAD_TIME}</p>
        <span class="card__cta mono">Design yours →</span>
      </div>
    </a>
    <button class="card__pause" type="button" data-live-pause aria-label="Pause the changing designs"></button>
  </li>`);

/* ---------- Fixed designs ---------- */
PRODUCTS.forEach((p, i) => {
  const lazy = i >= 3;
  const long = Boolean(p.sleeve) || (p.back || '').startsWith('back-');
  const name = title(p);
  const kind = describe(p);
  const alt = `${denimName(p.denim)} denim jacket, back view: ${name.toLowerCase()} (${kind.toLowerCase()})`;
  grid.insertAdjacentHTML('beforeend', `
    <li class="card">
      <a href="${designUrl(p).replace(/&/g, '&amp;')}">
        <div class="card__media">
          <div class="card__layers${long ? ' is-long' : ''}" role="img" aria-label="${esc(alt)}">
            ${layer('jackets', p.denim, 'jacket-img', lazy)}
            ${p.sleeve ? layer('decals', p.sleeve, '', lazy) : ''}
            ${p.back ? layer('decals', p.back, '', lazy) : ''}
          </div>
        </div>
        <div class="card__info">
          <div class="card__row"><h2 class="card__name label">${esc(name)}</h2><span class="card__price">${PRICE}</span></div>
          <p class="card__meta mono">${denimName(p.denim)} denim · ${kind}</p>
          <span class="card__cta mono">Order this design →</span>
        </div>
      </a>
    </li>`);
});

/* ---------- Animate card 1 ---------- */
const live = document.querySelector('[data-live]');
const liveLink = document.querySelector('[data-live-link]');
const liveMeta = document.querySelector('[data-live-meta]');
const pauseBtn = document.querySelector('[data-live-pause]');
const PAUSE = '<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="2.5" y="2" width="3" height="10" fill="currentColor"/><rect x="8.5" y="2" width="3" height="10" fill="currentColor"/></svg>';
const PLAY = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9-5.5z" fill="currentColor"/></svg>';
let step = 0;
let timer = null;

function show(n) {
  const [e, s] = COMBOS[n];
  live.querySelectorAll('.fade-layer').forEach((im) => im.classList.toggle('is-on', im.dataset.id === e || im.dataset.id === s));
  liveLink.href = designUrl({ denim: 'grey', back: e, sleeve: s });
  liveMeta.textContent = `Grey denim · ${DECALS[e].name} + ${DECALS[s].name.replace(' Fringe', '')} sleeves`;
}
function play() {
  clearInterval(timer);
  timer = setInterval(() => show((step = (step + 1) % COMBOS.length)), 1900);
  pauseBtn.innerHTML = PAUSE;
  pauseBtn.setAttribute('aria-label', 'Pause the changing designs');
  pauseBtn.dataset.state = 'playing';
}
function pause() {
  clearInterval(timer);
  timer = null;
  pauseBtn.innerHTML = PLAY;
  pauseBtn.setAttribute('aria-label', 'Play the changing designs');
  pauseBtn.dataset.state = 'paused';
}
pauseBtn.addEventListener('click', () => (pauseBtn.dataset.state === 'playing' ? pause() : play()));
show(0);
if (reduceMotion()) pause(); else play();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) clearInterval(timer);
  else if (pauseBtn.dataset.state === 'playing') play();
});

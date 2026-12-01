// The Collection: rows of jackets. The first card is the grey jacket switching between
// eye and sleeve-fringe combinations and opens the designer (the only customisable product);
// the others are fixed designs, sold as shown; each card opens its product page (product.html).
// Rule: a full back fringe never shares a jacket with an eye or a sleeve fringe.
import { DECALS, PRODUCTS, PRICE, img, designUrl, productUrl, reduceMotion, guardImages, CUSTOM_FROM, LEAD_TIME, denimName, describe, title } from './data.js?v=11';
import { t } from './i18n.js?v=11';

// Combinations shown on the first card (eye, sleeve fringe), grey denim only.
const COMBOS = [
  ['eye-sea-green', 'sleeve-silver'], ['eye-black', 'sleeve-blue-boho'], ['eye-pink', 'sleeve-black'],
  ['eye-silver', 'sleeve-rainbow'], ['eye-sea-green', 'sleeve-black'], ['eye-pink', 'sleeve-silver'],
  ['eye-black', 'sleeve-rainbow'], ['eye-silver', 'sleeve-blue-boho'],
];

const grid = document.querySelector('[data-grid]');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const layers = (p, lazy) =>
  layer('jackets', p.denim, 'jacket-img', lazy) +
  (p.sleeve ? layer('decals', p.sleeve, '', lazy) : '') +
  (p.back ? layer('decals', p.back, '', lazy) : '');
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
        <div class="card__layers" role="img" aria-label="Grey denim jacket switching between eye appliqué and sleeve fringe colours" data-live>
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

/* ---------- Fixed designs: sold as shown; each opens its own product page ---------- */
PRODUCTS.forEach((p, i) => {
  const lazy = i >= 3;
  const name = title(p);
  const kind = describe(p);
  const alt = `${denimName(p.denim)} denim jacket, back view: ${name.toLowerCase()} (${kind.toLowerCase()})`;
  grid.insertAdjacentHTML('beforeend', `
    <li class="card">
      <a href="${productUrl(p)}">
        <div class="card__media">
          <div class="card__layers" role="img" aria-label="${esc(alt)}">${layers(p, lazy)}</div>
        </div>
        <div class="card__info">
          <div class="card__row"><h2 class="card__name label">${esc(name)}</h2><span class="card__price">${PRICE}</span></div>
          <p class="card__meta mono">${denimName(p.denim)} denim · ${kind}</p>
          <span class="card__cta mono">View this jacket →</span>
        </div>
      </a>
    </li>`);
});
guardImages(grid);

/* ---------- Custom atelier categories (from the header menu): ?cat=bags | jackets | seasonal ---------- */
const CATS = {
  bags: { name: 'Bags', note: 'No bags in the online atelier yet.' },
  jackets: { name: 'Jackets' },
  seasonal: { name: 'Seasonal collections', note: 'No seasonal collection online yet.' },
};
const cat = CATS[new URLSearchParams(location.search).get('cat')];
if (cat) {
  const last = document.querySelector('[data-crumb-last]');
  last.removeAttribute('aria-current');
  last.innerHTML = '<a class="draw" href="collection.html">Custom atelier</a>';
  last.insertAdjacentHTML('afterend', `<li aria-current="page">${cat.name}</li>`);
  document.querySelector('[data-cat-kicker]').textContent = cat.name;
  document.title = `${t(cat.name)} · Jackob Buczynski`;
  if (cat.note) {
    grid.hidden = true;
    const empty = document.querySelector('[data-grid-empty]');
    empty.innerHTML = `<p class="grid-empty__t">${cat.name}</p><p>${cat.note}</p><p class="mono">[Products to be added]</p>
      <a class="btn btn--ghost" href="collection.html?cat=jackets">See the jackets</a>`;
    empty.hidden = false;
  }
}

/* ---------- Animate card 1 ---------- */
const live = document.querySelector('[data-live]');
guardImages(live);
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

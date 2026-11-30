// Design yours: pick the denim, the back (eye appliqué or full back fringe) and the sleeves.
// A full back fringe already includes the sleeves, so it never goes with an eye or a sleeve fringe.
import { DENIM, DECALS, ids, img, designUrl, CUSTOM_FROM, LEAD_TIME, STUDIO_EMAIL, loadInto } from './data.js?v=10';
import { t } from './i18n.js?v=10';

const $ = (s) => document.querySelector(s);
const preview = $('[data-preview]');
const caption = $('[data-caption]');
const form = $('[data-form]');
const sizeSel = $('[data-size]');
const sizeMsg = $('[data-size-msg]');
const dialog = $('[data-dialog]');

/* ---------- State from the link (so collection cards and the home page can preset it) ---------- */
const q = new URLSearchParams(location.search);
const state = {
  denim: DENIM.some((d) => d.id === q.get('denim')) ? q.get('denim') : 'grey',
  back: DECALS[q.get('back')] && DECALS[q.get('back')].kind !== 'sleeve' ? q.get('back') : '',
  sleeve: DECALS[q.get('sleeve')]?.kind === 'sleeve' ? q.get('sleeve') : '',
};
if (state.back.startsWith('back-')) state.sleeve = '';

/* ---------- Preview layers, created when first needed ---------- */
const layers = {};
function layerFor(folder, id) {
  const key = `${folder}/${id}`;
  if (!layers[key]) {
    const im = new Image(1100, 1188);
    im.alt = '';
    im.decoding = 'async';
    im.className = `layer${folder === 'jackets' ? ' jacket-img' : ''}`;
    im.style.zIndex = folder === 'jackets' ? 1 : DECALS[id].kind === 'sleeve' ? 2 : 3;
    preview.append(im);
    layers[key] = im;
  }
  return layers[key];
}

/* ---------- Option builders ---------- */
const NONE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 19 19 5"/></svg>';

function thumb(id) {
  const [x0, y0, x1, y1] = DECALS[id].bbox;
  const bw = x1 - x0;
  const bh = (y1 - y0) * 1.08;
  const cw = Math.min(0.86 / bw, 0.86 / bh); // canvas width, in thumb widths
  const left = 0.5 - (x0 + bw / 2) * cw;
  const top = 0.5 - ((y0 + y1) / 2) * 1.08 * cw;
  return `<span class="opt__thumb"><img src="${img('decals', id, true)}" alt="" width="600" height="648" loading="lazy" decoding="async"
    style="width:${(cw * 100).toFixed(1)}%;left:${(left * 100).toFixed(1)}%;top:${(top * 100).toFixed(1)}%"></span>`;
}
function option(name, value, label, inner) {
  return `<label class="opt"><input class="visually-hidden" type="radio" name="${name}" value="${value}">${inner}<span class="opt__name">${label}</span></label>`;
}
const shortName = (id) => DECALS[id].name.replace(/ (Eye|Fringe)$/, '');

$('[data-denim]').innerHTML = DENIM.map((d) => `
  <label class="denim-opt"><input class="visually-hidden" type="radio" name="denim" value="${d.id}">
    <span class="swatch" style="--c:${d.swatch}"><span></span></span><span class="opt__name">${d.name}</span></label>`).join('');

$('[data-back]').innerHTML = `
  <div class="options">${option('back', '', 'None', `<span class="opt__none">${NONE_ICON}</span>`)}</div>
  <p class="group-label mono">Eye appliqué</p>
  <div class="options">${ids('eye').map((id) => option('back', id, shortName(id), thumb(id))).join('')}</div>
  <p class="group-label mono">Full back fringe</p>
  <div class="options">${ids('back').map((id) => option('back', id, shortName(id), thumb(id))).join('')}</div>`;

$('[data-sleeve]').innerHTML =
  option('sleeve', '', 'None', `<span class="opt__none">${NONE_ICON}</span>`) +
  ids('sleeve').map((id) => option('sleeve', id, shortName(id), thumb(id))).join('');

/* ---------- Render ---------- */
const denimName = () => DENIM.find((d) => d.id === state.denim).name;
const backName = () => (state.back ? `${DECALS[state.back].name}${state.back.startsWith('back-') ? ' (full back)' : ''}` : 'None');
const sleeveName = () => (state.sleeve ? DECALS[state.sleeve].name : 'None');

let renderReq = 0;
function render() {
  const fullBack = state.back.startsWith('back-');
  if (fullBack) state.sleeve = '';

  form.querySelectorAll('input[type=radio]').forEach((r) => {
    r.checked = state[r.name] === r.value;
    if (r.name === 'sleeve') r.disabled = fullBack && r.value !== '';
  });
  $('[data-sleeve-note]').hidden = !fullBack;

  // Swap the picture once every new layer has loaded, so the jacket never flashes empty.
  const want = new Set([`jackets/${state.denim}`]);
  if (state.back) want.add(`decals/${state.back}`);
  if (state.sleeve) want.add(`decals/${state.sleeve}`);
  const req = ++renderReq;
  Promise.allSettled([...want].map((k) => { const [f, id] = k.split('/'); return loadInto(layerFor(f, id), img(f, id)); }))
    .then(() => {
      if (req !== renderReq) return;
      Object.entries(layers).forEach(([k, im]) => im.classList.toggle('is-on', want.has(k)));
    });

  $('[data-choice="denim"]').textContent = denimName();
  $('[data-choice="back"]').textContent = state.back ? DECALS[state.back].name : 'None';
  $('[data-choice="sleeve"]').textContent = state.sleeve ? DECALS[state.sleeve].name : 'None';

  const parts = [`${denimName()} denim`];
  if (state.back) parts.push(fullBack ? `${DECALS[state.back].name} full back` : DECALS[state.back].name);
  if (state.sleeve) parts.push(`${DECALS[state.sleeve].name.replace(' Fringe', '')} sleeve fringe`);
  caption.textContent = parts.join(' · ');
  preview.setAttribute('aria-label', `Your jacket, back view: ${parts.join(', ')}`);
  $('[data-summary]').textContent = parts.join(' · ');
  $('[data-price]').textContent = CUSTOM_FROM;
  $('[data-lead]').textContent = LEAD_TIME;

  history.replaceState(null, '', designUrl(state));
}

form.addEventListener('change', (e) => {
  const t = e.target;
  if (t === sizeSel) { sizeMsg.textContent = ''; return; }
  if (t.type === 'radio') { state[t.name] = t.value; render(); }
});

/* ---------- Order ---------- */
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!sizeSel.value) {
    sizeMsg.textContent = 'Choose a size to order this jacket.';
    sizeSel.focus();
    return;
  }
  const rows = [
    ['Denim', denimName()], ['Back', backName()], ['Sleeves', sleeveName()],
    ['Size', sizeSel.value], ['Price', CUSTOM_FROM],
  ];
  $('[data-order-list]').innerHTML = rows.map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join('');
  const body = [
    'Hello, I would like to order this jacket:', '',
    ...rows.map(([k, v]) => `${k}: ${v}`), '',
    `Design link: ${location.href}`,
  ].map(t).join('\n');
  $('[data-mail]').href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(t(`Jacket order: ${caption.textContent}`))}&body=${encodeURIComponent(body)}`;
  dialog.showModal();
});
$('[data-close]').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

render();

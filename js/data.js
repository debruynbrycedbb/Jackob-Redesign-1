// Shared catalogue: denim bases and the decals that sit on them.
// Every image is drawn on the same 1100 × 1188 canvas, so layers line up when stacked.
// bbox = the visible part of each decal as fractions of that canvas [x0, y0, x1, y1].

export const V = '9'; // cache-busting version for images (bump with ?v= in the HTML)

export const DENIM = [
  { id: 'grey', name: 'Grey', swatch: '#7c7c79' },
  { id: 'light-blue', name: 'Light blue', swatch: '#8fbde0' },
  { id: 'blue', name: 'Blue', swatch: '#2f4c78' },
];

const EYE = [0.293, 0.119, 0.715, 0.629];
const BACK = [0.076, 0.248, 0.933, 0.931];
const SLEEVE = [0.076, 0.270, 0.933, 0.931];

export const KIND_LABEL = {
  eye: 'Hand embellished',
  back: 'Full back fringe',
  sleeve: 'Sleeve fringe',
};

export const DECALS = {
  'eye-black': { name: 'Black Eye', kind: 'eye', bbox: EYE },
  'eye-pink': { name: 'Pink Eye', kind: 'eye', bbox: EYE },
  'eye-sea-green': { name: 'Sea Green Eye', kind: 'eye', bbox: EYE },
  'eye-silver': { name: 'Silver Eye', kind: 'eye', bbox: EYE },
  'back-black': { name: 'Black Fringe', kind: 'back', bbox: BACK },
  'back-blue': { name: 'Blue Fringe', kind: 'back', bbox: BACK },
  'back-multicolour': { name: 'Multicolour Fringe', kind: 'back', bbox: BACK },
  'back-rainbow': { name: 'Rainbow Fringe', kind: 'back', bbox: BACK },
  'back-silver': { name: 'Silver Fringe', kind: 'back', bbox: BACK },
  'sleeve-black': { name: 'Black Fringe', kind: 'sleeve', bbox: SLEEVE },
  'sleeve-silver': { name: 'Silver Fringe', kind: 'sleeve', bbox: SLEEVE },
  'sleeve-rainbow': { name: 'Rainbow Fringe', kind: 'sleeve', bbox: SLEEVE },
  'sleeve-blue-boho': { name: 'Blue Boho Fringe', kind: 'sleeve', bbox: SLEEVE },
};

export const ids = (kind) => Object.keys(DECALS).filter((id) => DECALS[id].kind === kind);

export const img = (folder, id, small = false) =>
  `assets/img/${small ? 'sm/' : ''}${folder}/${id}.webp?v=${V}`;

// Configurator link for a design. Full back fringe never goes with an eye or sleeve fringe.
export function designUrl({ denim = 'grey', back = '', sleeve = '' } = {}) {
  const p = new URLSearchParams({ denim });
  if (back) p.set('back', back);
  if (sleeve && !back.startsWith('back-')) p.set('sleeve', sleeve);
  return `design.html?${p}`;
}

// The fixed jackets in The Collection: sold as shown, one piece each. Each has its own product page.
export const PRICE = '[Price]'; // per-jacket prices to be supplied by the studio
export const SIZES = ['[XS]', '[S]', '[M]', '[L]', '[XL]']; // sizes to be confirmed by the studio
export const PRODUCTS = [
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
].map((p) => ({ ...p, slug: [p.denim, p.back, p.sleeve].filter(Boolean).join('-') }));
export const denimName = (id) => DENIM.find((d) => d.id === id).name;
// "Eye appliqué + Sleeve fringe"
export function describe({ back = '', sleeve = '' }) {
  const isBack = back.startsWith('back-');
  const parts = [];
  if (back && !isBack) parts.push('Eye appliqué');
  if (isBack) parts.push('Full back fringe');
  if (sleeve) parts.push('Sleeve fringe');
  return parts.join(' + ');
}
// "Sea Green Eye, Rainbow Sleeves"
export function title({ back = '', sleeve = '' }) {
  if (back && sleeve) return `${DECALS[back].name}, ${DECALS[sleeve].name.replace(' Fringe', '')} Sleeves`;
  if (back) return DECALS[back].name;
  return `${DECALS[sleeve].name.replace(' Fringe', '')} Sleeve Fringe`;
}
export const productUrl = (p) => `product.html?jacket=${p.slug}`;

export const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Price facts confirmed by the team: the custom jacket starts at 750 zł and takes up to 2 weeks.
export const CUSTOM_FROM = 'From 750 zł';
export const LEAD_TIME = 'Made to order · up to 2 weeks';
export const STUDIO_EMAIL = 'hello@jackobbuczynski.com';

// Load an image into an <img>, retrying once if the request fails (e.g. while GitHub Pages is
// still publishing). Resolves when the picture is decoded, so it can be shown without a gap.
// A picture that still fails gets .is-broken (hidden) instead of a broken-image box.
export function loadInto(im, src, tries = 2) {
  if (im._loading && im._src === src) return im._loading;
  im._src = src;
  im._loading = new Promise((resolve, reject) => {
    const attempt = (left) => {
      im.onload = () => {
        im.classList.remove('is-broken');
        (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => resolve(im));
      };
      im.onerror = () => {
        if (left > 1) setTimeout(() => attempt(left - 1), 700);
        else { im.classList.add('is-broken'); im._loading = null; reject(new Error(`Could not load ${src}`)); }
      };
      im.src = left === tries ? src : `${src}${src.includes('?') ? '&' : '?'}retry=${Date.now()}`;
    };
    attempt(tries);
  });
  return im._loading;
}

// For <img> tags written into the page: retry once, then hide instead of showing a broken box.
export function guardImages(root) {
  root.querySelectorAll('img').forEach((im) => {
    im.addEventListener('error', function retry() {
      if (im.dataset.retried) { im.classList.add('is-broken'); return; }
      im.dataset.retried = '1';
      const src = im.getAttribute('src');
      setTimeout(() => { im.src = `${src}${src.includes('?') ? '&' : '?'}retry=${Date.now()}`; }, 700);
    });
  });
}

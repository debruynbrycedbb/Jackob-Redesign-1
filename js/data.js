// Shared catalogue: denim bases and the decals that sit on them.
// Every image is drawn on the same 1100 × 1188 canvas, so layers line up when stacked.
// bbox = the visible part of each decal as fractions of that canvas [x0, y0, x1, y1].

export const V = '1'; // cache-busting version for images (bump with ?v= in the HTML)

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

export const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Price facts confirmed by the team: the custom jacket starts at 750 zł and takes up to 2 weeks.
export const CUSTOM_FROM = 'From 750 zł';
export const LEAD_TIME = 'Made to order · up to 2 weeks';
export const STUDIO_EMAIL = 'hello@jackobbuczynski.com';

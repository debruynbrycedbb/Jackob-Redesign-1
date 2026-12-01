// Product page for one fixed jacket from The Collection: product.html?jacket=<slug>.
// The picture is the star (left); name, price, details, sizes, order and SEUR shipping on the right.
import { DECALS, PRODUCTS, PRICE, SIZES, img, denimName, describe, title, productUrl, guardImages, STUDIO_EMAIL } from './data.js?v=11';
import { t } from './i18n.js?v=11';

const $ = (s) => document.querySelector(s);
const slug = new URLSearchParams(location.search).get('jacket');
const index = Math.max(0, PRODUCTS.findIndex((p) => p.slug === slug));
const p = PRODUCTS[index]; // an unknown link shows the first jacket rather than an empty page
const name = title(p);
const isBack = (p.back || '').startsWith('back-');

/* ---------- Head: page title for this jacket ---------- */
document.title = `${t(name)} · Jackob Buczynski`;
const og = document.querySelector('meta[property="og:title"]');
if (og) og.content = document.title;
if (slug !== p.slug) history.replaceState(null, '', productUrl(p));

/* ---------- The picture: full-size layers, stacked ---------- */
const stack = $('[data-product-image]');
const layer = (folder, id, cls = '') => `<img class="${cls}" src="${img(folder, id)}" width="1100" height="1188" alt="" decoding="async" fetchpriority="high">`;
stack.innerHTML = layer('jackets', p.denim, 'jacket-img') + (p.sleeve ? layer('decals', p.sleeve) : '') + (p.back ? layer('decals', p.back) : '');
stack.setAttribute('aria-label', `${denimName(p.denim)} denim jacket, back view: ${name.toLowerCase()} (${describe(p).toLowerCase()})`);
guardImages(stack);

/* ---------- Text ---------- */
$('[data-crumb-name]').textContent = name;
$('[data-product-name]').textContent = name;
$('[data-product-denim]').textContent = `${denimName(p.denim)} denim`;
$('[data-product-price]').textContent = PRICE;
const facts = [
  ['Denim', denimName(p.denim)],
  ['Back', p.back ? `${DECALS[p.back].name}${isBack ? ' (full back)' : ''}` : 'None'],
  ['Sleeves', p.sleeve ? DECALS[p.sleeve].name : 'None'],
  ['Made', 'By hand · Warsaw atelier'],
  ['Pieces', 'One of one'],
];
$('[data-product-facts]').innerHTML = facts.map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join('');

/* ---------- Sizes and order ---------- */
$('[data-sizes]').innerHTML = SIZES.map((s) =>
  `<label class="size"><input class="visually-hidden" type="radio" name="size" value="${s}"><span>${s}</span></label>`).join('');
const form = $('[data-buy]');
const msg = $('[data-buy-msg]');
form.addEventListener('change', () => { msg.textContent = ''; });
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const size = form.querySelector('input[name=size]:checked');
  if (!size) {
    msg.textContent = t('Choose a size to order this jacket.');
    form.querySelector('input[name=size]').focus();
    return;
  }
  const body = [
    'Hello, I would like to order this jacket from the collection:', '',
    `Jacket: ${name}`, `Denim: ${denimName(p.denim)}`, `Design: ${describe(p)}`,
    `Size: ${size.value}`, `Price: ${PRICE}`, '',
    `Design link: ${location.href}`,
  ].map(t).join('\n');
  location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(t(`Jacket order: ${name}`))}&body=${encodeURIComponent(body)}`;
});

/* ---------- More one-of-ones: the next four jackets ---------- */
const more = [1, 2, 3, 4].map((k) => PRODUCTS[(index + k) % PRODUCTS.length]);
const small = (folder, id, cls = '') => `<img class="${cls}" src="${img(folder, id, true)}" width="600" height="648" alt="" loading="lazy" decoding="async">`;
const list = $('[data-more]');
list.innerHTML = more.map((m) => `
  <li class="card">
    <a href="${productUrl(m)}">
      <div class="card__media"><div class="card__layers" role="img" aria-label="${denimName(m.denim)} denim jacket, back view: ${title(m).toLowerCase()} (${describe(m).toLowerCase()})">
        ${small('jackets', m.denim, 'jacket-img')}${m.sleeve ? small('decals', m.sleeve) : ''}${m.back ? small('decals', m.back) : ''}
      </div></div>
      <div class="card__info">
        <div class="card__row"><h3 class="card__name label">${title(m)}</h3><span class="card__price">${PRICE}</span></div>
        <p class="card__meta mono">${denimName(m.denim)} denim · ${describe(m)}</p>
      </div>
    </a>
  </li>`).join('');
guardImages(list);

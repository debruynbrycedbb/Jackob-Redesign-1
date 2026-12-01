// Header menu: "Custom atelier" opens Bags / Jackets / Seasonal collections.
// Hover or keyboard focus opens it (CSS); the small arrow button opens it on touch screens.
// Plain script with no imports, so the Shopify theme can load the same file.
(function () {
  const items = [...document.querySelectorAll('[data-drop]')];
  const set = (item, open) => {
    item.classList.toggle('is-open', open);
    item.querySelector('.nav__toggle').setAttribute('aria-expanded', String(open));
  };
  items.forEach((item) => {
    item.querySelector('.nav__toggle').addEventListener('click', (e) => {
      e.stopPropagation();
      set(item, !item.classList.contains('is-open'));
    });
  });
  document.addEventListener('click', (e) => items.forEach((it) => { if (!it.contains(e.target)) set(it, false); }));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    items.forEach((it) => { if (it.classList.contains('is-open') || it.contains(document.activeElement)) { set(it, false); it.querySelector('.nav__toggle').focus(); } });
  });
  // mark the current category in the menu
  const cat = new URLSearchParams(location.search).get('cat');
  if (cat) document.querySelectorAll(`.nav__menu a[href$="cat=${cat}"]`).forEach((a) => a.setAttribute('aria-current', 'page'));
}());

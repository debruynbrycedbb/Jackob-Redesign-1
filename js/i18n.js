// English / Spanish. English is written in the pages; Spanish comes from this dictionary.
// The switch (EN | ES) sits in the header; the choice is kept in localStorage and the page reloads,
// so text that the scripts build (collection cards, designer summary) is translated as it is drawn.
// Translations marked with Spanish from RD5 were taken from the thesis; the rest should be read by a native speaker.

const KEY = 'jb-lang';
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const fromUrl = new URLSearchParams(location.search).get('lang');
if (fromUrl === 'es' || fromUrl === 'en') { try { localStorage.setItem(KEY, fromUrl); } catch { /* private mode */ } }
export const lang = (fromUrl || read()) === 'es' ? 'es' : 'en';

const ES = {
  // numbers: Spanish writes four-digit numbers without a separator
  '+5,475': '+5475',
  // header, footer, shared
  'Skip to content': 'Saltar al contenido', 'The': 'La', 'Collection': 'colección', 'About': 'Nosotros', 'Contact': 'Contacto',
  'Design yours': 'Diseña la tuya', 'Design yours →': 'Diseña la tuya →', 'Remade in Barcelona': 'Rehecho en Barcelona',
  'Jackob Buczynski, home': 'Jackob Buczynski, inicio', 'Main': 'Principal', 'Language': 'Idioma',
  '(opens in a new tab)': '(se abre en una pestaña nueva)',

  // home: journey
  'Reworked denim': 'Vaquero transformado', 'The handmade eye': 'El ojo hecho a mano', 'The fringe': 'Los flecos',
  'One of one': 'Pieza única', 'Look closer': 'Mira de cerca', 'Our story': 'Nuestra historia', 'No shortcuts': 'Sin atajos',
  'Take it apart': 'Ábrela por dentro', 'Since 2017': 'Desde 2017', 'Story sections': 'Secciones de la historia',
  'Designer upcycling': 'Upcycling de diseño', '· Warsaw & Gràcia': '· Varsovia y Gràcia',
  'One': 'Pieza', 'of one': 'única', 'The only one in the world.': 'La única en el mundo.', 'Yours.': 'Tuya.', 'Scroll': 'Desliza',
  '· The design': '· El diseño', 'Look': 'Mira', 'closer.': 'de cerca.',
  'Every jacket starts as denim that already had a life. The eye and the fringe are made by hand in the Warsaw atelier, and the design follows the fabric, so no two pieces turn out the same.':
    'Cada chaqueta empieza como un vaquero que ya tuvo una vida. El ojo y los flecos se hacen a mano en el taller de Varsovia, y el diseño sigue al tejido, así que no hay dos piezas iguales.',
  'Denims': 'Vaqueros', 'Eyes': 'Ojos', 'Fringes': 'Flecos', 'ways to make yours': 'formas de hacerla tuya',
  'A full back fringe is never paired with an eye.': 'Los flecos en toda la espalda nunca se combinan con un ojo.',
  'This piece': 'Esta pieza', 'Try another eye colour': 'Prueba otro color de ojo',
  '· Our story': '· Nuestra historia', 'It started with a': 'Empezó con una', 'fringed jacket.': 'chaqueta de flecos.',
  "Jackob's grandmother was a seamstress. Before fashion, he was a competitive swimmer. His first piece was a fringed festival jacket, and in 2017 he founded the label in Warsaw.":
    'La abuela de Jackob era costurera. Antes de la moda, fue nadador de competición. Su primera pieza fue una chaqueta de flecos para un festival, y en 2017 fundó la marca en Varsovia.',
  'The promise': 'La promesa', "We don't throw away.": 'No tiramos.', 'We transform.': 'Transformamos.',
  '· From Warsaw to Gràcia': '· De Varsovia a Gràcia', 'No': 'Sin', 'shortcuts.': 'atajos.',
  'The label is founded in Warsaw. Every piece starts as a textile that already had a life.':
    'La marca nace en Varsovia. Cada pieza empieza como un tejido que ya tuvo una vida.',
  'A partnership with Wtórpol, a textile sorter, for the material.': 'Una colaboración con Wtórpol, empresa de clasificación textil, para el material.',
  'Runways': 'Pasarelas', 'Shows at fashion weeks, and a mentor in the REFASHIONED project.': 'Desfiles en semanas de la moda y mentor en el proyecto REFASHIONED.',
  'Laureate of Visa Young Creators: Recycle the Runway, by the Global Fashion Agenda.': 'Galardonado en Visa Young Creators: Recycle the Runway, de Global Fashion Agenda.',
  'The boutique opens in Barcelona, Carrer de Sant Joaquim 3.': 'La boutique abre en Barcelona, Carrer de Sant Joaquim 3.',
  'Other one-of-ones': 'Otras piezas únicas', 'See the collection →': 'Ver la colección →', 'See the collection': 'Ver la colección',
  '· The atelier': '· El taller', 'Take it': 'Ábrela', 'apart.': 'por dentro.',
  'Every piece is three layers of transformation, each one made by hand.': 'Cada pieza son tres capas de transformación, todas hechas a mano.',
  'A jacket that already had a life becomes the base.': 'Una chaqueta que ya tuvo una vida se convierte en la base.',
  'A sequinned eye appliqué that opens across the back.': 'Un ojo aplicado con lentejuelas que se abre en la espalda.',
  'Strips of fabric along the sleeves: the signature since the very first jacket.': 'Tiras de tela a lo largo de las mangas: la firma desde la primera chaqueta.',
  '05 · Since 2017': '05 · Desde 2017', 'Textiles with a past.': 'Tejidos con pasado.', 'Fashion with a future.': 'Moda con futuro.',
  'of clothes given a second life': 'de ropa con una segunda vida', // Spanish from RD5: "segunda vida a ropa"
  'Water saved': 'Agua ahorrada', 'million litres': 'millones de litros', 'saving': 'de ahorro',
  '≈ 22 Olympic swimming pools': '≈ 22 piscinas olímpicas', '22 Olympic swimming pools': '22 piscinas olímpicas',
  'CO₂ avoided': 'CO₂ evitado', 'tonnes less': 'toneladas menos',
  '≈ the yearly emissions of 32 cars': '≈ las emisiones anuales de 32 coches', 'The yearly emissions of 32 cars': 'Las emisiones anuales de 32 coches',
  '75% saving': '75 % de ahorro', '80% saving': '80 % de ahorro',
  'Figures since 2017, as published by the brand. [Calculation method to be added]': 'Cifras desde 2017, publicadas por la marca. [Método de cálculo por añadir]',
  'Visit': 'Visítanos', 'Come and see it': 'Ven a verla', 'in Gràcia.': 'en Gràcia.',
  'The boutique with the pink floor. Try the pieces on and see the work up close.': 'La boutique del suelo rosa. Pruébate las piezas y mira el trabajo de cerca.',
  'Address': 'Dirección', 'Opening hours': 'Horario', 'Wed–Sun': 'Mié–Dom', 'Mon–Fri': 'Lun–Vie', 'Get directions': 'Cómo llegar',
  'Wear something': 'Lleva algo', 'nobody else owns.': 'que nadie más tiene.', 'Closing': 'Cierre',
  'Jackob Buczynski holding up a denim jacket with a long multicolour fabric fringe': 'Jackob Buczynski sostiene una chaqueta vaquera con largos flecos de tela multicolor',
  'Jackob Buczynski under a canopy of colourful fabric strips, with rails of clothes behind him': 'Jackob Buczynski bajo un techo de tiras de tela de colores, con percheros de ropa detrás',

  // collection
  'Denim jackets · Reworked by hand': 'Chaquetas vaqueras · Transformadas a mano',
  'Eye appliqués, full back fringes and sleeve fringes on three washes of denim. Want your own combination?':
    'Ojos aplicados, flecos en toda la espalda y flecos en las mangas sobre tres lavados de vaquero. ¿Quieres tu propia combinación?',
  'Your Jacket': 'Tu chaqueta', 'From 750 zł': 'Desde 750 zł', 'Made to order': 'Hecha por encargo', 'up to 2 weeks': 'hasta 2 semanas', 'By hand': 'A mano',
  '[Price]': '[Precio]', '€175': '175 €', 'Order this jacket →': 'Pedir esta chaqueta →', 'Order this jacket': 'Pedir esta chaqueta', 'Jackets': 'Chaquetas',
  'Order request': 'Solicitud de pedido', 'Size': 'Talla', 'Choose a size': 'Elige una talla', 'Close': 'Cerrar',
  'Email this order': 'Enviar este pedido por correo', '[Checkout to be connected]': '[Pago por conectar]',
  'This jacket is sold as shown. Online payment isn\'t connected yet, so the order opens in your email app, addressed to the studio. They confirm the price, size and delivery before sending it.':
    'Esta chaqueta se vende tal como se muestra. El pago online aún no está conectado, así que el pedido se abre en tu aplicación de correo, dirigido al estudio. Te confirmarán el precio, la talla y la entrega antes del envío.',
  'Choose a size to order this jacket.': 'Elige una talla para pedir esta chaqueta.',
  'Pause the changing designs': 'Pausar los diseños', 'Play the changing designs': 'Reproducir los diseños',
  'Grey denim jacket switching between eye appliqué and sleeve fringe colours': 'Chaqueta vaquera gris que cambia entre colores de ojo y de flecos en las mangas',
  'Hello, I would like to order this jacket:': 'Hola, me gustaría pedir esta chaqueta:',
  'Hello, I would like to order this jacket from the collection:': 'Hola, me gustaría pedir esta chaqueta de la colección:',

  // kinds, denims, decals
  'Eye appliqué': 'Ojo aplicado', 'Full back fringe': 'Flecos en toda la espalda', 'Sleeve fringe': 'Flecos en las mangas',
  'Grey': 'Gris', 'Light blue': 'Azul claro', 'Blue': 'Azul',
  'Black Eye': 'Ojo negro', 'Pink Eye': 'Ojo rosa', 'Sea Green Eye': 'Ojo verde mar', 'Silver Eye': 'Ojo plateado',
  'Black Fringe': 'Flecos negros', 'Blue Fringe': 'Flecos azules', 'Multicolour Fringe': 'Flecos multicolor', 'Rainbow Fringe': 'Flecos arcoíris',
  'Silver Fringe': 'Flecos plateados', 'Blue Boho Fringe': 'Flecos azul boho',
  'Black': 'Negro', 'Pink': 'Rosa', 'Sea Green': 'Verde mar', 'Silver': 'Plateado', 'Multicolour': 'Multicolor', 'Rainbow': 'Arcoíris', 'Blue Boho': 'Azul boho',
  'None': 'Ninguno',

  // design yours
  'Made to order · By hand': 'Hecha por encargo · A mano', 'Design': 'Diseña', 'yours': 'la tuya', 'Preview': 'Vista previa',
  'Denim': 'Vaquero', 'Back': 'Espalda', 'Sleeves': 'Mangas', 'Your jacket': 'Tu chaqueta',
  'An eye appliqué or a full back fringe: one per jacket.': 'Un ojo aplicado o flecos en toda la espalda: uno por chaqueta.',
  'The full back fringe already runs down the sleeves. Choose an eye or no back to add a sleeve fringe.':
    'Los flecos de la espalda ya bajan por las mangas. Elige un ojo o ninguna espalda para añadir flecos en las mangas.',
  'Your jacket is ready to order': 'Tu chaqueta está lista para pedir',
  'Online payment isn\'t connected yet. Send this design to the studio and they will confirm the price, size and delivery before work starts.':
    'El pago online aún no está conectado. Envía este diseño al estudio y te confirmarán el precio, la talla y la entrega antes de empezar.',
  'Keep designing': 'Seguir diseñando', 'Price': 'Precio',

  // about (Spanish from RD5 where available)
  'Upcycling label · Since': 'Marca de upcycling · Desde', 'Warsaw atelier': 'Taller de Varsovia', 'Barcelona boutique': 'Boutique de Barcelona',
  'Jackob Buczynski in the atelier': 'Jackob Buczynski en el taller',
  'Jackob Buczynski is a Polish upcycling label, founded in 2017 by the designer of the same name. Every piece starts as a textile that already had a life, and is reworked by hand into clothing and accessories that exist once.':
    'Jackob Buczynski es una marca polaca de upcycling, fundada en 2017 por el diseñador del mismo nombre. Cada pieza nace de un tejido que ya tuvo una vida y se transforma a mano en ropa y accesorios que existen una sola vez.',
  'How it started': 'Cómo empezó',
  "Jackob's grandmother was a seamstress. Before fashion, he was a competitive swimmer. His first piece was a fringed festival jacket, and fringe still runs through the collection today.":
    'La abuela de Jackob era costurera. Antes de la moda, fue nadador de competición. Su primera pieza fue una chaqueta de flecos para un festival, y los flecos siguen presentes en la colección.',
  'How the pieces are made': 'Cómo se hacen las piezas',
  'The design follows the fabric. Embroidery and wear marks stay on show, so no two pieces come out the same. Jackets are made to order in the Warsaw atelier.':
    'El diseño sigue al tejido. Los bordados y las marcas de uso quedan a la vista, así que no hay dos piezas iguales. Las chaquetas se hacen por encargo en el taller de Varsovia.',
  'Recognition': 'Reconocimientos', 'Laureate of': 'Galardonado en',
  'by the Global Fashion Agenda. Shows at fashion weeks, and a mentor in the REFASHIONED project.': 'de Global Fashion Agenda. Desfiles en semanas de la moda y mentor en el proyecto REFASHIONED.',
  'Warsaw and Barcelona': 'Varsovia y Barcelona',
  'The atelier and production are in Warsaw. In June 2026 the label opened a boutique in Gràcia, Barcelona, home of the ReMade Barcelona collection: shirts, blouses, shorts and kimonos made from reclaimed Polish tablecloths and home textiles.':
    'El taller y la producción están en Varsovia. En junio de 2026 la marca abrió una boutique en Gràcia, Barcelona, hogar de la colección ReMade Barcelona: camisas, blusas, pantalones cortos y kimonos hechos con manteles y textiles del hogar polacos recuperados.',
  'Circularity': 'Circularidad', 'Creativity': 'Creatividad', 'Individuality': 'Individualidad', 'Craftsmanship': 'Artesanía', 'Responsible consumption': 'Consumo responsable',
  'What the studio stands for': 'Lo que defiende el estudio',
  'Jackob Buczynski holding up a pair of scissors in his studio, surrounded by piles of clothes and sequinned fabric': 'Jackob Buczynski sostiene unas tijeras en su estudio, rodeado de montones de ropa y tela con lentejuelas',
  'A group of models in patchwork and floral pieces posing together in a white studio': 'Un grupo de modelos con piezas de patchwork y flores posando juntos en un estudio blanco',

  // contact
  'Orders': 'Pedidos', 'Custom jackets': 'Chaquetas a medida', 'Visits': 'Visitas',
  'Questions about an order or a custom jacket: write, call, or visit the atelier or the boutique.': '¿Preguntas sobre un pedido o una chaqueta a medida? Escribe, llama o visita el taller o la boutique.',
  'Write or call': 'Escribe o llama', 'Kolejowa 11/13, 1st floor': 'Kolejowa 11/13, 1.ª planta', '01-217 Warszawa, Poland': '01-217 Varsovia, Polonia',
  'Open in Maps': 'Abrir en Maps', '08012 Barcelona, Spain': '08012 Barcelona, España',
  'Send a': 'Envía un', 'message': 'mensaje', 'Your message opens in your email app, addressed to the studio.': 'Tu mensaje se abre en tu aplicación de correo, dirigido al estudio.',
  'Your name': 'Tu nombre', 'Your email': 'Tu correo', 'Topic': 'Tema', 'An order': 'Un pedido', 'A custom jacket': 'Una chaqueta a medida',
  'Visiting the atelier or boutique': 'Visitar el taller o la boutique', 'Something else': 'Otra cosa', 'Message': 'Mensaje',
  'Write the email': 'Escribir el correo', 'Check your email address.': 'Revisa tu dirección de correo.',

  // breadcrumb trail (every page except home)
  'Custom atelier': 'Atelier personalizado', 'More in Custom atelier': 'Más en Atelier personalizado', 'Bags': 'Bolsos',
  'Seasonal collections': 'Colecciones de temporada', 'No bags in the online atelier yet.': 'Todavía no hay bolsos en el atelier online.',
  'No seasonal collection online yet.': 'Todavía no hay colección de temporada online.', '[Products to be added]': '[Productos por añadir]',
  'See the jackets': 'Ver las chaquetas', 'Phone': 'Teléfono',
  'Home': 'Inicio', 'Breadcrumb': 'Ruta de navegación', 'The Collection': 'La colección',

  // product page
  'Photo': 'Foto', 'Back view': 'Vista trasera', 'View this jacket →': 'Ver esta chaqueta →',
  'Every piece starts as denim that already had a life and is reworked by hand in the Warsaw atelier. The design follows the fabric, so this exact jacket exists once: it is sold as shown.':
    'Cada pieza empieza como un vaquero que ya tuvo una vida y se transforma a mano en el taller de Varsovia. El diseño sigue al tejido, así que esta chaqueta existe una sola vez: se vende tal como se muestra.',
  'Made': 'Hecha', 'Pieces': 'Piezas', '[TBC]': '[Por confirmar]', 'Size guide [TBC]': 'Guía de tallas [Por confirmar]',
  'Online payment isn\'t connected yet, so the order opens in your email app, addressed to the studio. They confirm the price, size and delivery before sending it.':
    'El pago online aún no está conectado, así que el pedido se abre en tu aplicación de correo, dirigido al estudio. Te confirmarán el precio, la talla y la entrega antes del envío.',
  'Shipping': 'Envío', 'Shipped with': 'Enviada con',
  'Your jacket travels with SEUR S.A. (Central Services). To keep the delivery\'s footprint low, choose a SEUR Pickup point or locker instead of a home delivery.':
    'Tu chaqueta viaja con SEUR S.A. (Central Services). Para que la entrega deje menos huella, elige un punto Pickup o una taquilla de SEUR en lugar de la entrega a domicilio.',
  'lower climate impact for each parcel delivered to a locker, according to SEUR': 'menos impacto climático por cada paquete entregado en una taquilla, según SEUR',
  '5,000+': '5000+', 'SEUR Pickup points in convenience stores and lockers': 'puntos Pickup de SEUR en tiendas de conveniencia y taquillas',
  'the year SEUR aims to reach net zero emissions': 'el año en que SEUR quiere llegar a cero emisiones netas',
  'Delivery time': 'Plazo de entrega', 'Shipping cost': 'Gastos de envío', 'Packaging': 'Embalaje',
  'Figures as published by SEUR:': 'Cifras publicadas por SEUR:', ', checked 30 Nov 2026.': ', consultado el 30 nov 2026.',
  'More one-of-ones': 'Más piezas únicas', 'Other jackets': 'Otras chaquetas',
};

// page titles and descriptions
const META = {
  'Jackob Buczynski · Hand-embellished denim jackets': ['Jackob Buczynski · Chaquetas vaqueras decoradas a mano',
    'Chaquetas vaqueras únicas de Jackob Buczynski, transformadas a mano en Varsovia a partir de tejidos que ya tuvieron una vida. Sigue una chaqueta a través de la historia, elige un diseño y visita la boutique de Gràcia.'],
  'Custom atelier · Jackob Buczynski': ['Atelier personalizado · Jackob Buczynski',
    'Chaquetas vaqueras de Jackob Buczynski: ojos aplicados, flecos en toda la espalda y flecos en las mangas sobre vaquero gris, azul y azul claro, a la venta tal como se muestran.'],
  'Design yours · Jackob Buczynski': ['Diseña la tuya · Jackob Buczynski',
    'Diseña tu propia chaqueta vaquera Jackob Buczynski: elige el vaquero, un ojo aplicado o flecos en toda la espalda, y flecos en las mangas. Hecha a mano por encargo.'],
  'About · Jackob Buczynski': ['Nosotros · Jackob Buczynski',
    'Jackob Buczynski es una marca polaca de upcycling fundada en 2017: ropa única transformada a mano a partir de tejidos que ya tuvieron una vida. Taller en Varsovia, boutique en Gràcia, Barcelona.'],
  'Jacket · Jackob Buczynski': ['Chaqueta · Jackob Buczynski',
    'Una chaqueta vaquera única de Jackob Buczynski, transformada a mano en el taller de Varsovia y vendida tal como se muestra.'],
  'Contact · Jackob Buczynski': ['Contacto · Jackob Buczynski',
    'Contacta con Jackob Buczynski: correo, teléfono, el taller de Varsovia y la boutique de Gràcia en Barcelona, con horarios.'],
};

const LOW = Object.fromEntries(Object.entries(ES).map(([k, v]) => [k.toLowerCase(), v]));
const DENIM_M = { grey: 'gris', blue: 'azul', 'light blue': 'azul claro' }; // vaquero (m.)
const FRINGE = { black: ['negros', 'negras'], silver: ['plateados', 'plateadas'], rainbow: ['arcoíris', 'arcoíris'], 'blue boho': ['azul boho', 'azul boho'] };
const LABEL = { Denim: 'Vaquero', Back: 'Espalda', Sleeves: 'Mangas', Size: 'Talla', Price: 'Precio', Jacket: 'Chaqueta', Design: 'Diseño' };
const adj = (c, k) => (FRINGE[c.toLowerCase()] || [c, c])[k];

// Whole-string patterns, tried before splitting on " · " and " + ".
const WHOLE = [
  [/^Your jacket, back view: (.+)$/, (m) => `Tu chaqueta, vista trasera: ${m[1].split(', ').map(tr).join(', ')}`],
  [/^Jacket order: (.+)$/, (m) => `Pedido de chaqueta: ${tr(m[1])}`],
  [/^Design link: (.+)$/, (m) => `Enlace del diseño: ${m[1]}`],
  [/^(Denim|Back|Sleeves|Size|Price|Jacket|Design): (.+)$/, (m) => `${LABEL[m[1]]}: ${tr(m[2])}`],
  [/^Order (.+)$/, (m) => `Pedir ${tr(m[1])}`],
  [/^Add (.+) to write the email\.$/, (m) => `Añade ${m[1]} para escribir el correo.`],
  [/^(grey|blue|light blue) denim jacket, back view: (.+) \((.+)\)$/i,
    (m) => `Chaqueta vaquera ${DENIM_M[m[1].toLowerCase()]}, vista trasera: ${tr(m[2])} (${tr(m[3])})`],
];
// Phrase patterns, used on each part after splitting.
const PART = [
  [/^(grey|blue|light blue) denim$/i, (m) => `Vaquero ${DENIM_M[m[1].toLowerCase()]}`],
  [/^(.+), (.+) sleeves$/i, (m) => `${tr(m[1])}, mangas ${adj(m[2], 1)}`],
  [/^(.+) sleeve fringe$/i, (m) => `Flecos de manga ${adj(m[1], 0)}`],
  [/^(.+) sleeves$/i, (m) => `mangas ${adj(m[1], 1)}`],
  [/^(.+) \(full back\)$/i, (m) => `${tr(m[1])} (toda la espalda)`],
  [/^(.+) full back$/i, (m) => `${tr(m[1])} en toda la espalda`],
];

function tr(s) {
  if (ES[s] !== undefined) return ES[s];
  const low = LOW[s.toLowerCase()];
  if (low !== undefined) return s === s.toLowerCase() ? low.toLowerCase() : low;
  for (const [re, fn] of WHOLE) { const m = s.match(re); if (m) return keepCase(s, fn(m)); }
  if (s.includes(' · ')) return s.split(' · ').map(tr).join(' · ');
  if (s.includes(' + ')) return s.split(' + ').map(tr).join(' + ');
  for (const [re, fn] of PART) { const m = s.match(re); if (m) return keepCase(s, fn(m)); }
  return s;
}
// all-lowercase English (used in some alt texts) stays lowercase in Spanish
const keepCase = (src, out) => (src === src.toLowerCase() ? out.toLowerCase() : out);

export const t = (s) => (lang === 'es' && s ? tr(s) : s);

/* ---------- Apply to the page ---------- */
const ATTRS = ['aria-label', 'alt', 'title', 'placeholder'];
function translateText(node) {
  const raw = node.nodeValue;
  const core = raw.trim();
  if (!core || (!/[A-Za-z]/.test(core) && ES[core] === undefined)) return;
  const out = tr(core);
  if (out !== core) node.nodeValue = raw.replace(core, out);
}
function translateEl(el) {
  ATTRS.forEach((a) => {
    const v = el.getAttribute && el.getAttribute(a);
    if (v) { const out = tr(v); if (out !== v) el.setAttribute(a, out); }
  });
}
function walk(root) {
  if (root.nodeType === 3) { translateText(root); return; }
  if (root.nodeType !== 1 || root.closest('script, style')) return;
  root.querySelectorAll('[data-es]').forEach((el) => { el.innerHTML = el.dataset.es; el.removeAttribute('data-es'); });
  if (root.matches('[data-es]')) { root.innerHTML = root.dataset.es; root.removeAttribute('data-es'); }
  translateEl(root);
  root.querySelectorAll('*').forEach(translateEl);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement && n.parentElement.closest('script, style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  let n;
  while ((n = w.nextNode())) translateText(n);
}

/* ---------- The switch ---------- */
function buildSwitch() {
  const box = document.querySelector('[data-lang-switch]');
  if (!box) return;
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', lang === 'es' ? 'Idioma' : 'Language');
  box.innerHTML = ['en', 'es'].map((l) => `<button type="button" lang="${l}" data-lang="${l}" aria-pressed="${l === lang}" aria-label="${l === 'en' ? 'English' : 'Español'}">${l.toUpperCase()}</button>`).join('<span aria-hidden="true">/</span>');
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lang]');
    if (!b || b.dataset.lang === lang) return;
    try { localStorage.setItem(KEY, b.dataset.lang); } catch { /* private mode: the URL carries it */ }
    const u = new URL(location.href);
    u.searchParams.delete('lang');
    if (b.dataset.lang === 'es') u.searchParams.set('lang', 'es');
    location.replace(u);
  });
}

function start() {
  buildSwitch();
  if (lang === 'es') {
    document.documentElement.lang = 'es';
    const m = META[document.title];
    if (m) {
      document.title = m[0];
      const d = document.querySelector('meta[name="description"]');
      if (d) d.content = m[1];
      const og = document.querySelector('meta[property="og:title"]');
      if (og) og.content = m[0];
    }
    walk(document.body);
    // text the scripts write later (designer summary, order window, live card) is translated as it appears
    new MutationObserver((list) => {
      list.forEach((mu) => {
        if (mu.type === 'characterData') translateText(mu.target);
        else if (mu.type === 'attributes') translateEl(mu.target);
        else mu.addedNodes.forEach(walk);
      });
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  document.documentElement.classList.remove('i18n-wait');
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();

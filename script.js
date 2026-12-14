const currency = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });
const DISCOUNT_MINIMUM_DESSERTS = 4;

const products = [
  { id: 'marquesa-chocolate', name: 'Marquesa de Chocolate', description: 'Postre 100% venezolano.', image: 'marquesa-chocolate.jpeg', price: 6000, discountEligible: true },
  { id: 'marquesa-dulce-leche', name: 'Marquesa de Dulce de Leche', description: 'Dulce de leche, galletitas y muchísimo amor.', image: 'marquesa-dulce-leche.jpeg', price: 5500, discountEligible: true },
  { id: 'marquesa-limon', name: 'Marquesa de Pie de Limón', description: 'Fresca, cítrica y suave.', image: 'marquesa-limon.jpeg', price: 4500, discountEligible: true },
  { id: 'marquesa-cookies', name: 'Marquesa Cookies & Cream', description: 'Crema suave con trocitos de cookie.', image: 'marquesa-cookies-cream.jpeg', price: 5500, discountEligible: true },
  { id: 'chocotorta', name: 'Chocotorta', description: 'El clásico que nunca falla.', image: 'chocotorta.jpeg', price: 5000, discountEligible: true },
  { id: 'tiramisu', name: 'Tiramisú', description: 'Cremoso, suave y con cacao intenso.', image: 'tiramisu.jpeg', price: 4500, discountEligible: true },
  { id: 'cheesecake-frutos-rojos', name: 'Cheesecake de Frutos Rojos', description: 'Cremoso con una capa frutal irresistible.', image: 'cheesecake-frutos-rojos.jpeg', price: 7000, discountEligible: true },
  { id: 'cadbury', name: 'Cadbury', description: 'Cremoso con brownie para disfrutar bien frío.', image: 'cadbury.png', price: 7000, discountEligible: true },
  { id: 'choco-pepito', name: 'Choco Pepito', description: 'Chocolate y pepitos en cada cucharada.', image: 'choco-pepito.jpeg', price: 6000, discountEligible: true },
  { id: 'choco-kinder', name: 'Choco Kinder', description: 'Chocolate cremoso para los más golosos.', image: 'choco-kinder.jpeg', price: 7000, discountEligible: true },
  { id: 'cheesecake-oreo', name: 'Cheesecake de Oreo', description: 'Base y topping de Oreo, con crema suave.', image: 'cheesecake-oreo.jpeg', price: 7000, discountEligible: true }
];

const miniDonitas = [
  { id: 'mini-donitas-choco', name: 'Mini Donitas con Chocolate', description: 'Elegí media docena o docena. No participa del 5% OFF.', image: 'mini-donitas-choco.jpeg', options: [{ label: 'Media docena', price: 2700 }, { label: 'Docena', price: 4000 }], discountEligible: false },
  { id: 'mini-donitas-dulce-leche', name: 'Mini Donitas con Dulce de Leche', description: 'Elegí media docena o docena. No participa del 5% OFF.', image: 'mini-donitas-dulce.png', options: [{ label: 'Media docena', price: 2900 }, { label: 'Docena', price: 4200 }], discountEligible: false },
  { id: 'mini-donitas-limon', name: 'Mini Donitas con Glaseado de Limón', description: 'Elegí media docena o docena. No participa del 5% OFF.', image: 'mini-donitas-limon.png', options: [{ label: 'Media docena', price: 2600 }, { label: 'Docena', price: 3700 }], discountEligible: false }
];

const tequenoPromos = [
  { id: 'tequenos-media-sin-gaseosa', label: 'Media Docena · 6 Tequeños + Salsa de Ajo', price: 7000, soda: false },
  { id: 'tequenos-media-con-gaseosa', label: 'Media Docena · 6 Tequeños + Salsa de Ajo + 1 Lata', price: 9000, soda: true },
  { id: 'tequenos-docena-sin-gaseosa', label: 'Docena · 12 Tequeños + Salsa de Ajo', price: 12500, soda: false },
  { id: 'tequenos-docena-con-gaseosa', label: 'Docena · 12 Tequeños + Salsa de Ajo + 1 Lata', price: 14000, soda: true },
  {
    id: 'tequenos-marquesa',
    type: 'marquesa',
    label: 'Tequeños + Gaseosa + Marquesa',
    prices: {
      media: { 'dulce-leche': 13500, cookies: 13500, limon: 12000, chocolate: 13500 },
      docena: { 'dulce-leche': 16500, cookies: 16500, limon: 15500, chocolate: 17000 }
    },
    flavors: [
      { value: 'dulce-leche', label: 'Dulce de Leche', name: 'Marquesa de Dulce de Leche' },
      { value: 'cookies', label: 'Cookies & Cream', name: 'Marquesa Cookies & Cream' },
      { value: 'limon', label: 'Pie de Limón', name: 'Marquesa de Pie de Limón' },
      { value: 'chocolate', label: 'Chocolate', name: 'Marquesa de Chocolate' }
    ]
  },
  { id: 'mini-tequenos-24-salsas', label: '24 Mini Tequeños + 2 Salsas de Ajo', price: 13500, soda: false },
  {
    id: 'mini-tequenos-marquesa',
    type: 'marquesa-mini',
    label: '24 Mini Tequeños + 2 Salsas de Ajo + Marquesa',
    flavors: [
      { value: 'dulce-leche', label: 'Dulce de Leche', name: 'Marquesa de Dulce de Leche', price: 18000 },
      { value: 'cookies', label: 'Cookies & Cream', name: 'Marquesa Cookies & Cream', price: 18000 },
      { value: 'limon', label: 'Pie de Limón', name: 'Marquesa de Pie de Limón', price: 17000 },
      { value: 'chocolate', label: 'Chocolate', name: 'Marquesa de Chocolate', price: 18500 }
    ]
  }
];

const liquors750 = [
  { id: 'baileys-750', name: 'Baileys Artesanal', description: 'Botella grande de 750 ml.', image: 'baileys-750.png', options: [{ label: '1 botella · 750 ml', price: 14000 }, { label: '2 botellas · 750 ml c/u', price: 26000 }] },
  { id: 'ponche-crema-750', name: 'Ponche Crema', description: 'Tradicional venezolano, ideal para disfrutar bien frío.', image: 'ponche-crema-750.png', options: [{ label: '1 botella · 750 ml', price: 12000 }, { label: '2 botellas · 750 ml c/u', price: 22000 }] },
  { id: 'miche-durazno-750', name: 'Miche Andino de Durazno', description: 'Licor artesanal sabor durazno.', image: 'miche-durazno-750.png', options: [{ label: '1 botella · 750 ml', price: 13000 }, { label: '2 botellas · 750 ml c/u', price: 25000 }] },
  { id: 'miche-frutilla-750', name: 'Miche Andino de Frutilla', description: 'Licor artesanal sabor frutilla.', image: 'miche-frutilla-750.png', options: [{ label: '1 botella · 750 ml', price: 14000 }, { label: '2 botellas · 750 ml c/u', price: 26000 }] }
];
const liquors350 = [
  { id: 'baileys-350', name: 'Baileys Artesanal', description: 'Presentación chica de 350 ml.', image: 'baileys-350.png', options: [{ label: '1 botella · 350 ml', price: 7000 }, { label: '2 botellas · 350 ml c/u', price: 13000 }] },
  { id: 'ponche-crema-350', name: 'Ponche Crema', description: 'Tradicional venezolano en botella de 350 ml.', image: 'ponche-chico-2026.png', options: [{ label: '1 botella · 350 ml', price: 7000 }, { label: '2 botellas · 350 ml c/u', price: 13000 }] },
  { id: 'miche-durazno-350', name: 'Miche Andino de Durazno', description: 'Licor artesanal sabor durazno, 350 ml.', image: 'miche-durazno-350.png', options: [{ label: '1 botella · 350 ml', price: 6000 }, { label: '2 botellas · 350 ml c/u', price: 11000 }] },
  { id: 'miche-frutilla-350', name: 'Miche Andino de Frutilla', description: 'Licor artesanal sabor frutilla, 350 ml.', image: 'miche-frutilla-350.png', options: [{ label: '1 botella · 350 ml', price: 7000 }, { label: '2 botellas · 350 ml c/u', price: 13000 }] }
];
const liquors = [...liquors750, ...liquors350];

const state = { cart: [] };
const productsEl = document.querySelector('#products');
const brownieChoicesEl = document.querySelector('#brownieChoices');
const brownieCountEl = document.querySelector('#brownieCount');
const brownieTotalEl = document.querySelector('#brownieTotal');
const addBrowniesButton = document.querySelector('#addBrownies');
const addBrowniePromoButton = document.querySelector('#addBrowniePromo');
const miniDonitasEl = document.querySelector('#miniDonitasProducts');
const tequenoPromosEl = document.querySelector('#tequenoPromos');
const liquors750El = document.querySelector('#liquorProducts750');
const liquors350El = document.querySelector('#liquorProducts350');
const cartEl = document.querySelector('#cart');
const overlay = document.querySelector('#overlay');

function formatPrice(price) { return currency.format(price); }
function optionMarkup(product) {
  if (!product.options) return `<span class="price">${formatPrice(product.price)}</span>`;
  return `<label class="variant-label">Presentación<select data-option="${product.id}">${product.options.map((option, index) => `<option value="${index}">${option.label} · ${formatPrice(option.price)}</option>`).join('')}</select></label>`;
}
function productCard(product, isLiquor = false) {
  return `<article class="product ${isLiquor ? 'liquor-product' : ''}" data-product="${product.id}">
    <div class="product-art"><img src="${product.image}" alt="${product.name}" loading="lazy" /></div>
    <h3>${product.name}</h3><p>${product.description}</p>
    <div class="product-footer">${optionMarkup(product)}
    <button class="add" data-add="${product.id}" data-liquor="${isLiquor}" aria-label="Agregar ${product.name}">+</button></div>
  </article>`;
}
function renderProducts() { productsEl.innerHTML = products.map(product => productCard(product)).join(''); }
const brownieToppings = [
  { value: 'cubanito', label: 'Cubanito', price: 3500 },
  { value: 'rocklets', label: 'Rocklets', price: 3500 },
  { value: 'oreo', label: 'Oreo', price: 3500 },
  { value: 'kinder', label: 'Kinder', price: 4000 },
  { value: 'chips', label: 'Chips de chocolate', price: 3500 }
];
function renderBrownieChoices() {
  const count = Number(brownieCountEl.value);
  brownieChoicesEl.innerHTML = Array.from({ length: count }, (_, index) => `
    <article class="brownie-choice">
      <h3>Brownie ${index + 1}</h3>
      <label class="variant-label">Salsa
        <select data-brownie-sauce="${index}" aria-label="Salsa del brownie ${index + 1}"><option>Chocolate</option><option>Dulce de leche</option></select>
      </label>
      <label class="variant-label">Topping
        <select data-brownie-topping="${index}" aria-label="Topping del brownie ${index + 1}"><option value="" selected disabled>Elegí un topping</option>${brownieToppings.map(topping => `<option value="${topping.value}">${topping.label}</option>`).join('')}</select>
      </label>
    </article>`).join('');
  updateBrownieTotal();
}
function updateBrownieTotal() {
  const selections = Array.from(brownieChoicesEl.querySelectorAll('[data-brownie-topping]'));
  const total = selections.reduce((sum, select) => sum + (brownieToppings.find(topping => topping.value === select.value)?.price || 0), 0);
  const complete = selections.length > 0 && selections.every(select => select.value);
  brownieTotalEl.textContent = complete ? formatPrice(total) : 'Elegí un topping para cada brownie';
  addBrowniesButton.disabled = !complete;
  addBrowniesButton.textContent = complete ? `Agregar ${selections.length} ${selections.length === 1 ? 'brownie' : 'brownies'} · ${formatPrice(total)}` : 'Agregar brownies';
}
function addBrowniesToCart() {
  const choices = Array.from(brownieChoicesEl.querySelectorAll('.brownie-choice'));
  choices.forEach((choice, index) => {
    const sauce = choice.querySelector(`[data-brownie-sauce="${index}"]`).value;
    const toppingValue = choice.querySelector(`[data-brownie-topping="${index}"]`).value;
    const topping = brownieToppings.find(item => item.value === toppingValue);
    const key = `brownie-${sauce.toLowerCase().replaceAll(' ', '-')}-${topping.value}`;
    const name = `Brownie · Salsa de ${sauce} · Topping ${topping.label}`;
    const existing = state.cart.find(item => item.key === key);
    if (existing) existing.qty += 1;
    else state.cart.push({ key, name, price: topping.price, qty: 1, discountEligible: true });
  });
  renderCart();
  openCart();
}
function addBrowniePromoToCart() {
  const key = 'brownie-promo-caja-5';
  const existing = state.cart.find(item => item.key === key);
  if (existing) existing.qty += 1;
  else state.cart.push({ key, name: 'Promo de Brownies · Caja con 5 (uno de cada topping)', price: 15000, qty: 1, discountEligible: false });
  renderCart();
  openCart();
}
function renderMiniDonitas() { miniDonitasEl.innerHTML = miniDonitas.map(product => productCard(product)).join(''); }
function renderTequenoPromos() {
  tequenoPromosEl.innerHTML = tequenoPromos.filter(product => !product.id.startsWith('mini-') || product.type === 'marquesa-mini').map(product => product.type === 'marquesa' ? `
    <article class="tequeno-marquesa-promo" data-tequeno-promo="${product.id}">
      <img src="promo-tequenos-marquesa-new.jpg" alt="Promo de tequeños con gaseosa y marquesa" loading="lazy" />
      <div class="tequeno-marquesa-content">
        <p class="eyebrow">PROMO CON MARQUESA</p>
        <h3>Tequeños + Gaseosa + Marquesa</h3>
        <p>Elegí Media Docena o Docena, el sabor de la gaseosa y tu marquesa favorita.</p>
        <div class="tequeno-marquesa-controls">
          <label class="variant-label">Cantidad de Tequeños<select data-tequeno-size="${product.id}"><option value="media">Media Docena</option><option value="docena">Docena</option></select></label>
          <label class="variant-label">Gaseosa<select data-tequeno-flavor="${product.id}"><option>Pepsi</option><option>7Up</option></select></label>
          <label class="variant-label">Marquesa<select data-tequeno-marquesa="${product.id}">${product.flavors.map(flavor => `<option value="${flavor.value}">${flavor.label}</option>`).join('')}</select></label>
          <strong class="price" data-tequeno-price="${product.id}">${formatPrice(product.prices.media['dulce-leche'])}</strong>
          <button class="button button-primary" type="button" data-add-tequeno="${product.id}">Agregar Promo</button>
        </div>
      </div>
    </article>` : product.type === 'marquesa-mini' ? `
    <article class="tequeno-marquesa-promo tequeno-mini-marquesa-promo" data-tequeno-promo="${product.id}">
      <img src="promo-mini-tequenos-marquesa-new.jpg" alt="Promo de 24 mini tequeños con dos salsas y marquesa" loading="lazy" />
      <div class="tequeno-marquesa-content">
        <p class="eyebrow">COMBO ESPECIAL</p>
        <h3>24 Mini Tequeños + 2 Salsas + Marquesa</h3>
        <p>Sin gaseosa. Elegí el sabor de la marquesa.</p>
        <div class="tequeno-marquesa-controls tequeno-mini-marquesa-controls">
          <label class="variant-label">Marquesa<select data-tequeno-marquesa="${product.id}">${product.flavors.map(flavor => `<option value="${flavor.value}">${flavor.label}</option>`).join('')}</select></label>
          <strong class="price" data-tequeno-price="${product.id}">${formatPrice(product.flavors[0].price)}</strong>
          <button class="button button-primary" type="button" data-add-tequeno="${product.id}">Agregar Promo</button>
        </div>
      </div>
    </article>` : `
    <article class="tequeno-promo" data-tequeno-promo="${product.id}">
      <div><p class="eyebrow">${product.label.startsWith('Media') ? 'MEDIA DOCENA' : 'DOCENA'}</p><h3>${product.label}</h3></div>
      <div class="tequeno-promo-action">
        ${product.soda ? `<label class="variant-label">Gaseosa Incluida<select data-tequeno-flavor="${product.id}"><option>Pepsi</option><option>7Up</option></select></label>` : ''}
        <label class="variant-label">Latas Extra<select data-tequeno-extras="${product.id}">${Array.from({ length: 5 }, (_, count) => `<option value="${count}">${count} · +${formatPrice(count * 2000)}</option>`).join('')}</select></label>
        <strong class="price" data-tequeno-price="${product.id}">${formatPrice(product.price)}</strong>
        <button class="add" type="button" data-add-tequeno="${product.id}" aria-label="Agregar ${product.label} al carrito">+</button>
      </div>
      <div class="extra-flavors" data-extra-flavors="${product.id}"></div>
    </article>`).join('');
  tequenoPromosEl.querySelectorAll('[data-tequeno-promo]').forEach(updateTequenoPromoRow);
}
function updateTequenoPromoRow(row) {
  const id = row.dataset.tequenoPromo;
  const product = tequenoPromos.find(item => item.id === id);
  if (product.type === 'marquesa' || product.type === 'marquesa-mini') {
    const size = product.type === 'marquesa' ? row.querySelector(`[data-tequeno-size="${id}"]`).value : null;
    const flavor = row.querySelector(`[data-tequeno-marquesa="${id}"]`).value;
    const selectedFlavor = product.flavors.find(item => item.value === flavor);
    const price = product.type === 'marquesa' ? product.prices[size][flavor] : selectedFlavor.price;
    row.querySelector(`[data-tequeno-price="${id}"]`).textContent = formatPrice(price);
    return;
  }
  const extras = Number(row.querySelector(`[data-tequeno-extras="${id}"]`).value || 0);
  row.querySelector(`[data-tequeno-price="${id}"]`).textContent = formatPrice(product.price + extras * 2000);
  row.querySelector(`[data-extra-flavors="${id}"]`).innerHTML = Array.from({ length: extras }, (_, index) => `<label class="variant-label">Gaseosa extra ${index + 1}<select data-extra-flavor="${id}"><option>Pepsi</option><option>7Up</option></select></label>`).join('');
}
function renderLiquors() {
  liquors750El.innerHTML = liquors750.map(product => productCard(product, true)).join('');
  liquors350El.innerHTML = liquors350.map(product => productCard(product, true)).join('');
}

function itemCount() { return state.cart.reduce((total, item) => total + item.qty, 0); }
function subtotal() { return state.cart.reduce((total, item) => total + (item.price * item.qty), 0); }
function eligibleCount() { return state.cart.filter(item => item.discountEligible).reduce((total, item) => total + item.qty, 0); }
function eligibleSubtotal() { return state.cart.filter(item => item.discountEligible).reduce((total, item) => total + (item.price * item.qty), 0); }
function discount() { return eligibleCount() >= DISCOUNT_MINIMUM_DESSERTS ? eligibleSubtotal() * 0.05 : 0; }

function renderCart() {
  const items = document.querySelector('#cartItems');
  const summary = document.querySelector('#cartSummary');
  const form = document.querySelector('#checkoutForm');
  document.querySelector('#cartCount').textContent = itemCount();
  if (!state.cart.length) {
    items.innerHTML = '<p class="empty">Tu carrito todavía está vacío. Elegí algo rico para empezar.</p>';
    summary.innerHTML = '';
    form.classList.add('empty');
    return;
  }
  form.classList.remove('empty');
  items.innerHTML = state.cart.map(item => `<div class="cart-item"><div><strong>${item.name}</strong><span class="line-price">${formatPrice(item.price)} c/u</span><div class="quantity"><button data-change="${item.key}" data-delta="-1" aria-label="Quitar uno">−</button><span>${item.qty}</span><button data-change="${item.key}" data-delta="1" aria-label="Agregar uno">+</button></div></div><div><strong>${formatPrice(item.price * item.qty)}</strong><button class="remove" data-remove="${item.key}">Quitar</button></div></div>`).join('');
  const reduction = discount();
  const missing = Math.max(0, DISCOUNT_MINIMUM_DESSERTS - eligibleCount());
  const eligibility = eligibleCount() >= DISCOUNT_MINIMUM_DESSERTS
    ? '<p class="discount"><strong>¡5% OFF aplicado!</strong> Las donitas y los licores no participan.</p>'
    : `<p class="discount">Sumá ${missing} postre${missing === 1 ? '' : 's'} más para recibir 5% OFF. Las donitas y los licores no participan.</p>`;
  summary.innerHTML = `<div class="summary-row"><span>Subtotal</span><strong>${formatPrice(subtotal())}</strong></div>${reduction ? `<div class="summary-row"><span>Descuento 5%</span><strong>−${formatPrice(reduction)}</strong></div>` : ''}<div class="summary-row total"><span>Total</span><span>${formatPrice(subtotal() - reduction)}</span></div>${eligibility}`;
}

function addProduct(id, isLiquor, button) {
  const collection = isLiquor ? liquors : [...products, ...miniDonitas];
  const product = collection.find(item => item.id === id);
  const card = button.closest('.product');
  const selectedIndex = Number(card.querySelector(`[data-option="${id}"]`)?.value || 0);
  const selected = product.options ? product.options[selectedIndex] : { label: '', price: product.price };
  const key = `${product.id}-${selectedIndex}`;
  const name = selected.label ? `${product.name} · ${selected.label}` : product.name;
  const item = state.cart.find(cartItem => cartItem.key === key);
  if (item) item.qty += 1;
  else state.cart.push({ key, name, price: selected.price, qty: 1, discountEligible: Boolean(product.discountEligible) });
  renderCart(); openCart();
}
function addTequenoPromo(id, button) {
  const product = tequenoPromos.find(item => item.id === id);
  if (!product) return;
  const row = button.closest('[data-tequeno-promo]');
  if (product.type === 'marquesa' || product.type === 'marquesa-mini') {
    const size = product.type === 'marquesa' ? row.querySelector(`[data-tequeno-size="${id}"]`).value : null;
    const soda = product.type === 'marquesa' ? row.querySelector(`[data-tequeno-flavor="${id}"]`).value : null;
    const flavor = product.flavors.find(item => item.value === row.querySelector(`[data-tequeno-marquesa="${id}"]`).value);
    const name = product.type === 'marquesa-mini'
      ? `${product.label} · ${flavor.name}`
      : `${size === 'media' ? 'Media Docena · 6 Tequeños' : 'Docena · 12 Tequeños'} + Gaseosa ${soda} + ${flavor.name}`;
    const price = product.type === 'marquesa-mini' ? flavor.price : product.prices[size][flavor.value];
    const key = product.type === 'marquesa-mini' ? `${id}-${flavor.value}` : `${id}-${size}-${soda.toLowerCase()}-${flavor.value}`;
    const existing = state.cart.find(item => item.key === key);
    if (existing) existing.qty += 1;
    else state.cart.push({ key, name, price, qty: 1, discountEligible: false });
    renderCart(); openCart();
    return;
  }
  const includedFlavor = row?.querySelector(`[data-tequeno-flavor="${id}"]`)?.value;
  const extraFlavors = row ? Array.from(row.querySelectorAll(`[data-extra-flavor="${id}"]`), select => select.value) : [];
  const drinks = [...(includedFlavor ? [includedFlavor] : []), ...extraFlavors];
  const drinkText = drinks.length ? ` · Gaseosas: ${drinks.join(' + ')}` : '';
  const name = `${product.label}${drinkText}`;
  const price = product.price + extraFlavors.length * 2000;
  const key = `${id}${drinks.length ? `-${drinks.join('-').toLowerCase()}` : ''}`;
  const existing = state.cart.find(item => item.key === key);
  if (existing) existing.qty += 1;
  else state.cart.push({ key, name, price, qty: 1, discountEligible: false });
  renderCart(); openCart();
}
function openCart() { cartEl.classList.add('open'); overlay.classList.add('show'); cartEl.setAttribute('aria-hidden', 'false'); }
function closeCart() { cartEl.classList.remove('open'); overlay.classList.remove('show'); cartEl.setAttribute('aria-hidden', 'true'); }

function bindCatalog(catalog) {
  catalog.addEventListener('click', event => {
    const button = event.target.closest('[data-add]');
    if (button) addProduct(button.dataset.add, button.dataset.liquor === 'true', button);
  });
}
bindCatalog(productsEl);
bindCatalog(miniDonitasEl);
bindCatalog(liquors750El);
bindCatalog(liquors350El);
document.querySelector('#tequenos').addEventListener('click', event => {
  const button = event.target.closest('[data-add-tequeno]');
  if (button) addTequenoPromo(button.dataset.addTequeno, button);
});
brownieCountEl.addEventListener('change', renderBrownieChoices);
brownieChoicesEl.addEventListener('change', updateBrownieTotal);
addBrowniesButton.addEventListener('click', addBrowniesToCart);
addBrowniePromoButton.addEventListener('click', addBrowniePromoToCart);
tequenoPromosEl.addEventListener('change', event => {
  if (event.target.matches('[data-tequeno-extras], [data-tequeno-size], [data-tequeno-marquesa]')) updateTequenoPromoRow(event.target.closest('[data-tequeno-promo]'));
});
document.querySelector('#cartToggle').addEventListener('click', openCart);
document.querySelector('#closeCart').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.querySelector('#cartItems').addEventListener('click', event => {
  const key = event.target.dataset.change || event.target.dataset.remove;
  if (!key) return;
  const item = state.cart.find(product => product.key === key);
  if (event.target.dataset.remove) state.cart = state.cart.filter(product => product.key !== key);
  else { item.qty += Number(event.target.dataset.delta); if (item.qty === 0) state.cart = state.cart.filter(product => product.key !== key); }
  renderCart();
});

const ageGate = document.querySelector('#ageGate');
document.querySelector('#openAgeGate').addEventListener('click', () => { ageGate.classList.add('open'); ageGate.setAttribute('aria-hidden', 'false'); });
document.querySelector('#confirmAge').addEventListener('click', () => { ageGate.classList.remove('open'); ageGate.setAttribute('aria-hidden', 'true'); document.querySelector('#liquor750Group').hidden = false; document.querySelector('#liquor350Group').hidden = false; renderLiquors(); document.querySelector('#licores').scrollIntoView({ behavior: 'smooth' }); });
document.querySelector('#declineAge').addEventListener('click', () => { ageGate.classList.remove('open'); ageGate.setAttribute('aria-hidden', 'true'); });

document.querySelector('#checkoutForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const lines = state.cart.map(item => `• ${item.qty} × ${item.name} — ${formatPrice(item.price * item.qty)}`).join('\n');
  const reduction = discount();
  const summary = `Subtotal: ${formatPrice(subtotal())}${reduction ? `\nDescuento 5%: -${formatPrice(reduction)}` : ''}\nTotal: ${formatPrice(subtotal() - reduction)}`;
  const message = `¡Hola, Sweet Spot! 👋 Quiero hacer este pedido:\n\n${lines}\n\n${summary}\n\nNombre: ${form.get('name')}\nDirección: ${form.get('address')}\nIndicaciones: ${form.get('notes') || 'Sin indicaciones adicionales'}\n\n¿Me confirmás disponibilidad y forma de pago? ¡Gracias!`;
  window.open(`https://wa.me/5491160261554?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});

const specialOrderForm = document.querySelector('#specialOrderForm');
const specialDeliveryDate = specialOrderForm.querySelector('[name="deliveryDate"]');
const specialDeliveryTime = specialOrderForm.querySelector('[name="deliveryTime"]');
const localToday = new Date();
specialDeliveryDate.min = [localToday.getFullYear(), String(localToday.getMonth() + 1).padStart(2, '0'), String(localToday.getDate()).padStart(2, '0')].join('-');
function updateSpecialOrderTimeRange() {
  if (!specialDeliveryDate.value) {
    specialDeliveryTime.removeAttribute('min');
    specialDeliveryTime.max = '23:30';
    return;
  }
  const [year, month, day] = specialDeliveryDate.value.split('-').map(Number);
  const weekday = new Date(year, month - 1, day).getDay();
  specialDeliveryTime.min = weekday === 0 || weekday === 6 ? '10:00' : '18:30';
  specialDeliveryTime.max = '23:30';
  if (specialDeliveryTime.value && (specialDeliveryTime.value < specialDeliveryTime.min || specialDeliveryTime.value > specialDeliveryTime.max)) specialDeliveryTime.value = '';
}
specialDeliveryDate.addEventListener('change', updateSpecialOrderTimeRange);
updateSpecialOrderTimeRange();

const specialIncludesLiquor = document.querySelector('#specialIncludesLiquor');
const specialAgeWrap = document.querySelector('#specialAgeConfirmWrap');
const specialAgeCheckbox = specialOrderForm.querySelector('[name="ageConfirmed"]');
specialIncludesLiquor.addEventListener('change', () => {
  const includesLiquor = specialIncludesLiquor.value === 'si';
  specialAgeWrap.hidden = !includesLiquor;
  specialAgeCheckbox.required = includesLiquor;
  if (!includesLiquor) specialAgeCheckbox.checked = false;
});

specialOrderForm.addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const [year, month, day] = form.get('deliveryDate').split('-');
  const deliveryDate = new Date(Number(year), Number(month) - 1, Number(day)).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
  const deliveryTime = form.get('deliveryTime') || 'A coordinar dentro del horario de delivery';
  const message = `¡Hola, Sweet Spot! 👋 Quiero consultar un pedido por encargo:\n\nNombre: ${form.get('name')}\nPedido: ${form.get('items')}\nFecha solicitada: ${deliveryDate}\nHorario preferido: ${deliveryTime}\nDirección: ${form.get('address')}\nIndicaciones: ${form.get('notes') || 'Sin indicaciones adicionales'}\nIncluye licores: ${form.get('includesLiquor') === 'si' ? 'Sí, confirmo que soy mayor de 18 años' : 'No'}\n\n¿Me confirmás disponibilidad y el total? ¡Gracias!`;
  window.open(`https://wa.me/5491160261554?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});

renderProducts();
renderBrownieChoices();
renderMiniDonitas();
renderTequenoPromos();
renderCart();

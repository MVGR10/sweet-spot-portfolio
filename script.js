const currency = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });
const DISCOUNT_MINIMUM_DESSERTS = 4;

const products = [
  { id: 'marquesa-chocolate', name: 'Marquesa de Chocolate', description: 'Postre 100% venezolano.', image: 'products/marquesa-chocolate.jpeg', price: 5500, discountEligible: true },
  { id: 'marquesa-dulce-leche', name: 'Marquesa de Dulce de Leche', description: 'Dulce de leche, galletitas y muchísimo amor.', image: 'products/marquesa-dulce-leche.jpeg', price: 4000, discountEligible: true },
  { id: 'marquesa-limon', name: 'Marquesa de Pie de Limón', description: 'Fresca, cítrica y suave.', image: 'products/marquesa-limon.jpeg', price: 4000, discountEligible: true },
  { id: 'marquesa-cookies', name: 'Marquesa Cookies & Cream', description: 'Crema suave con trocitos de cookie.', image: 'products/marquesa-cookies-cream.jpeg', price: 4000, discountEligible: true },
  { id: 'chocotorta', name: 'Chocotorta', description: 'El clásico que nunca falla.', image: 'products/chocotorta.jpeg', price: 4500, discountEligible: true },
  { id: 'tiramisu', name: 'Tiramisú', description: 'Cremoso, suave y con cacao intenso.', image: 'products/tiramisu.jpeg', price: 4000, discountEligible: true },
  { id: 'cheesecake-frutos-rojos', name: 'Cheesecake de Frutos Rojos', description: 'Cremoso con una capa frutal irresistible.', image: 'products/cheesecake-frutos-rojos.jpeg', price: 6000, discountEligible: true },
  { id: 'choco-pepito', name: 'Choco Pepito', description: 'Chocolate y pepitos en cada cucharada.', image: 'products/choco-pepito.jpeg', price: 6000, discountEligible: true },
  { id: 'choco-kinder', name: 'Choco Kinder', description: 'Chocolate cremoso para los más golosos.', image: 'products/choco-kinder.jpeg', price: 7000, discountEligible: true },
  { id: 'cheesecake-oreo', name: 'Cheesecake de Oreo', description: 'Base y topping de Oreo, con crema suave.', image: 'products/cheesecake-oreo.jpeg', price: 6000, discountEligible: true }
];

const miniDonitas = [
  { id: 'mini-donitas-choco', name: 'Mini Donitas con Chocolate', description: 'Elegí media docena o docena. No participa del 5% OFF.', image: 'products/mini-donitas-choco.jpeg', options: [{ label: 'Media docena', price: 2200 }, { label: 'Docena', price: 3500 }], discountEligible: false },
  { id: 'mini-donitas-dulce-leche', name: 'Mini Donitas con Dulce de Leche', description: 'Elegí media docena o docena. No participa del 5% OFF.', image: 'products/mini-donitas-dulce-leche.jpeg', options: [{ label: 'Media docena', price: 2400 }, { label: 'Docena', price: 3700 }], discountEligible: false },
  { id: 'mini-donitas-limon', name: 'Mini Donitas con Glaseado de Limón', description: 'Elegí media docena o docena. No participa del 5% OFF.', image: 'products/mini-donitas-dulce-leche.jpeg', options: [{ label: 'Media docena', price: 2100 }, { label: 'Docena', price: 3200 }], discountEligible: false }
];

const tequenoCombos = [
  {
    id: 'tequenos-media-docena', name: 'Media Docena de Tequeños',
    description: 'Tequeños con salsa de ajo. Elegí si querés agregar gaseosa.',
    image: 'products/tequenos-media-docena.png',
    options: [
      { label: '6 tequeños con salsa de ajo', price: 8000, includedDrinks: 0 },
      { label: '6 tequeños + 1 lata de 354 ml', price: 10000, includedDrinks: 1 }
    ]
  },
  {
    id: 'tequenos-docena', name: 'Docena de Tequeños',
    description: '12 tequeños con salsa de ajo. Elegí el combo que más te guste.',
    image: 'products/tequenos-docena.png',
    options: [
      { label: '12 tequeños con salsa de ajo', price: 12000, includedDrinks: 0 },
      { label: '12 tequeños + 1 lata de 354 ml', price: 14000, includedDrinks: 1 },
      { label: '12 tequeños + 2 latas de 354 ml', price: 16000, includedDrinks: 2 }
    ]
  },
  {
    id: 'tequenos-dos-docenas', name: 'Promo de 24 Tequeños',
    description: '24 tequeños con salsa de ajo, en combo con gaseosa.',
    image: 'products/tequenos-combos.png',
    options: [
      { label: '24 tequeños + 1 lata de 354 ml', price: 23000, includedDrinks: 1 },
      { label: '24 tequeños + 2 latas de 354 ml', price: 27000, includedDrinks: 2 }
    ]
  }
];
const EXTRA_DRINK_PRICE = 2000;

const liquors750 = [
  { id: 'baileys-750', name: 'Baileys Artesanal', description: 'Botella grande de 750 ml.', image: 'licor-baileys.png', options: [{ label: '1 botella · 750 ml', price: 14000 }, { label: '2 botellas · 750 ml c/u', price: 26000 }] },
  { id: 'ponche-crema-750', name: 'Ponche Crema', description: 'Tradicional venezolano, ideal para disfrutar bien frío.', image: 'licor-ponche-crema.png', options: [{ label: '1 botella · 750 ml', price: 10000 }, { label: '2 botellas · 750 ml c/u', price: 18000 }] },
  { id: 'miche-durazno-750', name: 'Miche Andino de Durazno', description: 'Licor artesanal sabor durazno.', image: 'licor-miche-andino.png', options: [{ label: '1 botella · 750 ml', price: 13000 }, { label: '2 botellas · 750 ml c/u', price: 25000 }] },
  { id: 'miche-frutilla-750', name: 'Miche Andino de Frutilla', description: 'Licor artesanal sabor frutilla.', image: 'licor-miche-andino.png', options: [{ label: '1 botella · 750 ml', price: 14000 }, { label: '2 botellas · 750 ml c/u', price: 26000 }] }
];
const liquors350 = [
  { id: 'baileys-350', name: 'Baileys Artesanal', description: 'Presentación chica de 350 ml.', image: 'licores/baileys-350.png', options: [{ label: '1 botella · 350 ml', price: 7000 }, { label: '2 botellas · 350 ml c/u', price: 13000 }] },
  { id: 'ponche-crema-350', name: 'Ponche Crema', description: 'Tradicional venezolano en botella de 350 ml.', image: 'licores/ponche-350.png', options: [{ label: '1 botella · 350 ml', price: 6000 }, { label: '2 botellas · 350 ml c/u', price: 11000 }] },
  { id: 'miche-durazno-350', name: 'Miche Andino de Durazno', description: 'Licor artesanal sabor durazno, 350 ml.', image: 'licores/miche-350.png', options: [{ label: '1 botella · 350 ml', price: 6000 }, { label: '2 botellas · 350 ml c/u', price: 11000 }] },
  { id: 'miche-frutilla-350', name: 'Miche Andino de Frutilla', description: 'Licor artesanal sabor frutilla, 350 ml.', image: 'licores/miche-350.png', options: [{ label: '1 botella · 350 ml', price: 7000 }, { label: '2 botellas · 350 ml c/u', price: 13000 }] }
];
const liquors = [...liquors750, ...liquors350];

const state = { cart: [] };
const productsEl = document.querySelector('#products');
const miniDonitasEl = document.querySelector('#miniDonitasProducts');
const tequenoProductsEl = document.querySelector('#tequenoProducts');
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
function renderMiniDonitas() { miniDonitasEl.innerHTML = miniDonitas.map(product => productCard(product)).join(''); }
function tequenoCard(product) {
  return `<article class="product tequeno-product" data-tequeno-card="${product.id}">
    <div class="product-art"><img src="${product.image}" alt="${product.name}: combos y precios" loading="lazy" /></div>
    <h3>${product.name}</h3><p>${product.description}</p>
    <label class="variant-label">Combo<select data-tequeno-option="${product.id}">${product.options.map((option, index) => `<option value="${index}">${option.label} · ${formatPrice(option.price)}</option>`).join('')}</select></label>
    <label class="variant-label extra-drinks">Latas extra (+${formatPrice(EXTRA_DRINK_PRICE)} c/u)<input type="number" min="0" max="8" value="0" inputmode="numeric" data-extra-drinks="${product.id}" /></label>
    <div class="drink-options" data-tequeno-drinks="${product.id}"></div>
    <div class="product-footer tequeno-footer"><span class="price" data-tequeno-total="${product.id}" aria-live="polite"></span><button class="add" data-add-tequeno="${product.id}" aria-label="Agregar ${product.name} al carrito">+</button></div>
  </article>`;
}
function renderTequenoCombos() {
  tequenoProductsEl.innerHTML = tequenoCombos.map(tequenoCard).join('');
  tequenoCombos.forEach(product => updateTequenoCardPrice(tequenoProductsEl.querySelector(`[data-tequeno-card="${product.id}"]`), product));
}
function updateTequenoCardPrice(card, product) {
  if (!card) return;
  const selected = product.options[Number(card.querySelector(`[data-tequeno-option="${product.id}"]`).value)] || product.options[0];
  const extraInput = card.querySelector(`[data-extra-drinks="${product.id}"]`);
  const extras = Math.min(8, Math.max(0, Number(extraInput.value) || 0));
  extraInput.value = String(extras);
  const drinkContainer = card.querySelector(`[data-tequeno-drinks="${product.id}"]`);
  const previousFlavors = Array.from(drinkContainer.querySelectorAll('[data-drink-flavor]'), select => select.value);
  const drinkCount = selected.includedDrinks + extras;
  drinkContainer.innerHTML = Array.from({ length: drinkCount }, (_, index) => {
    const flavor = previousFlavors[index] || 'Pepsi';
    return `<label class="variant-label">Gaseosa ${index + 1}<select data-drink-flavor="${product.id}" data-drink-index="${index}"><option value="Pepsi" ${flavor === 'Pepsi' ? 'selected' : ''}>Pepsi</option><option value="7Up" ${flavor === '7Up' ? 'selected' : ''}>7Up</option></select></label>`;
  }).join('');
  card.querySelector(`[data-tequeno-total="${product.id}"]`).textContent = formatPrice(selected.price + extras * EXTRA_DRINK_PRICE);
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
  const collection = isLiquor ? liquors : products;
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
function addTequenoCombo(id, button) {
  const product = tequenoCombos.find(item => item.id === id);
  const card = button.closest('[data-tequeno-card]');
  const option = product.options[Number(card.querySelector(`[data-tequeno-option="${id}"]`).value)];
  const extraCans = Math.min(8, Math.max(0, Number(card.querySelector(`[data-extra-drinks="${id}"]`).value) || 0));
  const drinkFlavors = Array.from(card.querySelectorAll(`[data-drink-flavor="${id}"]`), select => select.value);
  const flavorCounts = drinkFlavors.reduce((counts, flavor) => ({ ...counts, [flavor]: (counts[flavor] || 0) + 1 }), {});
  const flavorText = Object.entries(flavorCounts).map(([flavor, count]) => `${count} ${flavor}`).join(' + ');
  const drinkText = flavorText ? ` · Gaseosas: ${flavorText}` : '';
  const extrasText = extraCans ? ` · ${extraCans} lata${extraCans === 1 ? '' : 's'} extra${extraCans === 1 ? '' : 's'}` : '';
  const name = `${option.label}${drinkText}${extrasText}`;
  const price = option.price + extraCans * EXTRA_DRINK_PRICE;
  const key = `${id}-${card.querySelector(`[data-tequeno-option="${id}"]`).value}-${drinkFlavors.join('-') || 'sin-gaseosa'}-${extraCans}`;
  const item = state.cart.find(cartItem => cartItem.key === key);
  if (item) item.qty += 1;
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
bindCatalog(liquors750El);
bindCatalog(liquors350El);
tequenoProductsEl.addEventListener('click', event => {
  const button = event.target.closest('[data-add-tequeno]');
  if (button) addTequenoCombo(button.dataset.addTequeno, button);
});
tequenoProductsEl.addEventListener('change', event => {
  const id = event.target.dataset.tequenoOption || event.target.dataset.extraDrinks;
  if (!id) return;
  const product = tequenoCombos.find(item => item.id === id);
  updateTequenoCardPrice(event.target.closest('[data-tequeno-card]'), product);
});
tequenoProductsEl.addEventListener('input', event => {
  const id = event.target.dataset.extraDrinks;
  if (!id) return;
  updateTequenoCardPrice(event.target.closest('[data-tequeno-card]'), tequenoCombos.find(item => item.id === id));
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
  const message = `¡Hola, Sweet Spot! 👋 Quiero hacer este pedido:\n\n${lines}\n\n${summary}\n\nNombre: ${form.get('name')}\nDirección: ${form.get('address')}\nNotas: ${form.get('notes') || 'Sin notas'}\n\n¿Me confirmás disponibilidad y forma de pago? ¡Gracias!`;
  window.open(`https://wa.me/5491160261554?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});

renderProducts();
renderMiniDonitas();
renderTequenoCombos();
renderCart();

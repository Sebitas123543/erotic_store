/* ============================================
   Erotic Lencería — carrito.js
   ============================================ */

const CART_STORAGE_KEY = 'erotic_lenceria_cart_v2';
const WHATSAPP_NUMBER = '573143160278';

let cartState = [];

document.addEventListener('DOMContentLoaded', () => {
  initCart();
});

function initCart() {
  const fab = document.getElementById('cartFab');
  const closeBtn = document.getElementById('cartClose');
  const backdrop = document.getElementById('cartBackdrop');
  const clearBtn = document.getElementById('cartClear');
  const deliverySelect = document.getElementById('cartDeliveryType');
  const noteInput = document.getElementById('cartCustomerNote');
  const sendLink = document.getElementById('cartSendWhatsApp');
  const grid = document.getElementById('catalogGrid');

  if (!fab || !document.getElementById('cartDrawer')) return;

  cartState = loadCart();
  renderCart();

  grid?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-cart]');
    if (!btn) return;
    const ref = btn.dataset.addCart;
    window.addToCartByRef(ref);
    btn.textContent = 'Agregado ✓';
    btn.classList.add('is-added');
    setTimeout(() => {
      btn.textContent = 'Agregar al carrito';
      btn.classList.remove('is-added');
    }, 900);
  });

  fab.addEventListener('click', openCart);
  closeBtn?.addEventListener('click', closeCart);
  backdrop?.addEventListener('click', closeCart);

  clearBtn?.addEventListener('click', () => {
    cartState = [];
    saveCart();
    renderCart();
  });

  deliverySelect?.addEventListener('change', updateWhatsAppLink);
  noteInput?.addEventListener('input', updateWhatsAppLink);

  sendLink?.addEventListener('click', () => {
    if (typeof window.logOrderToFirebase === 'function' && cartState.length > 0) {
      const subtotal = cartState.reduce((acc, item) => acc + item.unitPrice * item.qty, 0);
      window.logOrderToFirebase({
        items: cartState,
        delivery: deliverySelect ? deliverySelect.value : 'Envío nacional discreto',
        note: noteInput ? noteInput.value.trim() : '',
        subtotal,
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCart();
  });
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
}

function parseCOPValue(priceStr) {
  const num = Number(String(priceStr || '').replace(/[^\d]/g, ''));
  return Number.isFinite(num) ? num : 0;
}

function formatCOPNumber(value) {
  return '$' + Number(value || 0).toLocaleString('es-CO');
}

window.addToCartByRef = function addToCartByRef(ref) {
  const catalogList =
    typeof getAllCatalogProducts === 'function'
      ? getAllCatalogProducts()
      : typeof PRODUCTS !== 'undefined'
      ? PRODUCTS
      : [];
  const product = catalogList.find((p) => p.ref === ref);
  if (!product) return;

  const existing = cartState.find((item) => item.ref === product.ref);
  if (existing) {
    existing.qty += 1;
  } else {
    cartState.push({
      ref: product.ref,
      name: product.name,
      priceStr: product.price,
      unitPrice: parseCOPValue(product.price),
      qty: 1,
    });
  }

  saveCart();
  renderCart();
};

function changeQty(ref, delta) {
  const item = cartState.find((i) => i.ref === ref);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cartState = cartState.filter((i) => i.ref !== ref);
  }
  saveCart();
  renderCart();
}

function removeItem(ref) {
  cartState = cartState.filter((i) => i.ref !== ref);
  saveCart();
  renderCart();
}

function openCart() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartBackdrop');
  if (!drawer || !backdrop) return;
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartBackdrop');
  if (!drawer || !backdrop) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  backdrop.hidden = true;
  document.body.style.overflow = '';
}

function renderCart() {
  const fab = document.getElementById('cartFab');
  const badge = document.getElementById('cartBadge');
  const itemsContainer = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');

  if (!fab || !badge || !itemsContainer || !totalEl) return;

  const totalUnits = cartState.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cartState.reduce((acc, item) => acc + item.unitPrice * item.qty, 0);

  badge.textContent = String(totalUnits);
  fab.hidden = totalUnits === 0;
  totalEl.textContent = formatCOPNumber(subtotal);

  if (cartState.length === 0) {
    itemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega las referencias que desees.</p>`;
    closeCart();
    updateWhatsAppLink();
    return;
  }

  itemsContainer.innerHTML = cartState
    .map(
      (item) => `
      <div class="cart-item" data-ref="${item.ref}">
        <div class="cart-item__info">
          <span class="cart-item__ref">${item.ref}</span>
          <h3 class="cart-item__name">${item.name}</h3>
          <p class="cart-item__price">${formatCOPNumber(item.unitPrice * item.qty)}</p>
        </div>
        <div class="cart-item__controls">
          <button type="button" class="qty-btn" data-qty-minus="${item.ref}" aria-label="Restar unidad">−</button>
          <span class="qty-val">${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-plus="${item.ref}" aria-label="Sumar unidad">+</button>
          <button type="button" class="remove-btn" data-remove="${item.ref}" aria-label="Eliminar producto">×</button>
        </div>
      </div>
    `
    )
    .join('');

  itemsContainer.querySelectorAll('[data-qty-minus]').forEach((btn) => {
    btn.addEventListener('click', () => changeQty(btn.dataset.qtyMinus, -1));
  });
  itemsContainer.querySelectorAll('[data-qty-plus]').forEach((btn) => {
    btn.addEventListener('click', () => changeQty(btn.dataset.qtyPlus, 1));
  });
  itemsContainer.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => removeItem(btn.dataset.remove));
  });

  updateWhatsAppLink();
}

function updateWhatsAppLink() {
  const link = document.getElementById('cartSendWhatsApp');
  const deliverySelect = document.getElementById('cartDeliveryType');
  const noteInput = document.getElementById('cartCustomerNote');
  if (!link) return;

  const delivery = deliverySelect ? deliverySelect.value : 'Envío discreto';
  const note = noteInput ? noteInput.value.trim() : '';
  const subtotal = cartState.reduce((acc, item) => acc + item.unitPrice * item.qty, 0);

  const lines = [
    'Hola, quiero hacer el siguiente pedido en Erotic Lencería:',
    '',
    ...cartState.map(
      (item) =>
        `• [${item.ref}] ${item.name} x${item.qty} — ${formatCOPNumber(item.unitPrice * item.qty)}`
    ),
    '',
    `Modalidad: ${delivery}`,
  ];

  if (note) {
    lines.push(`Nota: ${note}`);
  }

  lines.push(`Subtotal estimado: ${formatCOPNumber(subtotal)}`);
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
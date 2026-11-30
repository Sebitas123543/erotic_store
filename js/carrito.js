/* ============================================
   Erotic Lencería — carrito.js
   ============================================ */

const CART_STORAGE_KEY = 'erotic_lenceria_cart_v2';
const DELIVERY_PREF_KEY = 'erotic_lenceria_delivery_pref_v1';
const WHATSAPP_NUMBER = '573143160278';

let cartState = [];
let shippingZoneChecked = false;
let isCheckingShippingZone = false;

document.addEventListener('DOMContentLoaded', () => {
  document.body.style.overflow = '';
  initCart();
});

function initCart() {
  const fab = document.getElementById('cartFab');
  const closeBtn = document.getElementById('cartClose');
  const backdrop = document.getElementById('cartBackdrop');
  const clearBtn = document.getElementById('cartClear');
  const deliverySelect = document.getElementById('cartDeliveryType');
  const detectBtn = document.getElementById('cartDetectLocationBtn');
  const noteInput = document.getElementById('cartCustomerNote');
  const sendLink = document.getElementById('cartSendWhatsApp');
  const grid = document.getElementById('catalogGrid');

  if (!fab || !document.getElementById('cartDrawer')) return;

  restoreSavedDeliveryPreference(deliverySelect);

  if (deliverySelect && !deliverySelect.dataset.boundShipping) {
    deliverySelect.dataset.boundShipping = '1';
    deliverySelect.addEventListener('change', () => {
      deliverySelect.dataset.userEdited = '1';
      saveDeliveryPreference(deliverySelect.value, 'Seleccionado manualmente por el cliente.');
      updateWhatsAppLink();
    });
  }

  if (detectBtn && !detectBtn.dataset.boundDetect) {
    detectBtn.dataset.boundDetect = '1';
    detectBtn.addEventListener('click', () => {
      shippingZoneChecked = false;
      if (deliverySelect) delete deliverySelect.dataset.userEdited;
      detectUserShippingZone(true);
    });
  }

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

  window.addEventListener('pagehide', () => {
    document.body.style.overflow = '';
  });
}

function saveDeliveryPreference(value, hintMessage = '') {
  try {
    localStorage.setItem(
      DELIVERY_PREF_KEY,
      JSON.stringify({ value: String(value || ''), hint: String(hintMessage || '') })
    );
  } catch {
    // Ignorar errores de almacenamiento privado
  }
}

function restoreSavedDeliveryPreference(selectEl) {
  const hintEl = document.getElementById('cartDeliveryHint');
  if (!selectEl) return;

  try {
    const raw = localStorage.getItem(DELIVERY_PREF_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || !saved.value) return;

    const exists = Array.from(selectEl.options).some((opt) => opt.value === saved.value);
    if (exists) {
      selectEl.value = saved.value;
      selectEl.dataset.userEdited = '1';
      shippingZoneChecked = true;
      if (hintEl && saved.hint) {
        hintEl.textContent = saved.hint;
        hintEl.hidden = false;
      }
    }
  } catch {
    // Ignorar errores de parseo
  }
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

function normalizeLocationText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function isLocalDeliveryMunicipality(city = '', region = '', county = '') {
  const cleanCity = normalizeLocationText(city);
  const cleanRegion = normalizeLocationText(region);
  const cleanCounty = normalizeLocationText(county);
  const combined = `${cleanCity} ${cleanCounty} ${cleanRegion}`;

  const localMunicipalities = ['mosquera', 'madrid'];
  const matchesMunicipality = localMunicipalities.some(
    (muni) =>
      cleanCity === muni ||
      cleanCounty === muni ||
      cleanCity.startsWith(`${muni} `) ||
      combined.includes(`${muni} cundinamarca`)
  );

  const matchesCundinamarca =
    cleanRegion.includes('cundinamarca') || combined.includes('cundinamarca');

  return matchesMunicipality && matchesCundinamarca;
}

function setDeliveryStatus(modeValue, hintMessage, persist = false) {
  const select = document.getElementById('cartDeliveryType');
  const hint = document.getElementById('cartDeliveryHint');
  if (!select) return;

  if (select.dataset.userEdited === '1' && !persist) {
    updateWhatsAppLink();
    return;
  }

  const hasOption = Array.from(select.options).some((opt) => opt.value === modeValue);
  if (hasOption) {
    select.value = modeValue;
  }

  if (hint && hintMessage) {
    hint.textContent = hintMessage;
    hint.hidden = false;
  }

  if (persist) {
    saveDeliveryPreference(select.value, hintMessage || '');
  }

  updateWhatsAppLink();
}

async function reverseGeocodeCoords(latitude, longitude) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const geoRes = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(latitude)}&lon=${encodeURIComponent(longitude)}&zoom=16&addressdetails=1`,
      {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      }
    );
    clearTimeout(timer);

    if (geoRes.ok) {
      const geoData = await geoRes.json();
      const addr = geoData.address || {};
      const city = addr.city || addr.town || addr.village || addr.municipality || addr.suburb || '';
      const county = addr.county || '';
      const region = addr.state || addr.region || '';
      if (city || county || region) {
        return { city, county, region };
      }
    }
  } catch {
    // Continuar al respaldo
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const bdcRes = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&localityLanguage=es`,
      { signal: controller.signal }
    );
    clearTimeout(timer);

    if (bdcRes.ok) {
      const bdcData = await bdcRes.json();
      const city = bdcData.city || bdcData.locality || '';
      const region = bdcData.principalSubdivision || '';
      return { city, county: '', region };
    }
  } catch {
    // Sin ubicación confirmada
  }

  return null;
}

async function detectUserShippingZone(force = false) {
  const select = document.getElementById('cartDeliveryType');
  const detectBtn = document.getElementById('cartDetectLocationBtn');
  if (!select || isCheckingShippingZone) return;
  if (!force && (select.dataset.userEdited === '1' || shippingZoneChecked)) return;

  isCheckingShippingZone = true;
  if (detectBtn) {
    detectBtn.disabled = true;
    detectBtn.textContent = 'Verificando...';
  }

  setDeliveryStatus(
    select.value || 'Consultar disponibilidad',
    'Comprobando ubicación del dispositivo (en red compartida de PC puede ser aproximada)...'
  );

  try {
    if (!navigator.geolocation) {
      setDeliveryStatus(
        'Consultar disponibilidad',
        'El navegador no soporta GPS. Elige tu modalidad de entrega manualmente.',
        true
      );
      shippingZoneChecked = true;
      return;
    }

    const pos = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 8000,
        maximumAge: 0,
      });
    });

    const { latitude, longitude, accuracy } = pos.coords || {};
    if (typeof latitude !== 'number' || typeof longitude !== 'number') {
      throw new Error('Coordenadas inválidas');
    }

    const place = await reverseGeocodeCoords(latitude, longitude);
    if (!place) {
      setDeliveryStatus(
        'Consultar disponibilidad',
        'No se pudo confirmar el municipio. Selecciona la modalidad de entrega.',
        true
      );
      shippingZoneChecked = true;
      return;
    }

    const detectedPlace = place.city || place.county || '';
    const cityLabel = [detectedPlace, place.region].filter(Boolean).join(', ');
    const isApprox = typeof accuracy === 'number' && accuracy > 1200;

    if (isLocalDeliveryMunicipality(place.city, place.region, place.county)) {
      setDeliveryStatus(
        'Domicilio / entrega local',
        `Detectado en ${cityLabel}: aplica domicilio / entrega local.`,
        true
      );
    } else if (isApprox) {
      setDeliveryStatus(
        'Consultar disponibilidad',
        `Red/Wi-Fi reportó ${cityLabel || 'ubicación aproximada'}. Si estás en Madrid o Mosquera, elige "Domicilio / entrega local".`,
        true
      );
    } else {
      setDeliveryStatus(
        'Envío nacional discreto',
        cityLabel
          ? `Detectado en ${cityLabel}: aplica envío nacional discreto.`
          : 'Fuera de Madrid o Mosquera: aplica envío nacional discreto.',
        true
      );
    }

    shippingZoneChecked = true;
  } catch (err) {
    const isDenied = err && err.code === 1;
    setDeliveryStatus(
      'Consultar disponibilidad',
      isDenied
        ? 'Ubicación no permitida. Elige tu modalidad de entrega manualmente o pulsa "Verificar GPS".'
        : 'No se pudo obtener GPS. Elige tu modalidad de entrega manualmente.',
      true
    );
    shippingZoneChecked = true;
  } finally {
    isCheckingShippingZone = false;
    if (detectBtn) {
      detectBtn.disabled = false;
      detectBtn.textContent = 'Verificar GPS';
    }
  }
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
  detectUserShippingZone(false);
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
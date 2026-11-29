/* ============================================
   Erotic Lencería — js/api.js
   ============================================ */

const API_BASE_URL = window.API_BASE_URL || 'https://erotic-store.onrender.com';
const ADMIN_TOKEN_KEY = 'erotic_admin_token_v1';

function getAdminToken() {
  return sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
}

function setAdminToken(token) {
  if (token) {
    sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
  } else {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  }
}

window.hasAdminToken = function hasAdminToken() {
  return Boolean(getAdminToken());
};

window.loginAdminApi = async function loginAdminApi(password) {
  const res = await fetch(`${API_BASE_URL}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  if (!res.ok) {
    throw new Error('Contraseña incorrecta');
  }
  const data = await res.json();
  setAdminToken(data.token);
  return data;
};

window.logoutAdminApi = function logoutAdminApi() {
  setAdminToken('');
};

async function fetchCatalogState() {
  const res = await fetch(`${API_BASE_URL}/api/catalog-state`, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

window.subscribeOutOfStock = function subscribeOutOfStock(callback) {
  let active = true;

  async function poll() {
    if (!active) return;
    try {
      const data = await fetchCatalogState();
      callback(Array.isArray(data.outOfStock) ? data.outOfStock : []);
      return;
    } catch {
      // Fallback a Firebase si la API Python aún no está activa
    }
    if (typeof window.__firebaseSubscribeOutOfStock === 'function') {
      window.__firebaseSubscribeOutOfStock(callback);
    }
  }

  poll();
  const timer = setInterval(poll, 4000);
  return () => {
    active = false;
    clearInterval(timer);
  };
};

window.subscribeSeasonCatalog = function subscribeSeasonCatalog(callback) {
  let active = true;

  async function poll() {
    if (!active) return;
    try {
      const data = await fetchCatalogState();
      callback(data.season || { categoryLabel: '', items: [] });
      return;
    } catch {
      // Fallback a Firebase si la API Python aún no está activa
    }
    if (typeof window.__firebaseSubscribeSeasonCatalog === 'function') {
      window.__firebaseSubscribeSeasonCatalog(callback);
    }
  }

  poll();
  const timer = setInterval(poll, 4000);
  return () => {
    active = false;
    clearInterval(timer);
  };
};

window.setProductOutOfStock = async function setProductOutOfStock(ref, outOfStock) {
  const token = getAdminToken();
  const res = await fetch(`${API_BASE_URL}/api/admin/stock`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ ref, outOfStock }),
  });
  if (!res.ok) {
    throw new Error(`No se pudo actualizar stock (${res.status})`);
  }
  return res.json();
};

window.saveSeasonCatalog = async function saveSeasonCatalog(seasonData) {
  const token = getAdminToken();
  const res = await fetch(`${API_BASE_URL}/api/admin/season`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(seasonData),
  });
  if (!res.ok) {
    throw new Error(`No se pudo guardar temporada (${res.status})`);
  }
  return res.json();
};

window.logOrderToFirebase = async function logOrderToFirebase(orderPayload) {
  try {
    await fetch(`${API_BASE_URL}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload),
    });
  } catch (err) {
    console.warn('API Python no disponible para registrar orden:', err);
  }
  if (typeof window.__firebaseLogOrder === 'function') {
    await window.__firebaseLogOrder(orderPayload);
  }
};
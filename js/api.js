/* ============================================
   Erotic Lencería — js/api.js
   ============================================ */

const API_BASE_URL = window.API_BASE_URL || 'https://erotic-store.onrender.com';
const ADMIN_TOKEN_KEY = 'erotic_admin_token_v1';

let lastStockMutationAt = 0;
let lastArchiveMutationAt = 0;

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

function extractRefList(payload, keys = []) {
  if (Array.isArray(payload)) {
    return Array.from(new Set(payload.map((r) => String(r || '').trim()).filter(Boolean)));
  }
  for (const key of keys) {
    if (payload && Array.isArray(payload[key])) {
      return Array.from(
        new Set(payload[key].map((r) => String(r || '').trim()).filter(Boolean))
      );
    }
  }
  if (payload && Array.isArray(payload.refs)) {
    return Array.from(new Set(payload.refs.map((r) => String(r || '').trim()).filter(Boolean)));
  }
  return null;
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

  if (typeof window.__firebaseSubscribeOutOfStock === 'function') {
    window.__firebaseSubscribeOutOfStock((refs) => {
      if (!active) return;
      callback(refs);
    });
  }

  async function poll() {
    if (!active) return;
    if (Date.now() - lastStockMutationAt < 5000) return;

    try {
      const data = await fetchCatalogState();
      const list = extractRefList(data, ['outOfStock']);
      if (list !== null && Date.now() - lastStockMutationAt >= 5000) {
        callback(list);
      }
    } catch {
      // Firestore mantiene la sincronización si la API tarda en responder
    }
  }

  poll();
  const timer = setInterval(poll, 15000);
  return () => {
    active = false;
    clearInterval(timer);
  };
};

window.subscribeArchivedProducts = function subscribeArchivedProducts(callback) {
  let active = true;

  if (typeof window.__firebaseSubscribeArchivedProducts === 'function') {
    window.__firebaseSubscribeArchivedProducts((refs) => {
      if (!active) return;
      callback(refs);
    });
  }

  async function poll() {
    if (!active) return;
    if (Date.now() - lastArchiveMutationAt < 5000) return;

    try {
      const data = await fetchCatalogState();
      const list = extractRefList(data, ['archived']);
      if (list !== null && Date.now() - lastArchiveMutationAt >= 5000) {
        callback(list);
      }
    } catch {
      // Firestore mantiene la sincronización si la API tarda en responder
    }
  }

  poll();
  const timer = setInterval(poll, 15000);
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
  const timer = setInterval(poll, 6000);
  return () => {
    active = false;
    clearInterval(timer);
  };
};

window.setProductOutOfStock = async function setProductOutOfStock(ref, outOfStock) {
  const cleanRef = String(ref || '').trim();
  const boolVal = Boolean(outOfStock);
  lastStockMutationAt = Date.now();

  if (typeof window.__firebaseSetProductOutOfStock === 'function') {
    const fbList = await window.__firebaseSetProductOutOfStock(cleanRef, boolVal);
    lastStockMutationAt = Date.now();

    const token = getAdminToken();
    fetch(`${API_BASE_URL}/api/admin/stock`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ ref: cleanRef, outOfStock: boolVal }),
    }).catch(() => {});

    return fbList;
  }

  const token = getAdminToken();
  const res = await fetch(`${API_BASE_URL}/api/admin/stock`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ ref: cleanRef, outOfStock: boolVal }),
  });
  if (!res.ok) {
    throw new Error(`No se pudo actualizar stock (${res.status})`);
  }
  const data = await res.json();
  lastStockMutationAt = Date.now();
  return extractRefList(data, ['outOfStock']);
};

window.setProductArchived = async function setProductArchived(ref, archived) {
  const cleanRef = String(ref || '').trim();
  const boolVal = Boolean(archived);
  lastArchiveMutationAt = Date.now();

  if (typeof window.__firebaseSetProductArchived === 'function') {
    const fbList = await window.__firebaseSetProductArchived(cleanRef, boolVal);
    lastArchiveMutationAt = Date.now();

    const token = getAdminToken();
    fetch(`${API_BASE_URL}/api/admin/archive`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ ref: cleanRef, archived: boolVal }),
    }).catch(() => {});

    return fbList;
  }

  const token = getAdminToken();
  const res = await fetch(`${API_BASE_URL}/api/admin/archive`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ ref: cleanRef, archived: boolVal }),
  });
  if (!res.ok) {
    throw new Error(`No se pudo actualizar archivados (${res.status})`);
  }
  const data = await res.json();
  lastArchiveMutationAt = Date.now();
  return extractRefList(data, ['archived']);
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
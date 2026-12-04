import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import {
  getFirestore,
  collection,
  addDoc,
  doc,
  setDoc,
  getDoc,
  onSnapshot,
  serverTimestamp,
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: "AIzaSyB-ytK8VwfFeeBPoEDR20qiJ5UeQl1mZ3c",
  authDomain: "eroticstore-6fc6e.firebaseapp.com",
  projectId: "eroticstore-6fc6e",
  storageBucket: "eroticstore-6fc6e.firebasestorage.app",
  messagingSenderId: "997201396667",
  appId: "1:997201396667:web:ac6748af954c88a991fa9e",
  measurementId: "G-7BV2BQ5GF4"
};

const CLOUDINARY_CLOUD_NAME = 'ykinm299';
const CLOUDINARY_UPLOAD_PRESET = 'temporada';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let lastConfirmedStockRevision = 0;
let lastConfirmedArchiveRevision = 0;

function sanitizeRefsList(rawRefs) {
  if (!Array.isArray(rawRefs)) return [];
  const clean = rawRefs
    .map((r) => String(r || '').trim())
    .filter(Boolean);
  return Array.from(new Set(clean));
}

function extractRevision(data) {
  const rev = Number(data?.revision);
  return Number.isFinite(rev) ? rev : 0;
}

function subscribeRefDoc(docPath, getLastRev, setLastRev, callback, errorLabel) {
  const docRef = doc(db, 'inventario', docPath);

  const applySnapshot = (snap) => {
    if (!snap.exists()) {
      if (getLastRev() === 0) {
        callback([]);
      }
      return;
    }

    const data = snap.data() || {};
    const docRev = extractRevision(data);

    if (getLastRev() > 0 && docRev > 0 && docRev < getLastRev()) {
      return;
    }

    if (docRev > getLastRev()) {
      setLastRev(docRev);
    }

    callback(sanitizeRefsList(data.refs));
  };

  getDoc(docRef)
    .then(applySnapshot)
    .catch((err) => {
      console.warn(`Lectura inicial de ${errorLabel} en espera de snapshot:`, err);
    });

  return onSnapshot(
    docRef,
    (snap) => {
      if (snap.metadata?.hasPendingWrites) {
        return;
      }
      applySnapshot(snap);
    },
    (err) => {
      console.error(`Error leyendo ${errorLabel} en Firebase:`, err);
    }
  );
}

async function setRefDocMembership(docPath, ref, enabled, getLastRev, setLastRev, label) {
  const cleanRef = String(ref || '').trim();
  if (!cleanRef) {
    throw new Error('Referencia de producto inválida');
  }

  const docRef = doc(db, 'inventario', docPath);
  const currentSnap = await getDoc(docRef);
  const currentData = currentSnap.exists() ? currentSnap.data() || {} : {};
  const currentRefs = new Set(sanitizeRefsList(currentData.refs));
  const currentRev = Math.max(getLastRev(), extractRevision(currentData));
  const nextRev = currentRev + 1;

  if (enabled) {
    currentRefs.add(cleanRef);
  } else {
    currentRefs.delete(cleanRef);
  }

  const nextRefsArray = Array.from(currentRefs);

  await setDoc(
    docRef,
    {
      refs: nextRefsArray,
      revision: nextRev,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  const verifySnap = await getDoc(docRef);
  const verifiedData = verifySnap.exists() ? verifySnap.data() || {} : {};
  const verifiedRefs = sanitizeRefsList(verifiedData.refs);

  if (enabled && !verifiedRefs.includes(cleanRef)) {
    throw new Error(`No se confirmó el estado en ${label}`);
  }
  if (!enabled && verifiedRefs.includes(cleanRef)) {
    throw new Error(`No se confirmó la reversión en ${label}`);
  }

  const confirmedRev = Math.max(nextRev, extractRevision(verifiedData));
  setLastRev(confirmedRev);
  return verifiedRefs;
}

window.__firebaseSubscribeOutOfStock = function __firebaseSubscribeOutOfStock(callback) {
  return subscribeRefDoc(
    'agotados',
    () => lastConfirmedStockRevision,
    (r) => { lastConfirmedStockRevision = r; },
    callback,
    'inventario agotado'
  );
};

window.__firebaseSetProductOutOfStock = async function __firebaseSetProductOutOfStock(ref, isOutOfStock) {
  return setRefDocMembership(
    'agotados',
    ref,
    isOutOfStock,
    () => lastConfirmedStockRevision,
    (r) => { lastConfirmedStockRevision = r; },
    'agotados'
  );
};

window.__firebaseSubscribeArchivedProducts = function __firebaseSubscribeArchivedProducts(callback) {
  return subscribeRefDoc(
    'archivados',
    () => lastConfirmedArchiveRevision,
    (r) => { lastConfirmedArchiveRevision = r; },
    callback,
    'productos archivados'
  );
};

window.__firebaseSetProductArchived = async function __firebaseSetProductArchived(ref, isArchived) {
  return setRefDocMembership(
    'archivados',
    ref,
    isArchived,
    () => lastConfirmedArchiveRevision,
    (r) => { lastConfirmedArchiveRevision = r; },
    'archivados'
  );
};

window.__firebaseLogOrder = async function __firebaseLogOrder(orderData) {
  try {
    await addDoc(collection(db, 'pedidos'), {
      items: orderData.items.map((i) => ({
        ref: i.ref,
        name: i.name,
        qty: i.qty,
        unitPrice: i.unitPrice,
      })),
      delivery: orderData.delivery,
      note: orderData.note,
      subtotal: orderData.subtotal,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn('No se pudo guardar el pedido en Firestore:', err);
  }
};

window.logContactToFirebase = async function logContactToFirebase(contactData) {
  try {
    await addDoc(collection(db, 'consultas'), {
      ...contactData,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn('No se pudo guardar la consulta en Firestore:', err);
  }
};

window.__firebaseSubscribeSeasonCatalog = function __firebaseSubscribeSeasonCatalog(callback) {
  const seasonDocRef = doc(db, 'inventario', 'temporada');
  return onSnapshot(
    seasonDocRef,
    (snap) => {
      const data = snap.exists() ? snap.data() : {};
      callback({
        categoryLabel: typeof data.categoryLabel === 'string' ? data.categoryLabel.trim() : '',
        items: Array.isArray(data.items) ? data.items : [],
      });
    },
    (err) => {
      console.error('Error leyendo catálogo de temporada en Firebase:', err);
    }
  );
};

window.__firebaseSaveSeasonCatalog = async function __firebaseSaveSeasonCatalog(seasonData) {
  const seasonDocRef = doc(db, 'inventario', 'temporada');
  await setDoc(
    seasonDocRef,
    {
      categoryLabel: (seasonData.categoryLabel || '').trim(),
      items: Array.isArray(seasonData.items) ? seasonData.items : [],
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
  return true;
};

window.uploadSeasonImageToFirebase = async function uploadSeasonImageToFirebase(file, refCode = 'item') {
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_UPLOAD_PRESET) {
    throw new Error('Falta configurar CLOUDINARY_CLOUD_NAME o CLOUDINARY_UPLOAD_PRESET');
  }

  const safeRef = String(refCode || 'item')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_');

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
  formData.append('folder', 'temporada');
  formData.append('public_id', `${safeRef}_${Date.now()}`);

  const endpoint = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;
  const response = await fetch(endpoint, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Error subiendo imagen a Cloudinary: ${errText}`);
  }

  const data = await response.json();
  return data.secure_url;
};
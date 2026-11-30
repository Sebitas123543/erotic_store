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

let lastConfirmedRevision = 0;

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

window.__firebaseSubscribeOutOfStock = function __firebaseSubscribeOutOfStock(callback) {
  const stockDocRef = doc(db, 'inventario', 'agotados');

  const applySnapshot = (snap) => {
    if (!snap.exists()) {
      if (lastConfirmedRevision === 0) {
        callback([]);
      }
      return;
    }

    const data = snap.data() || {};
    const docRev = extractRevision(data);

    // Si ya hicimos un cambio más reciente en esta pestaña y llega un dato viejo, lo ignoramos
    if (lastConfirmedRevision > 0 && docRev > 0 && docRev < lastConfirmedRevision) {
      return;
    }

    if (docRev > lastConfirmedRevision) {
      lastConfirmedRevision = docRev;
    }

    callback(sanitizeRefsList(data.refs));
  };

  getDoc(stockDocRef)
    .then(applySnapshot)
    .catch((err) => {
      console.warn('Lectura inicial de agotados en espera de snapshot:', err);
    });

  return onSnapshot(
    stockDocRef,
    (snap) => {
      if (snap.metadata?.hasPendingWrites) {
        return;
      }
      applySnapshot(snap);
    },
    (err) => {
      console.error('Error leyendo inventario agotado en Firebase:', err);
    }
  );
};

window.__firebaseSetProductOutOfStock = async function __firebaseSetProductOutOfStock(ref, isOutOfStock) {
  const cleanRef = String(ref || '').trim();
  if (!cleanRef) {
    throw new Error('Referencia de producto inválida');
  }

  const stockDocRef = doc(db, 'inventario', 'agotados');
  const currentSnap = await getDoc(stockDocRef);
  const currentData = currentSnap.exists() ? currentSnap.data() || {} : {};
  const currentRefs = new Set(sanitizeRefsList(currentData.refs));
  const currentRev = Math.max(lastConfirmedRevision, extractRevision(currentData));
  const nextRev = currentRev + 1;

  if (isOutOfStock) {
    currentRefs.add(cleanRef);
  } else {
    currentRefs.delete(cleanRef);
  }

  const nextRefsArray = Array.from(currentRefs);

  await setDoc(
    stockDocRef,
    {
      refs: nextRefsArray,
      revision: nextRev,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  const verifySnap = await getDoc(stockDocRef);
  const verifiedData = verifySnap.exists() ? verifySnap.data() || {} : {};
  const verifiedRefs = sanitizeRefsList(verifiedData.refs);

  if (isOutOfStock && !verifiedRefs.includes(cleanRef)) {
    throw new Error('No se confirmó el estado agotado en Firestore');
  }
  if (!isOutOfStock && verifiedRefs.includes(cleanRef)) {
    throw new Error('No se confirmó la liberación de agotado en Firestore');
  }

  lastConfirmedRevision = Math.max(nextRev, extractRevision(verifiedData));
  return verifiedRefs;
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
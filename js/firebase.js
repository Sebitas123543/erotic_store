import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import {
  getFirestore,
  collection,
  addDoc,
  doc,
  setDoc,
  onSnapshot,
  arrayUnion,
  arrayRemove,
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

window.__firebaseSubscribeOutOfStock = function __firebaseSubscribeOutOfStock(callback) {
  const stockDocRef = doc(db, 'inventario', 'agotados');
  onSnapshot(
    stockDocRef,
    (snap) => {
      const data = snap.exists() ? snap.data() : {};
      const refs = Array.isArray(data.refs) ? data.refs : [];
      callback(refs);
    },
    (err) => {
      console.error('Error leyendo inventario agotado en Firebase:', err);
    }
  );
};

window.__firebaseSetProductOutOfStock = async function __firebaseSetProductOutOfStock(ref, isOutOfStock) {
  const stockDocRef = doc(db, 'inventario', 'agotados');
  await setDoc(
    stockDocRef,
    {
      refs: isOutOfStock ? arrayUnion(ref) : arrayRemove(ref),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
  return true;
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
  onSnapshot(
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
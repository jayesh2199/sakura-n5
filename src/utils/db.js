// IndexedDB layer for durable learning state mirror & user-uploaded educational resources
// Graceful fallback if IndexedDB is blocked (e.g., strict private browsing).

const DB_NAME = 'sakura_n5_db';
const DB_VERSION = 1;
const STORE_STATE = 'app_state';
const STORE_RESOURCES = 'uploaded_resources';

let dbPromise = null;

export function isIndexedDbAvailable() {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
}

function openDb() {
  if (!isIndexedDbAvailable()) return Promise.reject(new Error('IndexedDB is unavailable'));
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_STATE)) {
          db.createObjectStore(STORE_STATE, { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains(STORE_RESOURCES)) {
          db.createObjectStore(STORE_RESOURCES, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => {
        dbPromise = null;
        reject(req.error || new Error('Failed to open IndexedDB'));
      };
    } catch (err) {
      dbPromise = null;
      reject(err);
    }
  });
  return dbPromise;
}

export async function idbSaveState(state, scopeKey = 'primary') {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_STATE, 'readwrite');
    const store = tx.objectStore(STORE_STATE);
    store.put({ key: scopeKey, state, updatedAt: Date.now() });
    tx.oncomplete = () => resolve({ ok: true });
    tx.onerror = () => reject(tx.error || new Error('IndexedDB write failed'));
    tx.onabort = () => reject(tx.error || new Error('IndexedDB write aborted'));
  });
}

export async function idbLoadState(scopeKey = 'primary') {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_STATE, 'readonly');
    const req = tx.objectStore(STORE_STATE).get(scopeKey);
    req.onsuccess = () => resolve(req.result?.state || null);
    req.onerror = () => reject(req.error || new Error('IndexedDB read failed'));
  });
}

export async function idbClearState(scopeKey = 'primary') {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_STATE, 'readwrite');
    tx.objectStore(STORE_STATE).delete(scopeKey);
    tx.oncomplete = () => resolve({ ok: true });
    tx.onerror = () => reject(tx.error || new Error('IndexedDB clear failed'));
  });
}

// Uploaded Resource Library persistence
export async function idbSaveResource(record) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_RESOURCES, 'readwrite');
    tx.objectStore(STORE_RESOURCES).put(record);
    tx.oncomplete = () => resolve({ ok: true });
    tx.onerror = () => reject(tx.error || new Error('Failed to store uploaded file'));
  });
}

export async function idbListResources() {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_RESOURCES, 'readonly');
    const req = tx.objectStore(STORE_RESOURCES).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error || new Error('Failed to list uploaded files'));
  });
}

export async function idbDeleteResource(id) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_RESOURCES, 'readwrite');
    tx.objectStore(STORE_RESOURCES).delete(id);
    tx.oncomplete = () => resolve({ ok: true });
    tx.onerror = () => reject(tx.error || new Error('Failed to delete uploaded file'));
  });
}

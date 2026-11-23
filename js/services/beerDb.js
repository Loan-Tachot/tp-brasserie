let databasePromise;

export function initDB() {
  if (databasePromise) {
    return databasePromise;
  }

  databasePromise = new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB n’est pas disponible dans ce navigateur."));
      databasePromise = undefined;
      return;
    }

    const request = indexedDB.open("BeerDB", 1);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      const transaction = event.target.transaction;
      const store = db.objectStoreNames.contains("beers")
        ? transaction.objectStore("beers")
        : db.createObjectStore("beers", { keyPath: "id" });

      if (!store.indexNames.contains("name")) {
        store.createIndex("name", "name", { unique: false });
      }
    };

    request.onsuccess = (event) => {
      const db = event.target.result;
      db.onversionchange = () => {
        db.close();
        databasePromise = undefined;
      };
      resolve(db);
    };

    request.onerror = () => {
      databasePromise = undefined;
      reject(request.error);
    };

    request.onblocked = () => {
      databasePromise = undefined;
      reject(new Error("La base est bloquée par un autre onglet."));
    };
  });

  return databasePromise;
}

function waitForTransaction(transaction) {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

export async function addBeer(db, beer) {
  const transaction = db.transaction("beers", "readwrite");
  transaction.objectStore("beers").add(beer);
  await waitForTransaction(transaction);
}

export async function saveBeers(db, beers) {
  const transaction = db.transaction("beers", "readwrite");
  const store = transaction.objectStore("beers");
  beers.forEach((beer) => store.put(beer));
  await waitForTransaction(transaction);
}

export function getAllBeers(db) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("beers", "readonly");
    const request = transaction.objectStore("beers").getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

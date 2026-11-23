import { fetchBeers } from "../services/beerApi.js";
import {
  addBeer,
  getAllBeers,
  initDB,
  saveBeers,
} from "../services/beerDb.js";
import {
  bindEvents,
  clearAddForm,
  focusAddForm,
  renderBeers,
  setLoading,
  showMessage,
} from "../ui/beerView.js";

let db;
let beers = [];

async function runWithLoading(action) {
  setLoading(true);
  try {
    await action();
  } catch (error) {
    showMessage(`Erreur : ${error.message}`, "error");
  } finally {
    setLoading(false);
  }
}

async function loadCatalogue() {
  await runWithLoading(async () => {
    showMessage("Ouverture de la base locale…");
    db = await initDB();
    beers = await getAllBeers(db);

    if (beers.length === 0) {
      try {
        const apiBeers = await fetchBeers();
        await saveBeers(db, apiBeers);
        beers = await getAllBeers(db);
        showMessage(`${beers.length} bière(s) importée(s) depuis l’API.`);
      } catch (error) {
        showMessage(`Mode hors connexion : ${error.message}`, "error");
      }
    } else {
      showMessage(`${beers.length} bière(s) chargée(s) depuis IndexedDB.`);
    }

    renderBeers(beers);
  });
}

async function refreshCatalogue() {
  await runWithLoading(async () => {
    showMessage("Actualisation depuis l’API…");

    try {
      const apiBeers = await fetchBeers();
      await saveBeers(db, apiBeers);
      beers = await getAllBeers(db);
      renderBeers(beers);
      showMessage("Catalogue actualisé. Les bières locales ont été conservées.");
    } catch (error) {
      beers = await getAllBeers(db);
      renderBeers(beers);

      if (beers.length > 0) {
        showMessage(`Mode hors connexion : ${beers.length} bière(s) locale(s) affichée(s).`);
      } else {
        throw error;
      }
    }
  });
}

function searchBeers(query) {
  const normalizedQuery = query.toLocaleLowerCase("fr");
  const results = beers.filter((beer) =>
    (beer.name || "").toLocaleLowerCase("fr").includes(normalizedQuery),
  );

  renderBeers(results);
  showMessage(`${results.length} résultat(s) dans les données locales.`);
}

function showRandomBeer() {
  if (beers.length === 0) {
    showMessage("Le catalogue est vide. Chargez-le d’abord.");
    return;
  }

  const beer = beers[Math.floor(Math.random() * beers.length)];
  renderBeers([beer]);
  showMessage("Fiche choisie au hasard dans le catalogue local.");
}

async function addLocalBeer({ name, description }) {
  if (!db) {
    showMessage("La base locale est encore en cours d’ouverture.", "error");
    return;
  }

  if (!name) {
    showMessage("Saisis un nom pour la bière.", "error");
    return;
  }

  await runWithLoading(async () => {
    const beer = {
      id: `local-${crypto.randomUUID()}`,
      name,
      description,
      tagline: "Ajoutée localement",
    };

    await addBeer(db, beer);
    beers.push(beer);
    renderBeers(beers);
    clearAddForm();
    showMessage("Bière enregistrée dans IndexedDB.");
  });
}

export async function startApp({ view } = {}) {
  bindEvents({
    onSearch: searchBeers,
    onRefresh: refreshCatalogue,
    onRandom: showRandomBeer,
    onAdd: addLocalBeer,
  });

  await loadCatalogue();

  if (view === "library") {
    renderBeers(beers);
    showMessage("Mes bières enregistrées dans IndexedDB.");
  } else if (view === "add") {
    focusAddForm();
    showMessage("Ajoute une bière : elle sera enregistrée localement.");
  }
}

const catalogue = document.querySelector("#catalogue");
const status = document.querySelector("#statut");
const searchForm = document.querySelector("#recherche-form");
const searchInput = document.querySelector("#nom");
const addForm = document.querySelector("#ajout-form");
const addNameInput = document.querySelector("#nouveau-nom");
const addDescriptionInput = document.querySelector("#nouvelle-description");
const buttons = document.querySelectorAll("button");

export function renderBeers(beers) {
  catalogue.replaceChildren();

  if (beers.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Aucune bière à afficher.";
    catalogue.appendChild(message);
    return;
  }

  beers.forEach((beer) => {
    const card = document.createElement("article");
    card.classList.add("carte");

    const title = document.createElement("h2");
    title.textContent = beer.name || "Bière sans nom";
    card.appendChild(title);

    if (beer.tagline) {
      const tagline = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = beer.tagline;
      tagline.appendChild(strong);
      card.appendChild(tagline);
    }

    if (beer.description) {
      const description = document.createElement("p");
      description.textContent = beer.description;
      card.appendChild(description);
    }

    if (beer.abv !== undefined && beer.abv !== null) {
      const alcohol = document.createElement("p");
      alcohol.textContent = `Taux d'alcool : ${beer.abv}%`;
      card.appendChild(alcohol);
    }

    const imageUrl =
      beer.image_url ||
      (beer.image?.startsWith("http")
        ? beer.image
        : beer.image
          ? `https://punkapi.dev/api/v3/images/${beer.image}`
          : "");

    if (imageUrl) {
      const image = document.createElement("img");
      image.src = imageUrl;
      image.alt = `Image de ${beer.name || "la bière"}`;
      image.loading = "lazy";
      card.appendChild(image);
    }

    catalogue.appendChild(card);
  });
}

export function showMessage(message, type = "info") {
  status.textContent = message;
  status.classList.toggle("erreur", type === "error");
}

export function setLoading(isLoading) {
  buttons.forEach((button) => {
    button.disabled = isLoading;
  });
}

export function clearAddForm() {
  addForm.reset();
}

export function focusAddForm() {
  addForm.scrollIntoView({ behavior: "smooth", block: "center" });
  addNameInput.focus();
}

export function bindEvents({ onSearch, onRefresh, onRandom, onAdd }) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    onSearch(searchInput.value.trim());
  });

  addForm.addEventListener("submit", (event) => {
    event.preventDefault();
    onAdd({
      name: addNameInput.value.trim(),
      description: addDescriptionInput.value.trim(),
    });
  });

  document.querySelector("#actualiser").addEventListener("click", onRefresh);
  document.querySelector("#aleatoire").addEventListener("click", onRandom);
}

const API_BASE = "https://punkapi.dev/api/v3";

export async function fetchBeers() {
  const response = await fetch(`${API_BASE}/beers?page=1&per_page=10`);

  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status} pendant le chargement de l’API.`);
  }

  const beers = await response.json();
  if (!Array.isArray(beers)) {
    throw new Error("La réponse de l’API n’est pas une liste de bières.");
  }

  return beers.map((beer) => ({
    ...beer,
    image_url:
      beer.image_url ||
      (beer.image?.startsWith("http")
        ? beer.image
        : beer.image
          ? `${API_BASE}/images/${beer.image}`
          : ""),
  }));
}

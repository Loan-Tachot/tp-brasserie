import { startApp } from "./app/beerController.js";

if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("./sw.js")
    .then(() => console.log("Service Worker enregistré."))
    .catch((error) => {
      console.error("Échec de l’enregistrement du Service Worker :", error);
    });
}

const params = new URLSearchParams(window.location.search);
const view = params.get("view");

startApp({ view });

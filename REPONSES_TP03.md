# BrewMaster — réponses au TP03

## Questions

### 1. Enregistrer une bière ou installer BrewMaster

Enregistrer une bière écrit une donnée dans IndexedDB, dans le profil du navigateur et pour l’origine du site. Installer BrewMaster ajoute une entrée lançable comme une application et utilise les informations de présentation du manifeste. L’installation ne met pas automatiquement les fichiers du site en cache.

### 2. Rôle des champs du manifeste

- `name` : nom complet de l’application.
- `short_name` : nom court utilisé quand l’espace est limité, par exemple sous l’icône.
- `start_url` : page ouverte au lancement de l’application installée.
- `display` : mode d’affichage ; `standalone` ouvre l’application dans une fenêtre dédiée, sans l’interface habituelle des onglets du navigateur.
- `theme_color` : couleur d’interface utilisée par le navigateur, notamment autour de la fenêtre ou dans certaines interfaces système.
- `background_color` : couleur de fond prévue pendant le chargement et pour certaines présentations système.
- `icons` : icônes que le navigateur peut utiliser pour l’installation et le lancement.
- `id` : identifiant stable de l’application pour que le navigateur puisse reconnaître la même PWA.

### 3. `start_url` et icônes absentes

`start_url` indique l’URL que le navigateur doit ouvrir quand on lance l’application installée. Si les icônes sont absentes ou introuvables, le navigateur peut afficher un avertissement, utiliser une icône générique ou ne pas proposer l’installation selon le navigateur.

### 4. Pourquoi un manifeste ne suffit pas pour le hors-ligne

Le manifeste décrit l’identité et la présentation de l’application. Il ne télécharge ni ne conserve le HTML, le CSS, le JavaScript ou les données ; il faut une stratégie de cache avec un Service Worker pour rendre l’interface disponible hors connexion.

### 5. Partage des données IndexedDB

Les fenêtres d’un même profil navigateur et d’une même origine partagent généralement la même base IndexedDB. Le PC et le téléphone ont des stockages locaux distincts : les données ne sont pas synchronisées entre eux automatiquement.

### 6. Rôle du Service Worker

Un Service Worker est un script en arrière-plan lié à une origine qui peut intercepter certaines requêtes et, avec Cache Storage, servir des fichiers enregistrés. L’événement `install` seul ne met rien en cache ; sans fichiers précachés ni réponse hors ligne prévue, le navigateur ne peut pas reconstruire l’interface sans réseau.

## Vérifications réalisées

Le 23 novembre 2026, avec Live Server à l’adresse `http://127.0.0.1:5500/` dans le navigateur intégré de Codex :

- Au premier chargement connecté, 10 bières se sont affichées et l’application a confirmé leur enregistrement dans IndexedDB.
- Après rechargement, les 10 bières se sont affichées avec le statut « chargée(s) depuis IndexedDB ».
- La console a affiché « Service Worker enregistré. »

Le Service Worker de ce TP est volontairement minimal et ne met aucun fichier en cache. Ces vérifications ont été faites dans le navigateur intégré de Codex ; elles ne remplacent pas les contrôles d’installation demandés dans Chrome ou Edge. IndexedDB est propre au navigateur et au profil utilisés.

## Vérifications et captures restant à faire dans Chrome ou Edge

1. Démarrer le projet avec Live Server ou un autre serveur HTTP sur `localhost` (ne pas ouvrir `index.html` avec `file://`).
2. Dans DevTools → Application → Manifest, vérifier le nom, l’URL de démarrage et les deux icônes ; enregistrer la capture demandée.
3. Installer l’application depuis le menu Chrome ou Edge si l’option est proposée, la lancer depuis son icône et enregistrer une capture.
4. Dans Application → Service Workers, vérifier que `sw.js` est enregistré ; dans IndexedDB → `BeerDB` → `beers`, vérifier les données après fermeture et relancement.
5. Activer le mode hors connexion et observer la limite attendue : les fichiers de l’interface ne sont pas encore précachés, donc l’application ne doit pas être présentée comme fonctionnelle hors ligne.

Les captures d’installation et de DevTools doivent être ajoutées après ces manipulations ; elles ne sont pas simulées dans ce compte rendu.

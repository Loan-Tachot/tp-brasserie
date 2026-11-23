# BrewMaster / BieroScope — TP 4 et TP 5

## Lancer le projet

Ouvrir le dossier du projet avec un serveur local (par exemple Live Server), puis accéder à `http://127.0.0.1:5500/`. Ne pas ouvrir `index.html` directement avec `file://` : les modules JavaScript et le Service Worker nécessitent un serveur.

## Organisation du code (TP 5)

- `js/main.js` : point d’entrée, lecture des paramètres de raccourci et enregistrement du Service Worker.
- `js/app/beerController.js` : orchestration de l’application et des actions utilisateur.
- `js/services/beerApi.js` : accès à l’API Punk.
- `js/services/beerDb.js` : création et accès à IndexedDB.
- `js/ui/beerView.js` : affichage des fiches et liaison des événements de l’interface.
- `sw.js` : cache de l’application, stratégie hors ligne et suppression des anciennes versions BrewMaster.

## Fonctionnalités des TP 4 et 5

- Le Service Worker met en cache les fichiers de l’application et fournit `index.html` lors d’une navigation hors ligne.
- Les bières sont conservées dans IndexedDB. Le catalogue local reste consultable sans réseau.
- L’actualisation récupère les bières de l’API et les enregistre sans supprimer les fiches locales.
- Le formulaire permet d’ajouter une fiche locale.
- Le manifeste fournit deux raccourcis : « Mes bières » (`?view=library`) et « Ajouter une bière » (`?view=add`).
- Le code est séparé en modules par responsabilité.

## Vérifications manuelles à effectuer dans le navigateur

- [ ] Ouvrir l’application en ligne et vérifier l’affichage des fiches.
- [ ] Recharger la page et vérifier le chargement depuis IndexedDB.
- [ ] Ajouter une bière locale et vérifier qu’elle reste présente après rechargement.
- [ ] Tester la recherche, l’affichage aléatoire et le bouton d’actualisation.
- [ ] Mettre le navigateur hors ligne, recharger et vérifier que l’application et les données locales restent accessibles.
- [ ] Vérifier dans DevTools que le Service Worker est actif et que le cache `brewmaster-static-v3` contient les fichiers de l’application.
- [ ] Tester les URLs `/?view=library` et `/?view=add`.
- [ ] Vérifier les raccourcis du manifeste depuis l’application installée, si l’installation est demandée dans le sujet.

## Réponses de synthèse — TP 4

1. IndexedDB conserve des données structurées (les fiches de bière) ; elle ne sert pas à stocker les fichiers HTML, CSS ou JavaScript.
2. Le Service Worker ne manipule pas le DOM, mais il peut utiliser les API de stockage du navigateur, dont IndexedDB.
3. Une version de cache permet de remplacer proprement les ressources de l’application. La suppression des anciennes versions évite de garder des fichiers obsolètes.
4. Après l’installation ou la mise à jour du Service Worker, un rechargement permet à la page d’être contrôlée par le nouveau worker.
5. Hors ligne, une fiche déjà enregistrée dans IndexedDB peut être affichée. Une nouvelle fiche distante ne peut pas être récupérée de l’API sans réseau.
6. Le cache du Service Worker sert les ressources de l’application ; IndexedDB conserve les données métier. Les deux stockages ont des rôles et des cycles de mise à jour différents.

## Réponses de synthèse — TP 5

1. Un fichier monolithique mélange les responsabilités et rend l’évolution, la lecture et le débogage plus difficiles.
2. Une régression est une fonctionnalité qui marchait avant une modification et qui ne marche plus après. Il faut donc revérifier les fonctions existantes après le refactor.
3. `export` rend une fonction ou une valeur disponible à d’autres modules ; `import` permet de la réutiliser depuis un autre fichier.
4. Le cache doit changer de version quand les ressources de l’application changent. Le Service Worker supprime les anciens caches BrewMaster devenus inutiles.
5. Le manifeste décrit l’application installable et ses raccourcis ; le Service Worker met les ressources en cache et IndexedDB stocke les fiches.
6. Le cache contient les ressources statiques de l’application. IndexedDB contient les données structurées que l’application doit conserver et consulter.

Les cases de vérification restent à cocher après les essais réels dans le navigateur. Les captures d’écran demandées par le sujet doivent être réalisées dans l’environnement de rendu demandé par l’enseignant.

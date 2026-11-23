# BrewMaster Android — conteneur TWA du TP 06

Ce projet ouvre la PWA BrewMaster dans une Trusted Web Activity. Il ne transforme pas ses fichiers web en application native : la PWA doit rester publiée et accessible en HTTPS.

## Personnalisation déjà préparée

- Nom Android : `BrewMaster`.
- `namespace` et `applicationId` : `fr.fulbert.brewmaster`.
- Thème et icône adaptative aux couleurs BrewMaster.
- Activité Kotlin et manifeste référencent le nouveau thème/identifiant.

## À compléter après publication HTTPS

Dans `app/src/main/java/fr/fulbert/brewmaster/MainActivity.kt`, remplacer `https://REMPLACER-PAR-URL-PUBLIQUE/` par l’URL exacte, chemin compris, par exemple `https://exemple.fr/brewmaster/`. Vérifier depuis un téléphone Android que cette adresse est accessible avant de générer l’APK.

Pour obtenir une TWA sans barre du navigateur, héberger également `/.well-known/assetlinks.json` à la racine du domaine, avec le package `fr.fulbert.brewmaster` et l’empreinte SHA-256 du certificat debug réel. L’APK peut s’ouvrir sans cette association, mais elle n’est alors pas vérifiée et peut afficher l’interface du navigateur. Ne pas déclarer la TWA vérifiée sans avoir testé ce point.

## Construire l’APK de test

Dans Android Studio, ouvrir le dossier `pwa-to-apk`, attendre la synchronisation Gradle, puis lancer **Build > Build APK(s)**. Sous Windows, la commande équivalente est :

```powershell
.\gradlew.bat assembleDebug
```

L’APK debug sera créée dans `app/build/outputs/apk/debug/app-debug.apk`. L’installation et la recette sur téléphone ou émulateur restent à faire avec un appareil configuré et connecté.

## Points restant à effectuer dans le TP

- [ ] Publier BrewMaster sur une URL HTTPS et remplacer l’URL provisoire dans `MainActivity.kt`.
- [ ] Ouvrir la PWA sur téléphone et vérifier manifest, Service Worker et IndexedDB.
- [ ] Synchroniser Gradle et compiler l’APK debug.
- [ ] Relever l’empreinte SHA-256 debug via la tâche `signingReport`.
- [ ] Publier `assetlinks.json` sur le domaine contrôlé, ou consigner que le domaine n’est pas contrôlé.
- [ ] Installer l’APK et compléter la recette/captures du sujet.
- [ ] Répondre au bilan de la mission 7 et livrer l’APK avec le dépôt.

L’URL publique n’étant pas encore disponible, le lancement réel de la PWA, la vérification Digital Asset Links, l’installation et les captures ne sont pas validés.

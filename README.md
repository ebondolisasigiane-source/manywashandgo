# Site MANY WASH AND GO

Site vitrine construit avec [Astro](https://astro.build) (HTML, CSS, TypeScript).

## Commandes

| Commande          | Action                                         |
| ----------------- | ---------------------------------------------- |
| `npm install`     | Installe les dépendances                       |
| `npm run dev`     | Lance le site en local sur http://localhost:4321 |
| `npm run build`   | Génère le site final dans `dist/`              |

## Où modifier quoi

- **Téléphone, e-mail, réseaux, services, tarifs, avis** : `src/data/site.ts` (un seul fichier).
- **Couleurs et styles communs** : `src/styles/global.css` (variables en haut du fichier).
- **Pages** : `src/pages/` (accueil, à propos, devis, merci, pages de services).
- **Photos** : `src/assets/images/` (compressées automatiquement à la compilation).

## Mise en ligne (Netlify, gratuit)

1. Créer un compte sur netlify.com et y importer ce dossier (via GitHub ou glisser-déposer du dossier `dist/`).
2. Commande de build : `npm run build` — dossier publié : `dist`.
3. Le formulaire « devis » est détecté automatiquement par Netlify Forms.
   Dans *Site configuration → Forms → Form notifications*, ajouter une notification e-mail
   vers l’adresse qui doit recevoir les demandes.
4. Relier le domaine `manywashandgo.cd` dans *Domain management*.

> En local, le bouton « Envoyer ma demande » ne fonctionne pas (il a besoin de Netlify).
> Le bouton « Envoyer par WhatsApp » fonctionne partout.

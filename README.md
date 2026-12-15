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
- **Informations légales (RCCM, adresse, responsable…)** : objet `legal` dans `src/data/site.ts`. Les champs vides ne s’affichent pas.
- **Google Analytics / Search Console** : objet `integrations` dans `src/data/site.ts`.
- **Couleurs et styles communs** : `src/styles/global.css` (variables en haut du fichier).
- **Pages** : `src/pages/` (accueil, à propos, devis, merci, services, pages légales).
- **Photos** : `src/assets/images/` (compressées automatiquement à la compilation).

## Mise en ligne (Netlify, gratuit)

1. Sur netlify.com : *Add new site → Import from GitHub*, puis choisir le dépôt `manywashandgo`.
   Les réglages (build, HTTPS forcé, en-têtes de sécurité) sont lus automatiquement dans `netlify.toml`.
2. Le formulaire « devis » est détecté automatiquement par Netlify Forms.
   Dans *Site configuration → Forms → Form notifications*, ajouter une notification e-mail
   vers l’adresse qui doit recevoir les demandes.
3. Relier le domaine `manywashandgo.cd` dans *Domain management*. Le certificat HTTPS (gratuit) est créé automatiquement.

> En local, le bouton « Envoyer ma demande » ne fonctionne pas (il a besoin de Netlify).
> Le bouton « Envoyer par WhatsApp » fonctionne partout.

## Google Search Console (après la mise en ligne)

1. Aller sur https://search.google.com/search-console et ajouter la propriété « Préfixe d’URL » `https://manywashandgo.cd/`.
2. Choisir la vérification par **balise HTML**, copier la valeur `content="…"` et la coller dans
   `integrations.googleSiteVerification` (`src/data/site.ts`), puis republier.
3. Une fois vérifié : *Sitemaps* → ajouter `sitemap-index.xml`.

## Google Analytics

Créer une propriété GA4, copier l’identifiant `G-XXXXXXXXXX` dans `integrations.gaMeasurementId`.
Il ne se charge qu’après que le visiteur a cliqué sur « Accepter » dans le bandeau cookies.

## Sauvegardes

- **Code et contenus** : chaque modification envoyée sur GitHub est une sauvegarde complète et datée (historique illimité).
- **Versions en ligne** : Netlify garde toutes les versions publiées ; *Deploys → (une version) → Publish deploy* permet de revenir en arrière en un clic.
- **Demandes de devis** : stockées dans Netlify (*Forms*) et envoyées par e-mail ; exportables en CSV.
- **Vidéos d’origine** : dossier `videos-originales/`.

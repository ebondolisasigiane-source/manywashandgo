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

## Mise en ligne (Cloudflare Pages, gratuit)

1. **Créer le projet** : tableau de bord Cloudflare → *Workers & Pages → Create → Pages → Connect to Git*,
   choisir le dépôt `manywashandgo`, puis :
   - Framework preset : **Astro** ;
   - Build command : `npm run build` ; Build output directory : `dist` ;
   - Variable d'environnement `NODE_VERSION` = `22`.

   Le dossier `functions/` (envoi des devis) et le fichier `public/_headers` (en-têtes de sécurité) sont pris en compte automatiquement.
2. **Domaine** : *Custom domains → Set up a domain* → `manywashandgo.cd` (le domaine doit être géré par Cloudflare). Le certificat HTTPS est automatique.
3. **HTTPS forcé** : dans la zone `manywashandgo.cd` → *SSL/TLS → Edge Certificates* : activer **Always Use HTTPS** et **HSTS** ; mode SSL **Full (strict)**.
4. **www → domaine principal** : *Rules → Redirect Rules* → modèle « Redirect from WWW to root » (301).
5. **Formulaire de devis par e-mail (Resend)** :
   - créer un compte gratuit sur resend.com, ajouter le domaine `manywashandgo.cd` et copier les enregistrements DNS proposés dans Cloudflare (*DNS → Records*) ;
   - créer une clé API Resend ;
   - dans le projet Pages → *Settings → Variables and Secrets* : ajouter le **secret** `RESEND_API_KEY`,
     et si besoin `DEVIS_TO` (adresse qui reçoit les demandes, défaut `Infos@manywashandgo.cd`)
     et `DEVIS_FROM` (défaut `MANY WASH AND GO <devis@manywashandgo.cd>`) ;
   - redéployer, puis envoyer une demande test depuis la page Devis.
6. **Options Cloudflare à laisser désactivées** (elles injectent des scripts que la politique de sécurité du site bloquerait) : *Rocket Loader*, *Web Analytics* automatique, *Zaraz*. Si vous les activez, il faut adapter `Content-Security-Policy` dans `public/_headers`.
7. **Sécurité des comptes** : activer la double authentification (2FA) sur Cloudflare, GitHub et Resend.

> En local (`npm run dev`), le bouton « Envoyer ma demande » ne fonctionne pas : il a besoin de Cloudflare.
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
- **Versions en ligne** : Cloudflare Pages garde toutes les versions publiées ; *Deployments → (une version) → Rollback to this deployment* permet de revenir en arrière en un clic.
- **Demandes de devis** : chaque demande arrive par e-mail (boîte de réception = archive) ; l'historique des envois est aussi visible dans Resend (*Emails*).
- **Vidéos d’origine** : dossier `videos-originales/`.

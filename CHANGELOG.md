# Changelog — Choupidou (Shopify Hydrogen)

Toutes les évolutions notables du nouveau site de l'association **Choupidou** sont consignées dans ce fichier.

---

## [0.1.0] — 2026-12-04

### Architecture & Déploiement
- Initialisation du storefront **Shopify Hydrogen `2026-10`** avec **React Router 7**, **Tailwind CSS v4** et **Vite 8**, prêt pour **Shopify Oxygen** (runtime Worker sans API Node.js).
- Connexion en direct à la Storefront API Shopify (`dsun0g-i2.myshopify.com`) via `createShopifyRequestContext`, `createStorefrontClient`, `handleShopifyRoutes` et `handleShopifyRedirects`.
- Configuration du déploiement continu **Shopify Oxygen** via GitHub Actions (`.github/workflows/oxygen-deployment-1000187372.yml`).

### Design & Navigation
- Nouvelle identité visuelle chaleureuse sur fond **sable clair (`#FDF8EE`)** avec animation WebGL de **rayons de soleil (`SideRays`)** et typographie unifiée **`Outfit`**.
- **Header flottant en verre dépoli** avec le logo officiel Choupidou (CDN Shopify), 4 méga-menus (*L'association*, *L'application*, *Actualités*, *Nous aider*), accès direct *Boutique*, bouton *Connexion* (`video.choupidou.org`), CTA *Je fais un don* et tiroir mobile.
- **Footer global** avec newsletter *Choupinews*, liens officiels réseaux sociaux (Instagram, Facebook, LinkedIn, YouTube), badge officiel *Association reconnue d'intérêt général (66 %)* et mentions légales.

### Pages réalisées
- **Accueil (`/`)** : Hero *« L'Instant partagé »*, Bento Grid *« Pourquoi Choupidou ? »* + 3 étapes, section *Nos actions* en 3 panneaux extensibles, bloc *Ils nous soutiennent* + **simulateur de don 66 % → HelloAsso**, bloc *Bénévolat* et carrousel infini des partenaires (incluant **KEA**).
- **À propos (`/a-propos`)** : histoire officielle de l'association (CHU de Bordeaux, Nelly, Pierre, Thierry), frise visuelle du parcours + badge intérêt général, engagements et portraits des fondateurs.
- **Notre équipe (`/equipe`)** : les 3 visionnaires et galerie interactive de **badges 3D Lanyard (`three`)** pour les 7 pilotes (grille 4×2 sur desktop, carrousel horizontal tactile sur mobile).
- **Presse (`/presse`)** : retombées médias (*La Dépêche*, *INFO.FR*, *Radio France*, *Ici Gironde*, *Sud Ouest*, *L'Essentiel Bordeaux*) avec filtres *Presse écrite* / *Radio & Podcast* et contact médias.
- **Nos partenaires (`/partenaires`)** : mur filtrable des 13 partenaires + **simulateur mécénat entreprise (60 % IS)**.
- **Nos actions (`/nos-actions`)** : vitrine interactive en 3 chapitres (*Application Familles*, *Récolte de cadeaux*, *Boutique & Défis*) + manifeste *La réalité des familles*.

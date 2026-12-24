# Audit : berengier-architecture

Date : 2026-12-24. Diagnostic seul : aucune correction, aucune mise à jour, aucun déploiement.

**Lecture des preuves.** « PROUVÉ » = sortie de commande ou `fichier:ligne`. « SUPPOSÉ » = déduction non testée. Sauf mention contraire, les constats sont prouvés.

**Méthode.** `npm ci --ignore-scripts` a été lancé dans le projet. Typecheck, lint, build et `next start` ont été lancés dans une copie temporaire hors du projet, parce que `next lint` et `next build` peuvent créer ou réécrire des fichiers de configuration.

## 1. Verdict

1. **Sain, non corrompu** : fichiers lisibles, imports valides, lockfile synchronisé, aucun code malveillant ni secret trouvé.
2. **Déployable : OUI APRÈS CORRECTIONS.** Le typecheck et le build passent.
3. **Bug visible** : en arrivant directement sur `/residentiel`, les galeries, le carnet et la vidéo ne répondent pas (5 chargements sur 5).
4. **Sécurité** : Next.js 14.2.3 n'est plus maintenu. Plusieurs failles n'ont pas de correctif en 14.x.
5. **Docker** : le `Dockerfile` fourni ne sait lancer que le serveur de développement. Il ne convient pas à la production.

## 2. Problèmes, du plus grave au moins grave

Effort : S = moins de 2 h, M = une demi-journée à une journée, L = plusieurs jours.

| N° | Gravité | Catégorie | Constat | Preuve | Correction proposée | Effort |
|---|---|---|---|---|---|---|
| 1 | Bloquant | Fonctionnement | Sur `/residentiel` en accès direct (Google, favori, rechargement, liens `<a>`), l'hydratation échoue. Flèche des galeries sans effet, carnet sans commandes, vidéo qui ne démarre pas. L'agrandissement des photos marche. Tout marche en venant de l'accueil. | Erreurs React 418 et 422, 5/5 chargements. Clic sur « Vue suivante » : aucun changement. Voir l'explication sous le tableau. | Supprimer `app/loading.tsx` (inutile : pages statiques). À terme, gérer les galeries dans l'état React plutôt que dans `motionSite.js`. | S |
| 2 | Bloquant | Sécurité | Next.js 14.2.3 : version 14.x non maintenue, 1 entrée critique dans `npm audit --omit=dev`. | `package.json:13` ; [politique de support](https://nextjs.org/support-policy) ; section 3 | Passer à Next.js 16.5.3 (au minimum 16.5.2) avec React 19. | M |
| 3 | Bloquant (VPS) | Déploiement | Le `Dockerfile` n'a pas d'étape de production : il finit par `npm run dev`. Le compose monte le code source en volume. | `Dockerfile:7-13`, `docker-compose.yml:5-12` | Écrire une image de production (build puis serveur minimal ou fichiers statiques). | S |
| 4 | Important | Déploiement | Image basée sur Node 20, en fin de vie. | `Dockerfile:2` et `:7` ; [nodejs.org](https://nodejs.org/en/about/previous-releases) : Node 20 « EOL » | Node 24 LTS. | S |
| 5 | Important | Performance | `/residentiel` : 6 Mo au premier chargement mobile, 12,5 Mo d'images après défilement. LCP mobile de 26,1 s (Lighthouse, réseau lent simulé). | `sejour.jpg` = 2,57 Mo, chargé en fond CSS (`app/refonte.css:8`) ; `unoptimized` sur toutes les galeries (`components/Portfolio.tsx:16`) | Convertir `sejour.jpg` en WebP/AVIF avec une version mobile ; retirer `unoptimized` ou fournir plusieurs tailles. | M |
| 6 | Important | Poids | `public/` pèse 133 Mo, dont environ 105 Mo jamais utilisés par les pages : `3D/` (42 Mo), `sets/` (42 Mo), `DukeDSC_4803.jpg` (21 Mo). Ces fichiers seraient téléchargeables par tous, certains avec des noms qui semblent être ceux de clients ou de projets. | `du` ; 0 référence dans le code utilisé ; ex. `public/assets/3D/POURCHER BRINDAS 3_Scène 2.png` | Les sortir de `public/` après accord de ton ami. | S |
| 7 | Important | Déploiement | Pas de `.dockerignore`. `COPY . .` embarque `.next` et `public/`, et écrase les `node_modules` de l'image par ceux de la machine s'ils existent. | `Dockerfile:10-11` ; fichier absent du listing | Ajouter un `.dockerignore`. | S |
| 8 | Important | Légal | Aucune page de mentions légales pour un site professionnel français. Obligation légale à faire confirmer (SUPPOSÉ). | Liste des routes du build, liens du pied de page (`components/Footer.tsx`) | Ajouter la page et son lien. | S |
| 9 | Important | Sécurité | Aucun en-tête de sécurité (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy) ; `X-Powered-By: Next.js` exposé. | Réponses HTTP ; `next.config.js:2` est vide | Les définir dans Next.js ou le reverse proxy. | S |
| 10 | Important | Sécurité | L'optimiseur d'images accepte toute qualité (`q=33` accepté) : un tiers peut générer beaucoup de variantes et remplir le disque. Concerne l'auto-hébergement. | `/_next/image?...&q=33` → 200 ; [GHSA-3x4c-7xq6-9pq8](https://github.com/advisories/GHSA-3x4c-7xq6-9pq8) | Réglé par Next.js 16, ou par un export statique. | inclus dans 2 |
| 11 | Important | Qualité | `npm run lint` est inutilisable : aucune configuration ESLint, la commande ouvre un assistant interactif. Le build ne contrôle donc pas le lint. Aucun test dans le projet. | Sortie de `next lint` ; `package.json:9` | Configurer ESLint avec la migration (commande `next lint` retirée en v16). | S |
| 12 | Important | SEO | `/contact` est orpheline : aucun lien interne n'y mène. | Exploration des liens ; `components/ContentPage.tsx:18` l'exclut, le pied de page pointe vers `/residentiel#contact` | Ajouter un lien, ou rediriger la page. | S |
| 13 | Important | SEO local | Informations contradictoires : titre « Aix-en-Provence et Lyon », mais données structurées à Lyon seulement et texte « Basé à Lyon ». | `app/layout.tsx:12`, `:86-102` ; `components/ContentPage.tsx:82` | Choisir l'adresse réelle, puis aligner. | S |
| 14 | Mineur | SEO | Titres longs : accueil 73, résidentiel 89, santé 77 caractères. Descriptions longues : 190, 168, 170, 162. Trop courte : `/a-propos` (69). | Section 4 | Raccourcir ou compléter. | S |
| 15 | Mineur | SEO | H1 peu descriptifs : logo seul sur l'accueil, « Intérieurs. » sur `/residentiel`. | `app/page.tsx:22`, `app/residentiel/page.tsx:17` | Ajouter métier et ville. | S |
| 16 | Mineur | SEO | `/conception-video` répond 200 avec une balise `meta refresh`, pas une vraie redirection 308. | `curl -I` ; `app/conception-video/page.tsx:2` | Déclarer la redirection dans `next.config.js` ou le proxy. | S |
| 17 | Mineur | Icônes | `/favicon.ico` répond 404 (le fichier est dans `/assets/`). L'icône Apple est en SVG, format probablement ignoré par iOS (SUPPOSÉ). | HTTP 404 ; `app/layout.tsx:57-60` | `app/favicon.ico` et une icône PNG 180×180. | S |
| 18 | Mineur | SEO | La date `lastmod` du sitemap est celle du build, pour toutes les pages. | `app/sitemap.ts:5` | Mettre de vraies dates ou retirer le champ. | S |
| 19 | Mineur | Code mort | 20 composants sur 27 ne sont jamais utilisés. L'un est un formulaire de contact sans envoi (`ContactForm.tsx`). | Analyse des imports depuis les pages | Supprimer après accord. | S |
| 20 | Mineur | Poids | Les logos SVG contiennent des images PNG en base64 (`blanc_sf.svg` : 209 Ko). Fichiers de `public/` servis avec `max-age=0`. | `grep base64` ; en-têtes HTTP | Refaire de vrais SVG ; définir un cache long. | S |
| 21 | Mineur | Divers | `accueil-residentiel.png` est un JPEG. `sante3.webp` et `sante5.webp` sont identiques. Avertissement CSS `end`. README vide. Fins de ligne Windows. | `file`, `cmp`, sortie du build (`components/portfolio.css:5`) | Nettoyage au fil de l'eau. | S |

### Explication du problème n° 1 (cause prouvée)

`app/loading.tsx` place chaque page dans une zone Suspense, que React hydrate après le layout. Or `components/Motion.tsx:8` lance `animateSite()` dès que le layout est prêt. Cette fonction modifie le HTML de la page (texte du compteur, `components/motionSite.js:31`) avant son hydratation. React détecte l'écart, recrée tout le contenu, et les écouteurs de clic restent sur les anciens éléments.

| Version testée | Erreurs React | Galerie après un clic |
|---|---|---|
| D'origine | 418 et 422, 5/5 | bloquée, 5/5 |
| Copie temporaire sans `loading.tsx` | aucune, 5/5 | passe à la vue 2, 5/5 |

### Ce qui est sain

- **Intégrité** : 0 import cassé, 0 erreur de casse, 0 JSON invalide, 0 marqueur de conflit. PNG (sommes de contrôle), JPEG, WebP, SVG, MP4 et polices ont une structure valide.
- **Lockfile** : unique, version 3, synchronisé ; toutes les archives viennent de `registry.npmjs.org` avec un hachage d'intégrité.
- **Code suspect** : aucun script d'installation dans le projet, ni `.npmrc`, `.vscode`, hook, `eval`, `child_process` ou appel réseau. Aucune instruction cachée adressée à un assistant.
- **Secrets** : aucun trouvé, aucun fichier `.env`, aucune variable `NEXT_PUBLIC_`.
- **Surface applicative** : pas de route API, de Server Action, de middleware, de base ni d'authentification. Les deux `dangerouslySetInnerHTML` n'insèrent que des données fixes (`app/layout.tsx:147`, `components/ContentPage.tsx:31`). Une image distante est refusée (400).
- **Typecheck et build** : code de sortie 0, 15 pages statiques générées. Aucun `@ts-ignore`, `ignoreBuildErrors` ni `eslint-disable`.
- **JavaScript** : 87 à 101 Ko au premier chargement, ce qui est raisonnable.
- **Accessibilité** : axe ne relève aucune violation sur 7 pages ; Lighthouse 100 sur 3 pages ; focus clavier visible. Il reste des contrastes sur photo à vérifier à l'œil (accueil et résidentiel).
- **Liens internes et ancres** : aucun cassé. Une URL inconnue renvoie bien 404.

## 3. Dépendances

Installation : `npm ci --ignore-scripts` réussit (387 paquets). `npm ls` : aucun conflit. Un seul paquet installé a un script, `unrs-resolver` (outil d'ESLint) ; il n'a pas été lancé, car ni le build ni le lint n'en ont eu besoin. Aucun paquet manquant, inutilisé ou mal classé.

`npm audit` : 21 paquets vulnérables (2 critiques, 14 élevés, 5 modérés). En production seulement : 4 (1 critique, 3 élevés). Les autres concernent les outils de développement.

| Paquet | Installée | Cible | Problème | Risque de la mise à jour |
|---|---|---|---|---|
| next | 14.2.3 | 16.5.3 | Plus maintenu, nombreuses failles | Moyen. Voir ci-dessous. |
| react, react-dom | 18.3.1 | 19.3.1 | Next.js 15 et suivants demandent React 19 | Faible à moyen |
| @types/react | 18.3.1 | 19.3.x | À aligner sur React ; ajouter `@types/react-dom` | Faible |
| eslint | 8.57.0 | 9.x ou 10.x | Déprécié ; paquet direct | Faible : aucune configuration à migrer |
| eslint-config-next | 14.2.3 | 16.5.3 | Amène `glob` 10.3.10, vulnérable | Faible |
| postcss | 8.4.38 | 8.5.35 | Failles sur du CSS non fiable, absent ici | Faible |
| tailwindcss | 3.4.3 | rester en 3.4.x | La version 4 change la configuration, sans urgence | Élevé en v4 |
| typescript | 5.4.5 | 5.x récent | Suffisant pour Next.js 16 (5.1 minimum) | Faible ; éviter la v7 pour l'instant |
| lucide-react | 0.563.0 | rester en 0.x | La v1 retire les icônes de marques, utilisées dans `ContactSection.tsx:2` | Moyen en v1 (liste React SUPPOSÉE) |
| @types/node | 20.11.30 | 24.x | À aligner sur la version de Node | Faible |

**Paquets dépréciés.** `eslint` est direct. Il amène à lui seul les cinq autres : `rimraf` 3, `glob` 7, `inflight`, `@humanwhocodes/config-array` et `@humanwhocodes/object-schema`. Mettre ESLint à jour devrait tous les retirer (effort S, SUPPOSÉ).

### Next.js : ce qui te concerne vraiment

- Derniers correctifs de sécurité vérifiés en ligne : [16.5.2 et 15.5.31, le 15 décembre 2026](https://nextjs.org/blog/december-2026-security-release). npm propose déjà 16.5.3.
- 14.x et 13.x sont listées « Unsupported ». Next.js 15 n'est maintenu que jusqu'au **31 janvier 2027** : mieux vaut passer directement à la 16.
- `npm audit` propose 14.2.35, mais cela ne suffit pas : plusieurs failles n'ont pas de correctif en 14.x.
- **Applicables ici** en auto-hébergement : déni de service par l'optimiseur d'images ([GHSA-g77x-44xx-532m](https://github.com/advisories/GHSA-g77x-44xx-532m)) et saturation du disque ([GHSA-3x4c-7xq6-9pq8](https://github.com/advisories/GHSA-3x4c-7xq6-9pq8)).
- **Probablement non applicables en l'état** (SUPPOSÉ) : contournement du middleware (il n'y en a pas) ; exécution de code via [SVG](https://github.com/advisories/GHSA-2464-fhr4-w9xw) ou [AVIF](https://github.com/advisories/GHSA-2xp9-vwfh-vxw4), car ces failles passent par `sharp`, absent ici ; failles des Server Actions (il n'y en a pas).
- **Piège** : au démarrage, Next.js conseille d'installer `sharp`. Ne le fais pas sur la 14.2.3 ; mets d'abord Next.js à jour.

### Effet de la migration vers Next.js 16 sur ce code

D'après le [guide officiel](https://nextjs.org/docs/app/guides/upgrading/version-16) ; migration non testée.

| Changement | Présent ici ? |
|---|---|
| `params`, `searchParams`, `cookies()`, `headers()` asynchrones | Non utilisés |
| `middleware` renommé `proxy`, `next/legacy/image`, `images.domains` | Non utilisés |
| `next lint` retiré | Oui, `package.json:9` |
| `priority` déprécié au profit de `preload` ([doc](https://nextjs.org/docs/app/api-reference/components/image)) | Oui, `app/page.tsx:24` et `:29`, `components/Header.tsx:33`, `app/loading.tsx:13` |
| `scroll-behavior: smooth` n'est plus neutralisé pendant la navigation | Oui, `app/globals.css:10` ; ajouter `data-scroll-behavior="smooth"` |
| Turbopack par défaut pour le build | Pas de configuration webpack, donc a priori sans effet |
| Node 20.9 minimum | Prendre Node 24 |

## 4. SEO par page (HTML rendu par `next start`)

Toutes ces pages ont `lang="fr"`, une canonical correcte vers `https://atelier-berengier.fr`, Open Graph et Twitter complets, `index, follow`, et leur contenu dans le HTML sans JavaScript.

| URL | HTTP | Title (longueur) | Description (longueur) | H1 | Remarque |
|---|---|---|---|---|---|
| `/` | 200 | Architecte d'intérieur à Aix-en-Provence et Lyon… (73) | 190 | 1 (logo) | Très peu de texte visible ; pied de page masqué en CSS |
| `/residentiel` | 200 | Architecture d'intérieur résidentielle à Aix… (89) | 126 | 1 | H1 « Intérieurs. » |
| `/sante` | 200 | Aménagement de cabinets médicaux… (77) | 121 | 1 | Bon contenu |
| `/architecte-interieur-lyon` | 200 | Architecte d'intérieur à Lyon… (54) | 168 | 1 | |
| `/services` | 200 | Services d'architecture d'intérieur… (60) | 155 | 1 | |
| `/plans-3d-architecture` | 200 | Plans et rendus 3D d'architecture… (58) | 162 | 1 | |
| `/permis-de-construire-lyon` | 200 | Permis de construire à Lyon… (52) | 154 | 1 | |
| `/a-propos` | 200 | Quentin Bérengier… (42) | 69 | 1 (masqué visuellement) | Description courte |
| `/contact` | 200 | Contact… (32) | 170 | 1 | Aucun lien interne vers elle |
| `/conception-video` | 200 | titre de l'accueil | celle de l'accueil | 0 | Redirection par `meta refresh` |
| `/inexistante` (test) | 404 | titre de l'accueil | celle de l'accueil | 1 | Vraie 404 ; titre à personnaliser |

- **Duplication** : aucune entre les pages du sitemap, aucun titre par défaut « Create Next App ».
- **robots.txt et sitemap.xml** : présents et cohérents, 9 URL. Aucune URL localhost dans les balises, aucun `noindex` oublié.
- **URL** : propres ; `/services/` redirige en 308 vers `/services`. Site monolingue, donc `hreflang` inutile.
- **Données structurées** : JSON valide (`WebSite`, `ProfessionalService`, `BreadcrumbList`), adapté à l'activité. À corriger : la localisation (n° 13).
- **Textes alternatifs** : présents partout ; vides seulement sur les deux photos décoratives de l'accueil.

### Lighthouse mobile (mesures locales, une seule mesure par page)

| Page | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | Poids |
|---|---|---|---|---|---|---|
| `/` | 90 | 100 | 100 | 100 | 2,9 s | 670 Kio |
| `/residentiel` | 68 | 100 | 96 | 100 | 26,1 s | 5 989 Kio |
| `/sante` | 84 | 100 | 100 | 100 | 4,2 s | 1 257 Kio |

## 5. Variables d'environnement, services et déploiement

- **Variables requises : aucune.** Le code ne lit jamais `process.env`. L'adresse du site est écrite dans `lib/site.ts:3`.
- **Services à créer : aucun.** Ni base, ni stockage, ni e-mail, ni authentification, ni migration. Le contact passe par des liens e-mail et téléphone.
- **À prévoir** : le nom de domaine et son certificat HTTPS.
- **Linux** : build et exécution réussis sous Linux (WSL2). Aucun problème de casse ni chemin Windows. Seule écriture sur disque : le cache d'images de Next.js (`.next/cache`).

| Critère | Vercel | VPS avec Docker (Dokploy) |
|---|---|---|
| Mise en route | Très simple | Image de production à écrire |
| Coût | L'offre gratuite est réservée à un usage [personnel ou non commercial](https://vercel.com/legal/terms) ; ce site est professionnel, donc offre payante | Inclus si tu as déjà un VPS |
| Images | Optimisation gérée par Vercel | À ta charge |
| Sécurité | Une partie des failles est neutralisée par la plateforme | Mises à jour à ta charge |
| Adapté au projet ? | Oui, mais surdimensionné | Oui |

**Recommandation : VPS avec Dokploy, en export statique** (`output: "export"`, servi par nginx ou Caddy). Les 15 pages sont déjà statiques. Sans serveur Next.js en ligne, les failles d'exécution du serveur ne sont plus exposées. Contrepartie : l'optimiseur d'images disparaît, donc les images doivent être préparées avant. Faisabilité SUPPOSÉE, non testée. Si tu n'as pas de VPS, prends Vercel en offre payante.

## 6. Plan de correction

**D'abord, ce qui bloque le déploiement**

1. Créer un dépôt Git, pour pouvoir revenir en arrière.
2. Supprimer `app/loading.tsx` et vérifier les galeries en accès direct (n° 1).
3. Passer à Next.js 16.5.3, React 19 et Node 24, configurer ESLint, puis retester toutes les pages (n° 2, 4, 10, 11).
4. Écrire l'image de production et le `.dockerignore` (n° 3, 7).

**Ensuite, avant la mise en ligne publique**

5. Alléger `sejour.jpg` et les galeries (n° 5).
6. Sortir les fichiers inutilisés de `public/` (n° 6).
7. Ajouter les mentions légales et les en-têtes de sécurité (n° 8, 9).
8. Corriger la localisation et le lien vers `/contact` (n° 12, 13).

**Enfin, le confort**

9. Titres, descriptions, H1, favicon, redirection, sitemap (n° 14 à 18).
10. Code mort et petits nettoyages (n° 19 à 21).

## 7. Non vérifié

| Contrôle | Raison |
|---|---|
| Historique Git, `git fsck`, secrets dans l'historique | Le projet reçu n'est pas un dépôt Git |
| Origine du lockfile | `package-lock.json`, `node_modules` et un `.next` de développement dataient déjà du 24/12 à 12 h 34, avant l'audit : le lockfile a pu être régénéré sur cette machine |
| Construction de l'image Docker | Non lancée ; l'analyse du `Dockerfile` suffit à conclure |
| Migration Next.js 16 et export statique | Non testés : mise à jour exclue de la mission |
| Domaine `atelier-berengier.fr`, ancien site, liens des réseaux sociaux | Aucun appel externe lié au projet n'a été fait |
| Safari, Firefox, vrais téléphones | Tests faits seulement avec Chromium 156, écrans mobile et bureau simulés |
| Contrastes sur photo | axe ne sait pas les calculer |
| Performances réelles | Mesures locales, réseau simulé |
| Lecture complète des vidéos | Structure valide et démarrage confirmé, pas de décodage intégral |

## 8. Questions à poser à ton ami

1. As-tu le dépôt Git d'origine et son historique ? Le `package-lock.json` vient-il de toi ?
2. Le domaine `atelier-berengier.fr` est-il acheté, et qui le gère ? Un site y est-il déjà en ligne, avec des adresses à rediriger ?
3. Quelle est l'adresse professionnelle réelle : Lyon, Aix-en-Provence ou les deux ?
4. Peux-tu fournir les mentions légales (statut, SIRET, hébergeur) ?
5. Les dossiers `3D/`, `sets/` et la photo `DukeDSC_4803.jpg` peuvent-ils être retirés ? As-tu les droits sur les photos et l'accord des clients pour les plans publiés ?
6. As-tu une licence web pour les polices Recoleta et JUST Sans ?
7. Un formulaire de contact est-il prévu, ou les liens e-mail et téléphone suffisent-ils ?
8. Les plans `sante3` et `sante5` sont identiques sous deux légendes différentes : est-ce voulu ?
9. Quel hébergement et quel budget sont prévus ?

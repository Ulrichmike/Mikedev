# Mike Weda — Portfolio

Portfolio de **Mike Weda, Digital Product Builder** basé à Douala.
Next.js 16 (App Router), React 19, Tailwind CSS v4, Motion.

## Démarrer en local

```bash
npm install
cp .env.example .env.local   # puis renseigner les valeurs
npm run dev                  # http://localhost:3000
```

## Où modifier le contenu

| Contenu | Fichier |
|---|---|
| Profil, bio, services, méthode, stack, parcours, témoignages | `src/data/portfolioData.ts` |
| Projets et études de cas | `src/data/projects.ts` |
| Captures des projets | `public/projects/<dossier>/` |

Règles du contenu :

- **Rien n'est inventé.** Un champ vide (année, rôle, résultats…) est simplement masqué en production.
- En `npm run dev`, chaque étude de cas affiche un encadré listant ce qu'il reste à compléter, et les captures prévues mais absentes apparaissent comme emplacements « à fournir ».
- La section Témoignages n'apparaît que si `testimonialsData` contient de vrais témoignages.

## Refaire les captures des sites

```bash
npm run capture              # tous les projets
npm run capture -- eventage  # un seul dossier
```

Le script utilise Google Chrome déjà installé (sinon `CHROME_PATH=...`).
La liste des pages se modifie en haut de `scripts/capture-projects.mjs`.
Après une capture pleine page, reporter la hauteur affichée dans `fullVisual.height` du projet.

## Variables d'environnement

Voir `.env.example`.

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Adresse publique : images de partage, sitemap, robots |
| `RESEND_API_KEY` | Envoi des messages du formulaire de contact |
| `CONTACT_FROM_EMAIL` | Expéditeur, sur un domaine vérifié chez Resend |
| `CONTACT_TO_EMAIL` | Destinataire des messages (par défaut : l'email du profil) |

Sans `RESEND_API_KEY`, le formulaire affiche une erreur et invite à écrire directement par email.

## Déployer sur Vercel

1. Importer le dépôt sur [vercel.com/new](https://vercel.com/new).
2. Renseigner les variables d'environnement ci-dessus.
3. Activer **Analytics** dans l'onglet du projet (mesure d'audience déjà intégrée).
4. Brancher le nom de domaine, puis mettre à jour `NEXT_PUBLIC_SITE_URL`.

## Commandes

```bash
npm run dev      # développement
npm run build    # build de production
npm run start    # serveur de production (après build)
npm run lint     # vérification du code
npm test         # tests automatisés
npm run capture  # captures des sites des projets
```

## Qualité et CI

Le dépôt contient une workflow GitHub Actions qui exécute le lint, les tests et le build sur chaque push vers `main`/`master` et sur chaque pull request.

Avant un déploiement :

1. Configurez `NEXT_PUBLIC_SITE_URL` avec l’URL publique finale.
2. Vérifiez et configurez `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` et `CONTACT_TO_EMAIL` sur l’hébergeur.
3. Vérifiez l’URL LinkedIn dans `src/data/portfolioData.ts`.
4. Ajoutez les témoignages réels dans `testimonialsData` uniquement lorsqu’ils sont vérifiables.
5. Ajoutez les périodes réelles du parcours dans `journeySteps`.

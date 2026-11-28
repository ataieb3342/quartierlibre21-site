# Site de Quartier Libre 21

Site vitrine de l'association Quartier Libre 21 (Chenôve) : missions, accompagnement des 16-30 ans, événements, contact.

- **Pour modifier un texte ou ajouter un événement**, pas besoin de code : voir [GUIDE-EDITION.md](GUIDE-EDITION.md).
- **Pour les développeur·ses** : la suite de ce fichier.

## Principes

1. Tout appartient à l'asso : dépôt GitHub, compte Netlify et nom de domaine sont au nom de l'asso, pas d'un bénévole.
2. N'importe quel·le dev doit pouvoir reprendre le site : stack standard, pas de base de données, tout le contenu est dans `content/`.
3. Les accès (mots de passe, clés) sont dans le gestionnaire de mots de passe de l'asso, **jamais dans ce dépôt**.

## Stack

| Brique | Rôle |
|---|---|
| [Next.js](https://nextjs.org) 16 (App Router) | Le site. Toutes les pages sont pré-générées (statiques). |
| [Keystatic](https://keystatic.com) | Interface d'édition sur `/keystatic`. Le contenu est stocké en fichiers YAML dans `content/`, et chaque modification devient un commit Git. |
| Tailwind CSS 4 | Styles. Les couleurs sont dans `src/app/(site)/globals.css`. |
| Netlify (offre gratuite) | Hébergement. Rebuild automatique à chaque commit. |

Aucun cookie, aucun traceur, aucun formulaire : rien à déclarer côté RGPD au-delà des mentions légales.

## Démarrer en local

Node 22 recommandé.

```bash
npm install
npm run dev
```

- Site : http://localhost:3000
- Interface d'édition : http://localhost:3000/keystatic. En local, elle écrit directement dans `content/`.

Avant de pousser : `npm run lint && npm run build`.

## Où est quoi

```
content/                  ← tout le contenu éditable (YAML)
  infos.yaml              ← nom, mail, adresse, réseaux, mentions légales
  accueil.yaml, actions.yaml, jeunes.yaml
  evenements/*.yaml       ← un fichier par événement
public/images/evenements/ ← visuels des événements (ajoutés via Keystatic)
keystatic.config.ts       ← modèle de contenu (les champs proposés dans l'interface)
src/app/(site)/           ← les pages du site
src/app/keystatic/        ← interface d'édition
src/lib/content.ts        ← lecture du contenu
src/components/           ← composants partagés
```

Pour ajouter un champ éditable : le déclarer dans `keystatic.config.ts`, l'afficher dans la page concernée, puis renseigner sa valeur (via `/keystatic` ou dans le YAML).

## Mise en ligne (à faire une fois)

### 1. Dépôt GitHub

Le dépôt doit être dans une **organisation GitHub au nom de l'asso** (gratuit), avec au moins 2 propriétaires.

### 2. Netlify

1. Créer le compte Netlify **avec l'adresse mail de l'asso**.
2. *Add new project → Import an existing project → GitHub*, choisir ce dépôt. Netlify détecte Next.js tout seul (`netlify.toml`).
3. À ce stade, le site est en ligne, mais `/keystatic` ne fonctionne pas encore en production.

### 3. Activer l'édition en ligne (Keystatic en mode GitHub)

1. En local, créer un `.env.local` avec `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO=<organisation>/<dépôt>`.
2. `npm run dev`, ouvrir http://localhost:3000/keystatic. Keystatic propose de créer une **GitHub App** : la créer **dans l'organisation de l'asso**.
3. Keystatic écrit alors dans `.env.local` les variables `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` et `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
4. Copier ces 5 variables dans Netlify (*Site configuration → Environment variables*) **et** dans le gestionnaire de mots de passe de l'asso. Ne jamais commiter `.env.local`.
5. Dans les réglages de la GitHub App, ajouter l'URL de callback de production : `https://<domaine>/api/keystatic/github/oauth/callback`.
6. Relancer un déploiement Netlify. `/keystatic` en ligne demande maintenant de se connecter avec GitHub.

Chaque personne qui édite a besoin d'un **compte GitHub** (gratuit) ajouté à l'organisation avec le droit d'écriture sur ce dépôt.

### 4. Nom de domaine

Acheté **au nom de l'asso** (environ 10 €/an), puis branché dans Netlify (*Domain management*). Penser à mettre à jour l'URL de callback de la GitHub App.

## À compléter avant la mise en ligne

Ces valeurs sont des brouillons. Elles se corrigent toutes dans `/keystatic` :

- [ ] **Infos de l'asso** : adresse exacte, mail de contact, réseaux sociaux, responsable de publication, numéro RNA.
- [ ] **Conférence de janvier** : date (actuellement provisoire au 30/01/2027), heure, thème, intervenant·e·s, visuel.
- [ ] **Jeunes 16-30** : lien vers le dossier de ressources (Google Drive).
- [ ] Faire relire et valider tous les textes par l'asso.
- [ ] Charte graphique : changer les couleurs dans `src/app/(site)/globals.css` et ajouter un logo.
- [ ] Mentions légales : vérifier l'adresse postale de l'hébergeur (Netlify) dans ses conditions d'utilisation, et la changer si l'hébergeur change.

## Dons et adhésions

Pas de paiement sur le site. Si l'asso collecte en ligne, créer une page **HelloAsso** et renseigner son lien dans *Infos de l'asso* : il apparaît automatiquement sur la page Contact.

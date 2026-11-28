@AGENTS.md

# Contexte projet

Site vitrine de l'association Quartier Libre 21 (Chenôve). Lire `README.md` (stack, structure) et `GUIDE-EDITION.md` (public non-dev).

Direction artistique : l'affichage de quartier. Archivo condensée très grasse en capitales pour les titres (classe `.affiche`), Archivo normale pour le texte, aplats bleu nuit / jaune / rouge, macaron « 21 ». Tokens dans `src/app/(site)/globals.css` : ne pas introduire de couleur en dur.

Dépôt : **provisoirement** sur le compte perso `ataieb3342` (décision du 28/11/2026). Il doit être transféré vers une organisation GitHub de l'asso avant la mise en ligne (procédure dans le README). Ne rien configurer (Netlify, GitHub App Keystatic) qui dépende du compte perso sans le signaler.

Règles :
- Le contenu vit dans `content/` et doit rester éditable via Keystatic : tout nouveau texte visible passe par `keystatic.config.ts`, pas en dur dans le JSX.
- Mobile d'abord, accessibilité (contrastes AA, navigation clavier, `alt` sur les images), aucun traceur ni cookie.
- Garder la stack standard et simple : le site doit pouvoir être repris par quelqu'un d'autre.
- Textes en français. Écriture inclusive avec le point médian, comme dans l'existant.
- Vérifier avec `npm run lint && npm run build` avant de commiter.
- Ne jamais commiter de secrets (`.env*.local`).

@AGENTS.md

# Contexte projet

Site vitrine de l'association Quartier Libre 21 (Chenôve). Lire `README.md` (stack, structure) et `GUIDE-EDITION.md` (public non-dev).

Règles :
- Le contenu vit dans `content/` et doit rester éditable via Keystatic : tout nouveau texte visible passe par `keystatic.config.ts`, pas en dur dans le JSX.
- Mobile d'abord, accessibilité (contrastes AA, navigation clavier, `alt` sur les images), aucun traceur ni cookie.
- Garder la stack standard et simple : le site doit pouvoir être repris par quelqu'un d'autre.
- Textes en français. Écriture inclusive avec le point médian, comme dans l'existant.
- Vérifier avec `npm run lint && npm run build` avant de commiter.
- Ne jamais commiter de secrets (`.env*.local`).

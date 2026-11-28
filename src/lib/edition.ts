/**
 * L'interface d'édition (/keystatic) n'est active qu'en local (`npm run dev`)
 * ou en ligne quand le mode GitHub est configuré. Sans cela, en production,
 * Keystatic écrirait sur le disque du serveur et les modifications seraient perdues.
 */
export const editionActive =
  process.env.NODE_ENV === "development" || Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO);

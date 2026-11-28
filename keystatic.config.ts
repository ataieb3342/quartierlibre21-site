import { config, fields, collection, singleton } from "@keystatic/core";

/**
 * Modèle de contenu du site Quartier Libre 21.
 *
 * En local (`npm run dev`), Keystatic écrit directement dans le dossier `content/`.
 * En ligne, il enregistre chaque modification comme un commit sur le dépôt GitHub
 * indiqué par NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO (ex. "quartier-libre-21/site").
 */
const githubRepo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO as
  | `${string}/${string}`
  | undefined;

const lien = (label: string) =>
  fields.url({ label, description: "Laisser vide pour ne pas afficher." });

export default config({
  storage: githubRepo ? { kind: "github", repo: githubRepo } : { kind: "local" },
  ui: {
    brand: { name: "Quartier Libre 21" },
    navigation: {
      "Pages du site": ["accueil", "actions", "jeunes"],
      "Agenda": ["evenements"],
      "Réglages": ["infos"],
    },
  },
  singletons: {
    infos: singleton({
      label: "Infos de l'asso (contact, réseaux)",
      path: "content/infos",
      schema: {
        nom: fields.text({ label: "Nom de l'association" }),
        email: fields.text({ label: "Adresse mail de contact" }),
        adresse: fields.text({ label: "Adresse postale", multiline: true }),
        instagram: lien("Instagram"),
        facebook: lien("Facebook"),
        tiktok: lien("TikTok"),
        helloasso: lien("Page HelloAsso (dons / adhésions)"),
        responsablePublication: fields.text({
          label: "Responsable de la publication (mentions légales)",
          description: "En général le ou la président·e de l'asso.",
        }),
        hebergeur: fields.text({
          label: "Hébergeur du site (mentions légales)",
          description: "Nom et adresse de l'hébergeur. À changer si le site change d'hébergeur.",
          multiline: true,
        }),
        rna: fields.text({
          label: "Numéro RNA (W…)",
          description: "Visible sur le récépissé de déclaration en préfecture.",
        }),
      },
    }),
    accueil: singleton({
      label: "Accueil",
      path: "content/accueil",
      schema: {
        accroche: fields.text({
          label: "Accroche (grand titre)",
          description: "Entoure un mot d'astérisques pour le surligner en jaune, ex. : Agir *ensemble*, à Chenôve.",
        }),
        intro: fields.text({ label: "Texte d'introduction", multiline: true }),
        missions: fields.array(
          fields.object({
            titre: fields.text({ label: "Titre" }),
            texte: fields.text({ label: "Texte", multiline: true }),
          }),
          { label: "Nos missions", itemLabel: (p) => p.fields.titre.value || "Mission" },
        ),
      },
    }),
    actions: singleton({
      label: "Nos actions",
      path: "content/actions",
      schema: {
        intro: fields.text({ label: "Introduction", multiline: true }),
        actions: fields.array(
          fields.object({
            titre: fields.text({ label: "Titre" }),
            texte: fields.text({ label: "Texte", multiline: true }),
          }),
          { label: "Actions", itemLabel: (p) => p.fields.titre.value || "Action" },
        ),
      },
    }),
    jeunes: singleton({
      label: "Jeunes 16-30 ans",
      path: "content/jeunes",
      schema: {
        intro: fields.text({ label: "Introduction", multiline: true }),
        accompagnements: fields.array(fields.text({ label: "Accompagnement" }), {
          label: "Ce qu'on propose",
          itemLabel: (p) => p.value || "Accompagnement",
        }),
        etapes: fields.array(fields.text({ label: "Étape", multiline: true }), {
          label: "Comment être accompagné·e (étapes)",
          itemLabel: (p) => p.value || "Étape",
        }),
        lienRessources: lien("Lien vers le dossier de ressources (Google Drive…)"),
        liensUtiles: fields.array(
          fields.object({
            nom: fields.text({ label: "Nom" }),
            url: fields.url({ label: "Adresse" }),
          }),
          { label: "Liens utiles", itemLabel: (p) => p.fields.nom.value || "Lien" },
        ),
      },
    }),
  },
  collections: {
    evenements: collection({
      label: "Événements",
      slugField: "titre",
      path: "content/evenements/*",
      columns: ["titre", "date"],
      schema: {
        titre: fields.slug({ name: { label: "Titre" } }),
        date: fields.date({ label: "Date", validation: { isRequired: true } }),
        dateProvisoire: fields.checkbox({
          label: "Date pas encore confirmée",
          description: "Affiche « date à confirmer » à côté de la date.",
          defaultValue: false,
        }),
        heure: fields.text({ label: "Heure (ex. 18h30)" }),
        lieu: fields.text({ label: "Lieu" }),
        resume: fields.text({
          label: "Résumé (une ou deux phrases)",
          multiline: true,
        }),
        description: fields.text({ label: "Description complète", multiline: true }),
        visuel: fields.image({
          label: "Visuel (affiche)",
          directory: "public/images/evenements",
          publicPath: "/images/evenements/",
        }),
        visuelAlt: fields.text({
          label: "Description du visuel",
          description: "Pour les personnes malvoyantes. Ex. : « Affiche de la conférence sur le logement ».",
        }),
      },
    }),
  },
});

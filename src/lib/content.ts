import "server-only";
import { createReader } from "@keystatic/core/reader";
import config from "../../keystatic.config";

/**
 * Lecture du contenu (dossier `content/`). Tout est lu au moment du build :
 * le site publié est entièrement statique.
 */
const reader = createReader(process.cwd(), config);

export async function getInfos() {
  "use cache";
  const infos = await reader.singletons.infos.read();
  if (!infos) throw new Error("content/infos.yaml manquant");
  return infos;
}

export async function getAccueil() {
  "use cache";
  return reader.singletons.accueil.readOrThrow();
}

export async function getActions() {
  "use cache";
  return reader.singletons.actions.readOrThrow();
}

export async function getJeunes() {
  "use cache";
  return reader.singletons.jeunes.readOrThrow();
}

export async function getEvenements() {
  "use cache";
  const all = await reader.collections.evenements.all();
  return all
    .map(({ slug, entry }) => ({ slug, ...entry }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export async function getEvenement(slug: string) {
  "use cache";
  const entry = await reader.collections.evenements.read(slug);
  return entry ? { slug, ...entry } : null;
}

/**
 * Événements à venir / passés. Le résultat est recalculé au plus tard toutes
 * les 15 minutes (durée de cache par défaut de « use cache »), donc un
 * événement bascule tout seul dans « passés » le lendemain.
 */
export async function getEvenementsSepares() {
  "use cache";
  const evenements = await getEvenements();
  const ref = new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris" }).format(new Date());
  return {
    aVenir: evenements.filter((e) => e.date >= ref),
    passes: evenements.filter((e) => e.date < ref).reverse(),
  };
}

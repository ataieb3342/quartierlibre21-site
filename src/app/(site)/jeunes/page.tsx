import type { Metadata } from "next";
import Link from "next/link";
import { getJeunes } from "@/lib/content";
import { Titre } from "@/components/Titre";

export const metadata: Metadata = { title: "Jeunes 16-30 ans" };

export default async function Jeunes() {
  const j = await getJeunes();
  return (
    <>
      <Titre intro={j.intro}>Jeunes 16-30 ans</Titre>

      <div className="space-y-10">
        {j.accompagnements.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-3">Ce qu&apos;on propose</h2>
            <ul className="list-disc pl-6 space-y-1">
              {j.accompagnements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </section>
        )}

        {j.etapes.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-3">Comment être accompagné·e</h2>
            <ol className="space-y-3">
              {j.etapes.map((e, i) => (
                <li key={i} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="shrink-0 w-8 h-8 rounded-full bg-accent text-white font-bold grid place-items-center"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-1">{e}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4">
              <Link href="/contact">Nous contacter</Link>
            </p>
          </section>
        )}

        {j.lienRessources && (
          <section className="rounded-lg border border-accent bg-accent-clair p-5">
            <h2 className="text-xl font-bold">Nos ressources</h2>
            <p className="mt-1">Modèles de CV, fiches pour préparer un entretien, conseils d&apos;orientation.</p>
            <a href={j.lienRessources} rel="noopener noreferrer" className="inline-block mt-3 font-semibold text-primaire underline">
              Ouvrir le dossier de ressources
            </a>
          </section>
        )}

        {j.liensUtiles.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-3">Liens utiles</h2>
            <ul className="space-y-1">
              {j.liensUtiles
                .filter((l) => l.url)
                .map((l) => (
                  <li key={l.nom}>
                    <a href={l.url!} rel="noopener noreferrer">
                      {l.nom}
                    </a>
                  </li>
                ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { getJeunes } from "@/lib/content";
import { Titre } from "@/components/Titre";

export const metadata: Metadata = { title: "Jeunes 16-30 ans" };

export default async function Jeunes() {
  const j = await getJeunes();
  return (
    <>
      <Titre surtitre="Accompagnement gratuit" intro={j.intro}>
        {"Jeunes *16-30* ans"}
      </Titre>

      <div className="conteneur py-14 grid gap-14">
        {j.accompagnements.length > 0 && (
          <section>
            <h2 className="affiche text-[2.2rem] sm:text-[2.6rem] mb-5">Ce qu&apos;on propose</h2>
            <ul className="flex flex-wrap gap-3">
              {j.accompagnements.map((a, i) => (
                <li
                  key={a}
                  className={`text-[1.05rem] font-bold px-4 py-3 border-4 border-nuit ${
                    i % 2 ? "bg-papier" : "bg-jaune"
                  }`}
                >
                  {a}
                </li>
              ))}
            </ul>
          </section>
        )}

        {j.etapes.length > 0 && (
          <section className="bg-papier-2 -mx-5 px-5 py-10 sm:mx-0 sm:px-10">
            <h2 className="affiche text-[2.2rem] sm:text-[2.6rem] mb-7">Comment être accompagné·e</h2>
            <ol className="grid gap-6 sm:grid-cols-3">
              {j.etapes.map((e, i) => (
                <li key={i} className="grid gap-3 content-start">
                  <span aria-hidden="true" className="affiche text-[4rem] leading-none text-rouge">
                    {i + 1}
                  </span>
                  <span className="text-[1.05rem]">{e}</span>
                </li>
              ))}
            </ol>
            <Link
              href="/contact"
              className="etiquette text-[0.95rem] inline-block mt-8 bg-nuit text-papier px-5 py-3.5 no-underline hover:bg-rouge"
            >
              Nous contacter
            </Link>
          </section>
        )}

        {j.lienRessources && (
          <section className="bg-jaune border-4 border-nuit p-6 sm:p-8">
            <h2 className="affiche text-[2rem]">Nos ressources</h2>
            <p className="mt-2">Modèles de CV, fiches pour préparer un entretien, conseils d&apos;orientation.</p>
            <a
              href={j.lienRessources}
              rel="noopener noreferrer"
              className="etiquette text-[0.95rem] inline-block mt-5 bg-nuit text-papier px-5 py-3.5 no-underline"
            >
              Ouvrir le dossier de ressources
            </a>
          </section>
        )}

        {j.liensUtiles.length > 0 && (
          <section>
            <h2 className="affiche text-[2.2rem] sm:text-[2.6rem] mb-4">Liens utiles</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {j.liensUtiles
                .filter((l) => l.url)
                .map((l) => (
                  <li key={l.nom}>
                    <a
                      href={l.url!}
                      rel="noopener noreferrer"
                      className="flex justify-between items-center gap-4 border-2 border-trait hover:border-nuit px-4 py-3 no-underline text-nuit font-bold"
                    >
                      {l.nom}
                      <span aria-hidden="true">↗</span>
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

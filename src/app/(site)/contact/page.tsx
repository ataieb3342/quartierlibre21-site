import type { Metadata } from "next";
import { getInfos } from "@/lib/content";
import { Reseaux } from "@/components/Reseaux";
import { Titre } from "@/components/Titre";

export const metadata: Metadata = { title: "Contact" };

export default async function Contact() {
  const infos = await getInfos();
  return (
    <>
      <Titre
        surtitre="Contact"
        intro="Une question, envie de participer ou d'être accompagné·e ? Écris-nous ou passe nous voir."
      >
        {"On se *parle* ?"}
      </Titre>
      <div className="conteneur py-14 grid gap-4 sm:grid-cols-2">
        {infos.email && (
          <section className="bg-jaune border-4 border-nuit p-6 sm:col-span-2">
            <h2 className="etiquette">Par mail</h2>
            <p className="mt-2">
              <a
                href={`mailto:${infos.email}`}
                className="affiche text-[1.9rem] sm:text-[3rem] text-nuit underline decoration-4 break-all"
              >
                {infos.email}
              </a>
            </p>
          </section>
        )}
        <section className="border-4 border-nuit p-6">
          <h2 className="etiquette">Nous trouver</h2>
          <p className="mt-2 text-lg font-bold whitespace-pre-line">{infos.adresse}</p>
        </section>
        <section className="border-4 border-nuit p-6">
          <h2 className="etiquette mb-3">Sur les réseaux</h2>
          <Reseaux infos={infos} />
        </section>
        {infos.helloasso && (
          <section className="bg-nuit text-papier p-6 sm:col-span-2">
            <h2 className="affiche text-[2rem]">Nous soutenir</h2>
            <a
              href={infos.helloasso}
              rel="noopener noreferrer"
              className="etiquette text-[0.95rem] inline-block mt-4 bg-jaune text-nuit px-5 py-3.5 no-underline"
            >
              Faire un don ou adhérer sur HelloAsso
            </a>
          </section>
        )}
      </div>
    </>
  );
}

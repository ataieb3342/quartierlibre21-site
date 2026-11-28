import type { Metadata } from "next";
import { getInfos } from "@/lib/content";
import { Reseaux } from "@/components/Reseaux";
import { Titre } from "@/components/Titre";

export const metadata: Metadata = { title: "Contact" };

export default async function Contact() {
  const infos = await getInfos();
  return (
    <>
      <Titre intro="Une question, envie de participer ou d'être accompagné·e ? Écris-nous ou passe nous voir.">
        Contact
      </Titre>
      <div className="space-y-8">
        {infos.email && (
          <section>
            <h2 className="text-xl font-bold">Par mail</h2>
            <p className="mt-1 text-lg">
              <a href={`mailto:${infos.email}`}>{infos.email}</a>
            </p>
          </section>
        )}
        <section>
          <h2 className="text-xl font-bold">Nous trouver</h2>
          <p className="mt-1 whitespace-pre-line">{infos.adresse}</p>
        </section>
        <section>
          <h2 className="text-xl font-bold mb-1">Sur les réseaux</h2>
          <Reseaux infos={infos} />
        </section>
        {infos.helloasso && (
          <section>
            <h2 className="text-xl font-bold">Nous soutenir</h2>
            <p className="mt-1">
              <a href={infos.helloasso} rel="noopener noreferrer">
                Faire un don ou adhérer sur HelloAsso
              </a>
            </p>
          </section>
        )}
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { getInfos } from "@/lib/content";
import { Titre } from "@/components/Titre";

export const metadata: Metadata = { title: "Mentions légales" };

export default async function MentionsLegales() {
  const infos = await getInfos();
  return (
    <>
      <Titre>Mentions légales</Titre>
      <div className="conteneur py-14">
        <div className="lecture space-y-8">
        <section>
          <h2 className="affiche text-[1.8rem] mb-2">Éditeur du site</h2>
          <p className="whitespace-pre-line">
            {infos.nom}, association loi 1901{infos.rna && ` (RNA ${infos.rna})`}
            {"\n"}
            {infos.adresse}
          </p>
          <p>Responsable de la publication : {infos.responsablePublication}</p>
          {infos.email && <p>Contact : {infos.email}</p>}
        </section>
        <section>
          <h2 className="affiche text-[1.8rem] mb-2">Hébergement</h2>
          <p className="whitespace-pre-line">{infos.hebergeur}</p>
        </section>
        <section>
          <h2 className="affiche text-[1.8rem] mb-2">Données personnelles</h2>
          <p>
            Ce site ne dépose aucun cookie et n&apos;utilise aucun outil de mesure d&apos;audience ni de suivi.
            Il ne contient pas de formulaire : si vous nous écrivez par mail, votre adresse et votre message ne
            servent qu&apos;à vous répondre et ne sont transmis à personne.
          </p>
          <p>
            Pour toute demande sur vos données (accès, rectification, suppression), écrivez-nous
            {infos.email ? ` à ${infos.email}` : ""}.
          </p>
        </section>
        </div>
      </div>
    </>
  );
}

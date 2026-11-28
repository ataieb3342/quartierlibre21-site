import type { Metadata } from "next";
import { getEvenementsSepares } from "@/lib/content";
import { EvenementCarte } from "@/components/EvenementCarte";
import { Titre } from "@/components/Titre";

export const metadata: Metadata = { title: "Événements" };

export default async function Evenements() {
  const { aVenir, passes } = await getEvenementsSepares();
  return (
    <>
      <Titre>Événements</Titre>
      <section aria-labelledby="a-venir" className="space-y-4">
        <h2 id="a-venir" className="text-2xl font-bold">
          À venir
        </h2>
        {aVenir.length === 0 ? (
          <p className="text-texte-doux">Pas d&apos;événement prévu pour l&apos;instant. Suivez-nous sur les réseaux !</p>
        ) : (
          aVenir.map((e, i) => <EvenementCarte key={e.slug} {...e} enAvant={i === 0} />)
        )}
      </section>
      {passes.length > 0 && (
        <section aria-labelledby="passes" className="space-y-4 mt-12">
          <h2 id="passes" className="text-2xl font-bold">
            Événements passés
          </h2>
          {passes.map((e) => (
            <EvenementCarte key={e.slug} {...e} />
          ))}
        </section>
      )}
    </>
  );
}

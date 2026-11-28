import type { Metadata } from "next";
import { getEvenementsSepares } from "@/lib/content";
import { EvenementCarte } from "@/components/EvenementCarte";
import { Titre } from "@/components/Titre";

export const metadata: Metadata = { title: "Événements" };

export default async function Evenements() {
  const { aVenir, passes } = await getEvenementsSepares();
  return (
    <>
      <Titre surtitre="Agenda" intro="Conférences, ateliers, rencontres : ouverts à toutes et à tous.">
        Événements
      </Titre>
      <div className="conteneur py-14 grid gap-14">
        <section aria-labelledby="a-venir" className="grid gap-5">
          <h2 id="a-venir" className="affiche text-[2.2rem] sm:text-[2.6rem]">
            À venir
          </h2>
          {aVenir.length === 0 ? (
            <p className="text-doux text-lg">Pas d&apos;événement prévu pour l&apos;instant. Suis-nous sur les réseaux !</p>
          ) : (
            aVenir.map((e, i) => <EvenementCarte key={e.slug} {...e} enAvant={i === 0} />)
          )}
        </section>
        {passes.length > 0 && (
          <section aria-labelledby="passes" className="grid gap-5 opacity-80">
            <h2 id="passes" className="affiche text-[2rem]">
              Déjà passés
            </h2>
            {passes.map((e) => (
              <EvenementCarte key={e.slug} {...e} />
            ))}
          </section>
        )}
      </div>
    </>
  );
}

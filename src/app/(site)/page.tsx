import Link from "next/link";
import { getAccueil, getEvenementsSepares } from "@/lib/content";
import { paragraphes } from "@/lib/format";
import { EvenementCarte } from "@/components/EvenementCarte";
import { Surligne } from "@/components/Surligne";

/** Les cartes « missions » alternent les couleurs, comme des affiches côte à côte. */
const STYLES_MISSION = [
  "bg-nuit text-papier",
  "bg-jaune text-nuit",
  "bg-rouge text-papier",
  "bg-papier text-nuit border-4 border-nuit",
];

export default async function Accueil() {
  const [accueil, { aVenir }] = await Promise.all([getAccueil(), getEvenementsSepares()]);
  const prochain = aVenir[0];

  return (
    <>
      <section className="bg-nuit text-papier trame">
        <div className="conteneur pt-14 pb-16 sm:pt-20 sm:pb-24">
          <p className="etiquette text-jaune mb-5">Association · Chenôve · Côte-d&apos;Or</p>
          <h1 className="affiche text-[clamp(2.5rem,16vw,3.6rem)] sm:text-[6.5rem] max-w-4xl">
            <Surligne texte={accueil.accroche} />
          </h1>
          <div className="lecture mt-7 space-y-3 text-lg text-nuit-clair">
            {paragraphes(accueil.intro).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            {prochain && (
              <a href="#prochain" className="etiquette text-[0.95rem] bg-jaune text-nuit px-5 py-3.5 no-underline hover:bg-papier">
                Prochain rendez-vous
              </a>
            )}
            <Link
              href="/jeunes"
              className="etiquette text-[0.95rem] border-2 border-papier text-papier px-5 py-3 no-underline hover:bg-papier hover:text-nuit"
            >
              Tu as 16-30 ans ?
            </Link>
          </div>
        </div>
      </section>

      {prochain && (
        <section aria-labelledby="prochain" className="bg-papier-2">
          <div className="conteneur py-14">
            <h2 id="prochain" className="affiche text-[2.4rem] sm:text-[3rem] mb-6 scroll-mt-6">
              Prochain rendez-vous
            </h2>
            <EvenementCarte {...prochain} enAvant />
            <p className="mt-5">
              <Link href="/evenements" className="etiquette text-nuit underline decoration-rouge decoration-2">
                Tout l&apos;agenda →
              </Link>
            </p>
          </div>
        </section>
      )}

      <section aria-labelledby="missions">
        <div className="conteneur py-16">
          <h2 id="missions" className="affiche text-[2.4rem] sm:text-[3rem] mb-8">
            Ce qu&apos;on fait
          </h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {accueil.missions.map((m, i) => (
              <li key={m.titre} className={`p-6 sm:p-8 ${STYLES_MISSION[i % STYLES_MISSION.length]}`}>
                <h3 className="affiche text-[2rem] sm:text-[2.4rem]">{m.titre}</h3>
                <p className="mt-3 text-[1.05rem]">{m.texte}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/actions" className="etiquette text-nuit underline decoration-rouge decoration-2">
              Nos actions en détail →
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-rouge text-papier trame [--trame-couleur:rgb(255_255_255/0.16)]">
        <div className="conteneur py-16 sm:py-20 grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-12">
          <p className="affiche text-[5rem] sm:text-[8rem] leading-[0.85]" aria-hidden="true">
            16<span className="text-jaune">–</span>30
            <span className="block text-[2.2rem] sm:text-[3rem]">ans</span>
          </p>
          <div>
            <h2 className="affiche text-[2rem] sm:text-[2.6rem]">On t&apos;accompagne. Gratuitement.</h2>
            <p className="mt-3 text-lg">CV, préparation aux entretiens, orientation : avec un suivi à ton rythme, à la Maison associative.</p>
            <Link
              href="/jeunes"
              className="etiquette text-[0.95rem] inline-block mt-6 bg-papier text-nuit px-5 py-3.5 no-underline hover:bg-jaune"
            >
              Comment être accompagné·e
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

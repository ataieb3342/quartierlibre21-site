import Link from "next/link";
import { getAccueil, getEvenementsSepares } from "@/lib/content";
import { paragraphes } from "@/lib/format";
import { EvenementCarte } from "@/components/EvenementCarte";

export default async function Accueil() {
  const [accueil, { aVenir }] = await Promise.all([getAccueil(), getEvenementsSepares()]);
  const prochain = aVenir[0];

  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-3xl sm:text-5xl font-bold leading-tight">{accueil.accroche}</h1>
        {paragraphes(accueil.intro).map((p, i) => (
          <p key={i} className="mt-4 text-lg text-texte-doux">
            {p}
          </p>
        ))}
      </section>

      {prochain && (
        <section aria-labelledby="prochain">
          <h2 id="prochain" className="text-2xl font-bold mb-4">
            Prochain rendez-vous
          </h2>
          <EvenementCarte {...prochain} enAvant />
          <p className="mt-3">
            <Link href="/evenements">Voir tous les événements</Link>
          </p>
        </section>
      )}

      <section aria-labelledby="missions">
        <h2 id="missions" className="text-2xl font-bold mb-4">
          Nos missions
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {accueil.missions.map((m) => (
            <li key={m.titre} className="rounded-lg border border-bordure bg-surface p-5">
              <h3 className="font-bold text-lg">{m.titre}</h3>
              <p className="mt-1 text-texte-doux">{m.texte}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg bg-primaire text-white p-6">
        <h2 className="text-2xl font-bold">Tu as entre 16 et 30&nbsp;ans&nbsp;?</h2>
        <p className="mt-2">CV, entretiens, orientation : on t&apos;accompagne gratuitement.</p>
        <Link
          href="/jeunes"
          className="inline-block mt-4 rounded bg-white text-primaire-fonce font-semibold px-4 py-2 no-underline"
        >
          Comment être accompagné·e
        </Link>
      </section>
    </div>
  );
}

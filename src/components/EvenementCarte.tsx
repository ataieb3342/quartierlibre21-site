import Link from "next/link";

type Props = {
  slug: string;
  titre: string;
  date: string;
  dateProvisoire: boolean;
  heure: string;
  lieu: string;
  resume: string;
  enAvant?: boolean;
};

const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

function morceauxDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const jour = JOURS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return { jour, numero: d, mois: MOIS[m - 1], annee: y };
}

/** Un événement présenté comme une affiche : bloc date à gauche, infos à droite. */
export function EvenementCarte({ slug, titre, date, dateProvisoire, heure, lieu, resume, enAvant }: Props) {
  const d = morceauxDate(date);
  return (
    <article
      className={`relative grid grid-cols-[5.5rem_1fr] sm:grid-cols-[7.5rem_1fr] border-4 border-nuit ${
        enAvant ? "bg-jaune" : "bg-papier"
      }`}
    >
      <div className="bg-nuit text-papier flex flex-col items-center justify-center text-center py-4 px-1">
        <span className="etiquette text-[0.7rem] text-nuit-clair">{d.jour}</span>
        <span className="affiche text-[3.2rem] sm:text-[4.2rem] leading-none text-jaune">{d.numero}</span>
        <span className="affiche text-xl">{d.mois}</span>
        <span className="etiquette text-[0.7rem] text-nuit-clair">{d.annee}</span>
      </div>
      <div className="p-4 sm:p-6 min-w-0">
        {dateProvisoire && (
          <p className="etiquette inline-block bg-rouge text-papier px-2 py-1 mb-3 -rotate-2">Date à confirmer</p>
        )}
        <h3 className="affiche text-[clamp(1.4rem,7.8vw,1.9rem)] sm:text-[2.4rem]">
          <Link href={`/evenements/${slug}`} className="text-nuit no-underline hover:underline decoration-4">
            {titre}
          </Link>
        </h3>
        <p className="etiquette mt-2 text-nuit">
          {[lieu, heure].filter(Boolean).join(" · ")}
        </p>
        {resume && <p className="mt-2">{resume}</p>}
      </div>
    </article>
  );
}

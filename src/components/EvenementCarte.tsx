import Link from "next/link";
import { formatDate } from "@/lib/format";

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

export function EvenementCarte({ slug, titre, date, dateProvisoire, heure, lieu, resume, enAvant }: Props) {
  return (
    <article
      className={`rounded-lg border p-5 ${
        enAvant ? "border-accent bg-accent-clair" : "border-bordure bg-surface"
      }`}
    >
      <p className="text-sm font-semibold text-accent uppercase tracking-wide">
        <time dateTime={date}>{formatDate(date)}</time>
        {heure && ` · ${heure}`}
        {dateProvisoire && " · date à confirmer"}
      </p>
      <h3 className="text-xl font-bold mt-1">
        <Link href={`/evenements/${slug}`} className="text-texte hover:text-primaire">
          {titre}
        </Link>
      </h3>
      {lieu && <p className="text-texte-doux">{lieu}</p>}
      {resume && <p className="mt-2">{resume}</p>}
    </article>
  );
}

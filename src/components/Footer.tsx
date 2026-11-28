import Link from "next/link";
import type { getInfos } from "@/lib/content";
import { Reseaux } from "./Reseaux";

type Infos = Awaited<ReturnType<typeof getInfos>>;

export function Footer({ infos }: { infos: Infos }) {
  return (
    <footer className="border-t border-bordure bg-surface text-sm text-texte-doux">
      <div className="max-w-3xl mx-auto px-4 py-8 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="font-semibold text-texte">{infos.nom}</p>
          <p className="whitespace-pre-line">{infos.adresse}</p>
          {infos.email && (
            <p>
              <a href={`mailto:${infos.email}`}>{infos.email}</a>
            </p>
          )}
        </div>
        <div className="sm:text-right space-y-2">
          <Reseaux infos={infos} />
          <p>
            <Link href="/mentions-legales">Mentions légales</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

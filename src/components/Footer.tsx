import Link from "next/link";
import type { getInfos } from "@/lib/content";
import { Marque } from "./Marque";
import { Reseaux } from "./Reseaux";

type Infos = Awaited<ReturnType<typeof getInfos>>;

export function Footer({ infos }: { infos: Infos }) {
  return (
    <footer className="bg-nuit text-nuit-clair">
      <div className="conteneur py-12 grid gap-8 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-3">
          <Marque nom={infos.nom} clair />
          <p className="max-w-xs">Éveil citoyen, entraide et accompagnement des jeunes, depuis Chenôve.</p>
        </div>
        <div>
          <p className="etiquette text-jaune mb-2">Nous trouver</p>
          <p className="whitespace-pre-line">{infos.adresse}</p>
          {infos.email && (
            <p className="mt-2">
              <a href={`mailto:${infos.email}`} className="text-papier underline decoration-jaune decoration-2">
                {infos.email}
              </a>
            </p>
          )}
        </div>
        <div>
          <p className="etiquette text-jaune mb-2">Nous suivre</p>
          <Reseaux infos={infos} clair />
          <p className="mt-6 text-sm">
            <Link href="/mentions-legales" className="text-nuit-clair underline">
              Mentions légales
            </Link>
            <br />
            Site sans cookie ni traceur.
          </p>
        </div>
      </div>
    </footer>
  );
}

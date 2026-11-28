import type { getInfos } from "@/lib/content";

type Infos = Awaited<ReturnType<typeof getInfos>>;

export function Reseaux({ infos, clair = false }: { infos: Infos; clair?: boolean }) {
  const reseaux = [
    { nom: "Instagram", url: infos.instagram },
    { nom: "TikTok", url: infos.tiktok },
    { nom: "Facebook", url: infos.facebook },
  ].filter((r): r is { nom: string; url: string } => Boolean(r.url));

  if (reseaux.length === 0) {
    return <p className={clair ? "text-nuit-clair" : "text-doux"}>Bientôt sur les réseaux.</p>;
  }
  return (
    <ul className="flex flex-wrap gap-2">
      {reseaux.map((r) => (
        <li key={r.nom}>
          <a
            href={r.url}
            rel="noopener noreferrer"
            className={`etiquette inline-block px-3 py-2 no-underline border-2 ${
              clair
                ? "border-papier text-papier hover:bg-papier hover:text-nuit"
                : "border-nuit text-nuit hover:bg-nuit hover:text-papier"
            }`}
          >
            {r.nom}
          </a>
        </li>
      ))}
    </ul>
  );
}

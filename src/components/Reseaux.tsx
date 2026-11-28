import type { getInfos } from "@/lib/content";

type Infos = Awaited<ReturnType<typeof getInfos>>;

export function Reseaux({ infos }: { infos: Infos }) {
  const reseaux = [
    { nom: "Instagram", url: infos.instagram },
    { nom: "Facebook", url: infos.facebook },
    { nom: "TikTok", url: infos.tiktok },
  ].filter((r): r is { nom: string; url: string } => Boolean(r.url));

  if (reseaux.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 sm:justify-end">
      {reseaux.map((r) => (
        <li key={r.nom}>
          <a href={r.url} rel="noopener noreferrer">
            {r.nom}
          </a>
        </li>
      ))}
    </ul>
  );
}

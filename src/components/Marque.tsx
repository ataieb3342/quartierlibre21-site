/** Logo provisoire : le nom en lettres d'affiche + macaron « 21 » (Côte-d'Or). */
export function Marque({ nom, clair = false }: { nom: string; clair?: boolean }) {
  const match = nom.match(/^(.*?)\s*(\d+)$/);
  const texte = match ? match[1] : nom;
  const numero = match?.[2];
  return (
    <span className="inline-flex items-center gap-2">
      <span className={`affiche text-[1.35rem] leading-none ${clair ? "text-papier" : "text-nuit"}`}>{texte}</span>
      {numero && (
        <span
          aria-hidden="true"
          className="affiche grid place-items-center w-9 h-9 rounded-full bg-jaune text-nuit text-lg -rotate-6 ring-2 ring-nuit"
        >
          {numero}
        </span>
      )}
      {numero && <span className="sr-only">{numero}</span>}
    </span>
  );
}

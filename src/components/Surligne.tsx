/** Affiche un texte où les passages entre *astérisques* sont surlignés en jaune. */
export function Surligne({ texte }: { texte: string }) {
  const morceaux = texte.split(/\*([^*]+)\*/);
  return (
    <>
      {morceaux.map((m, i) =>
        i % 2 === 1 ? (
          <span key={i} className="surligne">
            {m}
          </span>
        ) : (
          m
        ),
      )}
    </>
  );
}

/** Le même texte sans les astérisques (pour les balises meta, etc.). */
export function sansSurlignage(texte: string) {
  return texte.replace(/\*([^*]+)\*/g, "$1");
}

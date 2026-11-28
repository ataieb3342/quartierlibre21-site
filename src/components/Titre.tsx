import { Surligne } from "./Surligne";

/** Bandeau de titre des pages intérieures. */
export function Titre({ children, intro, surtitre }: { children: string; intro?: string; surtitre?: string }) {
  return (
    <div className="bg-nuit text-papier trame">
      <div className="conteneur py-12 sm:py-16">
        {surtitre && <p className="etiquette text-jaune mb-3">{surtitre}</p>}
        <h1 className="affiche text-[clamp(2.4rem,14.5vw,3rem)] sm:text-[4.5rem]">
          <Surligne texte={children} />
        </h1>
        {intro && <p className="lecture mt-5 text-lg text-nuit-clair whitespace-pre-line">{intro}</p>}
      </div>
    </div>
  );
}

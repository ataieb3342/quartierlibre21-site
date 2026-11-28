import type { Metadata } from "next";
import { getActions } from "@/lib/content";
import { paragraphes } from "@/lib/format";
import { Titre } from "@/components/Titre";

export const metadata: Metadata = { title: "Nos actions" };

export default async function Actions() {
  const { intro, actions } = await getActions();
  return (
    <>
      <Titre surtitre="Ce qu'on fait" intro={intro}>
        Nos actions
      </Titre>
      <div className="conteneur py-14">
        <div className="grid gap-12">
          {actions.map((a) => (
            <section key={a.titre} className="grid gap-4 md:grid-cols-[minmax(0,23rem)_1fr] md:gap-10 border-t-4 border-nuit pt-6">
              <h2 className="affiche text-[clamp(1.7rem,10vw,2.2rem)] sm:text-[2.6rem]">{a.titre}</h2>
              <div className="lecture space-y-3 text-[1.05rem]">
                {paragraphes(a.texte).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

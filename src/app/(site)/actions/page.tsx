import type { Metadata } from "next";
import { getActions } from "@/lib/content";
import { paragraphes } from "@/lib/format";
import { Titre } from "@/components/Titre";

export const metadata: Metadata = { title: "Nos actions" };

export default async function Actions() {
  const { intro, actions } = await getActions();
  return (
    <>
      <Titre intro={intro}>Nos actions</Titre>
      <div className="space-y-8">
        {actions.map((a) => (
          <section key={a.titre}>
            <h2 className="text-2xl font-bold">{a.titre}</h2>
            {paragraphes(a.texte).map((p, i) => (
              <p key={i} className="mt-2">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEvenement, getEvenements } from "@/lib/content";
import { formatDate, paragraphes } from "@/lib/format";

export async function generateStaticParams() {
  const evenements = await getEvenements();
  return evenements.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/evenements/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = await getEvenement(slug);
  return e ? { title: e.titre, description: e.resume } : {};
}

export default async function Evenement({ params }: PageProps<"/evenements/[slug]">) {
  const { slug } = await params;
  const e = await getEvenement(slug);
  if (!e) notFound();

  return (
    <article>
      <div className="bg-nuit text-papier trame">
        <div className="conteneur py-12 sm:py-16">
          <Link href="/evenements" className="etiquette text-nuit-clair no-underline hover:text-jaune">
            ← Tout l&apos;agenda
          </Link>
          <h1 className="affiche text-[clamp(2.4rem,14.5vw,3rem)] sm:text-[4.5rem] mt-5">{e.titre}</h1>
          {e.dateProvisoire && (
            <p className="etiquette inline-block bg-rouge text-papier px-2 py-1 mt-5 -rotate-2">Date à confirmer</p>
          )}
        </div>
      </div>

      <div className="conteneur py-12 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] md:items-start">
        <div className="lecture space-y-4 text-[1.05rem]">
          {paragraphes(e.description || e.resume).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <aside className="bg-jaune border-4 border-nuit p-6 grid gap-4 md:sticky md:top-6">
          <div>
            <p className="etiquette">Quand</p>
            <p className="affiche text-[1.8rem] mt-1">
              <time dateTime={e.date}>{formatDate(e.date)}</time>
            </p>
            {e.heure && <p className="font-bold">{e.heure}</p>}
          </div>
          {e.lieu && (
            <div>
              <p className="etiquette">Où</p>
              <p className="font-bold text-lg mt-1">{e.lieu}</p>
            </div>
          )}
          <p className="text-sm">Entrée libre, ouvert à toutes et à tous.</p>
        </aside>
        {e.visuel && (
          <Image
            src={e.visuel}
            alt={e.visuelAlt}
            width={800}
            height={1000}
            className="w-full h-auto border-4 border-nuit md:col-span-2 md:max-w-md"
          />
        )}
      </div>
    </article>
  );
}

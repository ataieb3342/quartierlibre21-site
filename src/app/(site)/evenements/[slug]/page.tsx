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
      <p className="mb-4">
        <Link href="/evenements">← Tous les événements</Link>
      </p>
      <h1 className="text-3xl sm:text-4xl font-bold leading-tight">{e.titre}</h1>
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        <dt className="font-semibold">Date</dt>
        <dd>
          <time dateTime={e.date}>{formatDate(e.date)}</time>
          {e.heure && `, ${e.heure}`}
          {e.dateProvisoire && " (date à confirmer)"}
        </dd>
        {e.lieu && (
          <>
            <dt className="font-semibold">Lieu</dt>
            <dd>{e.lieu}</dd>
          </>
        )}
      </dl>
      {e.visuel && (
        <Image
          src={e.visuel}
          alt={e.visuelAlt}
          width={800}
          height={1000}
          className="mt-6 w-full h-auto rounded-lg border border-bordure"
        />
      )}
      <div className="mt-6 space-y-4">
        {paragraphes(e.description || e.resume).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </article>
  );
}

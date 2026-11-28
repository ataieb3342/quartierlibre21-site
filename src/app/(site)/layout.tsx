import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getInfos } from "@/lib/content";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const infos = await getInfos();
  return {
    title: { default: infos.nom, template: `%s · ${infos.nom}` },
    description:
      "Association de Chenôve : éveil citoyen, entraide et accompagnement des jeunes de 16 à 30 ans.",
  };
}

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const infos = await getInfos();
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-jaune focus:text-nuit focus:px-4 focus:py-2 font-bold"
        >
          Aller au contenu
        </a>
        <Header nom={infos.nom} />
        <main id="contenu" className="flex-1 w-full">
          {children}
        </main>
        <Footer infos={infos} />
      </body>
    </html>
  );
}

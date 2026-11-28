import KeystaticApp from "./keystatic";
import { editionActive } from "@/lib/edition";

export const metadata = { title: "Administration du site", robots: { index: false } };

export default function Layout() {
  return (
    <html lang="fr">
      <body>
        {editionActive ? (
          <KeystaticApp />
        ) : (
          <main style={{ fontFamily: "system-ui, sans-serif", maxWidth: "36rem", margin: "4rem auto", padding: "0 1.25rem", lineHeight: 1.6 }}>
            <h1>L&apos;édition en ligne n&apos;est pas encore activée</h1>
            <p>
              Elle sera disponible une fois le site branché sur GitHub (voir la section « Activer l&apos;édition en
              ligne » du README).
            </p>
          </main>
        )}
      </body>
    </html>
  );
}

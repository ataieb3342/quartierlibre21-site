import KeystaticApp from "./keystatic";

export const metadata = { title: "Administration du site", robots: { index: false } };

export default function Layout() {
  return (
    <html lang="fr">
      <body>
        <KeystaticApp />
      </body>
    </html>
  );
}

import Link from "next/link";
import { NavLinks } from "./NavLinks";

export const liensNav = [
  { href: "/", label: "Accueil" },
  { href: "/actions", label: "Nos actions" },
  { href: "/jeunes", label: "Jeunes 16-30" },
  { href: "/evenements", label: "Événements" },
  { href: "/contact", label: "Contact" },
];

export function Header({ nom }: { nom: string }) {
  return (
    <header className="border-b border-bordure bg-surface">
      <div className="max-w-3xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Link href="/" className="font-bold text-lg text-texte no-underline">
          {nom}
        </Link>
        <nav aria-label="Navigation principale" className="w-full sm:w-auto">
          <NavLinks liens={liensNav} />
        </nav>
      </div>
    </header>
  );
}

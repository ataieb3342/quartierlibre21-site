import Link from "next/link";
import { Marque } from "./Marque";
import { Menu } from "./Menu";

export const liensNav = [
  { href: "/", label: "Accueil" },
  { href: "/actions", label: "Nos actions" },
  { href: "/jeunes", label: "Jeunes 16-30" },
  { href: "/evenements", label: "Événements" },
  { href: "/contact", label: "Contact" },
];

export function Header({ nom }: { nom: string }) {
  return (
    <header className="bg-papier border-b-4 border-nuit relative z-20">
      <div className="conteneur flex items-center justify-between gap-6 py-3">
        <Link href="/" className="no-underline" aria-label={`${nom}, accueil`}>
          <Marque nom={nom} />
        </Link>
        <Menu liens={liensNav} />
      </div>
    </header>
  );
}

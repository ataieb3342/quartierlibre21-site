"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type Lien = { href: string; label: string };

function estActif(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Navigation : liens en ligne sur grand écran, bouton « Menu » sur téléphone. */
export function Menu({ liens }: { liens: Lien[] }) {
  const pathname = usePathname();
  // On retient la page sur laquelle le menu a été ouvert : changer de page le referme.
  const [ouvertSur, setOuvertSur] = useState<string | null>(null);
  const ouvert = ouvertSur === pathname;

  return (
    <nav aria-label="Navigation principale">
      <ul className="hidden md:flex items-center gap-1">
        {liens.map(({ href, label }) => {
          const actif = estActif(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={actif ? "page" : undefined}
                className={`etiquette text-[0.9rem] block px-3 py-2 no-underline text-nuit border-b-4 ${
                  actif ? "border-jaune" : "border-transparent hover:border-trait"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        className="md:hidden etiquette text-[0.9rem] bg-nuit text-papier px-4 py-2.5"
        aria-expanded={ouvert}
        aria-controls="menu-mobile"
        onClick={() => setOuvertSur(ouvert ? null : pathname)}
      >
        {ouvert ? "Fermer" : "Menu"}
      </button>

      <ul
        id="menu-mobile"
        hidden={!ouvert}
        className="md:hidden absolute left-0 right-0 top-full bg-nuit px-5 pt-3 pb-6 shadow-xl"
      >
        {liens.map(({ href, label }) => {
          const actif = estActif(pathname, href);
          return (
            <li key={href} className="border-b border-white/15 last:border-0">
              <Link
                href={href}
                aria-current={actif ? "page" : undefined}
                className={`affiche block py-3 text-[2rem] no-underline ${actif ? "text-jaune" : "text-papier"}`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

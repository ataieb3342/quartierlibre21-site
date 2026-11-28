"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLinks({ liens }: { liens: { href: string; label: string }[] }) {
  const pathname = usePathname();
  return (
    <ul className="flex flex-wrap gap-x-1 -mx-2 sm:mx-0 text-[0.95rem]">
      {liens.map(({ href, label }) => {
        const actif = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <li key={href} className="shrink-0">
            <Link
              href={href}
              aria-current={actif ? "page" : undefined}
              className={`block px-2 py-1.5 rounded no-underline ${
                actif ? "text-accent font-semibold" : "text-texte hover:text-primaire"
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

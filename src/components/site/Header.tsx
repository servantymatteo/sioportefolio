"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_OWNER } from "@/data/portfolio";
import { lockScroll } from "./SmoothScroll";

export const NAV_LINKS = [
  { href: "#bts-sio", label: "BTS SIO" },
  { href: "#parcours", label: "Parcours" },
  { href: "#alternance", label: "Alternance" },
  { href: "#certifications", label: "Certifications" },
  { href: "#tcs", label: "TCS" },
  { href: "#projets", label: "Projets" },
  { href: "#veille", label: "Veille" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    lockScroll(true);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#accueil" className="text-[0.95rem] font-semibold tracking-tight">
          {PORTFOLIO_OWNER.fullName}
        </a>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-sm text-ink-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="py-2 transition-colors hover:text-accent-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Navigation principale"
          className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-line bg-paper lg:hidden"
        >
          <ul className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
            {NAV_LINKS.map((l) => (
              <li key={l.href} className="border-b border-line">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center text-lg font-medium"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

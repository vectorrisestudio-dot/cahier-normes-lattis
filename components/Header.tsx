"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import LattisLogoStatic from "./LattisLogoStatic";

const LINKS = [
  { id: "couverture", label: "Accueil" },
  { id: "identite", label: "Identité" },
  { id: "palette", label: "Palette & typo" },
  { id: "mockups", label: "Mockups" },
];

export default function Header() {
  const [active, setActive] = useState("couverture");
  const [open, setOpen] = useState(false);

  // Indicateur actif (cobalt) selon la section visible
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => !!el,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ligne bg-ardoise-900/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 md:px-10">
        <a href="#couverture" aria-label="Lattis — retour à l'accueil" className="block">
          <LattisLogoStatic className="h-7 w-auto" />
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? "true" : undefined}
              className={`relative py-2 text-[13px] uppercase tracking-tech transition-colors duration-300 ease-precise ${
                active === l.id ? "text-beton" : "text-tech hover:text-beton"
              }`}
            >
              {l.label}
              <span
                aria-hidden
                className={`absolute inset-x-0 -bottom-[1px] h-px bg-cobalt transition-transform duration-500 ease-precise ${
                  active === l.id ? "scale-x-100" : "scale-x-0"
                }`}
                style={{ transformOrigin: "left" }}
              />
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-ligne text-beton md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="border-t border-ligne bg-ardoise-900 md:hidden"
        >
          <ul className="mx-auto max-w-[1280px] px-6 py-2">
            {LINKS.map((l) => (
              <li key={l.id} className="border-b border-ligne last:border-b-0">
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between py-4 text-sm uppercase tracking-tech ${
                    active === l.id ? "text-beton" : "text-tech"
                  }`}
                >
                  {l.label}
                  {active === l.id && <span aria-hidden className="h-2 w-2 bg-cobalt" />}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

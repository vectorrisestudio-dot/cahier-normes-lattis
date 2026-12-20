import { ArrowUp } from "lucide-react";
import LattisLogoStatic from "./LattisLogoStatic";

const LINKS = [
  { href: "#couverture", label: "Accueil" },
  { href: "#identite", label: "Identité" },
  { href: "#palette", label: "Palette & typo" },
  { href: "#mockups", label: "Mockups" },
];

export default function Footer() {
  return (
    <footer className="border-t border-ligne bg-ardoise-900">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-14 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <LattisLogoStatic className="h-9 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-tech">
            Livre des normes — identité visuelle de la plateforme SaaS B2B Lattis.
          </p>
        </div>

        <nav aria-label="Pied de page" className="md:col-span-4">
          <p className="eyebrow mb-4">Navigation</p>
          <ul className="space-y-3">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-beton/90 transition-colors hover:text-cobalt">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex md:col-span-3 md:justify-end">
          <a
            href="#couverture"
            className="eyebrow inline-flex items-center gap-2 self-start transition-colors hover:text-beton md:self-end"
          >
            Haut de page <ArrowUp size={14} />
          </a>
        </div>
      </div>

      <div className="border-t border-ligne">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-6 py-5 text-[11px] uppercase tracking-tech text-tech md:flex-row md:justify-between md:px-10">
          <span>© 2026 Lattis. Tous droits réservés.</span>
          <span>Ottawa, ON · UA3 — Livre des normes</span>
        </div>
      </div>
    </footer>
  );
}

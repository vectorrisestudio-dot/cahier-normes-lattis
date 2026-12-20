"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import SectionHeading from "./SectionHeading";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SWATCHES = [
  { name: "Ardoise profonde", role: "Fond principal", hex: "#141923", text: "#F4F5F7" },
  { name: "Ardoise surface", role: "Surfaces & cartes", hex: "#1B2230", text: "#F4F5F7" },
  { name: "Bleu cobalt", role: "Accent & CTA", hex: "#2563EB", text: "#F4F5F7" },
  { name: "Béton clair", role: "Sections claires", hex: "#F4F5F7", text: "#141923" },
  { name: "Gris technique", role: "Texte secondaire", hex: "#94A3B8", text: "#141923" },
  { name: "Gris structure", role: "Bordures fines", hex: "#2A3242", text: "#F4F5F7" },
];

const SCALE = [
  { token: "Display", spec: "72 / 76 · 700", cls: "text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl", sample: "Modulaire par nature" },
  { token: "Titre 1", spec: "48 / 52 · 600", cls: "text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl", sample: "Assembler avec précision" },
  { token: "Titre 2", spec: "32 / 38 · 600", cls: "text-2xl font-semibold leading-tight md:text-[32px]", sample: "Une grille, des blocs, un système" },
  { token: "Corps", spec: "18 / 28 · 400", cls: "text-lg font-normal leading-7", sample: "Lattis aligne équipes, données et processus sur une même grille de travail." },
  { token: "Légende", spec: "12 / 16 · 500 · +16 %", cls: "text-xs font-medium uppercase leading-4 tracking-tech", sample: "Livre des normes — Lattis · Ottawa" },
];

function Swatch({ s, copied, onCopy }: { s: (typeof SWATCHES)[number]; copied: boolean; onCopy: (hex: string) => void }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <button
        type="button"
        onClick={() => onCopy(s.hex)}
        aria-label={`Copier le code ${s.hex} — ${s.name}`}
        className="group relative flex h-56 w-full flex-col justify-between border border-ligne p-5 text-left transition-transform duration-500 ease-precise hover:-translate-y-1"
        style={{ backgroundColor: s.hex, color: s.text }}
      >
        <span className="flex items-start justify-between">
          <span className="text-[11px] font-medium uppercase tracking-tech opacity-70">{s.role}</span>
          <span className="relative h-4 w-4">
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span key="ok" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.2 }} className="absolute inset-0">
                  <Check size={16} />
                </motion.span>
              ) : (
                <motion.span key="cp" initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} exit={{ opacity: 0 }} className="absolute inset-0 transition-opacity group-hover:!opacity-100">
                  <Copy size={16} />
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </span>
        <span>
          <span className="block text-lg font-medium leading-tight">{s.name}</span>
          <span className="mt-1 block text-sm uppercase tracking-tech opacity-80">
            {copied ? "Copié" : s.hex}
          </span>
        </span>
      </button>
    </motion.li>
  );
}

export default function PaletteTypography() {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const copy = useCallback(async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Repli pour les contextes sans Clipboard API
      const ta = document.createElement("textarea");
      ta.value = hex;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      document.body.removeChild(ta);
    }
    setCopied(hex);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1600);
  }, []);

  return (
    <section id="palette" className="relative bg-ardoise-900">
      <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-36">
        <SectionHeading
          index="03"
          label="Palette & typographie"
          title="Ardoise, cobalt, béton. Une seule voix géométrique."
          intro="Cliquez sur un nuancier pour copier son code HEX. La typographie repose exclusivement sur Futura, avec Jost comme équivalent géométrique de repli."
        />

        <p className="sr-only" role="status" aria-live="polite">
          {copied ? `Code ${copied} copié dans le presse-papiers` : ""}
        </p>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SWATCHES.map((s) => (
            <Swatch key={s.hex} s={s} copied={copied === s.hex} onCopy={copy} />
          ))}
        </ul>

        {/* Typographie */}
        <div className="mt-24 grid gap-px border border-ligne bg-ligne lg:grid-cols-12 md:mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="flex flex-col justify-between bg-ardoise-800 p-8 md:p-10 lg:col-span-5"
          >
            <p className="eyebrow">Famille typographique</p>
            <div className="my-10">
              <p className="select-none text-[9rem] font-bold leading-none tracking-tight text-beton md:text-[12rem]">
                Aa<span className="text-cobalt">.</span>
              </p>
            </div>
            <div>
              <p className="text-2xl font-medium">Futura</p>
              <p className="mt-1 text-sm text-tech">Repli : Jost · 300, 400, 500, 600, 700</p>
              <p className="mt-6 break-words text-sm leading-relaxed text-tech">
                ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />
                abcdefghijklmnopqrstuvwxyz<br />
                0123456789 — &amp; @ % ( ) → ↗
              </p>
            </div>
          </motion.div>

          <div className="bg-ardoise-900 lg:col-span-7">
            {SCALE.map((s, i) => (
              <motion.div
                key={s.token}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: i * 0.05, ease: EASE }}
                className="border-b border-ligne p-6 last:border-b-0 md:p-8"
              >
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span className="text-[11px] font-medium uppercase tracking-tech text-cobalt">{s.token}</span>
                  <span className="text-[11px] uppercase tracking-tech text-tech">{s.spec}</span>
                </div>
                <p className={`${s.cls} text-beton`}>{s.sample}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

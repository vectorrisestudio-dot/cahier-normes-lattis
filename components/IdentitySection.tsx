"use client";

import { motion } from "framer-motion";
import LattisLogoStatic, { LogoGlyphs } from "./LattisLogoStatic";
import SectionHeading from "./SectionHeading";
import { DOT } from "@/lib/logo";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SPECS = [
  { k: "Symbole", v: "Lettre L isométrique, assemblage de blocs modulaires" },
  { k: "Mot-symbole", v: "« lattis » en minuscules géométriques grasses" },
  { k: "Point carré", v: "Cobalt #2563EB — unité de mesure « x » du logo" },
  { k: "Zone de protection", v: "1x libre de tout élément, sur les quatre côtés" },
  { k: "Taille minimale", v: "96 px de large à l'écran · 25 mm à l'impression" },
];

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: EASE },
};

/** Schéma de construction : emprise du logo + zone de protection « x ». */
function Construction() {
  const x = DOT.size; // 52
  const bx = 40, by = 27, bw = 1160, bh = 346; // emprise du logo
  return (
    <svg
      viewBox={`${bx - x - 70} ${by - x - 50} ${bw + 2 * x + 140} ${bh + 2 * x + 100}`}
      role="img"
      aria-label="Schéma de construction du logo avec zone de protection égale à x"
      className="h-auto w-full"
    >
      {/* Zone de protection */}
      <rect
        x={bx - x}
        y={by - x}
        width={bw + 2 * x}
        height={bh + 2 * x}
        fill="none"
        stroke="#2563EB"
        strokeWidth={1.5}
        strokeDasharray="8 8"
      />
      {/* Emprise du logo */}
      <rect
        x={bx}
        y={by}
        width={bw}
        height={bh}
        fill="none"
        stroke="#94A3B8"
        strokeWidth={1}
      />
      {/* Repères « x » aux quatre coins */}
      {[
        [bx - x, by - x],
        [bx + bw, by - x],
        [bx - x, by + bh],
        [bx + bw, by + bh],
      ].map(([px, py], i) => (
        <g key={i}>
          <rect x={px} y={py} width={x} height={x} fill="#2563EB" fillOpacity={0.12} stroke="#2563EB" strokeWidth={1} />
          <text
            x={px + x / 2}
            y={py + x / 2 + 8}
            textAnchor="middle"
            className="font-sans"
            fill="#2563EB"
            style={{ fontSize: 22, fontWeight: 500 }}
          >
            x
          </text>
        </g>
      ))}
      <LogoGlyphs theme="light" />
    </svg>
  );
}

export default function IdentitySection() {
  return (
    <section id="identite" className="relative bg-beton text-ardoise-900">
      <div aria-hidden className="grid-architecture-light pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-36">
        <SectionHeading
          tone="light"
          index="02"
          label="Identité"
          title="Un symbole modulaire, une signature précise."
          intro="Le L isométrique se construit comme le produit : des blocs qui s'emboîtent. Le point carré cobalt fixe l'unité de mesure de tout le système."
        />

        <div className="grid gap-px border border-[#CBD1DA] bg-[#CBD1DA] lg:grid-cols-12">
          <motion.div {...reveal} className="bg-white p-6 md:p-10 lg:col-span-8">
            <p className="eyebrow mb-6 !text-ardoise-800/60">Construction & zone de protection</p>
            <Construction />
          </motion.div>

          <motion.dl {...reveal} className="bg-beton p-6 md:p-10 lg:col-span-4">
            <p className="eyebrow mb-6 !text-ardoise-800/60">Spécifications</p>
            {SPECS.map((s) => (
              <div key={s.k} className="border-t border-[#CBD1DA] py-4 first:border-t-0 first:pt-0">
                <dt className="text-[11px] font-medium uppercase tracking-tech text-cobalt">{s.k}</dt>
                <dd className="mt-1 text-[15px] leading-snug text-ardoise-800">{s.v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="mt-px grid gap-px border border-t-0 border-[#CBD1DA] bg-[#CBD1DA] md:grid-cols-3">
          <motion.figure {...reveal} className="bg-ardoise-900 p-8 md:p-10">
            <div className="flex aspect-[16/9] items-center justify-center">
              <LattisLogoStatic theme="dark" className="w-4/5" />
            </div>
            <figcaption className="eyebrow mt-6">Version sur ardoise</figcaption>
          </motion.figure>
          <motion.figure {...reveal} className="bg-white p-8 md:p-10">
            <div className="flex aspect-[16/9] items-center justify-center">
              <LattisLogoStatic theme="light" className="w-4/5" />
            </div>
            <figcaption className="eyebrow mt-6 !text-ardoise-800/60">Version sur béton clair</figcaption>
          </motion.figure>
          <motion.figure {...reveal} className="bg-ardoise-800 p-8 md:p-10">
            <div className="flex aspect-[16/9] items-center justify-center">
              <LattisLogoStatic theme="dark" symbolOnly className="h-4/5 w-auto" />
            </div>
            <figcaption className="eyebrow mt-6">Symbole seul</figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}

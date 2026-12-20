"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import LattisLogoAnimated from "./LattisLogoAnimated";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

export default function Hero() {
  return (
    <section
      id="couverture"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ardoise-900 pt-16"
    >
      <div aria-hidden className="grid-architecture absolute inset-0 -z-10" />

      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-6 py-16 md:px-10">
        <motion.p {...fadeUp(1.5)} className="eyebrow mb-10 flex items-center gap-3">
          <span aria-hidden className="h-2 w-2 bg-cobalt" />
          01 — Couverture · Livre des normes
        </motion.p>

        <LattisLogoAnimated className="mx-auto w-full max-w-[1100px]" />

        <div className="mx-auto mt-14 flex w-full max-w-[1100px] flex-col gap-10 md:mt-20 md:flex-row md:items-end md:justify-between">
          <motion.p
            {...fadeUp(1.7)}
            className="max-w-md text-xl font-light leading-snug text-beton/90 md:text-2xl"
          >
            Le socle modulaire des équipes B2B&nbsp;: assemblez vos processus avec
            précision, déployez à l’échelle.
          </motion.p>

          <motion.div {...fadeUp(1.85)} className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#identite"
              className="group inline-flex items-center justify-center gap-3 bg-cobalt px-6 py-4 text-sm font-medium uppercase tracking-tech text-beton transition-colors duration-300 hover:bg-[#1D4FD8]"
            >
              Explorer la charte
              <ArrowRight
                size={16}
                className="transition-transform duration-300 ease-precise group-hover:translate-x-1"
              />
            </a>
            <a
              href="#mockups"
              className="inline-flex items-center justify-center border border-ligne px-6 py-4 text-sm font-medium uppercase tracking-tech text-beton transition-colors duration-300 hover:border-tech"
            >
              Voir les mockups
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        {...fadeUp(2.1)}
        className="border-t border-ligne"
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-5 md:px-10">
          <span className="eyebrow">Ottawa, ON — 2026</span>
          <a
            href="#identite"
            aria-label="Aller à la section suivante"
            className="eyebrow inline-flex items-center gap-2 transition-colors hover:text-beton"
          >
            Défiler <ArrowDown size={14} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

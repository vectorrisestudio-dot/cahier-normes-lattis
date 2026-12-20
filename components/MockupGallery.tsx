"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import SectionHeading from "./SectionHeading";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Mockup = { src: string; n: string; title: string; caption: string; alt: string };

const MOCKUPS: Mockup[] = [
  { src: "/mockups/01-signaletique.jpg", n: "01", title: "Signalétique", caption: "Enseigne et repérage intérieur", alt: "Mockup de signalétique portant le logo Lattis" },
  { src: "/mockups/02-dashboard.jpg", n: "02", title: "Dashboard", caption: "Interface produit, mode sombre", alt: "Mockup du tableau de bord Lattis" },
  { src: "/mockups/03-carnet.jpg", n: "03", title: "Carnet", caption: "Papeterie et carnet de notes", alt: "Mockup d'un carnet estampé du logo Lattis" },
  { src: "/mockups/04-badge.jpg", n: "04", title: "Badge", caption: "Badge d'accès employé", alt: "Mockup d'un badge d'accès Lattis" },
];

/** Image 16:9 avec repli géométrique tant que le fichier n'est pas déposé dans /public/mockups. */
function MockupImage({ m, className = "" }: { m: Mockup; className?: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // L'erreur peut survenir avant l'hydratation : on revérifie au montage.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${m.alt} (image à ajouter)`}
        className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-ardoise-800 text-center ${className}`}
      >
        <svg viewBox="0 0 64 64" className="h-10 w-10 text-ligne" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
          <rect x="6" y="12" width="52" height="40" />
          <path d="M6 44l16-14 12 10 8-7 16 14" />
        </svg>
        <p className="text-[11px] font-medium uppercase tracking-tech text-tech">Image à ajouter</p>
        <p className="px-4 text-xs text-tech/70">public{m.src}</p>
      </div>
    );
  }

  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={m.src} alt={m.alt} loading="lazy" onError={() => setFailed(true)} className={`h-full w-full ${className}`} />;
}

function Lightbox({ index, onClose, onChange }: { index: number; onClose: () => void; onChange: (i: number) => void }) {
  const m = MOCKUPS[index];
  const closeRef = useRef<HTMLButtonElement>(null);

  const prev = useCallback(() => onChange((index - 1 + MOCKUPS.length) % MOCKUPS.length), [index, onChange]);
  const next = useCallback(() => onChange((index + 1) % MOCKUPS.length), [index, onChange]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, prev, next]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Mockup ${m.n} — ${m.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ardoise-900/95 p-4 backdrop-blur-sm md:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Fermer" className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center border border-ligne text-beton transition-colors hover:border-tech md:right-8 md:top-8">
        <X size={20} />
      </button>
      <button type="button" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Mockup précédent" className="absolute left-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-ligne bg-ardoise-900/70 text-beton transition-colors hover:border-tech md:left-8">
        <ChevronLeft size={20} />
      </button>
      <button type="button" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Mockup suivant" className="absolute right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-ligne bg-ardoise-900/70 text-beton transition-colors hover:border-tech md:right-8">
        <ChevronRight size={20} />
      </button>

      <motion.figure
        key={m.src}
        className="w-full max-w-6xl"
        initial={{ opacity: 0, y: 16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-video w-full overflow-hidden border border-ligne bg-ardoise-800">
          <MockupImage m={m} className="object-contain" />
        </div>
        <figcaption className="mt-4 flex items-center justify-between text-beton">
          <span className="text-sm uppercase tracking-tech">
            <span className="text-cobalt">{m.n}</span> — {m.title}
          </span>
          <span className="text-xs uppercase tracking-tech text-tech">{index + 1} / {MOCKUPS.length}</span>
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}

export default function MockupGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastIndex = useRef(0);

  const close = useCallback(() => {
    setOpen(null);
    // Rend le focus à la vignette d'origine
    requestAnimationFrame(() => triggerRefs.current[lastIndex.current]?.focus());
  }, []);

  const change = useCallback((i: number) => {
    lastIndex.current = i;
    setOpen(i);
  }, []);

  return (
    <section id="mockups" className="relative bg-beton text-ardoise-900">
      <div aria-hidden className="grid-architecture-light pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-36">
        <SectionHeading
          tone="light"
          index="04"
          label="Mockups"
          title="L'identité en situation."
          intro="Signalétique, produit, papeterie et accréditation : le système appliqué, en 16:9. Cliquez sur une image pour l'agrandir."
        />

        <ul className="grid gap-6 md:grid-cols-2 md:gap-8">
          {MOCKUPS.map((m, i) => (
            <motion.li
              key={m.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.08, ease: EASE }}
            >
              <button
                ref={(el) => { triggerRefs.current[i] = el; }}
                type="button"
                onClick={() => { lastIndex.current = i; setOpen(i); }}
                aria-label={`Agrandir le mockup ${m.n} — ${m.title}`}
                className="group block w-full text-left"
              >
                <div className="relative aspect-video overflow-hidden border border-[#CBD1DA] bg-ardoise-800">
                  <MockupImage m={m} className="object-cover transition-transform duration-[900ms] ease-precise group-hover:scale-[1.04]" />
                  <span aria-hidden className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center bg-ardoise-900/80 text-beton opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 size={16} />
                  </span>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#CBD1DA] pb-4">
                  <p className="text-lg font-medium">
                    <span className="mr-3 text-cobalt">{m.n}</span>{m.title}
                  </p>
                  <p className="text-right text-xs uppercase tracking-tech text-ardoise-800/60">{m.caption}</p>
                </div>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox index={open} onClose={close} onChange={change} />}
      </AnimatePresence>
    </section>
  );
}

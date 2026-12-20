"use client";

import { useId } from "react";
import {
  motion,
  useReducedMotion,
  type Transition,
  type Variants,
} from "framer-motion";
import {
  BASELINE,
  DOT,
  FACES,
  FONT_SIZE,
  LETTERS,
  THEMES,
  VIEWBOX,
  toPath,
  type LogoTheme,
} from "@/lib/logo";

/**
 * Logo « lattis. » — assemblage architectural de précision (~1.6 s).
 *
 *  0.00 s  grille de repère (lignes fines qui se tracent puis s'estompent)
 *  0.10 s  bloc vertical cobalt, face supérieure, face droite
 *  0.60 s  base sombre : faces avant, puis arête claire (pathLength)
 *  0.80 s  « lattis » lettre par lettre, révélé par masque vertical
 *  1.25 s  point carré cobalt (scale 0 → 1)
 *
 * Hover : léger décalage isométrique bloc cobalt / base + pulsation discrète du point.
 * prefers-reduced-motion : rendu final immédiat, sans hover animé.
 */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Origine de transformation = centre de la forme (et non de la viewBox SVG)
const FROM_CENTER = {
  transformBox: "fill-box",
  transformOrigin: "center",
} as React.CSSProperties;

const GRID_H = [27, 82, 145, 312, 373];
const GRID_V = [40, 180, 350, 432, 1200];

type Props = {
  theme?: LogoTheme;
  className?: string;
  /** Grille de repère architectural derrière le logo. */
  showGrid?: boolean;
};

export default function LattisLogoAnimated({
  theme = "dark",
  className,
  showGrid = true,
}: Props) {
  const reduce = useReducedMotion();
  const id = useId().replace(/:/g, "");
  const c = THEMES[theme];

  const tr = (duration: number, delay = 0): Transition =>
    reduce ? { duration: 0 } : { duration, delay, ease: EASE };

  /** Glissement + fade-in : la face s'emboîte sur son axe. */
  const slide = (x: number, y: number, delay: number, duration = 0.7): Variants => ({
    hidden: { opacity: 0, x, y },
    show: { opacity: 1, x: 0, y: 0, transition: tr(duration, delay) },
  });

  /** Tracé de contour (pathLength). `fadeOut` : le trait s'efface une fois la face posée. */
  const draw = (delay: number, duration: number, fadeOut = false): Variants => ({
    hidden: { pathLength: 0, opacity: 0 },
    show: {
      pathLength: 1,
      opacity: fadeOut ? [0, 1, 1, 0] : 1,
      transition: reduce
        ? { duration: 0 }
        : {
            pathLength: { duration, delay, ease: EASE },
            opacity: {
              duration: fadeOut ? duration + 0.25 : duration * 0.4,
              delay,
              ease: "linear",
              times: fadeOut ? [0, 0.2, 0.7, 1] : undefined,
            },
          },
    },
  });

  const gridLine = (i: number): Variants => ({
    hidden: { pathLength: 0, opacity: 0 },
    show: {
      pathLength: 1,
      opacity: [0, 0.5, 0.16],
      transition: reduce
        ? { duration: 0 }
        : {
            pathLength: { duration: 0.9, delay: i * 0.04, ease: EASE },
            opacity: { duration: 1.1, delay: i * 0.04, ease: "easeOut" },
          },
    },
  });

  const letter = (i: number): Variants => ({
    hidden: { y: 48, opacity: 0 },
    show: { y: 0, opacity: 1, transition: tr(0.5, 0.8 + i * 0.06) },
  });

  const dotIn: Variants = {
    hidden: { scale: 0, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: tr(0.35, 1.25) },
  };

  // Hover — décalage isométrique de 2–3 px (unités viewBox) entre bloc cobalt et base
  const hoverEase: Transition = { duration: 0.5, ease: EASE };
  const hoverBlock: Variants = {
    show: { x: 0, y: 0, transition: hoverEase },
    hover: { x: -3, y: -2, transition: hoverEase },
  };
  const hoverBase: Variants = {
    show: { x: 0, y: 0, transition: hoverEase },
    hover: { x: 3, y: 2, transition: hoverEase },
  };
  const pulse: Variants = {
    show: { scale: 1, transition: { duration: 0.3 } },
    hover: {
      scale: [1, 1.12, 1],
      transition: { duration: 1.6, ease: "easeInOut", repeat: Infinity },
    },
  };

  return (
    <motion.svg
      viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
      role="img"
      aria-labelledby={`${id}-title`}
      className={className}
      style={{ overflow: "visible" }}
      xmlns="http://www.w3.org/2000/svg"
      initial={reduce ? false : "hidden"}
      animate="show"
      whileHover={reduce ? undefined : "hover"}
    >
      <title id={`${id}-title`}>lattis.</title>

      <defs>
        {/* Masque vertical des lettres : visibles de l'ascendante à la ligne de base */}
        <clipPath id={`${id}-clip`}>
          <rect x={380} y={40} width={820} height={BASELINE + 3 - 40} />
        </clipPath>
      </defs>

      {/* 1 — Grille de repère */}
      {showGrid && (
        <g aria-hidden="true" stroke={c.grid} strokeWidth={1}>
          {GRID_H.map((y, i) => (
            <motion.line
              key={`h${y}`}
              x1={-240}
              x2={1480}
              y1={y}
              y2={y}
              vectorEffect="non-scaling-stroke"
              variants={gridLine(i)}
            />
          ))}
          {GRID_V.map((x, i) => (
            <motion.line
              key={`v${x}`}
              x1={x}
              x2={x}
              y1={-120}
              y2={520}
              vectorEffect="non-scaling-stroke"
              variants={gridLine(i + GRID_H.length)}
            />
          ))}
        </g>
      )}

      {/* 2a — Bloc vertical : cobalt d'abord */}
      <motion.g variants={hoverBlock}>
        <motion.g variants={slide(0, -36, 0.1)}>
          <polygon points={FACES.blue} fill={c.cobalt} />
        </motion.g>
        <motion.g variants={slide(0, -28, 0.3)}>
          <polygon points={FACES.top} fill={c.ink} />
        </motion.g>
        <motion.path
          d={toPath(FACES.top)}
          fill="none"
          stroke={c.cobalt}
          strokeWidth={2}
          strokeLinejoin="round"
          variants={draw(0.2, 0.6, true)}
        />
        <motion.g variants={slide(14, -10, 0.4)}>
          <polygon points={FACES.barRight} fill={c.ink} />
        </motion.g>
      </motion.g>

      {/* 2b — Base sombre et son arête claire */}
      <motion.g variants={hoverBase}>
        <motion.g variants={slide(-22, -12, 0.6)}>
          <polygon points={FACES.baseLeft} fill={c.ink} />
        </motion.g>
        <motion.g variants={slide(22, -12, 0.7)}>
          <polygon points={FACES.baseRight} fill={c.ink} />
        </motion.g>
        <motion.g variants={slide(0, -10, 0.75)}>
          <polygon points={FACES.baseTop} fill={c.surface} />
        </motion.g>
        <motion.path
          d={toPath(FACES.baseTop)}
          fill="none"
          stroke={c.outline}
          strokeWidth={1.5}
          strokeLinejoin="round"
          variants={draw(0.8, 0.7)}
        />
      </motion.g>

      {/* 3 — « lattis » : lettre par lettre, révélation par masque */}
      <g clipPath={`url(#${id}-clip)`}>
        {LETTERS.map((l, i) => (
          <motion.g key={i} variants={letter(i)}>
            <text
              x={l.x}
              y={BASELINE}
              textAnchor="middle"
              className="font-sans"
              fill={c.ink}
              style={{ fontSize: FONT_SIZE, fontWeight: 700 }}
            >
              {l.ch}
            </text>
          </motion.g>
        ))}
      </g>

      {/* 4 — Point carré cobalt : validation système */}
      <motion.g variants={dotIn} style={FROM_CENTER}>
        <motion.g variants={pulse} style={FROM_CENTER}>
          <rect x={DOT.x} y={DOT.y} width={DOT.size} height={DOT.size} fill={c.cobalt} />
        </motion.g>
      </motion.g>
    </motion.svg>
  );
}

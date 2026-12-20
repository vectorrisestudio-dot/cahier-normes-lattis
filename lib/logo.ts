/**
 * Géométrie du logo « lattis. » relevée sur la frame 01_Couverture (1240 × 400).
 * Un seul référentiel partagé entre la version statique et la version animée.
 */

export const VIEWBOX = { width: 1240, height: 400 } as const;

/** Ligne de base et corps du mot-symbole (lettres positionnées une à une). */
export const BASELINE = 312;
export const FONT_SIZE = 318;

/** Faces isométriques du symbole « L » (listes de points SVG). */
export const FACES = {
  /** Face supérieure du bloc vertical */
  top: "40,70 108,28 178,70 109,110",
  /** Face gauche du bloc vertical — bleu cobalt */
  blue: "40,79 105,117 105,324 40,286",
  /** Face droite du bloc vertical */
  barRight: "113,116 180,78 180,222 113,259",
  /** Base : face avant gauche */
  baseLeft: "113,264 195,302 195,373 113,331",
  /** Base : face avant droite */
  baseRight: "198,301 350,213 350,286 198,373",
  /** Base : face supérieure (contour fin, fond sombre) */
  baseTop: "117,258 278,171 346,211 196,297",
} as const;

/** Chaque lettre est centrée sur son propre x : robuste quelle que soit la police effective. */
export const LETTERS = [
  { ch: "l", x: 456 },
  { ch: "a", x: 582 },
  { ch: "t", x: 726 },
  { ch: "t", x: 830 },
  { ch: "i", x: 927 },
  { ch: "s", x: 1050 },
] as const;

/** Point carré final. */
export const DOT = { x: 1150, y: 260, size: 52 } as const;

export type LogoTheme = "dark" | "light";

export const THEMES: Record<
  LogoTheme,
  { ink: string; cobalt: string; surface: string; outline: string; grid: string }
> = {
  // Logo clair sur fond ardoise
  dark: {
    ink: "#F4F5F7",
    cobalt: "#2563EB",
    surface: "#1B2230",
    outline: "#94A3B8",
    grid: "#94A3B8",
  },
  // Logo ardoise sur fond béton clair
  light: {
    ink: "#141923",
    cobalt: "#2563EB",
    surface: "#E4E7EC",
    outline: "#64748B",
    grid: "#141923",
  },
};

/** "x1,y1 x2,y2 …" → "Mx1,y1 Lx2,y2 … Z" (nécessaire pour animer pathLength). */
export const toPath = (points: string) =>
  "M" + points.split(" ").join(" L") + " Z";

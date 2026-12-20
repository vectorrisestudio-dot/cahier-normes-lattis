import {
  BASELINE,
  DOT,
  FACES,
  FONT_SIZE,
  LETTERS,
  THEMES,
  VIEWBOX,
  type LogoTheme,
} from "@/lib/logo";

/** Contenu graphique du logo (sans balise <svg>) : réutilisable dans d'autres schémas. */
export function LogoGlyphs({
  theme = "dark",
  symbolOnly = false,
}: {
  theme?: LogoTheme;
  symbolOnly?: boolean;
}) {
  const c = THEMES[theme];
  return (
    <g>
      <polygon points={FACES.top} fill={c.ink} />
      <polygon points={FACES.blue} fill={c.cobalt} />
      <polygon points={FACES.barRight} fill={c.ink} />
      <polygon points={FACES.baseLeft} fill={c.ink} />
      <polygon points={FACES.baseRight} fill={c.ink} />
      <polygon
        points={FACES.baseTop}
        fill={c.surface}
        stroke={c.outline}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      {!symbolOnly && (
        <>
          {LETTERS.map((l, i) => (
            <text
              key={i}
              x={l.x}
              y={BASELINE}
              textAnchor="middle"
              className="font-sans"
              fill={c.ink}
              style={{ fontSize: FONT_SIZE, fontWeight: 700 }}
            >
              {l.ch}
            </text>
          ))}
          <rect x={DOT.x} y={DOT.y} width={DOT.size} height={DOT.size} fill={c.cobalt} />
        </>
      )}
    </g>
  );
}

type Props = {
  theme?: LogoTheme;
  /** Affiche uniquement le symbole « L » isométrique. */
  symbolOnly?: boolean;
  className?: string;
  title?: string;
};

export default function LattisLogoStatic({
  theme = "dark",
  symbolOnly = false,
  className,
  title = "lattis.",
}: Props) {
  return (
    <svg
      viewBox={symbolOnly ? "30 14 330 370" : `0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
      role="img"
      aria-label={title}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <LogoGlyphs theme={theme} symbolOnly={symbolOnly} />
    </svg>
  );
}

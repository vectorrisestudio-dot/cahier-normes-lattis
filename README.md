# Lattis — Site vitrine (Livre des normes)

Next.js (App Router) · Tailwind CSS 3 · Framer Motion · lucide-react

## Installation

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de production
```

Les dépendances sont déjà déclarées dans `package.json` ; l'équivalent manuel est
`npm install next react react-dom framer-motion lucide-react` puis
`npm install -D typescript @types/node @types/react @types/react-dom tailwindcss@3 postcss autoprefixer`.

## Structure

```
app/
  layout.tsx            polices (Futura → Jost via next/font), métadonnées
  page.tsx              assemblage des sections
  globals.css           grille architecturale, sélection, focus
  icon.svg              favicon (symbole L)
components/
  LattisLogoAnimated.tsx  logo SVG animé (Framer Motion, reduced-motion)
  LattisLogoStatic.tsx    logo statique + LogoGlyphs (réutilisé par le schéma de construction)
  Header.tsx · Hero.tsx · IdentitySection.tsx
  PaletteTypography.tsx   nuancier (clic = copie HEX) + échelle typo
  MockupGallery.tsx       grille 16:9 + lightbox (Échap, ← →)
  SectionHeading.tsx · Providers.tsx · Footer.tsx
lib/logo.ts             géométrie et couleurs du logo
public/mockups/         déposer ici 01-signaletique.jpg, 02-dashboard.jpg, 03-carnet.jpg, 04-badge.jpg
```

## Déploiement GitHub → Vercel

```bash
git init
git add .
git commit -m "Site vitrine Lattis"
git branch -M main
git remote add origin git@github.com:<utilisateur>/lattis-site.git
git push -u origin main
```

Sur vercel.com : **Add New → Project → importer le dépôt**. Le framework Next.js est
détecté automatiquement ; aucune variable d'environnement ni réglage n'est requis.

## Notes

- **Futura** est utilisée si elle est installée sur la machine ; sinon **Jost** (next/font/google) prend le relais.
- Le build télécharge Jost depuis Google Fonts : il nécessite un accès réseau (OK sur Vercel).
- Tant que les mockups ne sont pas dans `public/mockups/`, la galerie affiche un emplacement de substitution.

import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

/**
 * Futura est utilisée en priorité si elle est installée (voir tailwind.config.ts).
 * Jost, équivalent géométrique libre, est chargée via next/font comme repli
 * pour garantir le même rendu sur tous les navigateurs.
 */
const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-jost",
});

export const metadata: Metadata = {
  title: "Lattis — Livre des normes",
  description:
    "Identité visuelle de Lattis, plateforme SaaS B2B : logo, palette, typographie et mockups. Modernisme tech, inspiré d'Ottawa.",
  openGraph: {
    title: "Lattis — Livre des normes",
    description:
      "Identité visuelle de Lattis : logo, palette, typographie et mockups.",
    type: "website",
    locale: "fr_CA",
  },
};

export const viewport: Viewport = {
  themeColor: "#141923",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={jost.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

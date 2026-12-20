import Header from "@/components/Header";
import Hero from "@/components/Hero";
import IdentitySection from "@/components/IdentitySection";
import PaletteTypography from "@/components/PaletteTypography";
import MockupGallery from "@/components/MockupGallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <IdentitySection />
        <PaletteTypography />
        <MockupGallery />
      </main>
      <Footer />
    </>
  );
}

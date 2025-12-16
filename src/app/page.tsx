import HeroSection from "@/components/HeroSection";
import PhilosophySection from "@/components/PhilosophySection";
import MenuPreview from "@/components/MenuPreview";
import SignatureDish from "@/components/SignatureDish";
import OmakaseSection from "@/components/OmakaseSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <PhilosophySection />
      <MenuPreview />
      <SignatureDish />
      <OmakaseSection />
      <LocationSection />
      <Footer />
    </main>
  );
}

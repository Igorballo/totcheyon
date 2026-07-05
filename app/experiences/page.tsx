import ExperienceCatalogSection from "@/components/experiences/ExperienceCatalogSection";
import ExperienceHero from "@/components/experiences/ExperienceHero";
import Footer from "@/components/ui/Footer";
import GreenNavbar from "@/components/layout/GreenNavbar";

export default function ExperiencesPage() {
  return (
    <div className="flex w-full flex-1 flex-col bg-zinc-50 font-sans">
      <div className="relative">
        <ExperienceHero />
        <GreenNavbar activePage="experiences" />
      </div>
      <ExperienceCatalogSection />
      <Footer />
    </div>
  );
}

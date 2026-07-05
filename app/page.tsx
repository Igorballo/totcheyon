import ActualitesSection from "@/components/ui/ActualitesSection";
import FaqSignupSection from "@/components/ui/FaqSignupSection";
import PromoCarouselSection from "@/components/ui/PromoCarouselSection";
import TestimonialsSection from "@/components/ui/TestimonialsSection";
import AudienceSection from "@/components/ui/AudienceSection";
import Footer from "@/components/ui/Footer";
import MarketplaceSection from "@/components/ui/MarketplaceSection";
import WelcomeSection from "@/components/ui/WelcomeSection";
import GreenNavbar from "@/components/layout/GreenNavbar";
import HeroHeader from "@/components/layout/HeroHeader";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 w-full bg-zinc-50 font-sans">
      <div className="relative">
        <HeroHeader />
        <GreenNavbar activePage="home" />
      </div>
      <WelcomeSection />
      <AudienceSection />
      <MarketplaceSection />

      <ActualitesSection />
      <TestimonialsSection />
      <PromoCarouselSection />
      <FaqSignupSection />
      <Footer />
    </div>
  );
}

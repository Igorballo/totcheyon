import { notFound } from "next/navigation";
import ExperienceDetailHero from "@/components/experiences/ExperienceDetailHero";
import ExperiencePricingSection from "@/components/experiences/ExperiencePricingSection";
import Footer from "@/components/ui/Footer";
import GreenNavbar from "@/components/layout/GreenNavbar";
import { experiences, getExperienceById } from "@/constants/experiences";

type ExperienceDetailPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return experiences.map((experience) => ({ id: experience.id }));
}

export default async function ExperienceDetailPage({
  params,
}: ExperienceDetailPageProps) {
  const { id } = await params;
  const experience = getExperienceById(id);

  if (!experience) {
    notFound();
  }

  return (
    <div className="flex w-full flex-1 flex-col bg-zinc-50 font-sans">
      <GreenNavbar activePage="experiences" />
      <main>
        <ExperienceDetailHero experience={experience} />
        <ExperiencePricingSection />
      </main>
      <Footer />
    </div>
  );
}

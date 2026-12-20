import { portfolioData } from "@/data/portfolio";
import { HeroSection } from "@/components/sections/HeroSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { AwardsSection } from "@/components/sections/AwardsSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { EducationCertsSection } from "@/components/sections/EducationCertsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    // DESIGN-SLOT: Add sticky minimal topbar, section rail, or max-width token adjustments later.
    <main className="mx-auto max-w-5xl px-6 sm:px-10">
      <HeroSection data={portfolioData.hero} />
      <SelectedWorkSection projects={portfolioData.flagships} />
      <ExperienceSection items={portfolioData.experience} />
      <AwardsSection awards={portfolioData.awards} />
      <CapabilitiesSection skills={portfolioData.skills} />
      <EducationCertsSection
        education={portfolioData.education}
        certifications={portfolioData.certifications}
      />
      <ContactSection contact={portfolioData.contact} />
    </main>
  );
}

import { portfolioData } from "@/data/portfolio";
import { HeroSection } from "@/components/sections/HeroSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { RecognitionSection } from "@/components/sections/RecognitionSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { EducationCertsSection } from "@/components/sections/EducationCertsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    // DESIGN-SLOT: Tune sticky card-stack breakpoints (md:sticky) and z-index layers later.
    <main id="top" className="overflow-x-clip bg-[var(--bg-primary)] transition-colors duration-500">
      <div className="sticky top-0 z-[10] min-h-[100svh] bg-[var(--bg-primary)] transition-colors duration-500">
        <HeroSection data={portfolioData.hero} />
      </div>

      <div className="md:sticky md:top-0 relative z-[20] min-h-[100svh] bg-[var(--bg-primary)] border-t border-[var(--border-color)] transition-colors duration-500">
        <SelectedWorkSection projects={portfolioData.flagships} />
      </div>

      <ExperienceSection items={portfolioData.experience} />

      <RecognitionSection />

      <CapabilitiesSection skills={portfolioData.skills} />

      <EducationCertsSection
        education={portfolioData.education}
        certifications={portfolioData.certifications}
      />

      <ContactSection contact={portfolioData.contact} />
    </main>
  );
}

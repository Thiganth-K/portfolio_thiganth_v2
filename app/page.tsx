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
    // DESIGN-SLOT: Tune sticky card-stack breakpoints (md:sticky) and z-index layers later.
    <main id="top" className="overflow-x-clip bg-[#000000]">
      <div className="sticky top-0 z-[10] min-h-[100svh] bg-[#000000]">
        <HeroSection data={portfolioData.hero} />
      </div>

      <div className="md:sticky md:top-0 relative z-[20] min-h-[100svh] bg-[#000000] border-t border-white/15">
        <SelectedWorkSection projects={portfolioData.flagships} />
      </div>

      <div className="md:sticky md:top-0 relative z-[30] min-h-[100svh] bg-[#000000] border-t border-white/15">
        <div className="w-full px-6 md:px-10">
          <ExperienceSection items={portfolioData.experience} />
        </div>
      </div>

      <div className="relative z-[40] bg-[#000000] border-t border-white/15">
        <div className="w-full px-6 md:px-10">
          <AwardsSection awards={portfolioData.awards} />
        </div>
      </div>

      <div className="relative z-[50] bg-[#000000] border-t border-white/15">
        <div className="w-full px-6 md:px-10">
          <CapabilitiesSection skills={portfolioData.skills} />
        </div>
      </div>

      <div className="relative z-[60] bg-[#000000] border-t border-white/15">
        <div className="w-full px-6 md:px-10">
          <EducationCertsSection
            education={portfolioData.education}
            certifications={portfolioData.certifications}
          />
        </div>
      </div>

      <div className="relative z-[70] min-h-[100svh] bg-[#000000] border-t border-white/15">
        <div className="w-full px-6 md:px-10">
          <ContactSection contact={portfolioData.contact} />
        </div>
      </div>
    </main>
  );
}

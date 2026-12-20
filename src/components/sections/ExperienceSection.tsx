import type { ExperienceItem } from "@/data/portfolio";
import TechText from "@/components/hero/TechText";
import { TimelineMatrixClient } from "@/components/experience/TimelineMatrixClient";

interface ExperienceSectionProps {
  items: ExperienceItem[];
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="md:sticky md:top-0 relative z-[30] min-h-[100svh] bg-[var(--bg-primary)] text-[var(--text-primary)] border-t border-[var(--border-color)] transition-colors duration-500"
    >
      <div className="w-full px-6 md:px-10 pt-6 pb-10 md:pt-8 md:pb-12">
        {/* Top hairline rail */}
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-white/60 pb-3 border-b border-white/15">
          <span>02 / EXPERIENCE</span>
          <span>03 ROLES · 2024 — 2026</span>
        </div>

        {/* Heading */}
        <div className="mt-4">
          <h2 className="sr-only">Internships</h2>
          <div className="relative h-[72px] sm:h-[84px] md:h-[92px] w-full max-w-4xl">
            <TechText
              text="Internships"
              align="left"
              fontWeight={600}
              fontSize={58}
              reveal="letter"
              dashLength={4}
              dashGap={2}
              specks={15}
              intro="none"
              introDuration={2}
              clickKick
              guides={false}
            />
          </div>
        </div>

        <TimelineMatrixClient items={items} />
      </div>
    </section>
  );
}

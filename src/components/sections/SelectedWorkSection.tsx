import type { FlagshipProject } from "@/data/portfolio";
import TechText from "@/components/hero/TechText";
import { RadialFlagshipSelector } from "@/components/work/RadialFlagshipSelector";

interface SelectedWorkSectionProps {
  projects: FlagshipProject[];
}

export function SelectedWorkSection({ projects }: SelectedWorkSectionProps) {
  const countLabel = `${String(projects.length).padStart(2, "0")} CASE STUDIES`;

  return (
    <section
      id="selected-work"
      className="bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-500 pt-6 pb-10 md:pt-8 md:pb-12"
    >
      <div className="w-full px-6 md:px-10">
        {/* Header rail */}
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-white/60 pb-3 border-b border-white/15">
          <span>01 / SELECTED WORK</span>
          <span>{countLabel}</span>
        </div>

        {/* Title block */}
        <div className="mt-4">
          <h2 className="sr-only">Flagship Projects</h2>
          <div className="relative h-[72px] sm:h-[84px] md:h-[92px] w-full max-w-4xl">
            <TechText
              text="Flagship Projects"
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

        <RadialFlagshipSelector projects={projects} />
      </div>
    </section>
  );
}

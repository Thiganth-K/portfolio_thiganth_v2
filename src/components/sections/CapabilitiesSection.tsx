import type { SkillGroup } from "@/data/portfolio";
import TechText from "@/components/hero/TechText";
import { NeuralCapabilitiesClient } from "@/components/capabilities/NeuralCapabilitiesClient";

interface CapabilitiesSectionProps {
  skills: SkillGroup[];
}

export function CapabilitiesSection({ skills }: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      className="md:sticky md:top-0 relative z-[50] min-h-[100svh] bg-[var(--bg-primary)] text-[var(--text-primary)] border-t border-[var(--border-color)] transition-colors duration-500 overflow-x-clip"
    >
      <div className="w-full px-6 md:px-10 pt-6 pb-8 md:pt-8 md:pb-10 flex flex-col justify-between min-h-[100svh]">
        <div>
          {/* Top 1px hairline rail */}
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-white/60 pb-3 border-b border-white/15">
            <span>04 / CAPABILITIES</span>
            <span>TECH STACK &amp; PRACTICES · 2026</span>
          </div>

          {/* Heading with subtle corner ticks + sub-hint */}
          <div className="mt-4">
            <h2 className="sr-only">Technical Stack &amp; Practices</h2>
            <div className="relative inline-block w-full max-w-[660px]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 -left-2 text-[10px] font-mono leading-none text-white/30"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 -left-2 text-[10px] font-mono leading-none text-white/30"
              >
                +
              </span>
              <div className="relative h-[56px] sm:h-[68px] md:h-[74px] w-full">
                <TechText
                  text="Technical Stack & Practices"
                  align="left"
                  fontWeight={600}
                  fontSize={46}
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
            <p className="mt-2 text-xs font-mono uppercase tracking-[0.18em] text-white/50">
              (HINT: HOVER, TAP, OR PRESS A KEY)
            </p>
          </div>
        </div>

        <NeuralCapabilitiesClient skills={skills} />
      </div>
    </section>
  );
}

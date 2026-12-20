import type { SkillGroup } from "@/data/portfolio";

interface CapabilitiesSectionProps {
  skills: SkillGroup[];
}

export function CapabilitiesSection({ skills }: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      className="border-b border-white/12 py-16 sm:py-20"
    >
      <div className="mb-10">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-violet-400">
          04 / Capabilities
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Technical Stack & Practices
        </h2>
      </div>

      {/* DESIGN-SLOT: Refine category layout, tag density, and subtle hover states later. */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <div key={group.category} className="border border-white/12 p-5">
            <h3 className="mb-3 text-xs font-mono uppercase tracking-wider text-neutral-400">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="border border-white/12 px-2.5 py-1 text-xs text-neutral-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

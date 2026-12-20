import type { AwardItem } from "@/data/portfolio";

interface AwardsSectionProps {
  awards: AwardItem[];
}

export function AwardsSection({ awards }: AwardsSectionProps) {
  return (
    <section
      id="awards"
      className="border-b border-white/12 py-12 sm:py-14"
    >
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-violet-400">
          03 / Recognition
        </p>
        <span className="text-xs font-mono text-neutral-500">
          Hackathons & Student Awards
        </span>
      </div>

      {/* DESIGN-SLOT: Compact horizontal strip; refine typography contrast or ticker rhythm later. */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {awards.map((award) => (
          <div
            key={award.id}
            className="border border-white/12 px-4 py-3 text-sm text-neutral-200"
          >
            <p className="font-medium leading-snug text-white">{award.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

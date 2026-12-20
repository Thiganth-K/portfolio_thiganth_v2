import type { ExperienceItem } from "@/data/portfolio";

interface ExperienceSectionProps {
  items: ExperienceItem[];
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="border-b border-white/12 py-16 sm:py-20"
    >
      <div className="mb-10">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-violet-400">
          02 / Experience
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Internships
        </h2>
      </div>

      {/* DESIGN-SLOT: Add timeline rail, scroll reveal, or expandable role details later. */}
      <div className="divide-y divide-white/12 border-y border-white/12">
        {items.map((item) => (
          <article
            key={item.id}
            className="grid gap-4 py-6 md:grid-cols-[220px_1fr]"
          >
            <div className="space-y-1">
              <p className="text-xs font-mono text-violet-300">{item.period}</p>
              <h3 className="text-lg font-medium text-white">{item.company}</h3>
              <p className="text-sm text-neutral-400">{item.role}</p>
            </div>

            <div className="space-y-3">
              <p className="text-sm leading-relaxed text-neutral-200">
                {item.summary}
              </p>

              <ul className="space-y-1.5 text-sm text-neutral-400">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="text-violet-400" aria-hidden="true">
                      —
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {item.ndaNote && (
                <p className="border-l border-violet-500/50 pl-3 text-xs text-neutral-400">
                  {item.ndaNote}
                </p>
              )}

              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/12 px-2 py-0.5 text-[11px] font-mono text-neutral-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

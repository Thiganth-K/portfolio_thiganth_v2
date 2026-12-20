import Link from "next/link";
import type { FlagshipProject } from "@/data/portfolio";

interface SelectedWorkSectionProps {
  projects: FlagshipProject[];
}

export function SelectedWorkSection({ projects }: SelectedWorkSectionProps) {
  return (
    <section
      id="selected-work"
      className="border-b border-white/12 py-16 sm:py-20"
    >
      <div className="mb-10 flex items-baseline justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-violet-400">
            01 / Selected Work
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Flagship Projects
          </h2>
        </div>
        <span className="text-xs font-mono text-neutral-500">
          {projects.length} Case Studies
        </span>
      </div>

      {/* DESIGN-SLOT: Upgrade card grid spacing, hover borders, or case-study drawer trigger later. */}
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="flex flex-col justify-between border border-white/12 p-6 transition-colors hover:border-violet-500/50"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-neutral-400">
                <span>
                  {project.index} · {project.org}
                </span>
                <span className="text-violet-300">{project.status}</span>
              </div>

              <div>
                <h3 className="text-xl font-medium text-white">
                  {project.title}
                </h3>
                <p className="text-sm text-neutral-400">{project.subtitle}</p>
              </div>

              <p className="text-sm leading-relaxed text-neutral-300">
                {project.summary}
              </p>

              {project.ndaNote && (
                <p className="border-l border-violet-500/50 pl-3 text-xs leading-relaxed text-neutral-400">
                  {project.ndaNote}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/12 px-2 py-0.5 text-[11px] font-mono text-neutral-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <Link
                href={`/work/${project.slug}`}
                className="text-xs font-mono text-violet-300 underline-offset-4 hover:text-violet-200 hover:underline"
              >
                Case study →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

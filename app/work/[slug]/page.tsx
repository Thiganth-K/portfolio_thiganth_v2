import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolioData } from "@/data/portfolio";

interface WorkCaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolioData.flagships.map((project) => ({
    slug: project.slug,
  }));
}

export default async function WorkCaseStudyPage({
  params,
}: WorkCaseStudyPageProps) {
  const { slug } = await params;
  const project = portfolioData.flagships.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-16 sm:px-10 sm:py-24">
      <Link
        href="/#selected-work"
        className="inline-block text-xs font-mono text-neutral-400 underline-offset-4 hover:text-violet-300 hover:underline"
      >
        ← Back to Selected Work
      </Link>

      {/* DESIGN-SLOT: Refine case-study header typography, metadata strip, and reading-width tokens later. */}
      <header className="mt-8 border-b border-white/12 pb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-400">
          <span>{project.index}</span>
          <span>·</span>
          <span>{project.org}</span>
          <span>·</span>
          <span className="text-violet-300">{project.status}</span>
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-2 text-lg text-neutral-400">{project.subtitle}</p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border border-white/12 px-2.5 py-0.5 text-xs font-mono text-neutral-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.ndaNote && (
          <p className="mt-6 border-l border-violet-500/60 pl-4 text-xs leading-relaxed text-neutral-300">
            {project.ndaNote}
          </p>
        )}
      </header>

      {/* DESIGN-SLOT: Replace slot blocks with final editorial layout, diagrams, or sanitized media frames later. */}
      <div className="divide-y divide-white/12">
        <section className="py-8">
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-violet-400">
            01 / Context & Role
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-200 sm:text-base">
            {project.caseStudy.contextAndRole}
          </p>
        </section>

        <section className="py-8">
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-violet-400">
            02 / Architecture Decisions
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-neutral-200 sm:text-base">
            {project.caseStudy.architectureDecisions.map((decision) => (
              <li key={decision} className="flex gap-2.5">
                <span className="text-violet-400" aria-hidden="true">
                  —
                </span>
                <span>{decision}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="py-8">
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-violet-400">
            03 / Hardest Trade-off
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-200 sm:text-base">
            {project.caseStudy.hardestTradeOff}
          </p>
        </section>

        <section className="py-8">
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-violet-400">
            04 / Artifacts
          </h2>
          <div className="mt-4 grid gap-3">
            {project.caseStudy.artifacts.map((artifact) => (
              <div
                key={artifact}
                className="border border-dashed border-white/15 p-5 text-xs font-mono text-neutral-400"
              >
                {artifact}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

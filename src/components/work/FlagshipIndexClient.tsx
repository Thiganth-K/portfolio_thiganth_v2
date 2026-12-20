"use client";

import { useState } from "react";
import Link from "next/link";
import type { FlagshipProject } from "@/data/portfolio";

interface FlagshipIndexClientProps {
  projects: FlagshipProject[];
}

export function FlagshipIndexClient({ projects }: FlagshipIndexClientProps) {
  const [activeSlug, setActiveSlug] = useState<string>(
    projects[0]?.slug ?? ""
  );

  const activeProject =
    projects.find((project) => project.slug === activeSlug) ?? projects[0];

  if (!activeProject) return null;

  return (
    <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Left index */}
      {/* DESIGN-SLOT: Tune active accent border color (#7c3aed / #a78bfa) and row hover density. */}
      <div className="lg:col-span-7 divide-y divide-white/15 border-y border-white/15">
        {projects.map((project) => {
          const isActive = project.slug === activeProject.slug;
          const statusLabel = project.ndaNote
            ? `${project.org.toUpperCase()} / NDA`
            : "LIVE · CAMPUS";

          return (
            <button
              key={project.slug}
              type="button"
              onClick={() => setActiveSlug(project.slug)}
              aria-pressed={isActive}
              className={`group w-full text-left py-6 px-4 sm:px-5 border-l-2 transition-colors duration-200 motion-reduce:transition-none ${
                isActive
                  ? "border-[#7c3aed] bg-white/[0.03]"
                  : "border-transparent hover:bg-white/[0.02]"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="text-xs font-mono text-white/50 shrink-0">
                    {project.index}
                  </span>
                  <div className="min-w-0 space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-medium tracking-tight text-[#f2f5ff]">
                      {project.title}
                    </h3>
                    <p className="text-sm text-white/65 line-clamp-1">
                      {project.subtitle} · {project.org}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="hidden sm:inline-block border border-white/15 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-white/70">
                    {statusLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`text-sm font-mono transition-transform duration-200 motion-reduce:transition-none motion-reduce:transform-none ${
                      isActive
                        ? "translate-x-1 text-[#a78bfa]"
                        : "text-white/50 group-hover:translate-x-1 group-hover:text-[#f2f5ff]"
                    }`}
                  >
                    →
                  </span>
                </div>
              </div>

              <div className="mt-4 pl-8 flex flex-wrap items-center gap-2">
                {project.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/12 px-2 py-0.5 text-[11px] font-mono text-white/65"
                  >
                    {tech}
                  </span>
                ))}
                <span className="sm:hidden border border-white/15 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-white/70">
                  {statusLabel}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right sticky spec sheet */}
      {/* DESIGN-SLOT: Adjust sticky top offset (lg:top-24) and spec card padding (p-6 md:p-8) later. */}
      <aside className="lg:col-span-5 lg:sticky lg:top-24 border border-white/15 bg-[#050507] p-6 md:p-8 space-y-6">
        <div className="flex items-center justify-between gap-3 text-xs font-mono uppercase tracking-[0.18em] text-white/60 border-b border-white/12 pb-4">
          <span>
            {activeProject.index} / {activeProject.org}
          </span>
          <span className="text-[#a78bfa]">{activeProject.status}</span>
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-semibold tracking-tight text-[#f2f5ff]">
            {activeProject.title}
          </h3>
          <p className="text-sm leading-relaxed text-white/75">
            {activeProject.summary}
          </p>
        </div>

        <div className="space-y-4 border-t border-white/12 pt-4 text-xs">
          <div className="space-y-1">
            <p className="font-mono uppercase tracking-[0.16em] text-white/50">
              Architecture Focus
            </p>
            <p className="leading-relaxed text-white/80">
              {activeProject.caseStudy.architectureDecisions[0] ??
                activeProject.caseStudy.contextAndRole}
            </p>
          </div>

          <div className="space-y-1">
            <p className="font-mono uppercase tracking-[0.16em] text-white/50">
              Hardest Trade-off
            </p>
            <p className="leading-relaxed text-white/80">
              {activeProject.caseStudy.hardestTradeOff}
            </p>
          </div>
        </div>

        {activeProject.ndaNote && (
          <p className="border-l-2 border-[#7c3aed]/70 pl-3 text-xs leading-relaxed text-white/65">
            {activeProject.ndaNote}
          </p>
        )}

        <div className="flex flex-wrap gap-1.5 border-t border-white/12 pt-4">
          {activeProject.stack.map((tech) => (
            <span
              key={tech}
              className="border border-white/15 px-2.5 py-0.5 text-[11px] font-mono text-white/75"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-2">
          <Link
            href={`/work/${activeProject.slug}`}
            className="group inline-flex items-center gap-2 border border-[#7c3aed] bg-[#7c3aed]/15 px-4 py-2.5 text-xs font-mono uppercase tracking-[0.16em] text-[#f2f5ff] transition-colors hover:bg-[#7c3aed]/25"
          >
            <span>Read Case Study</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 motion-reduce:transition-none group-hover:translate-x-1"
            >
              -&gt;
            </span>
          </Link>
        </div>
      </aside>
    </div>
  );
}

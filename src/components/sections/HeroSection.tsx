import type { HeroData } from "@/data/portfolio";

interface HeroSectionProps {
  data: HeroData;
}

export function HeroSection({ data }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="border-b border-white/12 py-20 sm:py-28"
    >
      {/* DESIGN-SLOT: Add editorial display typography scale, subtle grid backdrop, and entrance motion. */}
      <div className="space-y-6">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-violet-400">
          {data.role}
        </p>

        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          {data.name}
        </h1>

        <p className="max-w-2xl text-xl font-normal leading-relaxed text-neutral-200 sm:text-2xl">
          {data.headline}
        </p>

        <p className="max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
          {data.summary}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#work"
            className="border border-violet-500/60 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-200 transition-colors hover:border-violet-400 hover:bg-violet-500/20"
          >
            {data.primaryCtaLabel}
          </a>
          <a
            href="#contact"
            className="border border-white/15 px-4 py-2 text-sm font-medium text-neutral-200 transition-colors hover:border-white/40 hover:text-white"
          >
            {data.secondaryCtaLabel}
          </a>
          <span className="text-xs font-mono text-neutral-500">
            {data.availability}
          </span>
        </div>
      </div>
    </section>
  );
}

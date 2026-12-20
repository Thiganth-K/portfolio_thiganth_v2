import TechText from "@/components/hero/TechText";
import {
  RecognitionSplitClient,
  type RecognitionEntry,
} from "@/components/recognition/RecognitionSplitClient";

const RECOGNITION_ENTRIES: RecognitionEntry[] = [
  {
    index: "01",
    title: "Best Product Development",
    issuer: "Sona College of Technology",
    year: "2026",
    detail: "Inspiring Awards",
    image: "/images/recognition/best-product-development-2026.jpg",
    alt: "Receiving Best Product Development 2026 award",
    background: "#050507",
    color: "#f2f5ff",
    imageScale: 1.0,
  },
  {
    index: "02",
    title: "MTS Student Award",
    issuer: "Marine Technology Society",
    year: "2026",
    detail: "Second Prize · TechSurge",
    image: "/images/recognition/mts-student-award-2026.jpg",
    alt: "Receiving Second Prize at MTS Student Award 2026",
    background: "#050507",
    color: "#f2f5ff",
    imageScale: 1.0,
  },
  {
    index: "03",
    title: "Salem Forest Hackathon",
    issuer: "Salem Forest Dept",
    year: "2025",
    detail: "Third Prize",
    image: "/images/recognition/salem-forest-hackathon.jpg",
    alt: "Receiving Third Prize at Salem Forest Hackathon",
    background: "#050507",
    color: "#f2f5ff",
    imageScale: 1.0,
  },
  {
    index: "04",
    title: "Best Performer · Hackathon",
    issuer: "Sona College of Technology",
    year: "2025",
    detail: "Inspiring Awards",
    image: "/images/recognition/best-performer-hackathon-2025.jpg",
    alt: "Receiving Best Performer Hackathon 2025 award",
    background: "#050507",
    color: "#f2f5ff",
    imageScale: 1.0,
  },
];

export function RecognitionSection() {
  return (
    <section
      id="recognition"
      className="md:sticky md:top-0 relative z-[40] min-h-[100svh] bg-[var(--bg-primary)] text-[var(--text-primary)] border-t border-[var(--border-color)] transition-colors duration-500"
    >
      <div className="w-full px-6 md:px-10 py-8 md:py-10">
        {/* Top 1px hairline rail */}
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-white/60 pb-3 border-b border-white/15">
          <span>03 / RECOGNITION</span>
          <span>04 HONORS · 2025 — 2026</span>
        </div>

        {/* Heading */}
        <div className="mt-3">
          <h2 className="sr-only">Honors</h2>
          <div className="relative h-[64px] sm:h-[76px] md:h-[84px] w-full max-w-4xl">
            <TechText
              text="Honors"
              align="left"
              fontWeight={600}
              fontSize={52}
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

        <RecognitionSplitClient entries={RECOGNITION_ENTRIES} />
      </div>
    </section>
  );
}

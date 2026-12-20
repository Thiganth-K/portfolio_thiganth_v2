"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { HeroData } from "@/data/portfolio";
import { LocalClock } from "@/components/hero/LocalClock";
import LineSpiral from "@/components/hero/LineSpiral";
import BubbleMenu, { type BubbleMenuItem } from "@/components/hero/BubbleMenu";
import TechText from "@/components/hero/TechText";
import SpecularButton from "@/components/ui/SpecularButton";

interface HeroSectionProps {
  data: HeroData;
}

const BUBBLE_MENU_ITEMS: BubbleMenuItem[] = [
  {
    label: "home",
    href: "#top",
    ariaLabel: "Home",
    rotation: -8,
    hoverStyles: { bgColor: "#3135c7", textColor: "#ffffff" },
  },
  {
    label: "work",
    href: "#selected-work",
    ariaLabel: "Selected Work",
    rotation: 8,
    hoverStyles: { bgColor: "#1800ff", textColor: "#ffffff" },
  },
  {
    label: "experience",
    href: "#experience",
    ariaLabel: "Experience",
    rotation: -6,
    hoverStyles: { bgColor: "#10b981", textColor: "#ffffff" },
  },
  {
    label: "awards",
    href: "#awards",
    ariaLabel: "Awards",
    rotation: 8,
    hoverStyles: { bgColor: "#8b5cf6", textColor: "#ffffff" },
  },
  {
    label: "contact",
    href: "#contact",
    ariaLabel: "Contact",
    rotation: -8,
    hoverStyles: { bgColor: "#f2f5ff", textColor: "#000000" },
  },
];

export function HeroSection({ data }: HeroSectionProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const blurClass = isMenuOpen ? "blur-md opacity-60" : "";

  return (
    // DESIGN-SLOT: Tune hairline border contrast (border-white/15) and section entrance timing here.
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#000000] text-[#f2f5ff] border-b border-white/15 overflow-hidden"
    >
      {/* Full-bleed WebGL2 LineSpiral background */}
      <div
        className={`absolute inset-0 z-0 transition-all duration-300 ${blurClass}`}
      >
        <LineSpiral
          colors={["#f2f5ff", "#3135c7", "#1800ff"]}
          lines={5}
          layers={3}
          twist={1}
          speed={1}
          spin={0.2}
          streaks={0.6}
          glow={0.6}
          mouseInteraction={true}
          clickBurst={true}
        />
      </div>

      {/* Contrast scrim between spiral and foreground typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-black/35"
      />

      {/* Backdrop blur/dim overlay when BubbleMenu is open */}
      {isMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsMenuOpen(false)}
          className="absolute inset-0 z-40 bg-black/55 backdrop-blur-md transition-opacity duration-300"
        />
      )}

      {/* Top bar (non-positioned so BubbleMenu's overlay covers the full hero section) */}
      <header className="border-b border-white/15 px-6 md:px-10 h-16 flex items-center justify-between">
        <div
          className={`relative z-10 pointer-events-none min-w-[130px] flex items-center gap-2 text-[#f2f5ff] transition-all duration-300 ${blurClass}`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            aria-hidden="true"
            className="shrink-0 text-[#f2f5ff]"
          >
            <circle cx="12" cy="12" r="9.5" />
            <ellipse cx="12" cy="12" rx="4.25" ry="9.5" />
            <line x1="2.5" y1="12" x2="21.5" y2="12" />
            <path d="M4.2 7.5h15.6M4.2 16.5h15.6" />
          </svg>
          <LocalClock />
        </div>

        <div className="pointer-events-auto flex items-center justify-center">
          <BubbleMenu
            logo={null}
            isOpen={isMenuOpen}
            onMenuClick={setIsMenuOpen}
            items={BUBBLE_MENU_ITEMS}
            menuAriaLabel="Toggle navigation"
            menuBg="transparent"
            menuContentColor="#f2f5ff"
            useFixedPosition={false}
            animationEase="back.out(1.5)"
            animationDuration={0.5}
            staggerDelay={0.12}
            className="!relative !inset-auto !top-auto !p-0 !w-auto !justify-center !gap-2 !z-50"
            style={{ "--bubble-size": "40px" } as CSSProperties}
          />
        </div>

        <div
          className={`relative z-10 pointer-events-none min-w-[130px] flex justify-end transition-all duration-300 ${blurClass}`}
        >
          <a
            href="#contact"
            className="pointer-events-auto rounded-full border border-white/40 px-4 py-1.5 text-xs uppercase tracking-[0.18em] transition-colors hover:bg-white hover:text-black"
          >
            CONTACT NOW
          </a>
        </div>
      </header>

      {/* Center stage */}
      {/* DESIGN-SLOT: Apply custom display font family and staggered entrance timing to eyebrow + TechText. */}
      <div
        className={`relative z-10 pointer-events-none flex-1 flex flex-col items-center justify-center text-center px-6 py-12 transition-all duration-300 ${blurClass}`}
      >
        <div className="mb-4 flex items-center justify-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#10b981]"
          />
          <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-[#f2f5ff]/85">
            {data.headline}
          </p>
        </div>

        <h1 className="sr-only">THIGANTH</h1>
        <div className="pointer-events-auto w-full max-w-[90vw] h-[180px] sm:h-[240px] md:h-[300px] relative">
          <TechText
            text="THIGANTH"
            fontWeight={600}
            fontSize={150}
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

      {/* Bottom rail */}
      <footer
        className={`relative z-10 pointer-events-none grid grid-cols-1 sm:grid-cols-3 items-center gap-4 px-6 md:px-10 py-5 text-[11px] sm:text-xs uppercase tracking-[0.18em] font-mono text-white/80 transition-all duration-300 ${blurClass}`}
      >
        <div className="sm:justify-self-start flex items-center gap-2">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
            <circle cx="12" cy="11" r="2.25" />
          </svg>
          <span>BASED IN SALEM / ERODE, INDIA</span>
        </div>

        <div className="pointer-events-auto sm:justify-self-center">
          <SpecularButton
            size="lg"
            radius={18}
            tint="#ffffff"
            tintOpacity={0.04}
            textColor="#f5f5f5"
            lineColor="#ffffff"
            baseColor="#525252"
            intensity={1}
            idleIntensity={0.35}
            shineSize={10}
            shineFade={34}
            thickness={1.2}
            glow={1}
            followMouse
            proximity={250}
            onClick={() =>
              document
                .getElementById("selected-work")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            SCROLL TO EXPLORE
          </SpecularButton>
        </div>

        <div className="sm:justify-self-end flex items-center gap-2">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
            <path d="M16 11h2a2 2 0 0 1 2 2v8" />
            <path d="M2 21h20" />
            <path d="M8 7h4M8 11h4M8 15h4" />
          </svg>
          <span>SONA COLLEGE OF TECHNOLOGY | AI &amp; DATA SCIENCE</span>
        </div>
      </footer>
    </section>
  );
}

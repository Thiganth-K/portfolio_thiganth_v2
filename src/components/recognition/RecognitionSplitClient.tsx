"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import LiquidDrag, {
  type LiquidDragItem,
} from "@/components/recognition/LiquidDrag";
import { useActiveTheme } from "@/components/theme/useActiveTheme";

export interface RecognitionEntry extends LiquidDragItem {
  index: string;
  issuer: string;
  year: string;
  detail: string;
}

interface RecognitionSplitClientProps {
  entries: RecognitionEntry[];
}

const AUTO_LOOP_MS = 5000;

export function RecognitionSplitClient({
  entries,
}: RecognitionSplitClientProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const theme = useActiveTheme();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entriesList) => {
        setIsVisible(entriesList.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      isHovered ||
      isFocused ||
      !isVisible ||
      prefersReducedMotion ||
      entries.length <= 1
    ) {
      return;
    }

    const timerId = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % entries.length);
    }, AUTO_LOOP_MS);

    return () => window.clearTimeout(timerId);
  }, [
    isHovered,
    isFocused,
    isVisible,
    prefersReducedMotion,
    entries.length,
    activeIndex,
  ]);

  const activeEntry = entries[activeIndex] ?? entries[0];

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={() => setIsFocused(false)}
      className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
    >
      {/* Left Column: Centered Editorial Readout with Dissolve/Morph Transition */}
      <div className="lg:col-span-5 flex flex-col items-center justify-center text-center px-4 md:px-6 min-h-[240px]">
        {activeEntry && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 6, filter: "blur(6px)" }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, filter: "blur(0px)" }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -6, filter: "blur(6px)" }
              }
              transition={{
                duration: prefersReducedMotion ? 0.15 : 0.32,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="flex flex-col items-center"
            >
              <span className="text-6xl sm:text-7xl font-semibold tabular-nums tracking-tight text-[#f2f5ff]">
                {activeEntry.index}
              </span>
              <span
                aria-hidden="true"
                className="w-8 h-[1px] mx-auto mt-3"
                style={{ backgroundColor: theme.accentHex, opacity: 0.7 }}
              />
              <h3 className="text-xl sm:text-2xl font-medium text-[#f2f5ff] mt-4">
                {activeEntry.title}
              </h3>
              <p className="text-xs font-mono tracking-[0.18em] uppercase text-white/55 mt-2">
                {activeEntry.year} · {activeEntry.issuer} · {activeEntry.detail}
              </p>
            </motion.div>
          </AnimatePresence>
        )}

        {/* Compact Control Row: Prev Button + Dots + Next Button */}
        <div
          className="mt-7 flex items-center justify-center gap-4"
          role="group"
          aria-label="Recognition navigation"
        >
          <button
            type="button"
            onClick={() =>
              setActiveIndex(
                (prev) => (prev - 1 + entries.length) % entries.length
              )
            }
            aria-label="Previous recognition"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/70 text-white/80 transition-colors hover:border-white/50 hover:text-white cursor-pointer"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5m6-6-6 6 6 6" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {entries.map((entry, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={entry.index}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${entry.index} ${entry.title}`}
                  aria-pressed={isActive}
                  style={isActive ? { backgroundColor: theme.accentHex } : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none cursor-pointer ${
                    isActive
                      ? "w-6"
                      : "w-2 bg-white/25 hover:bg-white/50"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % entries.length)}
            aria-label="Next recognition"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/70 text-white/80 transition-colors hover:border-white/50 hover:text-white cursor-pointer"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Right Column: Machined LiquidDrag Editorial Showcase */}
      <div className="lg:col-span-7">
        <div
          style={{ backgroundColor: theme.cardSurface }}
          className="relative h-[clamp(360px,58svh,500px)] w-full rounded-2xl overflow-hidden border border-white/15"
        >
          <LiquidDrag
            items={entries}
            activeIndex={activeIndex}
            onIndexChange={setActiveIndex}
            imageSize={1.0}
            showArrows={false}
            draggable
            keyboard
            loop
            ariaLabel="Awards and recognition gallery"
          />

          {/* Subtle bottom dark gradient overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/65 via-transparent to-transparent"
          />

          {/* Bottom-left year/award tag */}
          {activeEntry && (
            <div className="pointer-events-none absolute bottom-4 left-4 z-20 text-[11px] font-mono uppercase tracking-[0.18em] text-white/85">
              {activeEntry.year} · {activeEntry.detail}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

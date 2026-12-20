"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import type { FlagshipProject } from "@/data/portfolio";
import type { ThemeId } from "@/components/theme/ThemeSwitcher";
import {
  CutoutCard,
  CutoutCardAction,
  CutoutCardContent,
  CutoutCardFooter,
  CutoutCardImage,
  CutoutCardInsetLabel,
  CutoutCardMedia,
  CutoutCardOverlay,
  CutoutCardPin,
  CutoutCorner,
} from "@/components/ui/cutout-card";
import { TechIcon } from "@/components/ui/TechIcon";

interface RadialFlagshipSelectorProps {
  projects: FlagshipProject[];
}

const LOOP_INTERVAL_MS = 5500;

const VIEWBOX_SIZE = 400;
const CENTER = VIEWBOX_SIZE / 2;
const OUTER_TRACK_RADIUS = 178;
const ARC_RADIUS = 156;
const INNER_RING_RADIUS = 134;
const FINE_INNER_RADIUS = 98;
const LABEL_RADIUS = 194;
const GAP_DEGREES = 14;
const TICK_COUNT = 96;

const REST_TILT = { rx: 12, ry: -8 };

interface DialThemeConfig {
  faceStops: [string, string, string];
  bezelStops: [string, string, string];
  ringInner: string;
  ringFine: string;
  tickCardinal: string;
  tickMinor: string;
  trackGroove: string;
  trackRim: string;
  arcStops: [string, string, string];
  arcShadow: string;
  sphereStops: [string, string, string, string];
  sphereStroke: string;
  labelActive: string;
  labelInactive: string;
  hubGradient: string;
  hubBorder: string;
  hubShadow: string;
  accentText: string;
  accentHex: string;
  cardSurface: string;
  hoverGlow: string;
}

const DIAL_THEMES: Record<ThemeId, DialThemeConfig> = {
  obsidian: {
    faceStops: ["#09090c", "#050507", "#020203"],
    bezelStops: ["rgba(255,255,255,0.2)", "rgba(255,255,255,0.06)", "rgba(255,255,255,0.01)"],
    ringInner: "rgba(255,255,255,0.1)",
    ringFine: "rgba(255,255,255,0.07)",
    tickCardinal: "rgba(255,255,255,0.34)",
    tickMinor: "rgba(255,255,255,0.16)",
    trackGroove: "rgba(0,0,0,0.85)",
    trackRim: "rgba(255,255,255,0.16)",
    arcStops: ["#4c1d95", "#7c3aed", "#c4b5fd"],
    arcShadow: "#7c3aed",
    sphereStops: ["#ffffff", "#c4b5fd", "#7c3aed", "#3b0764"],
    sphereStroke: "rgba(255,255,255,0.35)",
    labelActive: "#f2f5ff",
    labelInactive: "rgba(255,255,255,0.45)",
    hubGradient: "linear-gradient(180deg, #111116 0%, #050507 100%)",
    hubBorder: "rgba(255,255,255,0.15)",
    hubShadow: "0 14px 28px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
    accentText: "#a78bfa",
    accentHex: "#7c3aed",
    cardSurface: "#09090b",
    hoverGlow: "rgba(124, 58, 237, 0.12)",
  },
  emerald: {
    faceStops: ["#07160f", "#040d09", "#020604"],
    bezelStops: ["rgba(16,185,129,0.28)", "rgba(16,185,129,0.08)", "rgba(16,185,129,0.02)"],
    ringInner: "rgba(16,185,129,0.16)",
    ringFine: "rgba(16,185,129,0.1)",
    tickCardinal: "rgba(167,243,208,0.42)",
    tickMinor: "rgba(167,243,208,0.18)",
    trackGroove: "rgba(0,0,0,0.85)",
    trackRim: "rgba(16,185,129,0.22)",
    arcStops: ["#064e3b", "#10b981", "#a7f3d0"],
    arcShadow: "#10b981",
    sphereStops: ["#ffffff", "#a7f3d0", "#10b981", "#022c22"],
    sphereStroke: "rgba(209,250,229,0.4)",
    labelActive: "#ecfdf5",
    labelInactive: "rgba(209,250,229,0.45)",
    hubGradient: "linear-gradient(180deg, #0a1f15 0%, #030a07 100%)",
    hubBorder: "rgba(16,185,129,0.25)",
    hubShadow: "0 14px 28px rgba(0, 0, 0, 0.82), inset 0 1px 0 rgba(167, 243, 208, 0.16)",
    accentText: "#34d399",
    accentHex: "#10b981",
    cardSurface: "#06130d",
    hoverGlow: "rgba(16, 185, 129, 0.14)",
  },
};

const SHORT_TAGS: Record<string, string> = {
  sentra: "SENTRA",
  "placement-readiness-platform": "INFINITICA",
  "progress-point": "PROGRESS PT",
  stars: "STARS",
};

const PROJECT_IMAGES: Record<string, string> = {
  sentra: "/images/work/sentra.jpg",
  "placement-readiness-platform":
    "/images/work/placement-readiness-platform.jpg",
  "progress-point": "/images/work/progress-point.jpg",
  stars: "/images/work/stars.jpg",
};

const CONCISE_OUTCOMES: Record<string, string> = {
  sentra:
    "AI-assisted proctoring workflows built during Infinitica internship.",
  "placement-readiness-platform":
    "Multi-role Next.js placement platform serving 500+ users at Infinitica.",
  "progress-point":
    "MERN and ML academic analytics live at Sona IT Dept.",
  stars:
    "Multi-tenant attendance platform with 15+ REST APIs in 22 days.",
};

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArcFlag} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

const RADIAL_TICKS = Array.from({ length: TICK_COUNT }, (_, i) => {
  const angleDeg = (i / TICK_COUNT) * 360;
  const isCardinal = i % (TICK_COUNT / 4) === 0;
  const rInner = isCardinal ? 104 : 114;
  const rOuter = isCardinal ? 128 : 124;
  const p1 = polarToCartesian(CENTER, CENTER, rInner, angleDeg);
  const p2 = polarToCartesian(CENTER, CENTER, rOuter, angleDeg);
  return {
    id: i,
    x1: p1.x.toFixed(2),
    y1: p1.y.toFixed(2),
    x2: p2.x.toFixed(2),
    y2: p2.y.toFixed(2),
    isCardinal,
  };
});

export function RadialFlagshipSelector({
  projects,
}: RadialFlagshipSelectorProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const uid = useId().replace(/:/g, "");
  const dialFaceId = `dial-face-${uid}`;
  const bezelSpecId = `bezel-spec-${uid}`;
  const activeGradId = `active-grad-${uid}`;
  const arcShadowId = `arc-shadow-${uid}`;
  const sphereGradId = `sphere-grad-${uid}`;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [arcProgress, setArcProgress] = useState(0);
  const progressRef = useRef(0);
  const [theme, setTheme] = useState<ThemeId>("obsidian");

  useEffect(() => {
    const readTheme = () => {
      const attr = document.documentElement.getAttribute("data-theme") as ThemeId | null;
      if (attr && attr in DIAL_THEMES) {
        setTheme(attr);
      }
    };
    readTheme();
    const observer = new MutationObserver(readTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  const dt = DIAL_THEMES[theme];
  const [tilt, setTilt] = useState(REST_TILT);

  const count = projects.length;
  const activeProject = projects[activeIndex] ?? projects[0];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPrefersReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);
    return () => mq.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries.some((entry) => entry.isIntersecting));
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
      count <= 1
    ) {
      return;
    }

    let rafId = 0;
    const startTime = performance.now() - progressRef.current * LOOP_INTERVAL_MS;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / LOOP_INTERVAL_MS);
      progressRef.current = ratio;
      setArcProgress(ratio);

      if (elapsed >= LOOP_INTERVAL_MS) {
        progressRef.current = 0;
        setArcProgress(0);
        setActiveIndex((prev) => (prev + 1) % count);
        return;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isHovered, isFocused, isVisible, prefersReducedMotion, count, activeIndex]);

  if (!activeProject) return null;

  const isLiveCampus = !activeProject.ndaNote;
  const outcome =
    CONCISE_OUTCOMES[activeProject.slug] ?? activeProject.summary;
  const imageSrc = PROJECT_IMAGES[activeProject.slug];
  const shortTag =
    SHORT_TAGS[activeProject.slug] ?? activeProject.title.toUpperCase();

  const selectSegment = (idx: number) => {
    progressRef.current = 0;
    setArcProgress(0);
    setActiveIndex(idx);
  };

  const handleSegmentKeyDown = (
    e: React.KeyboardEvent<SVGGElement>,
    idx: number
  ) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      selectSegment((idx + 1) % count);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      selectSegment((idx - 1 + count) % count);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectSegment(idx);
    }
  };

  const handleDialMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    const rx = Math.max(-10, Math.min(18, REST_TILT.rx - ny * 8));
    const ry = Math.max(-16, Math.min(10, REST_TILT.ry + nx * 8));
    setTilt({ rx, ry });
  };

  const handleDialMouseLeave = () => {
    setIsHovered(false);
    setTilt(REST_TILT);
  };

  const stageTransform = prefersReducedMotion
    ? "none"
    : `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`;

  return (
    <div
      ref={containerRef}
      className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
    >
      {/* Left Column: Tactile 3D Machined-Hardware Instrument Dial */}
      <div
        className="lg:col-span-5 flex items-center justify-center py-4"
        style={{ perspective: "1100px" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleDialMouseMove}
        onMouseLeave={handleDialMouseLeave}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={() => setIsFocused(false)}
      >
        <div
          className="relative w-[290px] h-[290px] sm:w-[340px] sm:h-[340px] lg:w-[380px] lg:h-[380px] flex items-center justify-center transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{
            transformStyle: "preserve-3d",
            transform: stageTransform,
          }}
        >
          {/* Layer 1 (Base Housing): Recessed brushed-dark-metal dial face & chamfered bezel */}
          <svg
            viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
            className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
            style={{ transform: "translateZ(0px)" }}
            aria-hidden="true"
          >
            <defs>
              <radialGradient id={dialFaceId} cx="46%" cy="42%" r="58%">
                <stop offset="0%" stopColor={dt.faceStops[0]} />
                <stop offset="72%" stopColor={dt.faceStops[1]} />
                <stop offset="100%" stopColor={dt.faceStops[2]} />
              </radialGradient>
              <linearGradient
                id={bezelSpecId}
                x1="15%"
                y1="10%"
                x2="85%"
                y2="90%"
              >
                <stop offset="0%" stopColor={dt.bezelStops[0]} />
                <stop offset="45%" stopColor={dt.bezelStops[1]} />
                <stop offset="100%" stopColor={dt.bezelStops[2]} />
              </linearGradient>
            </defs>

            {/* Recessed dial face */}
            <circle
              cx={CENTER}
              cy={CENTER}
              r={OUTER_TRACK_RADIUS}
              fill={`url(#${dialFaceId})`}
            />

            {/* Chamfered bezel top-left specular rim */}
            <circle
              cx={CENTER}
              cy={CENTER}
              r={OUTER_TRACK_RADIUS}
              fill="none"
              stroke={`url(#${bezelSpecId})`}
              strokeWidth={1.25}
            />
            <circle
              cx={CENTER}
              cy={CENTER}
              r={INNER_RING_RADIUS}
              fill="none"
              stroke={dt.ringInner}
              strokeWidth={1}
            />
            <circle
              cx={CENTER}
              cy={CENTER}
              r={FINE_INNER_RADIUS}
              fill="none"
              stroke={dt.ringFine}
              strokeWidth={1}
            />
          </svg>

          {/* Layer 2 (Slightly Raised): Radial tick ring */}
          <svg
            viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
            className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
            style={{ transform: "translateZ(8px)" }}
            aria-hidden="true"
          >
            {RADIAL_TICKS.map((tick) => (
              <line
                key={tick.id}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke={tick.isCardinal ? dt.tickCardinal : dt.tickMinor}
                strokeWidth={1}
              />
            ))}
          </svg>

          {/* Layer 3 (Above Tracks): Interactive quadrant arcs & 3D sphere sync dot */}
          <svg
            viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
            className="relative w-full h-full overflow-visible"
            style={{ transform: "translateZ(16px)" }}
            role="group"
            aria-label="Flagship project instrument dial"
          >
            <defs>
              <linearGradient
                id={activeGradId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor={dt.arcStops[0]} />
                <stop offset="55%" stopColor={dt.arcStops[1]} />
                <stop offset="100%" stopColor={dt.arcStops[2]} />
              </linearGradient>

              <filter
                id={arcShadowId}
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feDropShadow
                  dx="0"
                  dy="2"
                  stdDeviation="1.8"
                  floodColor="#000000"
                  floodOpacity={0.85}
                />
                <feDropShadow
                  dx="0"
                  dy="0"
                  stdDeviation="1.2"
                  floodColor={dt.arcShadow}
                  floodOpacity="0.45"
                />
              </filter>

              <radialGradient id={sphereGradId} cx="50%" cy="50%" fx="32%" fy="30%" r="55%">
                <stop offset="0%" stopColor={dt.sphereStops[0]} />
                <stop offset="32%" stopColor={dt.sphereStops[1]} />
                <stop offset="72%" stopColor={dt.sphereStops[2]} />
                <stop offset="100%" stopColor={dt.sphereStops[3]} />
              </radialGradient>
            </defs>

            {projects.map((project, idx) => {
              const startAngle = -90 + idx * 90 + GAP_DEGREES / 2;
              const endAngle = -90 + (idx + 1) * 90 - GAP_DEGREES / 2;
              const midAngle = (startAngle + endAngle) / 2;
              const labelPos = polarToCartesian(
                CENTER,
                CENTER,
                LABEL_RADIUS,
                midAngle
              );
              const isActive = idx === activeIndex;
              const nodeAngle = prefersReducedMotion
                ? midAngle
                : startAngle + (endAngle - startAngle) * arcProgress;
              const nodePos = polarToCartesian(
                CENTER,
                CENTER,
                ARC_RADIUS,
                nodeAngle
              );

              return (
                <g
                  key={project.slug}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${project.index} ${project.title}`}
                  aria-pressed={isActive}
                  onClick={() => selectSegment(idx)}
                  onKeyDown={(e) => handleSegmentKeyDown(e, idx)}
                  className="group cursor-pointer outline-none"
                >
                  {/* Transparent wider hit-area */}
                  <path
                    d={describeArc(
                      CENTER,
                      CENTER,
                      ARC_RADIUS,
                      startAngle,
                      endAngle
                    )}
                    fill="none"
                    stroke="transparent"
                    strokeWidth={26}
                  />

                  {/* Recessed track groove */}
                  <path
                    d={describeArc(
                      CENTER,
                      CENTER,
                      ARC_RADIUS,
                      startAngle,
                      endAngle
                    )}
                    fill="none"
                    stroke={dt.trackGroove}
                    strokeWidth={4.5}
                    strokeLinecap="round"
                  />

                  {/* Recessed track muted rim highlight */}
                  <path
                    d={describeArc(
                      CENTER,
                      CENTER,
                      ARC_RADIUS,
                      startAngle,
                      endAngle
                    )}
                    fill="none"
                    stroke={dt.trackRim}
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    className="transition-opacity duration-200 motion-reduce:transition-none"
                    style={{ opacity: isActive ? 1 : 0.75 }}
                  />

                  {/* Active segment with studio specular gradient + tight shadow */}
                  {isActive &&
                    (prefersReducedMotion || nodeAngle > startAngle + 0.5) && (
                      <path
                        d={describeArc(
                          CENTER,
                          CENTER,
                          ARC_RADIUS,
                          startAngle,
                          prefersReducedMotion ? endAngle : nodeAngle
                        )}
                        fill="none"
                        stroke={`url(#${activeGradId})`}
                        strokeWidth={4.5}
                        strokeLinecap="round"
                        filter={`url(#${arcShadowId})`}
                      />
                    )}

                  {/* 3D shaded traveling sphere dot + soft contact shadow */}
                  {isActive && (
                    <g pointerEvents="none">
                      <circle
                        cx={nodePos.x + 1.5}
                        cy={nodePos.y + 2.5}
                        r={5.5}
                        fill="rgba(0,0,0,0.75)"
                      />
                      <circle
                        cx={nodePos.x}
                        cy={nodePos.y}
                        r={5}
                        fill={`url(#${sphereGradId})`}
                        stroke={dt.sphereStroke}
                        strokeWidth={0.75}
                      />
                    </g>
                  )}

                  <text
                    x={labelPos.x}
                    y={labelPos.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    pointerEvents="none"
                    className="font-mono text-[11px] font-medium tracking-[0.18em] transition-colors duration-200"
                    fill={isActive ? dt.labelActive : dt.labelInactive}
                  >
                    {project.index}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Layer 4 (Raised Center Hub Cap): Machined cap with ambient shadow */}
          <div
            className="pointer-events-none absolute flex flex-col items-center justify-center text-center rounded-full border w-[142px] h-[142px] sm:w-[162px] sm:h-[162px] lg:w-[180px] lg:h-[180px] transition-colors duration-500"
            style={{
              transform: "translateZ(24px)",
              background: dt.hubGradient,
              borderColor: dt.hubBorder,
              boxShadow: dt.hubShadow,
            }}
          >
            <span
              className="text-3xl sm:text-4xl font-semibold tabular-nums tracking-tight"
              style={{ color: dt.labelActive }}
            >
              {activeProject.index}
            </span>
            <span
              className="mt-1.5 text-[11px] font-mono uppercase tracking-[0.22em]"
              style={{ color: dt.accentText }}
            >
              {shortTag}
            </span>
          </div>
        </div>
      </div>

      {/* Right Column: Cult UI CutoutCard with Blur-and-Clear Transition */}
      <aside className="lg:col-span-7 lg:-mt-4 lg:sticky lg:top-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.slug}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, filter: "blur(12px)", scale: 0.985 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, filter: "blur(0px)", scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, filter: "blur(10px)", scale: 0.99 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <CutoutCard
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  "--mouse-x",
                  `${e.clientX - rect.left}px`
                );
                e.currentTarget.style.setProperty(
                  "--mouse-y",
                  `${e.clientY - rect.top}px`
                );
              }}
              style={{ backgroundColor: dt.cardSurface }}
              className="group/cutout relative flex flex-col min-h-[400px] lg:min-h-[460px] overflow-hidden rounded-[24px] border border-white/15 text-[#f2f5ff] transition-colors duration-300 hover:border-white/25"
            >
              {/* Theme-based cursor-tracking hover glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[5] opacity-0 transition-opacity duration-300 group-hover/cutout:opacity-100 motion-reduce:hidden"
                style={{
                  background: `radial-gradient(480px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${dt.hoverGlow}, transparent 65%)`,
                }}
              />

              {/* Generated Abstract Visual Header Band */}
              <CutoutCardMedia className="relative z-10 h-44 sm:h-48 lg:h-52 shrink-0 bg-[#050507] border-b border-white/10">
                {imageSrc && (
                  <CutoutCardImage
                    src={imageSrc}
                    alt={`${activeProject.title} abstract visual`}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                )}
                <CutoutCardOverlay className="from-[#09090b]/85 via-[#09090b]/20 to-transparent" />

                {/* Top-right CutoutCardPin for status */}
                <CutoutCardPin
                  style={{ backgroundColor: dt.cardSurface }}
                  className="top-0 right-0 flex items-center gap-2 rounded-bl-[18px] px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#f2f5ff]"
                >
                  <CutoutCorner
                    size={18}
                    style={{ color: dt.cardSurface }}
                    className="absolute top-0 -left-[18px] rotate-90"
                  />
                  <CutoutCorner
                    size={18}
                    style={{ color: dt.cardSurface }}
                    className="absolute -bottom-[18px] right-0 rotate-90"
                  />
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: isLiveCampus ? "#10b981" : dt.accentHex,
                    }}
                  />
                  <span>{isLiveCampus ? "LIVE · CAMPUS" : "NDA · SUMMARY"}</span>
                </CutoutCardPin>

                {/* Bottom-left CutoutCardInsetLabel for index + org */}
                <CutoutCardInsetLabel
                  style={{ backgroundColor: dt.cardSurface }}
                  className="bottom-0 left-0 rounded-tr-[18px] px-4 py-2 text-xs font-mono uppercase tracking-[0.18em] text-white/75"
                >
                  <CutoutCorner
                    size={18}
                    style={{ color: dt.cardSurface }}
                    className="absolute -top-[18px] left-0 -rotate-90"
                  />
                  <CutoutCorner
                    size={18}
                    style={{ color: dt.cardSurface }}
                    className="absolute bottom-0 -right-[18px] -rotate-90"
                  />
                  <span>
                    {activeProject.index} · {activeProject.org}
                  </span>
                </CutoutCardInsetLabel>
              </CutoutCardMedia>

              <CutoutCardContent className="relative z-10 flex-1 flex flex-col justify-between p-6 md:p-8 gap-5">
                <div className="space-y-1.5">
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f2f5ff]">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/75">{outcome}</p>
                </div>

                <div className="space-y-2 border-t border-white/12 pt-4 text-xs">
                  <div className="flex items-baseline gap-3">
                    <span className="w-16 shrink-0 font-mono uppercase tracking-[0.16em] text-white/45">
                      Scope
                    </span>
                    <span className="text-white/85 truncate">
                      {activeProject.subtitle}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="w-16 shrink-0 font-mono uppercase tracking-[0.16em] text-white/45">
                      Note
                    </span>
                    <span className="text-white/85 truncate">
                      {activeProject.ndaNote
                        ? "NDA · Summary only"
                        : `${activeProject.status} · ${activeProject.org}`}
                    </span>
                  </div>
                </div>

                <CutoutCardFooter className="flex-wrap gap-4 border-t border-white/12 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="group/chip flex items-center gap-1.5 border border-white/15 bg-black/40 px-2.5 py-0.5 text-[11px] font-mono text-white/75 transition-colors hover:border-white/30 hover:text-[#f2f5ff]"
                      >
                        <TechIcon name={tech} />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  <CutoutCardAction revealOnHover={false} className="static">
                    <Link
                      href={`/work/${activeProject.slug}`}
                      style={{
                        borderColor: dt.accentHex,
                        backgroundColor: `${dt.accentHex}22`,
                      }}
                      className="group inline-flex items-center gap-2 border px-4 py-2 text-xs font-mono uppercase tracking-[0.16em] text-[#f2f5ff] transition-opacity hover:opacity-90"
                    >
                      <span>Read Case Study</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 motion-reduce:transition-none group-hover:translate-x-1"
                      >
                        -&gt;
                      </span>
                    </Link>
                  </CutoutCardAction>
                </CutoutCardFooter>
              </CutoutCardContent>
            </CutoutCard>
          </motion.div>
        </AnimatePresence>
      </aside>
    </div>
  );
}

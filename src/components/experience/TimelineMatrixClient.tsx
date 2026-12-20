"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import type { ExperienceItem } from "@/data/portfolio";
import { useActiveTheme } from "@/components/theme/useActiveTheme";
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
  cutoutCardSurfaceClassName,
} from "@/components/ui/cutout-card";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/utils";

interface TimelineMatrixClientProps {
  items: ExperienceItem[];
}

type RoleId = "infinitica" | "medford" | "platfware";

const MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
] as const;

const YEARS = [2024, 2025, 2026] as const;

const ROLE_CARD_META: Record<
  RoleId,
  {
    index: string;
    logoSrc: string;
    logoAlt: string;
    logoDarkSurface?: boolean;
    outcome: string;
    scope: string;
    note: string;
    caseStudyHref?: string;
    caseStudyLabel?: string;
  }
> = {
  infinitica: {
    index: "01",
    logoSrc: "/images/logos/infinitica-banner.jpg",
    logoAlt: "Infinitica dark editorial banner",
    logoDarkSurface: true,
    outcome:
      "Multi-role Next.js placement platform (500+ users) and Sentra AI proctoring.",
    scope: "Placement Readiness & Sentra AI",
    note: "NDA · Summary only",
    caseStudyHref: "/work/sentra",
    caseStudyLabel: "VIEW CASE STUDY",
  },
  medford: {
    index: "02",
    logoSrc: "/images/logos/medford-banner.jpg",
    logoAlt: "MedFord Technologies dark editorial banner",
    logoDarkSurface: true,
    outcome:
      "SaaS lead management platform with auth, CRM, and follow-up REST APIs.",
    scope: "React · Node.js · Render",
    note: "Production SaaS deployment",
  },
  platfware: {
    index: "03",
    logoSrc: "/images/logos/platfware-banner.jpg",
    logoAlt: "Platfware dark editorial banner",
    logoDarkSurface: true,
    outcome:
      "E-commerce and civil assistance modules with Java-based SQL REST APIs.",
    scope: "Full Stack · Java · MySQL",
    note: "Domain modules & SQL integration",
  },
};

function getRoleForMonth(year: number, monthIndex: number): RoleId | null {
  if (year === 2024) return "platfware";
  if (year === 2025) {
    if (monthIndex <= 6) return "platfware";
    if (monthIndex <= 10) return "medford";
    return "infinitica";
  }
  if (year === 2026) {
    if (monthIndex <= 6) return "infinitica";
    return null;
  }
  return null;
}

const ROLE_COLORS: Record<
  RoleId,
  { hex: string; lightHex: string; glow: string; hoverBorder: string }
> = {
  infinitica: {
    hex: "#3b82f6",
    lightHex: "#60a5fa",
    glow: "rgba(59, 130, 246, 0.14)",
    hoverBorder: "hover:border-[#3b82f6]/70 hover:text-[#93c5fd]",
  },
  medford: {
    hex: "#7c3aed",
    lightHex: "#a78bfa",
    glow: "rgba(124, 58, 237, 0.14)",
    hoverBorder: "hover:border-[#7c3aed]/70 hover:text-[#c4b5fd]",
  },
  platfware: {
    hex: "#10b981",
    lightHex: "#34d399",
    glow: "rgba(16, 185, 129, 0.14)",
    hoverBorder: "hover:border-[#10b981]/70 hover:text-[#6ee7b7]",
  },
};

function getKeycapStyles(role: RoleId): {
  topFace: string;
  skirtFace: string;
  dot: string;
} {
  switch (role) {
    case "infinitica":
      return {
        topFace:
          "border-[#60a5fa]/80 bg-[#0b1528] text-[#f2f5ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_18px_rgba(59,130,246,0.35)]",
        skirtFace: "border-[#2563eb]/80 bg-[#172554]",
        dot: "bg-[#3b82f6]",
      };
    case "medford":
      return {
        topFace:
          "border-[#c4b5fd]/80 bg-[#120e24] text-[#f2f5ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_18px_rgba(124,58,237,0.35)]",
        skirtFace: "border-[#7c3aed]/80 bg-[#2e1065]",
        dot: "bg-[#7c3aed]",
      };
    case "platfware":
      return {
        topFace:
          "border-[#6ee7b7]/80 bg-[#061811] text-[#f2f5ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_18px_rgba(16,185,129,0.35)]",
        skirtFace: "border-[#059669]/80 bg-[#064e3b]",
        dot: "bg-[#10b981]",
      };
  }
}

export function TimelineMatrixClient({ items }: TimelineMatrixClientProps) {
  const [activeId, setActiveId] = useState<string>(
    items[0]?.id ?? "infinitica"
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];
  const theme = useActiveTheme();
  if (!activeItem) return null;

  const activeRoleColor =
    ROLE_COLORS[activeItem.id as RoleId] ?? ROLE_COLORS.infinitica;

  const meta = ROLE_CARD_META[activeItem.id as RoleId];
  const isNda = Boolean(activeItem.ndaNote);

  // Compute sequential pop-up index across all active months for staggered wave
  let activeCounter = 0;

  return (
    <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      {/* LEFT Column: CutoutCard matching 01 / Selected Work */}
      <div className="lg:col-span-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, filter: "blur(10px)", scale: 0.985 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, filter: "blur(0px)", scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, filter: "blur(8px)", scale: 0.99 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.35,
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
              style={{ backgroundColor: theme.cardSurface }}
              className={cn(
                cutoutCardSurfaceClassName,
                "cursor-default rounded-[24px] border-white/15 text-[#f2f5ff] hover:border-white/25"
              )}
            >
              {/* Role-colored cursor-tracking hover glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[5] opacity-0 transition-opacity duration-300 group-hover/cutout:opacity-100 motion-reduce:hidden"
                style={{
                  background: `radial-gradient(480px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${activeRoleColor.glow}, transparent 65%)`,
                }}
              />

              {/* Full-bleed HD Company Brand Media Band */}
              <CutoutCardMedia className="relative z-10 h-44 md:h-48 bg-[#07070b] border-b border-white/10">
                {meta?.logoSrc && (
                  <CutoutCardImage
                    src={meta.logoSrc}
                    alt={meta.logoAlt}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-2"
                  />
                )}
                <CutoutCardOverlay className="from-[#09090b]/80 via-[#09090b]/15 to-transparent" />

                {/* Top-right CutoutCardPin */}
                <CutoutCardPin
                  style={{ backgroundColor: theme.cardSurface }}
                  className="top-0 right-0 flex items-center gap-2 rounded-bl-[18px] px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#f2f5ff]"
                >
                  <CutoutCorner
                    size={18}
                    style={{ color: theme.cardSurface }}
                    className="absolute top-0 -left-[18px] rotate-90"
                  />
                  <CutoutCorner
                    size={18}
                    style={{ color: theme.cardSurface }}
                    className="absolute -bottom-[18px] right-0 rotate-90"
                  />
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: activeRoleColor.hex }}
                  />
                  <span>{isNda ? "NDA · SUMMARY" : activeItem.period}</span>
                </CutoutCardPin>

                {/* Bottom-left CutoutCardInsetLabel */}
                <CutoutCardInsetLabel
                  style={{ backgroundColor: theme.cardSurface }}
                  className="bottom-0 left-0 rounded-tr-[18px] px-4 py-2 text-xs font-mono uppercase tracking-[0.18em] text-white/75"
                >
                  <CutoutCorner
                    size={18}
                    style={{ color: theme.cardSurface }}
                    className="absolute -top-[18px] left-0 -rotate-90"
                  />
                  <CutoutCorner
                    size={18}
                    style={{ color: theme.cardSurface }}
                    className="absolute bottom-0 -right-[18px] -rotate-90"
                  />
                  <span>{meta?.index ?? "01"} · SALEM, IN</span>
                </CutoutCardInsetLabel>
              </CutoutCardMedia>

              <CutoutCardContent className="relative z-10 p-6 space-y-4">
                {/* Company title + role subtitle */}
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f2f5ff]">
                      {activeItem.company}
                    </h3>
                    <span
                      className="text-xs font-mono"
                      style={{ color: activeRoleColor.lightHex }}
                    >
                      {activeItem.period}
                    </span>
                  </div>
                  <p className="text-sm text-white/60">{activeItem.role}</p>
                </div>

                {/* Single 1-line outcome summary */}
                <p className="text-sm text-white/80">
                  {meta?.outcome ?? activeItem.summary}
                </p>

                {/* 2 compact labelled lines */}
                <div className="space-y-2 border-t border-white/12 pt-4 text-xs">
                  <div className="flex items-baseline gap-3">
                    <span className="w-16 shrink-0 font-mono uppercase tracking-[0.16em] text-white/45">
                      SCOPE
                    </span>
                    <span className="text-white/85 truncate">
                      {meta?.scope ?? activeItem.role}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="w-16 shrink-0 font-mono uppercase tracking-[0.16em] text-white/45">
                      NOTE
                    </span>
                    <span className="text-white/85 truncate">
                      {meta?.note ?? activeItem.period}
                    </span>
                  </div>
                </div>

                {/* Footer: 3-4 stack pills + subtle action */}
                <CutoutCardFooter className="flex-wrap gap-4 border-t border-white/12 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {activeItem.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="group/chip flex items-center gap-1.5 border border-white/15 bg-black/40 px-2.5 py-0.5 text-[11px] font-mono text-white/75 transition-colors hover:border-white/30 hover:text-[#f2f5ff]"
                      >
                        <TechIcon name={tech} />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  {meta?.caseStudyHref && (
                    <CutoutCardAction revealOnHover={false} className="static">
                      <Link
                        href={meta.caseStudyHref}
                        style={{
                          borderColor: activeRoleColor.hex,
                          backgroundColor: `${activeRoleColor.hex}22`,
                        }}
                        className="group inline-flex items-center gap-2 border px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#f2f5ff] transition-opacity hover:opacity-90"
                      >
                        <span>{meta.caseStudyLabel}</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 motion-reduce:transition-none group-hover:translate-x-1"
                        >
                          -&gt;
                        </span>
                      </Link>
                    </CutoutCardAction>
                  )}
                </CutoutCardFooter>
              </CutoutCardContent>
            </CutoutCard>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* RIGHT Column: 2024–2026 Outline Matrix with Staggered 3D Keycap Pop */}
      <div className="lg:col-span-6 space-y-5">
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-white/55">
          <span>TIMELINE MATRIX</span>
          <span>2024 — 2026</span>
        </div>

        <div className="space-y-1">
          {YEARS.map((year, yearIdx) => {
            const hasActiveInYear = MONTHS.some(
              (_, monthIdx) => getRoleForMonth(year, monthIdx) === activeId
            );

            return (
              <div key={year}>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-mono font-medium tracking-[0.18em] transition-colors duration-300 ${
                        hasActiveInYear ? "text-[#f2f5ff]" : "text-white/45"
                      }`}
                    >
                      {year}
                    </span>
                    {hasActiveInYear && (
                      <span
                        className="text-[10px] font-mono uppercase tracking-[0.18em]"
                        style={{ color: activeRoleColor.lightHex }}
                      >
                        ACTIVE RANGE
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
                    {MONTHS.map((month, monthIdx) => {
                      const role = getRoleForMonth(year, monthIdx);
                      const isActive = role !== null && role === activeId;
                      const prevActive =
                        monthIdx > 0 &&
                        getRoleForMonth(year, monthIdx - 1) === activeId;
                      const nextActive =
                        monthIdx < 11 &&
                        getRoleForMonth(year, monthIdx + 1) === activeId;
                      const isSpanStart = isActive && !prevActive;
                      const isSpanEnd = isActive && !nextActive;

                      const roleObj = role
                        ? items.find((item) => item.id === role)
                        : undefined;

                      if (!role || !roleObj) {
                        return (
                          <div
                            key={`${year}-${month}`}
                            aria-label={`${month} ${year} — unassigned`}
                            className="relative flex h-9 items-center justify-center rounded-[4px] border border-white/[0.06] bg-transparent text-[10px] font-mono tracking-wider text-white/20 cursor-default"
                          >
                            {month}
                          </div>
                        );
                      }

                      if (!isActive) {
                        return (
                          <button
                            key={`${year}-${month}`}
                            type="button"
                            onClick={() => setActiveId(role)}
                            onMouseEnter={() => setActiveId(role)}
                            aria-pressed={false}
                            aria-label={`${month} ${year} — ${roleObj.company} (${roleObj.role})`}
                            className={`relative flex h-9 items-center justify-center rounded-[4px] border border-white/15 bg-transparent text-[10px] font-mono tracking-wider text-white/35 transition-all duration-300 ease-out ${ROLE_COLORS[role].hoverBorder} motion-reduce:transition-none cursor-pointer`}
                          >
                            <span>{month}</span>
                          </button>
                        );
                      }

                      const staggerIndex = activeCounter++;
                      const keycap = getKeycapStyles(role);

                      return (
                        <div
                          key={`${year}-${month}`}
                          className="relative z-20 h-9"
                        >
                          {/* Recessed flat socket on the grid plane */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-[5px] border border-dashed border-white/15 bg-black/80"
                          />

                          <motion.button
                            key={`${activeId}-${year}-${month}`}
                            type="button"
                            onClick={() => setActiveId(role)}
                            aria-pressed={true}
                            aria-label={`${month} ${year} — ${roleObj.company} (${roleObj.role})`}
                            initial={
                              prefersReducedMotion
                                ? { y: -3 }
                                : { y: 0, scale: 0.94 }
                            }
                            animate={
                              prefersReducedMotion
                                ? { y: -3 }
                                : { y: -6, scale: 1 }
                            }
                            whileHover={
                              prefersReducedMotion ? undefined : { y: -3 }
                            }
                            whileTap={
                              prefersReducedMotion ? undefined : { y: 0 }
                            }
                            transition={
                              prefersReducedMotion
                                ? { duration: 0.1 }
                                : {
                                    delay: Math.min(staggerIndex * 0.04, 0.45),
                                    type: "spring",
                                    stiffness: 420,
                                    damping: 22,
                                  }
                            }
                            className="relative h-full w-full cursor-pointer"
                          >
                            {/* 3D Keycap front/bottom extruded wall */}
                            <span
                              aria-hidden="true"
                              className={`pointer-events-none absolute -bottom-[6px] inset-x-0 h-[10px] rounded-b-[5px] border-x border-b ${keycap.skirtFace}`}
                            />

                            {/* Top physical keycap button face */}
                            <span
                              style={{ color: "#f2f5ff" }}
                              className={`relative z-10 flex h-full w-full items-center justify-center rounded-[5px] border text-[10px] font-mono font-medium tracking-wider ${keycap.topFace}`}
                            >
                              {isSpanStart && (
                                <>
                                  <span
                                    aria-hidden="true"
                                    style={{ borderColor: activeRoleColor.lightHex }}
                                    className="pointer-events-none absolute -top-1 -left-1 h-2 w-2 border-t border-l"
                                  />
                                  <span
                                    aria-hidden="true"
                                    style={{ borderColor: activeRoleColor.lightHex }}
                                    className="pointer-events-none absolute -bottom-1 -left-1 h-2 w-2 border-b border-l"
                                  />
                                </>
                              )}
                              {isSpanEnd && (
                                <>
                                  <span
                                    aria-hidden="true"
                                    style={{ borderColor: activeRoleColor.lightHex }}
                                    className="pointer-events-none absolute -top-1 -right-1 h-2 w-2 border-t border-r"
                                  />
                                  <span
                                    aria-hidden="true"
                                    style={{ borderColor: activeRoleColor.lightHex }}
                                    className="pointer-events-none absolute -bottom-1 -right-1 h-2 w-2 border-b border-r"
                                  />
                                </>
                              )}
                              <span>{month}</span>
                            </span>
                          </motion.button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Micro index ticks underneath active year row */}
                  {hasActiveInYear && (
                    <div
                      aria-hidden="true"
                      className="hidden sm:grid grid-cols-12 gap-1.5 pt-2"
                    >
                      {MONTHS.map((month, monthIdx) => {
                        const isActiveCell =
                          getRoleForMonth(year, monthIdx) === activeId;
                        return (
                          <div
                            key={`${year}-tick-${month}`}
                            className="flex flex-col items-center gap-0.5"
                          >
                            <span
                              className="h-1 w-px"
                              style={
                                isActiveCell
                                  ? { backgroundColor: activeRoleColor.lightHex, opacity: 0.75 }
                                  : { backgroundColor: "rgba(255,255,255,0.1)" }
                              }
                            />
                            <span
                              className={`text-[8px] font-mono tabular-nums ${
                                isActiveCell
                                  ? "text-white/60"
                                  : "text-white/20"
                              }`}
                            >
                              {String(monthIdx + 1).padStart(2, "0")}/12
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Subtle 1px connector lines linking DEC of year to JAN of next year */}
                {yearIdx < YEARS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden sm:grid grid-cols-12 gap-1.5 py-1.5"
                  >
                    <div className="col-span-12 relative h-3">
                      <div className="absolute right-[4.16%] top-0 h-1.5 w-px bg-white/20" />
                      <div className="absolute left-[4.16%] right-[4.16%] top-1.5 h-px bg-white/15" />
                      <div className="absolute left-[4.16%] top-1.5 h-1.5 w-px bg-white/20" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 3 Minimal Legend Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          {items.map((item) => {
            const role = item.id as RoleId;
            const roleColor = ROLE_COLORS[role] ?? ROLE_COLORS.infinitica;
            const isActive = item.id === activeId;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                onMouseEnter={() => setActiveId(item.id)}
                aria-pressed={isActive}
                style={
                  isActive
                    ? {
                        borderColor: `${roleColor.hex}99`,
                        backgroundColor: `${roleColor.hex}18`,
                      }
                    : undefined
                }
                className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-mono transition-all duration-300 ease-out motion-reduce:transition-none cursor-pointer ${
                  isActive
                    ? "text-white opacity-100"
                    : `border-white/15 bg-transparent text-white/60 opacity-45 hover:opacity-90 ${roleColor.hoverBorder}`
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full transition-shadow duration-300"
                  style={{
                    backgroundColor: isActive ? roleColor.lightHex : roleColor.hex,
                    boxShadow: isActive ? `0 0 8px ${roleColor.hex}` : undefined,
                  }}
                />
                <span>{item.company}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

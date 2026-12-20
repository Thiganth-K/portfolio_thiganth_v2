"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { siMongodb } from "simple-icons";
import type { CertificationItem, EducationItem } from "@/data/portfolio";
import { useActiveTheme } from "@/components/theme/useActiveTheme";
import {
  CutoutCard,
  CutoutCardContent,
  CutoutCardFooter,
  cutoutCardSurfaceClassName,
} from "@/components/ui/cutout-card";
import { cn } from "@/lib/utils";

interface CredentialsClientProps {
  education: EducationItem[];
  certifications: CertificationItem[];
}

function InstitutionLogo({ id }: { id: string }) {
  if (id === "btech-aids") {
    return (
      <div className="flex h-14 w-36 sm:h-16 sm:w-44 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#214173] shadow-inner">
        <img
          src="/images/credentials/sona-logo.webp"
          alt="Sona College of Technology logo"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="flex h-14 w-36 sm:h-16 sm:w-44 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-white px-3 py-2 shadow-inner">
      <img
        src="/images/credentials/ehkn-logo.png"
        alt="Erode Hindu Kalvi Nilayam logo"
        className="h-full w-full object-contain"
      />
    </div>
  );
}

function CertificationLogo({ id }: { id: string }) {
  switch (id) {
    case "infosys-python":
      return (
        <div className="flex h-11 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/20 bg-white/95 px-2 py-1.5 transition-transform duration-200 group-hover/cert:scale-105">
          <img
            src="/images/credentials/infosys-springboard.png"
            alt="Infosys Springboard logo"
            className="h-full w-full object-contain"
          />
        </div>
      );

    case "mongodb-crud":
      return (
        <div
          className="flex h-11 w-24 shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-lg border border-white/15 px-2 py-1.5 transition-transform duration-200 group-hover/cert:scale-105"
          style={{ backgroundColor: "rgba(0, 237, 100, 0.10)" }}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
            <path d={siMongodb.path} fill="#00ed64" />
          </svg>
          <span className="text-[11px] font-semibold tracking-tight text-[#00ed64]">
            MongoDB
          </span>
        </div>
      );

    case "nptel-design-thinking":
    case "nptel-iot":
    default:
      return (
        <div className="flex h-11 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/20 bg-white/95 px-2 py-1.5 transition-transform duration-200 group-hover/cert:scale-105">
          <img
            src="/images/credentials/nptel-logo.png"
            alt="NPTEL logo"
            className="h-full w-full object-contain"
          />
        </div>
      );
  }
}

const EDU_ACCENTS: Record<string, { color: string; bgTint: string }> = {
  "btech-aids": { color: "#3b82f6", bgTint: "rgba(37, 99, 235, 0.14)" },
  ehkn: { color: "#f97316", bgTint: "rgba(234, 88, 12, 0.14)" },
};

const CERT_ACCENTS: Record<string, { color: string; bgTint: string }> = {
  "infosys-python": { color: "#0ea5e9", bgTint: "rgba(14, 165, 233, 0.12)" },
  "mongodb-crud": { color: "#00ed64", bgTint: "rgba(0, 237, 100, 0.10)" },
  "nptel-design-thinking": { color: "#fb923c", bgTint: "rgba(251, 146, 60, 0.12)" },
  "nptel-iot": { color: "#38bdf8", bgTint: "rgba(56, 189, 248, 0.12)" },
};

function GlareWrapper({
  children,
  className,
  hoverGlow,
}: {
  children: React.ReactNode;
  className?: string;
  hoverGlow: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={cn("group/cutout relative", className)}
    >
      {children}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-2xl opacity-0 transition-opacity duration-300 group-hover/cutout:opacity-100"
          style={{
            background: `radial-gradient(460px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${hoverGlow}, transparent 65%)`,
          }}
        />
      )}
    </div>
  );
}

export function CredentialsClient({
  education,
  certifications,
}: CredentialsClientProps) {
  const prefersReducedMotion = useReducedMotion();
  const theme = useActiveTheme();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch mt-6">
      {/* LEFT: Education (7 cols) */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-white/50">
          <span>01 / ACADEMIC FOUNDATION</span>
          <span>02 INSTITUTIONS</span>
        </div>

        <div className="flex flex-col gap-4 flex-1 justify-between">
          {education.map((edu, idx) => {
            const accent = EDU_ACCENTS[edu.id] ?? {
              color: "#7c3aed",
              bgTint: "rgba(124, 58, 237, 0.12)",
            };
            const isOngoing = edu.id === "btech-aids";

            return (
              <motion.div
                key={edu.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.35,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="flex-1"
              >
                <GlareWrapper className="h-full" hoverGlow={theme.hoverGlow}>
                  <CutoutCard
                    style={{ backgroundColor: theme.cardSurface }}
                    className={cn(
                      cutoutCardSurfaceClassName,
                      "relative h-full overflow-hidden border border-white/15 rounded-2xl flex flex-col justify-between"
                    )}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-65"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${accent.color}, transparent)`,
                      }}
                    />

                    <CutoutCardContent className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
                      {/* Actual Institution Logo */}
                      <InstitutionLogo id={edu.id} />

                      {/* Details */}
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                            0{idx + 1} · {isOngoing ? "UNDERGRADUATE" : "SECONDARY"}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-white/80">
                            {isOngoing && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                            )}
                            {edu.period}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#f2f5ff]">
                            {edu.degree}
                          </h3>
                          <p className="mt-0.5 text-sm text-white/65">
                            {edu.institution}
                          </p>
                        </div>
                      </div>
                    </CutoutCardContent>

                    <CutoutCardFooter className="border-t border-white/10 bg-white/[0.015] px-5 sm:px-6 py-3 flex items-center justify-between gap-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                        ACADEMIC STANDING
                      </span>
                      <span className="font-mono text-xs font-medium text-[#f2f5ff]">
                        {edu.score}
                      </span>
                    </CutoutCardFooter>
                  </CutoutCard>
                </GlareWrapper>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* RIGHT: Certifications (5 cols) */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-white/50">
          <span>02 / CERTIFICATIONS</span>
          <span>04 VERIFIED</span>
        </div>

        <GlareWrapper className="flex-1" hoverGlow={theme.hoverGlow}>
          <CutoutCard
            style={{ backgroundColor: theme.cardSurface }}
            className={cn(
              cutoutCardSurfaceClassName,
              "relative h-full overflow-hidden border border-white/15 rounded-2xl flex flex-col justify-between"
            )}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-65"
              style={{
                background: `linear-gradient(90deg, transparent, ${theme.accentHex}, transparent)`,
              }}
            />

            <CutoutCardContent className="p-0 divide-y divide-white/10 flex-1 flex flex-col justify-center">
              {certifications.map((cert, idx) => {
                const accent = CERT_ACCENTS[cert.id] ?? {
                  color: "#7c3aed",
                  bgTint: "rgba(124, 58, 237, 0.12)",
                };

                return (
                  <motion.div
                    key={cert.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: 10 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.3,
                      delay: prefersReducedMotion ? 0 : idx * 0.06,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="group/cert flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-white/[0.025]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {/* Actual Colored Certification Logo */}
                      <CertificationLogo id={cert.id} />

                      <div className="min-w-0">
                        <p className="truncate text-sm sm:text-base font-medium text-[#f2f5ff]">
                          {cert.title}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                    <span
                      className="shrink-0 font-mono text-[11px] text-white/40 group-hover/cert:text-white/75 transition-colors"
                    >
                      0{idx + 1}
                    </span>
                  </motion.div>
                );
              })}
            </CutoutCardContent>

            <CutoutCardFooter className="border-t border-white/10 bg-white/[0.015] px-5 py-3 flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                ISSUERS · INFOSYS · MONGODB · NPTEL
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/65 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                VERIFIED
              </span>
            </CutoutCardFooter>
          </CutoutCard>
        </GlareWrapper>
      </div>
    </div>
  );
}

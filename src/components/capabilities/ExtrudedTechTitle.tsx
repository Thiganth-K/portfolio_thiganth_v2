"use client";

import React, { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CutoutCard,
  CutoutCardContent,
  CutoutCardFooter,
  cutoutCardSurfaceClassName,
} from "@/components/ui/cutout-card";
import { TechIcon } from "@/components/ui/TechIcon";
import { useActiveTheme } from "@/components/theme/useActiveTheme";
import { cn } from "@/lib/utils";

interface ExtrudedTechTitleProps {
  label: string;
  category?: string;
  usedIn?: string;
  loveNote?: string;
  color?: string;
  icon?: string;
}

export function ExtrudedTechTitle({
  label,
  category = "TECH STACK",
  usedIn = "Production internships and live campus deployments.",
  loveNote = "Clean developer ergonomics and reliable real-world execution.",
  color = "#7c3aed",
  icon,
}: ExtrudedTechTitleProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const theme = useActiveTheme();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="group/cutout relative w-full"
    >
      <CutoutCard
        style={{ backgroundColor: theme.cardSurface }}
        className={cn(
          cutoutCardSurfaceClassName,
          "relative overflow-hidden border border-white/15 rounded-2xl transition-colors duration-300"
        )}
      >
        {/* Theme-based cursor-tracking hover glow */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover/cutout:opacity-100"
            style={{
              background: `radial-gradient(480px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${theme.hoverGlow}, transparent 65%)`,
            }}
          />
        )}

        {/* Subtle ambient top-edge accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-60 transition-colors duration-300"
          style={{
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          }}
        />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={label}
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
              duration: 0.24,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="relative z-10 flex flex-col"
          >
            <CutoutCardContent className="p-6 md:p-7 space-y-5">
              {/* Header row: colored icon, name, category, active dot */}
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_12px_rgba(0,0,0,0.45)]"
                    style={icon ? { backgroundColor: color } : { backgroundColor: "rgba(255,255,255,0.03)" }}
                  >
                    {icon ? (
                      <img
                        src={icon}
                        alt=""
                        aria-hidden="true"
                        className="h-6 w-6 object-contain"
                      />
                    ) : (
                      <TechIcon name={label} colored size={24} />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                      {category}
                    </p>
                    <h3 className="mt-1 truncate text-2xl sm:text-[26px] font-semibold tracking-tight text-[#f2f5ff]">
                      {label}
                    </h3>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{
                    backgroundColor: color,
                    boxShadow: `0 0 10px ${color}99`,
                  }}
                />
              </div>

              {/* Where I Used It */}
              <div className="space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  WHERE I USED IT
                </p>
                <p className="text-sm leading-relaxed text-white/85">
                  {usedIn}
                </p>
              </div>

              {/* What I Love About It */}
              <div className="space-y-1.5 border-t border-white/10 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  WHAT I LOVE ABOUT IT
                </p>
                <p className="text-sm leading-relaxed text-white/75">
                  {loveNote}
                </p>
              </div>
            </CutoutCardContent>

            <CutoutCardFooter className="border-t border-white/10 bg-white/[0.015] px-6 md:px-7 py-3.5 flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                18 SKILLS · 3D KEYBOARD
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/65 flex items-center gap-1.5">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: color }}
                />
                INTERACTIVE
              </span>
            </CutoutCardFooter>
          </motion.div>
        </AnimatePresence>
      </CutoutCard>
    </div>
  );
}

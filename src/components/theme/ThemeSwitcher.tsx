"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type ThemeId =
  | "obsidian"
  | "emerald"
  | "architectural-light"
  | "sand-light";

interface ThemeOption {
  id: ThemeId;
  label: string;
  mode: "Dark" | "Light";
  bg: string;
  dot1: string;
  dot2: string;
  accent: string;
}

const THEMES: ThemeOption[] = [
  {
    id: "obsidian",
    label: "Obsidian Dark",
    mode: "Dark",
    bg: "#000000",
    dot1: "#7c3aed",
    dot2: "#818cf8",
    accent: "#7c3aed",
  },
  {
    id: "emerald",
    label: "Cyber Emerald",
    mode: "Dark",
    bg: "#030906",
    dot1: "#059669",
    dot2: "#10b981",
    accent: "#10b981",
  },
  {
    id: "architectural-light",
    label: "Architectural Light",
    mode: "Light",
    bg: "#fcfbfa",
    dot1: "#0f1013",
    dot2: "#d97706",
    accent: "#2563eb",
  },
  {
    id: "sand-light",
    label: "Warm Sand",
    mode: "Light",
    bg: "#f4f1ea",
    dot1: "#b45309",
    dot2: "#1c1815",
    accent: "#b45309",
  },
];

const STORAGE_KEY = "portfolio-theme";

export function ThemeSwitcher() {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeId>("obsidian");
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeId | null;
      if (saved && THEMES.some((t) => t.id === saved)) {
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
      } else {
        document.documentElement.setAttribute("data-theme", "obsidian");
      }
    } catch {
      document.documentElement.setAttribute("data-theme", "obsidian");
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [open]);

  const selectTheme = (id: ThemeId) => {
    setTheme(id);
    document.documentElement.setAttribute("data-theme", id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // localStorage unavailable
    }
  };

  const activeTheme = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  return (
    <div ref={wrapperRef} className="fixed bottom-6 right-6 z-[9999]">
      <AnimatePresence>
        {open && (
          <motion.div
            key="theme-popover"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.96 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.96 }
            }
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="absolute bottom-16 right-0 mb-2 flex min-w-[232px] flex-col gap-2 rounded-2xl border border-white/15 bg-[#0a0a0e]/95 p-3 text-[#f2f5ff] shadow-2xl backdrop-blur-md"
            role="dialog"
            aria-label="Color palette selector"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-2 px-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                PALETTE / THEME
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close palette menu"
                className="flex h-5 w-5 items-center justify-center rounded-md text-white/45 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* 4 Theme Options */}
            <div className="flex flex-col gap-1">
              {THEMES.map((item) => {
                const isActive = item.id === theme;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTheme(item.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-xl border px-2.5 py-2 text-left transition-all cursor-pointer",
                      isActive
                        ? "border-white/25 bg-white/[0.08] text-white"
                        : "border-transparent text-white/70 hover:bg-white/[0.04] hover:text-white"
                    )}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {/* Visual preview swatch */}
                      <span
                        className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/25 shadow-inner"
                        style={{ backgroundColor: item.bg }}
                      >
                        <span
                          className="h-2 w-2 rounded-full -mr-0.5"
                          style={{ backgroundColor: item.dot1 }}
                        />
                        <span
                          className="h-2 w-2 rounded-full -ml-0.5"
                          style={{ backgroundColor: item.dot2 }}
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium leading-tight">
                          {item.label}
                        </p>
                        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
                          {item.mode}
                        </p>
                      </div>
                    </div>

                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{
                          backgroundColor: item.accent,
                          boxShadow: `0 0 8px ${item.accent}`,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bottom-Right Artistic Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Switch Color Palette"
        aria-expanded={open}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#050507]/90 text-white/80 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#7c3aed] hover:text-white cursor-pointer"
        style={
          open
            ? { borderColor: activeTheme.accent }
            : undefined
        }
      >
        {/* Artistic Paint Palette SVG */}
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
          <circle cx="13.5" cy="6.5" r=".75" fill="currentColor" />
          <circle cx="17.5" cy="10.5" r=".75" fill="currentColor" />
          <circle cx="8.5" cy="7.5" r=".75" fill="currentColor" />
          <circle cx="6.5" cy="12.5" r=".75" fill="currentColor" />
        </svg>

        {/* Tiny glowing active-color indicator dot */}
        <span
          aria-hidden="true"
          className="absolute top-2 right-2 h-2 w-2 rounded-full border border-[#050507]"
          style={{
            backgroundColor: activeTheme.accent,
            boxShadow: `0 0 8px ${activeTheme.accent}`,
          }}
        />
      </button>
    </div>
  );
}

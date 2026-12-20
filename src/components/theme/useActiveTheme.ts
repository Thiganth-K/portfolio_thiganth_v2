"use client";

import { useEffect, useState } from "react";
import type { ThemeId } from "@/components/theme/ThemeSwitcher";

export interface ThemeTokens {
  id: ThemeId;
  bgPrimary: string;
  cardSurface: string;
  textPrimary: string;
  accentHex: string;
  hoverGlow: string;
}

export const THEME_TOKENS: Record<ThemeId, ThemeTokens> = {
  obsidian: {
    id: "obsidian",
    bgPrimary: "#000000",
    cardSurface: "#09090b",
    textPrimary: "#f2f5ff",
    accentHex: "#7c3aed",
    hoverGlow: "rgba(124, 58, 237, 0.12)",
  },
  emerald: {
    id: "emerald",
    bgPrimary: "#030906",
    cardSurface: "#06130d",
    textPrimary: "#ecfdf5",
    accentHex: "#10b981",
    hoverGlow: "rgba(16, 185, 129, 0.14)",
  },
};

export function useActiveTheme(): ThemeTokens {
  const [theme, setTheme] = useState<ThemeId>("obsidian");

  useEffect(() => {
    const read = () => {
      const attr = document.documentElement.getAttribute("data-theme") as ThemeId | null;
      if (attr && attr in THEME_TOKENS) {
        setTheme(attr);
      } else {
        setTheme("obsidian");
      }
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return THEME_TOKENS[theme];
}

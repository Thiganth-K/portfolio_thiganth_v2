"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { siGithub, siLeetcode } from "simple-icons";
import type { ContactData } from "@/data/portfolio";
import { useActiveTheme } from "@/components/theme/useActiveTheme";
import DitherVeil from "@/components/contact/DitherVeil";
import TearTicket from "@/components/contact/TearTicket";
import { cn } from "@/lib/utils";

interface ContactSectionClientProps {
  contact: ContactData;
}

function ContactRowIcon({ label }: { label: string }) {
  switch (label.toLowerCase()) {
    case "email":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-[#a78bfa]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case "phone":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-[#10b981]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-[#38bdf8]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-[#f2f5ff]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={siGithub.path} />
        </svg>
      );
    case "leetcode":
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-[#fbbf24]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={siLeetcode.path} />
        </svg>
      );
  }
}

export function ContactSectionClient({ contact }: ContactSectionClientProps) {
  const prefersReducedMotion = useReducedMotion();
  const [torn, setTorn] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const theme = useActiveTheme();

  const zoomStageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: zoomStageRef,
    offset: ["start end", "end end"],
  });

  const nameScale = useTransform(scrollYProgress, [0, 1], [0.64, 1]);
  const nameOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [0.15, 0.75, 1]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  const handleTear = () => {
    setTorn(true);
    setModalOpen(true);
  };

  const handleReset = () => {
    setModalOpen(false);
    setTorn(false);
  };

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center flex-1 py-6">
        {/* LEFT COLUMN: Clean borderless DitherVeil blending seamlessly on #000000 */}
        <div className="lg:col-span-5 relative h-[300px] sm:h-[360px] lg:h-[430px] w-full bg-transparent overflow-hidden">
          <DitherVeil
            src="https://images.unsplash.com/photo-1737071371043-761e02b1ef95?q=80&w=1400&auto=format&fit=crop"
            pattern="floyd"
            pixelSize={2}
            inkColor={theme.bgPrimary}
            paperColor={theme.textPrimary}
            revealRadius={200}
            softness={0.6}
            linger={1}
          />
        </div>

        {/* RIGHT COLUMN: Hint near DitherVeil + Single-loop curly arrow pointing to TearTicket */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
          {/* Hint placed away from the card, toward the DitherVeil side, with a single-loop curly arrow pointing to the ticket */}
          <div className="w-full max-w-[540px] flex items-start justify-start mb-2 lg:mb-0 lg:-ml-6">
            <div className="flex items-start gap-2">
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/60 leading-relaxed max-w-[200px]">
                DRAG &amp; TEAR THE STUB TO REVEAL CONTACT
              </p>
              {/* Single-loop curly line pointing from text toward the ticket card */}
              <svg
                viewBox="0 0 130 78"
                className="w-24 sm:w-28 h-auto shrink-0 mt-1 opacity-80"
                style={{ color: theme.accentHex }}
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 12 C 34 8, 52 38, 38 44 C 24 50, 22 22, 46 20 C 74 18, 96 42, 114 68"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M104 65 L 115 70 L 117 58"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <div className="flex justify-center w-full overflow-visible">
            <TearTicket
              torn={torn}
              onTear={handleTear}
              orientation="horizontal"
              scrim
              imageRadius={8}
              width={460}
              height={250}
              stubSize={150}
              radius={16}
              holes={12}
              holeSize={6}
              notch={3}
              roughness={0}
              tearAngle={30}
              stretch={30}
              resistance={0.45}
              rotate={4}
              tilt
              tiltMax={9}
              tiltReach={260}
              parallax={6}
              perspective={1000}
              background="#1c1c1e"
              stubBackground="#242429"
              color={theme.textPrimary}
              border
              borderWidth={1}
              recenter
              stub={
                <div className="flex h-full flex-col justify-between p-4 text-left select-none">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#a78bfa]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                      ADMIT ONE
                    </span>
                    <h3 className="text-sm font-semibold tracking-tight text-[#f2f5ff]">
                      Direct Pass
                    </h3>
                    <p className="text-[11px] leading-snug text-white/55">
                      Full Stack &amp; AI Engineering
                    </p>
                  </div>
                  <div className="space-y-1 border-t border-white/10 pt-2">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/75">
                      TEAR HERE &rarr;
                    </span>
                    <span className="block font-mono text-[10px] text-white/40">
                      NO. 2026-TK
                    </span>
                  </div>
                </div>
              }
            >
              <div className="relative flex h-full w-full flex-col justify-between p-6 text-left select-none overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#7c3aed]/25 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#3135c7]/20 blur-2xl"
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/55">
                    PORTFOLIO · ACCESS TICKET
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#a78bfa]">
                    2026
                  </span>
                </div>

                <div className="relative z-10 space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#10b981]">
                    OPEN TO FULL STACK &amp; AI ROLES
                  </p>
                  <p className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#f2f5ff]">
                    THIGANTH K
                  </p>
                  <p className="text-xs text-white/60">
                    Salem / Erode, India · B.Tech AI &amp; Data Science
                  </p>
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                  <span>EMAIL · PHONE · PROFILES</span>
                  <span>{torn ? "UNLOCKED" : "READY"}</span>
                </div>
              </div>
            </TearTicket>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {torn ? (
              <>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  style={{
                    borderColor: theme.accentHex,
                    backgroundColor: `${theme.accentHex}22`,
                  }}
                  className="rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#f2f5ff] transition-opacity hover:opacity-90 cursor-pointer"
                >
                  VIEW CONTACT DETAILS
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-full border border-white/20 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/65 transition-colors hover:border-white/50 hover:text-white cursor-pointer"
                >
                  RESET TICKET
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleTear}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40 underline-offset-4 transition-colors hover:text-white/80 hover:underline cursor-pointer"
              >
                OR CLICK TO REVEAL DIRECTLY
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Footer: Separator + Friendly Quote + Scroll-to-Reveal Zoom-Out to Zoom-In THIGANTH */}
      <footer
        ref={zoomStageRef}
        className="mt-4 border-t border-white/15 pt-8 pb-5 sm:pt-10 sm:pb-6 flex flex-col items-center justify-center overflow-hidden"
      >
        <p className="mb-4 max-w-xl text-center font-mono text-xs sm:text-sm leading-relaxed text-white/55 px-4">
          &ldquo;Just your friendly neighborhood full-stack engineer — building
          useful things, squashing bugs, and always down for a good chat.&rdquo;
        </p>

        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { scale: nameScale, opacity: nameOpacity }
          }
          className="origin-center text-center will-change-transform"
        >
          <p className="text-[clamp(3.2rem,12vw,9.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[#f2f5ff] select-none">
            THIGANTH
          </p>
        </motion.div>
      </footer>

      {/* Blurred-Backdrop Contact Details Popup */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            key="contact-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
          >
            <motion.div
              key="contact-modal-card"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.94, y: 12, filter: "blur(6px)" }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 8, filter: "blur(4px)" }
              }
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{ backgroundColor: theme.cardSurface }}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/20 shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
                style={{
                  background: `linear-gradient(90deg, transparent, ${theme.accentHex}, transparent)`,
                }}
              />

              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#10b981]" />
                  <h3
                    id="contact-modal-title"
                    className="font-mono text-xs uppercase tracking-[0.2em] text-[#f2f5ff]"
                  >
                    DIRECT CONTACT UNLOCKED
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close contact details"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] text-white/70 transition-colors hover:border-white/40 hover:text-white cursor-pointer"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="divide-y divide-white/10 px-6 py-2">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 py-3.5">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.03]">
                      <ContactRowIcon label="email" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                        EMAIL
                      </p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="block truncate text-sm font-medium text-[#f2f5ff] hover:text-[#a78bfa] transition-colors"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue("email", contact.email)}
                    className={cn(
                      "shrink-0 rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer",
                      copiedKey === "email"
                        ? "border-[#10b981]/60 bg-[#10b981]/15 text-[#10b981]"
                        : "border-white/15 bg-white/[0.03] text-white/65 hover:border-white/35 hover:text-white"
                    )}
                  >
                    {copiedKey === "email" ? "COPIED" : "COPY"}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between gap-3 py-3.5">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.03]">
                      <ContactRowIcon label="phone" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                        PHONE
                      </p>
                      <a
                        href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                        className="block truncate text-sm font-medium text-[#f2f5ff] hover:text-[#10b981] transition-colors"
                      >
                        {contact.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue("phone", contact.phone)}
                    className={cn(
                      "shrink-0 rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer",
                      copiedKey === "phone"
                        ? "border-[#10b981]/60 bg-[#10b981]/15 text-[#10b981]"
                        : "border-white/15 bg-white/[0.03] text-white/65 hover:border-white/35 hover:text-white"
                    )}
                  >
                    {copiedKey === "phone" ? "COPIED" : "COPY"}
                  </button>
                </div>

                {/* Social Links */}
                {contact.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group/link flex items-center justify-between gap-3 py-3.5 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] transition-colors group-hover/link:border-white/30">
                        <ContactRowIcon label={link.label} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                          {link.label}
                        </p>
                        <p className="truncate text-sm font-medium text-[#f2f5ff] group-hover/link:text-[#a78bfa] transition-colors">
                          {link.value}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-white/40 transition-transform group-hover/link:translate-x-0.5 group-hover/link:text-white/80">
                      &rarr;
                    </span>
                  </a>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.015] px-6 py-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                  SALEM / ERODE · INDIA
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 hover:text-white transition-colors cursor-pointer"
                >
                  RESET TICKET
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

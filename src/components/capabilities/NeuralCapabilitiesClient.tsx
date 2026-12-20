"use client";

import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  ChibiScene,
  type ChibiSceneApi,
  type RuntimeEvent,
  type ScenePointerEvent,
} from "@chibi3d/runtime";
import {
  siExpress,
  siGit,
  siGithub,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPython,
  siReact,
  siRender,
  siTypescript,
  siVscodium,
} from "simple-icons";
import type { SkillGroup } from "@/data/portfolio";
import {
  createKeyboardScene,
  resolveKeyboardAsset,
  type KeyboardKey,
  type KeyboardSkill,
} from "@/components/keyboard/scene";
import { createKeyInput, isTypingTarget } from "@/components/keyboard/input";
import { ExtrudedTechTitle } from "@/components/capabilities/ExtrudedTechTitle";
import { TechIcon } from "@/components/ui/TechIcon";

interface NeuralCapabilitiesClientProps {
  skills: SkillGroup[];
}

const SceneCanvas = memo(ChibiScene);

function filledIconDataUri(pathData: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 24 24" fill="#ffffff">${pathData}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function strokeIconDataUri(pathMarkup: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${pathMarkup}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const BRAND_SIMPLE_ICONS: Record<string, string> = {
  Python: siPython.path,
  Java: siOpenjdk.path,
  "Node.js": siNodedotjs.path,
  "Express.js": siExpress.path,
  React: siReact.path,
  "Next.js": siNextdotjs.path,
  TypeScript: siTypescript.path,
  MongoDB: siMongodb.path,
  MySQL: siMysql.path,
  Git: siGit.path,
  GitHub: siGithub.path,
  Render: siRender.path,
  "VS Code": siVscodium.path,
};

const SKILL_SVG_PATHS: Record<string, string> = {
  "AI/Data Analysis":
    '<path d="M12 2l2.1 5.2L19.5 9.3l-5.4 2.1L12 16.6l-2.1-5.2L4.5 9.3l5.4-2.1L12 2Z"/><path d="M4 20h16"/>',
  "REST APIs":
    '<circle cx="5.5" cy="12" r="2.5"/><circle cx="18.5" cy="6" r="2.5"/><circle cx="18.5" cy="18" r="2.5"/><path d="M7.8 11l8.4-4M7.8 13l8.4 4"/>',
  SDLC:
    '<path d="M21 12a9 9 0 0 1-15.5 6.3M3 12A9 9 0 0 1 18.5 5.7"/><path d="M17 2.5l2 3.5-3.8.8M7 21.5l-2-3.5 3.8-.8"/>',
  "Testing & Debugging":
    '<rect x="8" y="7" width="8" height="11" rx="4"/><path d="M9.5 7V5.5a2.5 2.5 0 0 1 5 0V7M4 11h4M16 11h4M4.5 15.5l3.5-1M19.5 15.5l-3.5-1"/>',
  "Technical Documentation":
    '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
};

function getKeycapIconUri(tech: string): string {
  const siPath = BRAND_SIMPLE_ICONS[tech];
  if (siPath) {
    return filledIconDataUri(`<path d="${siPath}"/>`);
  }
  const strokePath =
    SKILL_SVG_PATHS[tech] ?? '<circle cx="12" cy="12" r="6"/>';
  return strokeIconDataUri(strokePath);
}

const SKILL_META: Record<
  string,
  { color: string; shortDescription: string; usedIn: string; loveNote: string }
> = {
  Python: {
    color: "#3776ab",
    shortDescription: "Data analysis, ML workflows & scripting",
    usedIn:
      "Progress Point ML academic analytics (Sona College IT Dept) and Sentra AI proctoring workflows at Infinitica.",
    loveNote:
      "Expressive syntax for rapid data pipelines, ML experimentation, and clean backend scripting.",
  },
  Java: {
    color: "#ea580c",
    shortDescription: "SQL-backed REST integrations & OOP",
    usedIn:
      "Platfware internship modules for e-commerce and civil assistance with SQL-backed REST integrations.",
    loveNote:
      "Strict type contracts and predictable OOP structure for rock-solid enterprise and SQL services.",
  },
  "AI/Data Analysis": {
    color: "#7c3aed",
    shortDescription: "Applied AI proctoring & academic analytics",
    usedIn:
      "Sentra AI proctoring product at Infinitica and Progress Point academic analytics at Sona College.",
    loveNote:
      "Turning raw behavioral and academic signals into clear, actionable product decisions.",
  },
  "Node.js": {
    color: "#3f7d32",
    shortDescription: "SaaS backend services & REST APIs",
    usedIn:
      "Medford Technologies SaaS lead management platform and STARS multi-tenant attendance backend (15+ APIs).",
    loveNote:
      "Unified JavaScript runtime that makes shipping non-blocking REST services fast and cohesive.",
  },
  "Express.js": {
    color: "#27272a",
    shortDescription: "Modular routing, auth & CRM APIs",
    usedIn:
      "Medford Technologies auth, CRM, and follow-up APIs plus the STARS multi-tenant backend.",
    loveNote:
      "Minimal, unopinionated middleware pipeline that keeps routing and validation transparent.",
  },
  "REST APIs": {
    color: "#0284c7",
    shortDescription: "Multi-tenant endpoints & validation",
    usedIn:
      "STARS (15+ APIs in 22 days), Medford Technologies CRM/auth flows, and Platfware SQL modules.",
    loveNote:
      "Clean resource boundaries, predictable status codes, and contract-first integration across clients.",
  },
  React: {
    color: "#0891b2",
    shortDescription: "Interactive component architectures",
    usedIn:
      "Medford Technologies SaaS lead dashboard, Progress Point analytics UI, and STARS attendance portal.",
    loveNote:
      "Composable component state and declarative UI updates that scale cleanly with product complexity.",
  },
  "Next.js": {
    color: "#18181b",
    shortDescription: "App Router multi-role web platforms",
    usedIn:
      "Infinitica multi-role placement readiness platform (500+ users) and this portfolio.",
    loveNote:
      "App Router server/client boundaries and file-based routing that ship production platforms fast.",
  },
  TypeScript: {
    color: "#2563eb",
    shortDescription: "Strict-typed full-stack architectures",
    usedIn:
      "Infinitica multi-role Next.js placement readiness platform and full-stack web architectures.",
    loveNote:
      "Catching contract mismatches at compile time before they ever reach production APIs.",
  },
  MongoDB: {
    color: "#059669",
    shortDescription: "Document schemas & aggregation",
    usedIn:
      "Progress Point (MERN + ML) at Sona College IT Dept and STARS multi-tenant attendance system.",
    loveNote:
      "Flexible document schemas and fast iteration when product requirements evolve rapidly.",
  },
  MySQL: {
    color: "#0369a1",
    shortDescription: "Relational modeling & SQL queries",
    usedIn:
      "Platfware Java-based SQL modules and structured relational data modeling.",
    loveNote:
      "ACID transactions, strict foreign keys, and dependable relational queries.",
  },
  Git: {
    color: "#dc2626",
    shortDescription: "Branching, rebasing & release hygiene",
    usedIn:
      "Version control across Infinitica, Medford Technologies, Platfware, and Sona College deployments.",
    loveNote:
      "Atomic commits and clean branching make experimenting and rolling back effortless.",
  },
  GitHub: {
    color: "#1f2937",
    shortDescription: "PR reviews & collaborative workflows",
    usedIn:
      "Collaborative PR reviews, issue tracking, and release workflows across internships and campus projects.",
    loveNote:
      "Transparent code review and structured pull requests keep multi-developer codebases healthy.",
  },
  Render: {
    color: "#0d9488",
    shortDescription: "Cloud service & API deployments",
    usedIn:
      "Deploying the Medford Technologies SaaS lead management platform and backend APIs.",
    loveNote:
      "Zero-friction Git-to-production deploys for Node.js services without heavy DevOps overhead.",
  },
  "VS Code": {
    color: "#2563eb",
    shortDescription: "Primary IDE & debugging workflow",
    usedIn:
      "Daily engineering environment across all full-stack internships, API builds, and debugging.",
    loveNote:
      "Lightweight speed paired with deep TypeScript IntelliSense and integrated terminal workflows.",
  },
  SDLC: {
    color: "#6d28d9",
    shortDescription: "End-to-end delivery & iteration",
    usedIn:
      "End-to-end delivery from scoping to live release on STARS (22 days), Progress Point, and Infinitica.",
    loveNote:
      "Structured milestones turn ambiguous requirements into predictable, shippable software.",
  },
  "Testing & Debugging": {
    color: "#be123c",
    shortDescription: "API verification & root-cause fixes",
    usedIn:
      "API verification, multi-role edge-case validation, and root-cause fixes across all internships.",
    loveNote:
      "Isolating reproducible edge cases early saves hours of downstream production firefighting.",
  },
  "Technical Documentation": {
    color: "#1d4ed8",
    shortDescription: "Architecture notes & API specs",
    usedIn:
      "API specs, architecture notes, and handoff docs for STARS, Progress Point, and internship modules.",
    loveNote:
      "Clear written specs align teams faster and make every system easier to maintain.",
  },
};

export function NeuralCapabilitiesClient({
  skills,
}: NeuralCapabilitiesClientProps) {
  const api = useRef<ChibiSceneApi>(null);
  const visibleLabel = useRef<string | null>(null);
  const heldKeys = useRef<KeyboardKey[]>([]);

  const [ready, setReady] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [selected, setSelected] = useState<KeyboardSkill | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const keyboardSkills: KeyboardSkill[] = useMemo(() => {
    const base = skills.flatMap((group) =>
      group.items.map((tech) => {
        const meta = SKILL_META[tech] ?? {
          color: "#7c3aed",
          shortDescription: group.category,
        };
        return {
          name: tech.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          label: tech,
          shortDescription: meta.shortDescription,
          color: meta.color,
          icon: getKeycapIconUri(tech),
        };
      })
    );
    // Ensure a full 6x3 (18-key) keyboard with zero missing slots
    if (!base.some((s) => s.label === "TypeScript")) {
      base.splice(8, 0, {
        name: "typescript",
        label: "TypeScript",
        shortDescription: SKILL_META.TypeScript.shortDescription,
        color: SKILL_META.TypeScript.color,
        icon: getKeycapIconUri("TypeScript"),
      });
    }
    return base;
  }, [skills]);

  const scene = useMemo(() => {
    const built = createKeyboardScene(keyboardSkills, 6);
    // Show the 3D keyboard immediately on the right; dynamic text is rendered in the left column
    built.document.nodes[built.boardId].visible = true;
    built.document.nodes[built.labelsId].visible = false;
    built.document.nodes[built.spinId].transform.rotation = [0, 0.14, 0];
    built.document.camera = {
      position: [-6.4, 7.0, 6.4],
      target: [0, 0.35, 0],
      fov: 32,
      parallax: 0.18,
    };
    return built;
  }, [keyboardSkills]);

  const environment = useMemo(
    () => ({
      ...scene.document.environment,
      shadows: true,
      softShadows: true,
      ao: false,
      bloom: false,
      contactShadows: false,
      vignette: false,
    }),
    [scene]
  );

  const input = useMemo(
    () => createKeyInput(scene.keys, scene.columns),
    [scene]
  );

  useEffect(() => {
    if (!ready) return;
    return input.subscribe((key, pressed) => {
      api.current?.transitionNodeTo(
        key.nodeId,
        pressed ? key.pressedStateId : "base",
        { duration: 0.1, ease: "easeInOut" }
      );
      api.current?.setMaterial(key.materialId, {
        emissive: scene.document.materials[key.materialId].color,
        emissiveIntensity: pressed ? 0.75 : 0,
      });

      heldKeys.current = heldKeys.current.filter((held) => held !== key);
      if (pressed) {
        heldKeys.current.push(key);
      }

      const shown = heldKeys.current.at(-1) ?? null;
      const labelId = shown?.labelId ?? scene.defaultLabelId;
      if (labelId !== (visibleLabel.current ?? scene.defaultLabelId)) {
        api.current?.setNodeVisible(
          visibleLabel.current ?? scene.defaultLabelId,
          false
        );
        api.current?.setNodeVisible(labelId, true);
      }
      visibleLabel.current = shown?.labelId ?? null;
      setSelected(shown?.skill ?? null);
    });
  }, [input, scene, ready]);

  useEffect(() => {
    if (!ready) return;
    const active = visibleLabel.current ?? scene.defaultLabelId;
    for (const id of [
      scene.defaultLabelId,
      ...scene.keys.map((key) => key.labelId),
    ]) {
      api.current?.setNodeVisible(id, id === active);
    }
  }, [ready, scene]);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        isTypingTarget(event.target)
      ) {
        return;
      }
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        setSelected((prev) => {
          const idx = prev
            ? keyboardSkills.findIndex((s) => s.name === prev.name)
            : -1;
          return keyboardSkills[(idx + 1) % keyboardSkills.length];
        });
        return;
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        setSelected((prev) => {
          const idx = prev
            ? keyboardSkills.findIndex((s) => s.name === prev.name)
            : 0;
          return keyboardSkills[
            (idx - 1 + keyboardSkills.length) % keyboardSkills.length
          ];
        });
        return;
      }
      const key = input.shortcuts.get(event.code);
      if (key) input.press(`key:${event.code}`, key.nodeId);
    };
    const up = (event: KeyboardEvent) => input.release(`key:${event.code}`);
    const release = () => input.releaseAll();
    const visibility = () => {
      if (document.hidden) release();
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", release);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", release);
      document.removeEventListener("visibilitychange", visibility);
      release();
    };
  }, [input]);

  const onPointerEvent = useCallback(
    (event: ScenePointerEvent) => {
      const pointer = `pointer:${event.pointerId}`;
      switch (event.type) {
        case "hoverEnter":
          if (event.pointerType === "mouse") input.press("hover", event.nodeId);
          break;
        case "hoverExit":
          input.release("hover", event.nodeId);
          break;
        case "pointerDown":
          input.press(pointer, event.nodeId);
          break;
        case "pointerUp":
        case "pointerCancel":
          input.release(pointer);
          break;
      }
    },
    [input]
  );

  const onLoad = useCallback(() => {
    setReady(true);
  }, []);

  const onError = useCallback(() => {
    setSceneFailed(true);
  }, []);

  const onEvent = useCallback(
    (event: RuntimeEvent) => {
      if (event.type === "contextLost") onError();
    },
    [onError]
  );

  const showFallbackGrid = sceneFailed || prefersReducedMotion;

  const activeSkill = selected ?? keyboardSkills[0];
  const activeLabel = activeSkill?.label ?? "Python";
  const activeMeta = SKILL_META[activeLabel];
  const activeCategory =
    skills.find((g) => g.items.includes(activeLabel))?.category ??
    "Languages & AI";

  return (
    <div className="w-full flex-1 flex flex-col justify-center">
      {/* Two-Column Desktop Split: Left CutoutCard + Right 3D Keycap Matrix */}
      {!showFallbackGrid && (
        <div className="hidden lg:grid grid-cols-1 lg:grid-cols-12 items-center gap-8 w-full h-[calc(100svh-200px)] min-h-[420px] max-h-[560px]">
          {/* Left Column: CutoutCard matching Selected Work & Experience */}
          <div className="lg:col-span-5 flex items-center justify-start">
            <ExtrudedTechTitle
              label={activeLabel}
              category={activeCategory}
              usedIn={activeMeta?.usedIn}
              loveNote={activeMeta?.loveNote}
              color={activeSkill?.color}
              icon={activeSkill?.icon}
            />
          </div>

          {/* Right Column: 3D Isometric Chibi Keycap Matrix */}
          <div className="lg:col-span-7 relative h-full w-full">
            <SceneCanvas
              document={scene.document}
              environment={environment}
              resolveAsset={resolveKeyboardAsset}
              api={api}
              style={{ width: "100%", height: "100%" }}
              dpr={[1, 2]}
              transparent
              orbit={false}
              orthographic
              pointerTargets={scene.pointerTargets}
              onPointerEvent={onPointerEvent}
              onLoad={onLoad}
              onError={onError}
              onEvent={onEvent}
            />
          </div>
        </div>
      )}

      {/* Mobile / Tablet / Reduced-Motion Fallback (< lg) */}
      <div
        className={`relative mt-6 space-y-6 w-full ${
          showFallbackGrid ? "block" : "lg:hidden"
        }`}
      >
        <ExtrudedTechTitle
          label={activeLabel}
          category={activeCategory}
          usedIn={activeMeta?.usedIn}
          loveNote={activeMeta?.loveNote}
          color={activeSkill?.color}
          icon={activeSkill?.icon}
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">
          {keyboardSkills.map((skill) => {
            const isActive = activeLabel === skill.label;
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => setSelected(skill)}
                onMouseEnter={() => setSelected(skill)}
                aria-pressed={isActive}
                style={{ "--skill": skill.color } as CSSProperties}
                className={`group relative flex flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border p-4 transition-colors cursor-pointer ${
                  isActive
                    ? "border-[var(--skill)] bg-white/[0.06]"
                    : "border-white/15 bg-[#070709] hover:border-[var(--skill)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  style={{ background: "var(--skill)" }}
                  className="pointer-events-none absolute -top-4 h-12 w-12 rounded-full opacity-20 blur-xl"
                />
                <TechIcon name={skill.label} colored size={22} />
                <span className="relative text-center text-[11px] font-mono text-white/85 leading-tight">
                  {skill.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

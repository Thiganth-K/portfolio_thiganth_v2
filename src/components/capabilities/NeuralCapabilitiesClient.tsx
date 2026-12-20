"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { SkillGroup } from "@/data/portfolio";
import { TechIcon } from "@/components/ui/TechIcon";

interface NeuralCapabilitiesClientProps {
  skills: SkillGroup[];
}

type ClusterId =
  | "languages"
  | "databases"
  | "backend"
  | "frontend"
  | "tools";

type AnchorKey = "leftHand" | "crown" | "rightHand";

interface ArcNode {
  tech: string;
  clusterId: ClusterId;
  anchor: AnchorKey;
  angleDeg: number;
  rxPct: number;
  ryPct: number;
}

// Center of the single continuous semi-circle around the throne
const ARC_ORIGIN = { xPct: 50, yPct: 88 };
const ARC_RX_PCT = 45.5;
const ARC_RY_PCT = 78;

interface ArcEntry {
  tech: string;
  clusterId: ClusterId;
  anchor: AnchorKey;
}

// 17 cards arranged one after another along ONE continuous 180° semi-circle (175° -> 5°)
const ORDERED_ARC_ITEMS: ArcEntry[] = [
  { tech: "MongoDB", clusterId: "databases", anchor: "leftHand" },
  { tech: "MySQL", clusterId: "databases", anchor: "leftHand" },
  { tech: "Python", clusterId: "languages", anchor: "leftHand" },
  { tech: "Java", clusterId: "languages", anchor: "leftHand" },
  { tech: "AI/Data Analysis", clusterId: "languages", anchor: "leftHand" },
  { tech: "Node.js", clusterId: "backend", anchor: "crown" },
  { tech: "Express.js", clusterId: "backend", anchor: "crown" },
  { tech: "REST APIs", clusterId: "backend", anchor: "crown" },
  { tech: "React", clusterId: "frontend", anchor: "crown" },
  { tech: "Next.js", clusterId: "frontend", anchor: "crown" },
  { tech: "Git", clusterId: "tools", anchor: "rightHand" },
  { tech: "GitHub", clusterId: "tools", anchor: "rightHand" },
  { tech: "Render", clusterId: "tools", anchor: "rightHand" },
  { tech: "VS Code", clusterId: "tools", anchor: "rightHand" },
  { tech: "SDLC", clusterId: "tools", anchor: "rightHand" },
  { tech: "Testing & Debugging", clusterId: "tools", anchor: "rightHand" },
  { tech: "Technical Documentation", clusterId: "tools", anchor: "rightHand" },
];

const ARC_NODES: ArcNode[] = ORDERED_ARC_ITEMS.map((item, idx) => {
  const startDeg = 175;
  const endDeg = 5;
  const angleDeg =
    startDeg - (idx / (ORDERED_ARC_ITEMS.length - 1)) * (startDeg - endDeg);
  return {
    ...item,
    angleDeg,
    rxPct: ARC_RX_PCT,
    ryPct: ARC_RY_PCT,
  };
});

interface MeasuredLine {
  clusterId: ClusterId;
  tech: string;
  d: string;
  tx: number;
  ty: number;
}

/** Finds the exact intersection point on a card's bounding box facing the throne anchor. */
function getCardBorderPoint(
  pRect: DOMRect,
  cRect: DOMRect,
  ox: number,
  oy: number
): { tx: number; ty: number } {
  const cx = pRect.left - cRect.left + pRect.width / 2;
  const cy = pRect.top - cRect.top + pRect.height / 2;
  const dx = ox - cx;
  const dy = oy - cy;
  if (dx === 0 && dy === 0) return { tx: cx, ty: cy };

  const halfW = pRect.width / 2;
  const halfH = pRect.height / 2;
  const scaleX = dx !== 0 ? halfW / Math.abs(dx) : Infinity;
  const scaleY = dy !== 0 ? halfH / Math.abs(dy) : Infinity;
  const t = Math.min(scaleX, scaleY);

  return {
    tx: cx + dx * t,
    ty: cy + dy * t,
  };
}

function makeRadialBezier(
  ox: number,
  oy: number,
  tx: number,
  ty: number
): string {
  const mx = (ox + tx) / 2;
  const my = (oy + ty) / 2;
  const c1x = ox + (mx - ox) * 0.65;
  const c1y = oy + (ty - oy) * 0.25;
  const c2x = tx - (tx - mx) * 0.35;
  const c2y = ty - (ty - my) * 0.35;
  return `M ${ox.toFixed(1)} ${oy.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}`;
}

export function NeuralCapabilitiesClient({
  skills,
}: NeuralCapabilitiesClientProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const leftHandRef = useRef<HTMLSpanElement | null>(null);
  const crownRef = useRef<HTMLSpanElement | null>(null);
  const rightHandRef = useRef<HTMLSpanElement | null>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [size, setSize] = useState({ w: 1200, h: 580 });
  const [lines, setLines] = useState<MeasuredLine[]>([]);
  const [anchors, setAnchors] = useState<
    Record<AnchorKey, { x: number; y: number }>
  >({
    leftHand: { x: 470, y: 380 },
    crown: { x: 600, y: 310 },
    rightHand: { x: 730, y: 380 },
  });

  const [hoveredCluster, setHoveredCluster] = useState<ClusterId | null>(null);
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    const getCenter = (
      el: HTMLElement | null,
      fallback: { x: number; y: number }
    ) => {
      if (!el) return fallback;
      const r = el.getBoundingClientRect();
      return {
        x: r.left - cRect.left + r.width / 2,
        y: r.top - cRect.top + r.height / 2,
      };
    };

    const nextAnchors: Record<AnchorKey, { x: number; y: number }> = {
      leftHand: getCenter(leftHandRef.current, {
        x: cRect.width * 0.41,
        y: cRect.height * 0.62,
      }),
      crown: getCenter(crownRef.current, {
        x: cRect.width * 0.5,
        y: cRect.height * 0.48,
      }),
      rightHand: getCenter(rightHandRef.current, {
        x: cRect.width * 0.59,
        y: cRect.height * 0.62,
      }),
    };

    const nextLines: MeasuredLine[] = [];
    for (const node of ARC_NODES) {
      const origin = nextAnchors[node.anchor];
      const cardEl = cardRefs.current[node.tech];
      if (!cardEl) continue;

      const pRect = cardEl.getBoundingClientRect();
      const { tx, ty } = getCardBorderPoint(pRect, cRect, origin.x, origin.y);

      nextLines.push({
        clusterId: node.clusterId,
        tech: node.tech,
        d: makeRadialBezier(origin.x, origin.y, tx, ty),
        tx,
        ty,
      });
    }

    setSize({ w: cRect.width, h: cRect.height });
    setAnchors(nextAnchors);
    setLines(nextLines);
  }, []);

  useLayoutEffect(() => {
    measure();
    const container = containerRef.current;
    if (!container) return;

    const ro = new ResizeObserver(() => measure());
    ro.observe(container);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  return (
    <div className="w-full">
      {/* Desktop (>= lg): Semi-Circular Arc Cards Pointing to Loki Throne */}
      <div
        ref={containerRef}
        className="relative hidden lg:block w-full max-w-[1240px] mx-auto mt-2 h-[calc(100svh-165px)] max-h-[600px] min-h-[500px]"
      >
        {/* Dynamic SVG Circuit Conduits pointing radially from throne to every card */}
        <svg
          viewBox={`0 0 ${size.w} ${size.h}`}
          className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <filter
              id="conduit-glow"
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
            >
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {lines.map((line) => {
            const isActive =
              hoveredTech === line.tech ||
              (hoveredTech === null && hoveredCluster === line.clusterId);

            return (
              <g key={line.tech}>
                <path
                  d={line.d}
                  fill="none"
                  stroke={isActive ? "#7c3aed" : "rgba(255, 255, 255, 0.16)"}
                  strokeWidth={isActive ? 2.1 : 1.1}
                  filter={isActive ? "url(#conduit-glow)" : undefined}
                  className="transition-colors duration-250"
                />

                {isActive && !prefersReducedMotion && (
                  <circle
                    cx={line.tx}
                    cy={line.ty}
                    r={6.5}
                    fill="none"
                    stroke="#a78bfa"
                    strokeWidth={1.2}
                    className="animate-ping opacity-65"
                    style={{
                      transformOrigin: `${line.tx}px ${line.ty}px`,
                    }}
                  />
                )}
                <circle
                  cx={line.tx}
                  cy={line.ty}
                  r={isActive ? 4.5 : 3.2}
                  fill="#7c3aed"
                  fillOpacity={isActive ? 0.7 : 0.32}
                />
                <circle
                  cx={line.tx}
                  cy={line.ty}
                  r={isActive ? 2.2 : 1.6}
                  fill="#f2f5ff"
                />
              </g>
            );
          })}

          {/* Origin anchor nodes at throne hands and crown */}
          {(["leftHand", "crown", "rightHand"] as AnchorKey[]).map((key) => (
            <g key={key}>
              <circle
                cx={anchors[key].x}
                cy={anchors[key].y}
                r={5.5}
                fill="#7c3aed"
                fillOpacity={0.4}
              />
              <circle
                cx={anchors[key].x}
                cy={anchors[key].y}
                r={2.4}
                fill="#f2f5ff"
              />
            </g>
          ))}
        </svg>

        {/* Seated Loki Cybernetic Throne Artwork */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center">
          <div className="relative h-[370px] xl:h-[420px] aspect-[16/9] flex items-end justify-center">
            <img
              src="/images/capabilities/throne-circuit.jpg"
              alt=""
              onLoad={measure}
              className="h-full w-full object-contain object-bottom mix-blend-lighten select-none opacity-95"
            />
            <span
              ref={leftHandRef}
              aria-hidden="true"
              className="absolute left-[38%] top-[53%] h-2 w-2"
            />
            <span
              ref={crownRef}
              aria-hidden="true"
              className="absolute left-1/2 top-[30%] h-2 w-2 -translate-x-1/2"
            />
            <span
              ref={rightHandRef}
              aria-hidden="true"
              className="absolute right-[38%] top-[53%] h-2 w-2"
            />
          </div>
        </div>

        {/* Semi-Circle Arc Tech Cards */}
        <div className="relative z-20 h-full w-full">
          {ARC_NODES.map((node) => {
            const rad = (node.angleDeg * Math.PI) / 180;
            const leftPct = ARC_ORIGIN.xPct + node.rxPct * Math.cos(rad);
            const topPct = ARC_ORIGIN.yPct - node.ryPct * Math.sin(rad);

            const isTechActive = hoveredTech === node.tech;
            const isClusterActive = hoveredCluster === node.clusterId;
            const isDimmed = hoveredCluster !== null && !isClusterActive;

            return (
              <div
                key={node.tech}
                ref={(el) => {
                  cardRefs.current[node.tech] = el;
                }}
                style={{
                  left: `${leftPct.toFixed(2)}%`,
                  top: `${topPct.toFixed(2)}%`,
                }}
                onMouseEnter={() => {
                  setHoveredCluster(node.clusterId);
                  setHoveredTech(node.tech);
                }}
                onMouseLeave={() => {
                  setHoveredCluster(null);
                  setHoveredTech(null);
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center gap-1 rounded-lg border px-1.5 py-2 w-[78px] xl:w-[86px] backdrop-blur-sm transition-all duration-200 motion-reduce:transition-none cursor-default ${
                  isTechActive
                    ? "z-30 scale-108 border-[#7c3aed] bg-[#7c3aed]/15 text-[#f2f5ff] shadow-[0_0_18px_rgba(124,58,237,0.4)]"
                    : isClusterActive
                      ? "border-[#7c3aed]/60 bg-[#09090d]/95 text-[#f2f5ff]"
                      : isDimmed
                        ? "opacity-40 border-white/10 bg-[#070709]/80 text-white/60"
                        : "border-white/15 bg-[#070709]/95 text-white/85 hover:border-white/35 hover:text-[#f2f5ff]"
                }`}
              >
                <TechIcon name={node.tech} colored size={18} />
                <span className="text-[10px] font-mono leading-tight text-center line-clamp-2">
                  {node.tech}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile / Tablet Fallback (< lg) */}
      <div className="relative lg:hidden mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        {skills.map((group, idx) => (
          <div
            key={group.category}
            className="border border-white/15 bg-[#070709] p-4 space-y-3"
          >
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              <span className="text-[10px] font-mono text-[#a78bfa]">
                0{idx + 1}
              </span>
              <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-white/80">
                {group.category}
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {group.items.map((tech) => (
                <div
                  key={tech}
                  className="flex flex-col items-center justify-center gap-1.5 rounded-md border border-white/15 bg-black/50 px-2 py-2"
                >
                  <TechIcon name={tech} colored size={16} />
                  <span className="text-[10px] font-mono text-white/80 text-center leading-tight">
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

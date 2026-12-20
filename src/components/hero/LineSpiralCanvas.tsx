"use client";

import { useEffect, useRef } from "react";

interface LineSpiralCanvasProps {
  className?: string;
}

const LINE_COUNT = 5;
const DEPTH_LAYERS = 3;

const LAYER_COLORS = [
  "rgba(242, 245, 255, 0.72)", // #f2f5ff primary crisp stroke
  "rgba(124, 58, 237, 0.78)", // #7c3aed violet accent
  "rgba(16, 185, 129, 0.36)", // #10b981 subtle emerald accent
] as const;

export function LineSpiralCanvas({ className }: LineSpiralCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId: number | null = null;
    let time = 0;

    // Smooth pointer tracking (normalized -1..1 from center)
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let pulse = 0;

    // DESIGN-SLOT: Tune spiral intensity, angular velocity, and pulse decay here.
    const SPIRAL_SPEED = 0.0085;
    const POINTER_EASE = 0.06;
    const PULSE_DECAY = 0.94;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5 + pointer.x * width * 0.06;
      const cy = height * 0.5 + pointer.y * height * 0.06;
      const maxRadius = Math.min(width, height) * 0.42;

      for (let layer = 0; layer < DEPTH_LAYERS; layer++) {
        const depthScale = 0.68 + layer * 0.18;
        const layerOffset = layer * 0.75;
        ctx.strokeStyle = LAYER_COLORS[layer];
        ctx.lineWidth = layer === 0 ? 1.25 : 1;

        for (let lineIdx = 0; lineIdx < LINE_COUNT; lineIdx++) {
          const baseAngle = (lineIdx / LINE_COUNT) * Math.PI * 2;
          const steps = 84;

          ctx.beginPath();
          for (let s = 0; s <= steps; s++) {
            const progress = s / steps;
            const pulseBoost = pulse * Math.sin(progress * Math.PI) * 18;
            const radius =
              (12 + progress * maxRadius * depthScale + pulseBoost) *
              (1 + 0.03 * Math.sin(t * 1.4 + layer));

            const twist =
              progress * Math.PI * (2.6 + layer * 0.45) +
              t * (layer % 2 === 0 ? 1 : -0.75) +
              layerOffset +
              pointer.x * 0.45 * progress;

            const angle = baseAngle + twist;
            const x =
              cx +
              Math.cos(angle) * radius +
              pointer.y * 10 * progress * (layer + 1) * 0.35;
            const y =
              cy +
              Math.sin(angle) * radius * 0.88 -
              pointer.x * 10 * progress * (layer + 1) * 0.35;

            if (s === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }
      }
    };

    const tick = () => {
      pointer.x += (pointer.targetX - pointer.x) * POINTER_EASE;
      pointer.y += (pointer.targetY - pointer.y) * POINTER_EASE;
      pulse *= PULSE_DECAY;
      if (pulse < 0.002) pulse = 0;

      time += SPIRAL_SPEED;
      drawFrame(time);
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.targetY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const handleClick = () => {
      if (!prefersReducedMotion) {
        pulse = 1;
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
        drawFrame(0);
      } else if (!prefersReducedMotion && rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) {
        drawFrame(0);
      }
    });
    resizeObserver.observe(canvas);

    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    canvas.addEventListener("click", handleClick);
    motionQuery.addEventListener("change", handleMotionChange);

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      resizeObserver.disconnect();
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("click", handleClick);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive geometric spiral visualization"
      className={className ?? "h-full w-full block cursor-crosshair"}
    />
  );
}

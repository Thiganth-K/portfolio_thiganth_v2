// SHADER-CARD-FALLBACK: Local fallback for @reactbits-starter/shader-card-tw when React Bits Pro registry/license is unavailable.
"use client";

import { useRef, useState, type ReactNode } from "react";

interface ShaderCardProps {
  children: ReactNode;
  className?: string;
}

export function ShaderCard({ children, className = "" }: ShaderCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden border border-white/15 bg-[#050507] ${className}`}
    >
      {/* Subtle violet/indigo shader glow layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 motion-reduce:hidden"
        style={{
          opacity: spot.active ? 0.9 : 0.45,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(124, 58, 237, 0.24), rgba(49, 53, 199, 0.14) 45%, transparent 75%)`,
        }}
      />

      {/* High-contrast dark scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1px] bg-[#050507]/85"
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}

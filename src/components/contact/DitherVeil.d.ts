import type { CSSProperties } from "react";

export interface DitherVeilProps {
  src?: string;
  pattern?: "floyd" | "atkinson" | "bayer" | "noise" | "lines";
  pixelSize?: number;
  inkColor?: string;
  paperColor?: string;
  revealRadius?: number;
  softness?: number;
  linger?: number;
  clickBurst?: boolean;
  className?: string;
  style?: CSSProperties;
}

export default function DitherVeil(props: DitherVeilProps): JSX.Element;

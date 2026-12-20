import type { CSSProperties } from "react";

export interface LiquidDragItem {
  title: string;
  image: string;
  alt?: string;
  background?: string;
  color?: string;
  imageScale?: number;
}

export interface LiquidDragProps {
  items?: LiquidDragItem[];
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  start?: number;
  activeIndex?: number;
  onIndexChange?: (index: number) => void;
  loop?: boolean;
  draggable?: boolean;
  keyboard?: boolean;
  showArrows?: boolean;
  rotateImages?: boolean;
  distortion?: number;
  dispersion?: number;
  shine?: number;
  titleSize?: number;
  imageSize?: number;
  fontFamily?: string;
  fontWeight?: number | string;
}

declare const LiquidDrag: React.ComponentType<LiquidDragProps>;
export default LiquidDrag;

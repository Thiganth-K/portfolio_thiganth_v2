import type { CSSProperties, ReactNode } from "react";

export interface BubbleMenuItem {
  label: string;
  href: string;
  ariaLabel?: string;
  rotation?: number;
  hoverStyles?: {
    bgColor?: string;
    textColor?: string;
  };
}

export interface BubbleMenuProps {
  logo?: ReactNode;
  isOpen?: boolean;
  onMenuClick?: (isOpen: boolean) => void;
  className?: string;
  style?: CSSProperties;
  menuAriaLabel?: string;
  menuBg?: string;
  menuContentColor?: string;
  useFixedPosition?: boolean;
  items?: BubbleMenuItem[];
  animationEase?: string;
  animationDuration?: number;
  staggerDelay?: number;
}

declare const BubbleMenu: React.ComponentType<BubbleMenuProps>;
export default BubbleMenu;

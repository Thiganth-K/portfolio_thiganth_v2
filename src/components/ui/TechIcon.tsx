interface TechIconProps {
  name: string;
  className?: string;
  colored?: boolean;
  size?: number;
}

const BRAND_COLORS: Record<string, string> = {
  "Next.js": "#f2f5ff",
  React: "#61dafb",
  TypeScript: "#3178c6",
  "Node.js": "#5fa04e",
  "Express.js": "#e4e4e7",
  MongoDB: "#10b981",
  MySQL: "#38bdf8",
  Python: "#fbbf24",
  Java: "#f97316",
  "REST APIs": "#38bdf8",
  "AI/Data Analysis": "#a78bfa",
  Render: "#46e3b7",
  "Full Stack": "#a78bfa",
  Git: "#f05032",
  GitHub: "#f2f5ff",
  "VS Code": "#3b82f6",
  SDLC: "#a78bfa",
  "Testing & Debugging": "#fb7185",
  "Technical Documentation": "#60a5fa",
};

export function TechIcon({
  name,
  className = "",
  colored = false,
  size = 13,
}: TechIconProps) {
  const brandColor = colored ? BRAND_COLORS[name] : undefined;
  const shared = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
    style: brandColor ? { color: brandColor } : undefined,
    className: `shrink-0 transition-colors ${
      brandColor ? "" : "text-white/70 group-hover/chip:text-[#f2f5ff]"
    } ${className}`,
  };

  switch (name) {
    case "Next.js":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.5 16V8l8.5 10.5M15.5 8v5" />
        </svg>
      );

    case "React":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case "TypeScript":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="3" y="3" width="18" height="18" rx="2.5" />
          <path d="M7.5 10.5h5M10 10.5v6.5M14.5 15.5c.6.8 1.5 1.2 2.4 1 1-.2 1.6-.9 1.5-1.8-.1-.9-.9-1.3-1.9-1.6-.9-.3-1.7-.7-1.7-1.5 0-.8.8-1.4 1.8-1.4.8 0 1.4.3 1.9.8" />
        </svg>
      );

    case "Node.js":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <polygon points="12 2.5 20 7.2 20 16.8 12 21.5 4 16.8 4 7.2" />
          <path d="M9.5 14.5V9.5l5 5V9.5" />
        </svg>
      );

    case "Express.js":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M4 15.5L9.5 8.5M4 8.5l5.5 7M13 12h7M14 8.5h6M14 15.5h6" />
        </svg>
      );

    case "MongoDB":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 3c3.5 3.6 5.2 6.8 5.2 10.2 0 3.2-2.2 5.6-5.2 7.3-3-1.7-5.2-4.1-5.2-7.3C6.8 9.8 8.5 6.6 12 3Z" />
          <line x1="12" y1="8.5" x2="12" y2="21" />
        </svg>
      );

    case "MySQL":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" />
          <path d="M5 6.5v11c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-11" />
          <path d="M5 12c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8" />
        </svg>
      );

    case "Python":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M8.5 7V5.5A2.5 2.5 0 0 1 11 3h2a2.5 2.5 0 0 1 2.5 2.5V9a2 2 0 0 1-2 2h-3a2 2 0 0 0-2 2v3.5" />
          <path d="M15.5 17v1.5A2.5 2.5 0 0 1 13 21h-2a2.5 2.5 0 0 1-2.5-2.5V15a2 2 0 0 1 2-2h3a2 2 0 0 0 2-2V7.5" />
          <circle cx="10.5" cy="5.8" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="13.5" cy="18.2" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );

    case "Java":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M6 12h9v3.5a4.5 4.5 0 0 1-9 0V12Z" />
          <path d="M15 13h2a2 2 0 0 1 0 4h-2" />
          <path d="M9 8.5c0-1.2 1-1.6 1-2.8M12.5 8.5c0-1.2 1-1.6 1-2.8" />
        </svg>
      );

    case "REST APIs":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="5.5" cy="12" r="2.2" />
          <circle cx="18.5" cy="6.5" r="2.2" />
          <circle cx="18.5" cy="17.5" r="2.2" />
          <path d="M7.6 11.1l8.8-3.7M7.6 12.9l8.8 3.7" />
        </svg>
      );

    case "AI/Data Analysis":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3Z" />
          <path d="M5 19.5h14" />
        </svg>
      );

    case "Render":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M6 19V6.5A2.5 2.5 0 0 1 8.5 4H14a4.5 4.5 0 0 1 0 9H6" />
          <circle cx="15.5" cy="16.5" r="2.5" />
        </svg>
      );

    case "Full Stack":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 3L3.5 7.5 12 12l8.5-4.5L12 3Z" />
          <path d="M3.5 12L12 16.5 20.5 12" />
          <path d="M3.5 16.5L12 21l8.5-4.5" />
        </svg>
      );

    case "Git":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="6.5" cy="6" r="2" />
          <circle cx="6.5" cy="18" r="2" />
          <circle cx="17.5" cy="9" r="2" />
          <path d="M6.5 8v8M8.5 6.5l7 2" />
        </svg>
      );

    case "GitHub":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );

    case "VS Code":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M17 3l4 2v14l-4 2-9-8.5L4.5 15 3 13.8V10.2L4.5 9 8 11.5 17 3Z" />
          <path d="M17 3v18" />
        </svg>
      );

    case "SDLC":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M21 12a9 9 0 0 1-15.5 6.3M3 12A9 9 0 0 1 18.5 5.7" />
          <path d="M17 2.5l2 3.5-3.8.8M7 21.5l-2-3.5 3.8-.8" />
        </svg>
      );

    case "Testing & Debugging":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="8" y="7" width="8" height="11" rx="4" />
          <path d="M9.5 7V5.5a2.5 2.5 0 0 1 5 0V7M4 11h4M16 11h4M4.5 15.5l3.5-1M19.5 15.5l-3.5-1" />
        </svg>
      );

    case "Technical Documentation":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z" />
          <path d="M14 3v6h6M8 13h8M8 17h5" />
        </svg>
      );

    default:
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M9 9l6 6M15 9l-6 6" />
        </svg>
      );
  }
}

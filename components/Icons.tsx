import { ReactElement, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const common = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export function IconHeart(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M12 20s-7-4.35-9.5-8.5C1 8.5 2.5 5 6 5c2 0 3 1.2 6 4 3-2.8 4-4 6-4 3.5 0 5 3.5 3.5 6.5C19 15.65 12 20 12 20Z" />
    </svg>
  );
}

export function IconShield(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function IconClock(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function IconPill(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <rect x="3.5" y="8" width="17" height="8" rx="4" transform="rotate(-45 12 12)" />
      <path d="M9 9l6 6" />
    </svg>
  );
}

export function IconHome(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6 10v9h12v-9" />
      <path d="M10 19v-5h4v5" />
    </svg>
  );
}

export function IconBrain(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M9 5.5A2.5 2.5 0 0 0 6.5 8 2.5 2.5 0 0 0 5 12a2.5 2.5 0 0 0 1.5 4A2.5 2.5 0 0 0 9 18.5V5.5Z" />
      <path d="M15 5.5A2.5 2.5 0 0 1 17.5 8 2.5 2.5 0 0 1 19 12a2.5 2.5 0 0 1-1.5 4A2.5 2.5 0 0 1 15 18.5V5.5Z" />
      <path d="M9 5.5a3 3 0 0 1 6 0M9 18.5a3 3 0 0 0 6 0" />
    </svg>
  );
}

export function IconHands(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M7 11V6.5a1.5 1.5 0 0 1 3 0V10" />
      <path d="M10 10V5.5a1.5 1.5 0 0 1 3 0V10" />
      <path d="M13 10.5V6.5a1.5 1.5 0 0 1 3 0V13c0 3.5-2.2 6-5.5 6C7 19 6 16.5 5 14.5L3.8 12a1.4 1.4 0 0 1 2.2-1.7L7 11.5" />
    </svg>
  );
}

export function IconLeaf(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M5 19c0-8 5-13 14-13 0 9-5 14-13 14-2 0-3-1-1-1Z" />
      <path d="M9 15c2-3 4-4.5 7-5.5" />
    </svg>
  );
}

export function IconChat(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M20 12a7 7 0 0 1-9.5 6.5L5 20l1.5-4.5A7 7 0 1 1 20 12Z" />
    </svg>
  );
}

export function IconUtensils(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M7 3v7a2 2 0 0 0 4 0V3M9 3v18" />
      <path d="M16 3c-1.5 1-2 3-2 5 0 1.5 1 2.5 2 2.5V21" />
    </svg>
  );
}

export function IconSparkle(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
    </svg>
  );
}

export function IconUsers(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <path d="M16 6a3 3 0 0 1 0 6M17 14a5.5 5.5 0 0 1 3.5 5" />
    </svg>
  );
}

export function IconPhone(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M5 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5L19 12l4 1.5V17a2 2 0 0 1-2 2A16 16 0 0 1 5 6a2 2 0 0 1 0-2Z" transform="translate(-1 -1)" />
    </svg>
  );
}

export function IconMail(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function IconPin(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M12 21c4.5-4.5 7-7.8 7-11a7 7 0 1 0-14 0c0 3.2 2.5 6.5 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function IconGlobe(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.5 2.5 2.5 14.5 0 17M12 3.5c-2.5 2.5-2.5 14.5 0 17" />
    </svg>
  );
}

export function IconCheck(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

export function IconBed(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M3 8v11M3 12h18v7M21 12v-1a3 3 0 0 0-3-3h-6v4" />
      <circle cx="7" cy="11" r="1.6" />
    </svg>
  );
}

export function IconBox(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" />
      <path d="M4 7l8 4 8-4M12 11v10" />
    </svg>
  );
}

export function IconTruck(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
      <circle cx="7" cy="18" r="1.8" />
      <circle cx="17.5" cy="18" r="1.8" />
    </svg>
  );
}

export function IconFlask(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M9 3h6M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3" />
      <path d="M7.5 14h9" />
    </svg>
  );
}

export function IconTag(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M3 12V4h8l9 9-8 8-9-9Z" />
      <circle cx="7.5" cy="7.5" r="1.4" />
    </svg>
  );
}

export function IconClipboard(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <rect x="5" y="5" width="14" height="16" rx="2" />
      <path d="M9 5V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1M9 11h6M9 15h4" />
      <path d="M8 5h8" />
    </svg>
  );
}

export function IconTemperature(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <path d="M10 13.5V5a2 2 0 0 1 4 0v8.5a4 4 0 1 1-4 0Z" />
      <circle cx="12" cy="17" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconRoute(p: IconProps) {
  return (
    <svg {...common} {...p}>
      <circle cx="6" cy="6" r="2.2" />
      <circle cx="18" cy="18" r="2.2" />
      <path d="M8 6h6a3 3 0 0 1 0 6h-4a3 3 0 0 0 0 6h4" />
    </svg>
  );
}

// Service-slug → icon map for the JRS "What We Do" showcase.
export const serviceIcons: Record<string, (p: IconProps) => ReactElement> = {
  "comparator-sourcing": IconPill,
  "clinical-trial-ancillary-supply": IconBox,
  "clinical-trial-labeling": IconTag,
  "secondary-packaging": IconBox,
  "storage-distribution": IconTruck,
  "clinical-supply-strategy-consultation": IconRoute,
  "clinical-project-management": IconClipboard,
  "placebo-manufacturing": IconFlask,
};

import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base} width="18" height="18" {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base} width="18" height="18" {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function ArrowDown(props: IconProps) {
  return (
    <svg {...base} width="18" height="18" {...props}>
      <path d="M12 4v15" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base} width="18" height="18" {...props}>
      <path d="m4.5 12.5 4.5 4.5L19.5 6.5" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base} width="18" height="18" {...props}>
      <path d="M5 3.5h3.2l1.6 4-2 1.4a12.5 12.5 0 0 0 6.3 6.3l1.4-2 4 1.6V18a2.5 2.5 0 0 1-2.7 2.5A16 16 0 0 1 3.5 6.2 2.5 2.5 0 0 1 5 3.5Z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base} width="18" height="18" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base} width="18" height="18" {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...base} width="18" height="18" {...props}>
      <path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base} width="22" height="22" {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base} width="22" height="22" {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden focusable="false" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6.5 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-4V9Z" />
    </svg>
  );
}

export function XSocialIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden focusable="false" {...props}>
      <path d="M17.53 3h3.02l-6.6 7.54L21.7 21h-6.08l-4.76-6.22L5.4 21H2.37l7.06-8.07L2.6 3h6.24l4.3 5.68L17.53 3Zm-1.06 16.2h1.67L7.7 4.7H5.9l10.57 14.5Z" />
    </svg>
  );
}

/* ---------- Service icons (line style, 28px) ---------- */

export function CompassIcon(props: IconProps) {
  return (
    <svg {...base} width="28" height="28" strokeWidth={1.4} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1 5.1-2.1Z" />
    </svg>
  );
}

export function CircuitIcon(props: IconProps) {
  return (
    <svg {...base} width="28" height="28" strokeWidth={1.4} {...props}>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path d="M10.5 10.5h3v3h-3z" />
      <path d="M12 7V3.5M12 20.5V17M7 12H3.5M20.5 12H17M9 7V4.5M15 7V4.5M9 19.5V17M15 19.5V17M7 9H4.5M7 15H4.5M19.5 9H17M19.5 15H17" />
    </svg>
  );
}

export function ChartIcon(props: IconProps) {
  return (
    <svg {...base} width="28" height="28" strokeWidth={1.4} {...props}>
      <path d="M3.5 20.5h17" />
      <path d="M6.5 17V11" />
      <path d="M11.5 17V6.5" />
      <path d="M16.5 17v-7" />
      <path d="M21 6.5 16.5 4 12 8 6.5 5.5" />
    </svg>
  );
}

export function FlowIcon(props: IconProps) {
  return (
    <svg {...base} width="28" height="28" strokeWidth={1.4} {...props}>
      <rect x="3.5" y="4" width="6.5" height="5" rx="1" />
      <rect x="14" y="4" width="6.5" height="5" rx="1" />
      <rect x="8.8" y="15" width="6.5" height="5" rx="1" />
      <path d="M6.75 9v3.2h10.5V9M12 12.2V15" />
    </svg>
  );
}

export function PeopleIcon(props: IconProps) {
  return (
    <svg {...base} width="28" height="28" strokeWidth={1.4} {...props}>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19.5c.4-3.2 2.6-5 5.5-5s5.1 1.8 5.5 5" />
      <path d="M16 5.8a3 3 0 0 1 0 5.5" />
      <path d="M17.6 14.8c1.7.6 2.7 2.2 2.9 4.4" />
    </svg>
  );
}

export function BriefcaseIcon(props: IconProps) {
  return (
    <svg {...base} width="28" height="28" strokeWidth={1.4} {...props}>
      <rect x="3" y="7.5" width="18" height="12" rx="1.5" />
      <path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5" />
      <path d="M3 12.5h18M11 12.5v2h2v-2" />
    </svg>
  );
}

export const serviceIcons = {
  compass: CompassIcon,
  circuit: CircuitIcon,
  chart: ChartIcon,
  flow: FlowIcon,
  people: PeopleIcon,
  briefcase: BriefcaseIcon,
} as const;

export function SpinnerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" width="18" height="18" aria-hidden focusable="false" className="animate-spin" {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

import Link from "next/link";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} width="36" height="36" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="34" height="34" rx="3" fill="currentColor" />
      <path d="M11 26V10.5l14 15V10.5" fill="none" stroke="#C86B3F" strokeWidth="2.4" strokeLinecap="square" strokeLinejoin="miter" />
      <circle cx="25" cy="10.5" r="1.9" fill="#F7F4EE" />
    </svg>
  );
}

export function Logo({
  variant = "dark",
  withWordmark = true,
  className = "",
}: {
  variant?: "dark" | "light";
  withWordmark?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="Northline Advisory — home"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <LogoMark
        className={`h-9 w-9 shrink-0 transition-transform duration-500 group-hover:rotate-[-4deg] ${
          variant === "light" ? "text-paper" : "text-ink-900"
        }`}
      />
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`display text-[1.55rem] leading-none tracking-[-0.01em] ${
              variant === "light" ? "text-paper" : "text-ink-900"
            }`}
          >
            Northline
          </span>
          <span
            className={`mt-1 text-[0.5625rem] font-semibold uppercase tracking-[0.32em] ${
              variant === "light" ? "text-paper/60" : "text-muted"
            }`}
          >
            Advisory
          </span>
        </span>
      )}
    </Link>
  );
}

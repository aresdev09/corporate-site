import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  action,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  action?: ReactNode;
  className?: string;
}) {
  const centered = align === "center";
  return (
    <Reveal
      className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <div className={centered ? "flex justify-center" : ""}>
        <p className={`eyebrow ${centered ? "eyebrow-plain" : ""}`}>{eyebrow}</p>
      </div>
      <h2
        className={`display mt-5 text-[clamp(2.1rem,4.4vw,3.4rem)] ${
          dark ? "text-paper" : "text-ink-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[1.0625rem] leading-[1.7] ${
            dark ? "text-paper/70" : "text-muted"
          } ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {description}
        </p>
      )}
      {action && <div className="mt-8">{action}</div>}
    </Reveal>
  );
}

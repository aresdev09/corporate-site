import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  breadcrumb,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  breadcrumb?: { label: string; href?: string }[];
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink-900 text-paper">
      <div className="bg-grid-dark absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div
        className="glow-copper absolute -top-40 right-[-10%] -z-10 h-[34rem] w-[34rem] opacity-60"
        aria-hidden="true"
      />
      <div className="wrap relative pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-paper/55">
              {breadcrumb.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? (
                    <Link href={crumb.href} className="transition-colors hover:text-paper">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-paper/80">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="hero-rise max-w-4xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display mt-6 text-[clamp(2.6rem,6.2vw,4.75rem)] leading-[1.02] text-paper">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-[1.0625rem] leading-[1.75] text-paper/70 sm:text-lg">
              {description}
            </p>
          )}
        </div>
        {children && <div className="hero-rise mt-10" style={{ "--reveal-delay": "140ms" } as CSSProperties}>{children}</div>}
      </div>
    </section>
  );
}

export function CtaBand({
  eyebrow,
  title,
  body,
  primary = { label: "Get in touch", href: "/contact" },
  secondary,
  tone = "dark",
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  tone?: "dark" | "copper";
}) {
  const dark = tone === "dark";
  return (
    <section className={`on-dark relative isolate overflow-hidden ${dark ? "bg-ink-900" : "bg-copper-700"} text-paper`}>
      <div className="bg-grid-dark absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div className="glow-copper absolute -bottom-48 left-[-8%] -z-10 h-[30rem] w-[30rem] opacity-50" aria-hidden="true" />
      <div className="wrap relative py-20 sm:py-24">
        <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="display mt-5 max-w-2xl text-[clamp(2.2rem,4.6vw,3.6rem)] text-paper">{title}</h2>
            {body && <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.75] text-paper/70">{body}</p>}
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end lg:pb-1">
            <Link href={primary.href} className="btn btn-primary">
              {primary.label}
              <ArrowRight />
            </Link>
            {secondary && (
              <Link href={secondary.href} className="btn btn-secondary">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

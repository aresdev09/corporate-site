"use client";

import { useMemo, useState } from "react";
import { CaseCard } from "@/components/cards";
import { Reveal } from "@/components/reveal";
import type { CaseStudy } from "@/lib/cases";

export function CaseStudiesGrid({ studies }: { studies: CaseStudy[] }) {
  const industries = useMemo(() => ["All", ...Array.from(new Set(studies.map((s) => s.industry)))], [studies]);
  const [active, setActive] = useState("All");
  const visible = active === "All" ? studies : studies.filter((s) => s.industry === active);

  return (
    <section className="section bg-paper" aria-labelledby="case-grid-heading">
      <div className="wrap">
        <div className="flex flex-col gap-6 border-b border-ink-900/[0.08] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">Selected engagements</p>
            <h2 id="case-grid-heading" className="display mt-5 text-[clamp(2rem,3.8vw,3rem)] text-ink-900">
              Recent work by industry
            </h2>
          </div>
          <div role="group" aria-label="Filter case studies by industry" className="flex flex-wrap gap-2">
            {industries.map((industry) => {
              const pressed = active === industry;
              return (
                <button
                  key={industry}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setActive(industry)}
                  className={`rounded-full border px-4 py-2 text-[0.8125rem] font-medium transition-colors ${
                    pressed
                      ? "border-ink-900 bg-ink-900 text-paper"
                      : "border-ink-900/15 bg-transparent text-ink-900/70 hover:border-ink-900/40 hover:text-ink-900"
                  }`}
                >
                  {industry}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-sm text-muted" aria-live="polite">
          Showing {visible.length} of {studies.length} case studies
          {active !== "All" ? ` in ${active}` : ""}.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((study, i) => (
            <Reveal key={study.slug} delay={(i % 3) * 90} className="h-full">
              <CaseCard study={study} priority={i < 3} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

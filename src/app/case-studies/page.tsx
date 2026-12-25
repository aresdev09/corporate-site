import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/page-hero";
import { CaseStudiesGrid } from "@/components/case-studies-grid";
import { caseStudies } from "@/lib/cases";

export const metadata: Metadata = {
  title: "Case studies — Measured outcomes for mid-market clients",
  description:
    "Six recent Northline Advisory engagements across manufacturing, logistics, healthcare, retail, financial services and energy — with the challenge, our approach and the measured outcome.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title={
          <>
            The work, the numbers and <em className="italic text-copper-300">what changed.</em>
          </>
        }
        description="We measure every engagement against the metrics agreed before we start, and track them for a year after we leave. Here is a selection of recent work — with the challenges stated plainly and the outcomes open to scrutiny."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Case Studies" }]}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-paper/65">
          <span><strong className="font-semibold text-paper">240+</strong> engagements delivered</span>
          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
          <span><strong className="font-semibold text-paper">94%</strong> of clients return</span>
          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
          <span><strong className="font-semibold text-paper">€1.2B</strong> measured client value</span>
        </div>
      </PageHero>

      <CaseStudiesGrid studies={caseStudies} />

      <CtaBand
        eyebrow="Your turn"
        title={
          <>
            Every one of these started with <em className="italic text-copper-300">a difficult question.</em>
          </>
        }
        body="If your business is facing something similar — or something entirely different — we would be glad to hear about it. A partner will give you an honest view within one business day."
        primary={{ label: "Start a conversation", href: "/contact" }}
        secondary={{ label: "Explore our services", href: "/services" }}
      />
    </>
  );
}

import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ArrowRight, CheckIcon, MailIcon } from "@/components/icons";
import { roles, benefits, hiringSteps } from "@/lib/careers";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers — Do the best work of your career, with people you respect",
  description:
    "Open roles at Northline Advisory across strategy, data, operations and transactions in London, Amsterdam and New York. Small teams, senior craft, real outcomes.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Do the best work of your career, <em className="italic text-copper-300">with people you respect.</em>
          </>
        }
        description="Northline is a firm of experienced practitioners. We stay small on purpose, work on problems that matter, and give our people the room — and the responsibility — to make a real difference."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      >
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-paper/65">
          <span><strong className="font-semibold text-paper">4</strong> open roles</span>
          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
          <span>London · Amsterdam · New York</span>
          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
          <span>Hybrid, four-day office pattern</span>
        </div>
      </PageHero>

      {/* Why Northline */}
      <section className="section bg-paper" aria-labelledby="why-heading">
        <div className="wrap">
          <SectionHeading
            eyebrow="Why Northline"
            title={<span id="why-heading">A different kind of consultancy, on purpose</span>}
            description="We designed the firm we would want to work for. That means fewer clients, smaller teams, and a career that grows as fast as you are willing to."
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-ink-900/[0.08] bg-ink-900/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, i) => (
              <Reveal key={benefit.title} delay={i * 90} className="bg-white p-7 sm:p-8">
                <span className="display text-[2rem] leading-none text-copper-600">0{i + 1}</span>
                <h3 className="display mt-5 text-[1.6rem] leading-[1.12] text-ink-900">{benefit.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-[1.7] text-muted">{benefit.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="section border-y border-ink-900/[0.08] bg-paper-2/50" aria-labelledby="roles-heading">
        <div className="wrap grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <div className="lg:sticky lg:top-36">
              <Reveal>
                <p className="eyebrow">Open roles</p>
                <h2 id="roles-heading" className="display mt-5 text-[clamp(2.1rem,4vw,3.1rem)] text-ink-900">
                  Current openings
                </h2>
                <p className="mt-5 max-w-sm text-[1.0625rem] leading-[1.75] text-muted">
                  We interview continuously and make decisions within 48 hours of the final conversation. If you do
                  not see your role, write to us anyway — we always make room for exceptional people.
                </p>
                <a href={`mailto:${company.careersEmail}`} className="link-arrow mt-6">
                  <MailIcon width={16} height={16} />
                  {company.careersEmail}
                </a>
              </Reveal>
            </div>
          </div>

          <div className="grid gap-4">
            {roles.map((role, i) => (
              <Reveal key={role.title} delay={i * 70}>
                <details className="group card overflow-hidden open:border-copper-500/40 open:shadow-[var(--shadow-card)]">
                  <summary className="flex cursor-pointer list-none flex-col gap-3 p-6 marker:content-none sm:flex-row sm:items-center sm:justify-between sm:p-7 [&::-webkit-details-marker]:hidden">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-copper-700">
                        <span>{role.team}</span>
                        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-copper-500/50" />
                        <span className="text-muted">{role.location}</span>
                        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-muted/40" />
                        <span className="text-muted">{role.type}</span>
                      </div>
                      <h3 className="display mt-2 text-[1.65rem] leading-[1.15] text-ink-900">{role.title}</h3>
                    </div>
                    <span className="flex shrink-0 items-center gap-2 text-sm font-semibold text-copper-700">
                      <span className="group-open:hidden">View role</span>
                      <span className="hidden group-open:inline">Hide details</span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-900/15 transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </span>
                  </summary>
                  <div className="border-t border-ink-900/[0.08] px-6 pb-7 pt-6 sm:px-7">
                    <p className="max-w-2xl text-[0.9875rem] leading-[1.75] text-muted">{role.description}</p>
                    <h4 className="mt-6 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-ink-900">
                      What we are looking for
                    </h4>
                    <ul className="mt-3 grid gap-2.5">
                      {role.requirements.map((req) => (
                        <li key={req} className="flex items-start gap-3 text-[0.9375rem] leading-[1.6] text-ink-900/85">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-copper-100 text-copper-700">
                            <CheckIcon width={12} height={12} />
                          </span>
                          {req}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <a
                        href={`mailto:${company.careersEmail}?subject=Application: ${encodeURIComponent(role.title)} (${role.location})`}
                        className="btn btn-primary"
                      >
                        Apply for this role
                        <ArrowRight />
                      </a>
                      <span className="text-xs text-muted">Send a CV and a short note — no cover letter required.</span>
                    </div>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring process */}
      <section className="section bg-paper" aria-labelledby="process-heading">
        <div className="wrap">
          <SectionHeading
            eyebrow="Our hiring process"
            title={<span id="process-heading">Four conversations, two weeks, one decision</span>}
            description="We do not run assessment centres or ask brain teasers. You will meet the people you would work with and discuss real client problems."
            align="center"
          />
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((step, i) => (
              <Reveal key={step.step} delay={i * 90}>
                <li className="relative border-t-2 border-ink-900/10 pt-6">
                  <span className="absolute -top-[2px] left-0 h-[2px] w-10 bg-copper-500" aria-hidden="true" />
                  <span className="display text-[1.9rem] leading-none text-copper-600">{step.step}</span>
                  <h3 className="display mt-1 text-[1.5rem] leading-none text-ink-900">{step.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-[1.7] text-muted">{step.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={120} className="mt-12 text-center">
            <p className="text-sm text-muted">
              Questions about a role? Email our people team at{" "}
              <a href={`mailto:${company.careersEmail}`} className="font-medium text-copper-700 underline decoration-copper-300 underline-offset-4 hover:decoration-copper-600">
                {company.careersEmail}
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Don't see the right role?"
        title={
          <>
            We always make room for <em className="italic text-copper-300">exceptional people.</em>
          </>
        }
        body="Send us a short note about what you are great at and what you want to do next. If there is a fit, a partner will reply personally."
        primary={{ label: "Email our people team", href: `mailto:${company.careersEmail}` }}
        secondary={{ label: "Meet the team", href: "/team" }}
      />
    </>
  );
}

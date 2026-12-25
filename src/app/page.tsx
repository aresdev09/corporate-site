import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { HomeHero, StatsStrip, LogoBar, FeaturedCase, TestimonialBlock } from "@/components/home";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ServiceCard, ArticleCard } from "@/components/cards";
import { CtaBand } from "@/components/page-hero";
import { ArrowRight, CheckIcon } from "@/components/icons";
import { services, approachSteps } from "@/lib/services";
import { articles } from "@/lib/insights";
import { ctaCopy } from "@/lib/site";

export const metadata: Metadata = {
  title: "Northline Advisory — Clarity for the decisions that move your business",
  description:
    "Northline Advisory is an independent strategy, operations and digital consultancy for mid-market companies. Senior teams, measurable outcomes, and advice built to be handed over.",
  alternates: { canonical: "/" },
};

const featuredServices = services.filter((s) => s.featured);

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StatsStrip />
      <LogoBar />

      {/* Services preview */}
      <section className="section bg-paper" aria-labelledby="services-heading">
        <div className="wrap">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="What we do"
              title={
                <span id="services-heading">
                  Six practices. One question: <em className="italic text-copper-600">what will move the needle?</em>
                </span>
              }
              description="We work where strategy, operations and technology meet. Every engagement is led by a partner and staffed with people who have run the function they are advising on."
            />
            <Reveal delay={120} className="shrink-0 lg:pb-2">
              <Link href="/services" className="btn btn-secondary">
                View all services
                <ArrowRight />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {featuredServices.map((service, i) => (
              <Reveal key={service.slug} delay={i * 90} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            ))}
            <Reveal delay={270} className="h-full">
              <Link
                href="/services"
                className="on-dark group flex h-full flex-col justify-between rounded-[3px] bg-ink-900 p-7 text-paper transition-colors duration-300 hover:bg-ink-800 sm:p-8"
              >
                <div>
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-copper-300">
                    The full picture
                  </p>
                  <h3 className="display mt-5 text-[1.75rem] leading-[1.12]">
                    Data, organisation and transactions — plus how we work.
                  </h3>
                  <p className="mt-4 text-[0.95rem] leading-[1.7] text-paper/65">
                    Explore all six practices, our engagement models and what you get at the end of a project.
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-copper-300 transition-transform duration-300 group-hover:translate-x-1">
                  View all services <ArrowRight width={16} height={16} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <FeaturedCase />

      {/* Approach preview */}
      <section className="on-dark relative isolate overflow-hidden bg-ink-900 text-paper" aria-labelledby="approach-heading">
        <div className="bg-grid-dark absolute inset-0 -z-10 opacity-50" aria-hidden="true" />
        <div className="wrap section grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">How we work</p>
            <h2 id="approach-heading" className="display mt-5 text-[clamp(2.1rem,4.2vw,3.3rem)] text-paper">
              Senior people, on the work — <em className="italic text-copper-300">not just the pitch.</em>
            </h2>
            <p className="mt-5 max-w-lg text-[1.0625rem] leading-[1.75] text-paper/65">
              We keep teams small, stay longer than is comfortable and leave when the result can look after itself.
              It is a simple model that has served us — and our clients — for sixteen years.
            </p>

            <div className="relative mt-9 overflow-hidden rounded-sm">
              <div className="relative aspect-[16/10]">
                <Image
                  src="/images/about/workshop.jpg"
                  alt="Northline consultants and client team working through a whiteboard session"
                  fill
                  sizes="(min-width: 1024px) 44vw, 92vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent" aria-hidden="true" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <ol className="grid gap-px overflow-hidden rounded-sm bg-white/10 sm:grid-cols-2">
              {approachSteps.map((step) => (
                <li key={step.step} className="bg-ink-900 p-7 sm:p-8">
                  <span className="display text-[2rem] leading-none text-copper-400">{step.step}</span>
                  <h3 className="display mt-4 text-[1.6rem] leading-none text-paper">{step.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-[1.7] text-paper/60">{step.body}</p>
                </li>
              ))}
            </ol>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Partner-led from first meeting to final review",
                "Fixed-price proposals, agreed before work starts",
                "Capability handed over as standard",
                "Benefit tracking for 12 months after we leave",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-snug text-paper/75">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-copper-500/20 text-copper-300">
                    <CheckIcon width={12} height={12} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <TestimonialBlock />

      {/* Insights preview */}
      <section className="section border-t border-ink-900/[0.08] bg-paper-2/50" aria-labelledby="insights-heading">
        <div className="wrap">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Insights"
              title={<span id="insights-heading">Ideas from the people doing the work</span>}
              description="Short, practical thinking on the questions our clients bring us — written by partners, not a content team."
            />
            <Reveal delay={120} className="shrink-0 lg:pb-2">
              <Link href="/insights" className="btn btn-secondary">
                All insights
                <ArrowRight />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 3).map((article, i) => (
              <Reveal key={article.slug} delay={i * 100} className="h-full">
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={ctaCopy.eyebrow}
        title={
          <>
            Have a decision in front of you that <em className="italic text-copper-300">matters?</em>
          </>
        }
        body={ctaCopy.body}
        primary={{ label: "Get in touch", href: "/contact" }}
        secondary={{ label: "See our services", href: "/services" }}
      />
    </>
  );
}

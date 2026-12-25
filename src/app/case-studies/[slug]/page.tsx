import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CaseCard } from "@/components/cards";
import { ArrowUpRight } from "@/components/icons";
import { caseStudies, caseBySlug } from "@/lib/cases";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseBySlug[slug];
  if (!study) return {};
  return {
    title: `${study.client} — ${study.title}`,
    description: study.summary,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: {
      title: `${study.client}: ${study.title} | Northline Advisory`,
      description: study.summary,
      url: `/case-studies/${study.slug}`,
      images: [{ url: study.image, width: 1400, height: 900, alt: study.imageAlt }],
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseBySlug[slug];
  if (!study) notFound();

  const related = caseStudies.filter((c) => c.slug !== study.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`${study.industry} · ${study.client}`}
        title={study.title}
        description={study.summary}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
          { label: study.client },
        ]}
      />

      {/* Hero image + key metrics */}
      <section className="bg-paper pt-10 sm:pt-12" aria-label="Engagement overview">
        <div className="wrap">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-ink-800 shadow-[var(--shadow-card)] sm:aspect-[21/9]">
              <Image
                src={study.image}
                alt={study.imageAlt}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 94vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <dl className="mt-8 grid gap-6 border-y border-ink-900/10 py-7 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-muted/70">Client</dt>
                <dd className="mt-2 text-[0.95rem] leading-snug font-medium text-ink-900">{study.client}</dd>
                <dd className="mt-1 text-[0.8125rem] leading-snug text-muted">{study.clientProfile}</dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-muted/70">Duration</dt>
                <dd className="mt-2 text-[0.95rem] font-medium text-ink-900">{study.duration}</dd>
                <dd className="mt-1 text-[0.8125rem] text-muted">{study.geography}</dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-muted/70">Northline practices</dt>
                <dd className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-[0.95rem] font-medium text-ink-900">
                  {study.services.map((s, idx) => (
                    <span key={s}>
                      {s}
                      {idx < study.services.length - 1 ? <span className="text-muted"> ·</span> : null}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-muted/70">Headline result</dt>
                <dd className="display mt-1 text-[2rem] leading-none text-copper-600">{study.metrics[0].value}</dd>
                <dd className="mt-1 text-[0.8125rem] text-muted">{study.metrics[0].label}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Challenge */}
      <section className="section bg-paper" aria-labelledby="challenge-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[0.34fr_1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">01 — The challenge</p>
            <h2 id="challenge-heading" className="display mt-5 text-[clamp(2rem,3.8vw,3rem)] text-ink-900">
              Where they started
            </h2>
          </Reveal>
          <div className="max-w-3xl">
            {study.challenge.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className={`text-[1.0625rem] leading-[1.8] text-ink-900/80 sm:text-[1.125rem] ${i > 0 ? "mt-5" : ""}`}>
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section border-y border-ink-900/[0.08] bg-paper-2/50" aria-labelledby="approach-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[0.34fr_1fr] lg:gap-20">
          <div>
            <div className="lg:sticky lg:top-36">
              <Reveal>
                <p className="eyebrow">02 — Our approach</p>
                <h2 id="approach-heading" className="display mt-5 text-[clamp(2rem,3.8vw,3rem)] text-ink-900">
                  What we did
                </h2>
                <p className="mt-5 max-w-xs text-[0.95rem] leading-[1.7] text-muted">
                  A small Northline team worked on site alongside {study.client}&apos;s people, with a partner leading
                  every workstream.
                </p>
              </Reveal>
            </div>
          </div>
          <ol className="grid gap-5">
            {study.approach.map((step, i) => (
              <Reveal key={step.title} delay={i * 80}>
                <li className="card p-7 sm:p-8">
                  <div className="flex items-baseline gap-4">
                    <span className="display text-[2rem] leading-none text-copper-600">0{i + 1}</span>
                    <h3 className="display text-[1.65rem] leading-[1.15] text-ink-900">{step.title}</h3>
                  </div>
                  <p className="mt-3 text-[0.9875rem] leading-[1.75] text-muted sm:pl-[3.4rem]">{step.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Outcome */}
      <section className="section bg-paper" aria-labelledby="outcome-heading">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[0.34fr_1fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow">03 — The outcome</p>
              <h2 id="outcome-heading" className="display mt-5 text-[clamp(2rem,3.8vw,3rem)] text-ink-900">
                What changed
              </h2>
            </Reveal>
            <div>
              {study.outcome.map((p, i) => (
                <Reveal key={i} delay={i * 80}>
                  <p className="max-w-3xl text-[1.0625rem] leading-[1.8] text-ink-900/80 sm:text-[1.125rem]">{p}</p>
                </Reveal>
              ))}

              <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-ink-900/[0.08] bg-ink-900/[0.08] sm:grid-cols-3">
                {study.metrics.map((metric, i) => (
                  <Reveal key={metric.label} delay={i * 90} className="bg-white p-6 sm:p-7">
                    <p className="display text-[clamp(2.2rem,4vw,2.9rem)] leading-none text-copper-600">{metric.value}</p>
                    <p className="mt-2.5 text-sm leading-snug text-muted">{metric.label}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* Client quote */}
          <Reveal delay={120}>
            <figure className="on-dark relative isolate mt-16 overflow-hidden rounded-sm bg-ink-900 px-7 py-10 text-paper sm:px-12 sm:py-14">
              <div className="bg-grid-dark absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
              <div className="glow-copper absolute -right-24 -top-24 -z-10 h-[24rem] w-[24rem] opacity-40" aria-hidden="true" />
              <span aria-hidden="true" className="display absolute right-8 top-2 text-[8rem] leading-none text-copper-400/20">
                &rdquo;
              </span>
              <blockquote className="relative max-w-4xl">
                <p className="display text-[clamp(1.7rem,3.2vw,2.6rem)] leading-[1.3] text-paper">
                  &ldquo;{study.quote.text}&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 text-sm">
                <span className="h-px w-8 bg-copper-400" aria-hidden="true" />
                <span className="font-semibold text-paper">{study.quote.name}</span>
                <span className="text-paper/50">{study.quote.role}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Related */}
      <section className="section border-t border-ink-900/[0.08] bg-paper-2/50" aria-labelledby="more-cases-heading">
        <div className="wrap">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">More work</p>
              <h2 id="more-cases-heading" className="display mt-5 text-[clamp(2rem,3.8vw,3rem)] text-ink-900">
                Other case studies
              </h2>
            </div>
            <Link href="/case-studies" className="link-arrow shrink-0 sm:pb-2">
              View all case studies <ArrowUpRight width={16} height={16} />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((c, i) => (
              <Reveal key={c.slug} delay={i * 90} className="h-full">
                <CaseCard study={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Discuss a similar challenge"
        title={
          <>
            Facing something like this? <em className="italic text-copper-300">Let&apos;s talk.</em>
          </>
        }
        body={`Share your situation and a partner who has worked on challenges like ${study.client}'s will reply within one business day.`}
        primary={{ label: "Start a conversation", href: "/contact" }}
        secondary={{ label: "Explore our services", href: "/services" }}
      />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ArticleCard } from "@/components/cards";
import { ArrowRight } from "@/components/icons";
import { articles } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights — Practical thinking for mid-market leaders",
  description:
    "Short, practical articles on strategy, operations, technology and transactions from the partners of Northline Advisory.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  const [featured, ...rest] = articles;

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={
          <>
            Ideas from the people <em className="italic text-copper-300">doing the work.</em>
          </>
        }
        description="Short, practical notes on the questions our clients bring us. Written by partners, grounded in live engagements, and free of jargon. Read one in the time it takes to drink a coffee."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Insights" }]}
      />

      <section className="section bg-paper" aria-labelledby="latest-heading">
        <div className="wrap">
          <h2 id="latest-heading" className="sr-only">
            Latest insights
          </h2>

          {/* Featured article */}
          <Reveal>
            <article className="card group relative grid overflow-hidden lg:grid-cols-[1.1fr_1fr]">
              <div className="relative aspect-[16/10] overflow-hidden bg-ink-800 lg:aspect-auto lg:min-h-[26rem]">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
                <span className="absolute left-5 top-5 rounded-sm bg-paper/95 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-900">
                  Editor&apos;s pick
                </span>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                  <span className="font-semibold uppercase tracking-[0.14em] text-copper-700">{featured.category}</span>
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-muted/40" />
                  <time dateTime={featured.date}>{featured.dateLabel}</time>
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-muted/40" />
                  <span>{featured.readTime}</span>
                </div>
                <h3 className="display mt-4 text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.08] text-ink-900">
                  {featured.title}
                </h3>
                <p className="mt-5 text-[1.0625rem] leading-[1.75] text-muted">{featured.excerpt}</p>
                <p className="mt-6 text-sm text-muted">
                  <span className="font-semibold text-ink-900">{featured.author}</span> · {featured.authorRole}
                </p>
                <div className="mt-7">
                  <span className="btn btn-secondary">
                    Read the article
                    <ArrowRight />
                  </span>
                </div>
              </div>
              <Link
                href={`/insights/${featured.slug}`}
                className="absolute inset-0 focus-visible:outline-offset-4"
                aria-label={`Read the article: ${featured.title}`}
              />
            </article>
          </Reveal>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((article, i) => (
              <Reveal key={article.slug} delay={i * 100} className="h-full">
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="on-dark relative isolate overflow-hidden bg-ink-900 text-paper" aria-labelledby="brief-heading">
        <div className="bg-grid-dark absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
        <div className="wrap flex flex-col gap-7 py-14 lg:flex-row lg:items-center lg:justify-between">
          <Reveal>
            <p className="eyebrow">The Northline Brief</p>
            <h2 id="brief-heading" className="display mt-4 text-[clamp(1.9rem,3.4vw,2.6rem)] text-paper">
              One useful idea, once a month.
            </h2>
            <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-paper/60">
              Get our latest thinking before it appears on the site — and nothing else. Demo only: no email will be
              sent. Subscribe from the footer form below.
            </p>
          </Reveal>
          <Reveal delay={100} className="shrink-0">
            <a href="#newsletter-email" className="btn btn-primary">
              Subscribe to the Brief
              <ArrowRight />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

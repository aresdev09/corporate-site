import Image from "next/image";
import Link from "next/link";
import { stats, clientLogos, testimonial } from "@/lib/site";
import { caseStudies } from "@/lib/cases";
import { ArrowRight, ArrowDown, ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/reveal";

/* ---------------------------------- Hero ---------------------------------- */

const heroAvatars = [
  { src: "/images/team/eleanor-hart.jpg", alt: "Eleanor Hart, Managing Partner" },
  { src: "/images/team/marcus-okafor.jpg", alt: "Marcus Okafor, Partner" },
  { src: "/images/team/priya-raman.jpg", alt: "Priya Raman, Partner" },
];

export function HomeHero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink-900 text-paper">
      <div className="bg-grid-dark absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div className="glow-copper absolute -right-40 -top-56 -z-10 h-[42rem] w-[42rem] opacity-60" aria-hidden="true" />
      <div
        className="absolute -left-40 bottom-[-12rem] -z-10 h-[30rem] w-[30rem] rounded-full bg-ink-700/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="wrap grid items-center gap-14 pb-16 pt-14 sm:pt-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 lg:pb-24 lg:pt-16">
        {/* Copy */}
        <div>
          <p className="eyebrow hero-rise" style={{ ["--reveal-delay" as string]: "0ms" }}>
            Strategy · Operations · Digital
          </p>
          <h1
            className="display hero-rise mt-6 text-[clamp(2.85rem,6.6vw,5.25rem)] leading-[0.98] text-paper"
            style={{ ["--reveal-delay" as string]: "90ms" }}
          >
            Clarity for the <em className="italic text-copper-300">decisions</em> that move your business.
          </h1>
          <p
            className="hero-rise mt-7 max-w-xl text-[1.0625rem] leading-[1.75] text-paper/70 sm:text-lg"
            style={{ ["--reveal-delay" as string]: "180ms" }}
          >
            Northline Advisory is an independent consultancy for mid-market leaders. We bring senior people, hard
            evidence and a bias for action to the questions that shape your next five years.
          </p>
          <div
            className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ ["--reveal-delay" as string]: "260ms" }}
          >
            <Link href="/contact" className="btn btn-primary">
              Book a discovery call
              <ArrowRight />
            </Link>
            <Link href="/services" className="btn btn-secondary">
              Explore our services
              <ArrowDown width={16} height={16} />
            </Link>
          </div>

          <div
            className="hero-rise mt-10 flex flex-wrap items-center gap-x-5 gap-y-4"
            style={{ ["--reveal-delay" as string]: "340ms" }}
          >
            <div className="flex -space-x-2.5" aria-hidden="true">
              {heroAvatars.map((a) => (
                <span key={a.src} className="relative block h-10 w-10 overflow-hidden rounded-full ring-2 ring-ink-900">
                  <Image src={a.src} alt="" fill sizes="40px" className="object-cover object-top" />
                </span>
              ))}
            </div>
            <p className="text-sm leading-snug text-paper/60">
              <span className="font-medium text-paper/90">240+ engagements</span> across 14 countries
              <span className="mx-2 text-paper/25">·</span>
              <span className="font-medium text-paper/90">94%</span> of clients return
            </p>
          </div>
        </div>

        {/* Visual */}
        <div className="hero-fade relative mx-auto w-full max-w-[30rem] lg:max-w-none" style={{ ["--reveal-delay" as string]: "220ms" }}>
          <div
            className="absolute -right-4 -top-4 hidden h-[92%] w-[86%] border border-copper-400/40 sm:block"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink-800 shadow-[0_40px_80px_-32px_rgba(0,0,0,0.7)] lg:aspect-[4/4.35]">
            <Image
              src="/images/hero/hero-meeting.jpg"
              alt="Two Northline consultants in discussion with a client across a meeting table"
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1024px) 44vw, 92vw"
              className="object-cover object-[50%_35%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/75 via-ink-950/5 to-transparent" aria-hidden="true" />
            <span className="absolute left-5 top-5 rounded-sm bg-ink-950/60 px-3 py-1.5 text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-paper/90 backdrop-blur-sm">
              Working session · London
            </span>
            <p className="display absolute bottom-5 right-6 hidden max-w-[13rem] text-right text-[1.35rem] leading-[1.15] text-paper/95 lg:block">
              Your team and ours, around one table.
            </p>
          </div>

          <Link
            href={`/case-studies/${caseStudies[0].slug}`}
            className="group absolute -bottom-6 -left-3 w-[16.5rem] rounded-sm border border-ink-900/[0.06] bg-paper p-5 text-ink-900 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:-translate-y-1 sm:-left-8 sm:w-[18.5rem]"
          >
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-copper-700">Featured outcome</p>
            <div className="mt-2.5 flex items-baseline justify-between gap-3">
              <p className="display text-[2.4rem] leading-none text-ink-900">+6.4pp</p>
              <ArrowUpRight className="text-copper-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <p className="mt-1.5 text-[0.8125rem] leading-snug text-muted">
              EBITDA margin recovered at Halloway Group, a UK precision manufacturer.
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Stats ---------------------------------- */

export function StatsStrip() {
  return (
    <section aria-label="Northline Advisory in numbers" className="border-b border-ink-900/[0.08] bg-paper">
      <div className="wrap grid grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal
            key={stat.label}
            delay={i * 90}
            className={`border-ink-900/[0.08] py-9 pr-5 sm:py-11 lg:pr-8 ${
              i % 2 === 1 ? "border-l pl-5 sm:pl-7" : ""
            } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-7" : ""} ${
              i === 3 ? "lg:border-l lg:pl-7" : ""
            }`}
          >
            <p className="display text-[clamp(2.5rem,4.6vw,3.6rem)] leading-none text-ink-900">
              {stat.value}
            </p>
            <p className="mt-3 max-w-[15rem] text-[0.875rem] leading-[1.55] text-muted">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------- Client logos ---------------------------------- */

const logoStyles: Record<string, string> = {
  serif: "font-display text-[1.6rem] tracking-[-0.01em]",
  sans: "text-[1.05rem] font-semibold uppercase tracking-[0.18em]",
  wide: "text-[1.05rem] font-medium uppercase tracking-[0.3em]",
  serifItalic: "font-display italic text-[1.65rem] tracking-[-0.01em]",
};

export function LogoBar() {
  return (
    <section aria-label="Selected clients" className="border-b border-ink-900/[0.08] bg-paper-2/60">
      <div className="wrap py-12 sm:py-14">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12">
          <p className="shrink-0 text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-muted lg:max-w-[11rem] lg:leading-[1.7]">
            Trusted by leadership teams at
          </p>
          <ul className="grid flex-1 grid-cols-2 items-center gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-6">
            {clientLogos.map((logo) => (
              <li
                key={logo.name}
                className={`text-center text-ink-900/45 transition-colors duration-300 hover:text-ink-900/80 lg:text-left ${logoStyles[logo.style]}`}
              >
                {logo.name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------- Featured case ---------------------------------- */

export function FeaturedCase() {
  const study = caseStudies[0];
  return (
    <section className="section bg-paper-2/50" aria-labelledby="featured-case-heading">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <p className="eyebrow">Featured case study</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em]">
            <span className="text-copper-700">{study.industry}</span>
            <span className="h-1 w-1 rounded-full bg-muted/40" aria-hidden="true" />
            <span className="text-muted">{study.client}</span>
          </div>
          <h2 id="featured-case-heading" className="display mt-4 text-[clamp(2.1rem,4.2vw,3.3rem)] text-ink-900">
            {study.title}
          </h2>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.75] text-muted">{study.summary}</p>

          <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-ink-900/10 py-6">
            {study.metrics.map((m) => (
              <div key={m.label}>
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="display block text-[clamp(1.7rem,3vw,2.35rem)] leading-none text-copper-600">
                    {m.value}
                  </span>
                  <span className="mt-2 block text-[0.8125rem] leading-snug text-muted">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href={`/case-studies/${study.slug}`} className="btn btn-primary">
              Read the case study
              <ArrowRight />
            </Link>
            <Link href="/case-studies" className="link-arrow">
              All case studies <ArrowRight width={16} height={16} />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={120} className="order-1 lg:order-2">
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-ink-800 shadow-[var(--shadow-card)]">
              <Image
                src={study.image}
                alt={study.imageAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 92vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 right-4 hidden max-w-[16rem] rounded-sm bg-ink-900 p-5 text-paper shadow-[var(--shadow-lift)] sm:block lg:-right-6">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-copper-300">Client view</p>
              <p className="display mt-2 text-[1.25rem] leading-[1.3]">&ldquo;They fixed what we had argued about for years.&rdquo;</p>
              <p className="mt-2 text-xs text-paper/55">Rachel Thorne · CEO, Halloway Group</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------- Testimonial ---------------------------------- */

export function TestimonialBlock() {
  return (
    <section className="section relative overflow-hidden bg-paper" aria-labelledby="testimonial-heading">
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">In their words</p>
          <h2 id="testimonial-heading" className="display mt-5 text-[clamp(2.1rem,4vw,3.1rem)] text-ink-900">
            The result matters. <span className="italic text-copper-600">So does how we get there.</span>
          </h2>
          <p className="mt-5 max-w-sm text-[1.0625rem] leading-[1.75] text-muted">
            We are proud that most of our work comes from clients we have served before — and from the people they
            recommend us to.
          </p>
          <Link href="/case-studies" className="link-arrow mt-7">
            See the evidence <ArrowRight width={16} height={16} />
          </Link>
        </Reveal>

        <Reveal delay={140}>
          <figure className="relative rounded-sm border border-ink-900/[0.08] bg-white p-8 shadow-[var(--shadow-card)] sm:p-11">
            <span
              aria-hidden="true"
              className="display absolute -top-3 left-7 text-[6rem] leading-none text-copper-500/25 sm:left-9"
            >
              &ldquo;
            </span>
            <blockquote className="relative">
              <p className="display text-[clamp(1.6rem,2.9vw,2.25rem)] leading-[1.3] text-ink-900">
                {testimonial.quote}
              </p>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 border-t border-ink-900/[0.08] pt-6">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-900 text-sm font-semibold tracking-wide text-copper-300"
              >
                {testimonial.initials}
              </span>
              <span>
                <span className="block text-[0.95rem] font-semibold text-ink-900">{testimonial.name}</span>
                <span className="mt-0.5 block text-sm text-muted">{testimonial.role}</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

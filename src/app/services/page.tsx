import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ServiceCard } from "@/components/cards";
import { ArrowRight, CheckIcon } from "@/components/icons";
import { services, approachSteps, engagementModels, type Service } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services — Strategy, Digital, Data, Operations & Transactions",
  description:
    "Explore Northline Advisory's six practices: strategy and growth, digital transformation, data and analytics, operations and supply chain, organisation and change, and transactions.",
  alternates: { canonical: "/services" },
};

const detailSlugs = ["strategy-growth", "digital-transformation"];
const detailed = detailSlugs
  .map((slug) => services.find((s) => s.slug === slug))
  .filter((s): s is Service => Boolean(s));

function DetailedService({ service, flip = false }: { service: Service; flip?: boolean }) {
  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal className={flip ? "lg:order-2" : ""}>
        <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-ink-800 shadow-[var(--shadow-card)]">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="(min-width: 1024px) 48vw, 92vw"
            className="object-cover"
          />
          <span className="absolute left-5 top-5 rounded-sm bg-paper/95 px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-900">
            Practice {service.number}
          </span>
        </div>
      </Reveal>
      <Reveal delay={100} className={flip ? "lg:order-1" : ""}>
        <p className="eyebrow">In depth</p>
        <h2 className="display mt-4 text-[clamp(2rem,3.8vw,3rem)] text-ink-900">{service.title}</h2>
        <p className="mt-2 text-[1.0625rem] font-medium text-copper-700">{service.tagline}</p>
        <p className="mt-5 text-[1.0625rem] leading-[1.75] text-muted">{service.description}</p>

        <h3 className="mt-8 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-ink-900">
          What you get
        </h3>
        <ul className="mt-4 grid gap-3">
          {service.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-[1.6] text-ink-900/85">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-copper-100 text-copper-700">
                <CheckIcon width={12} height={12} />
              </span>
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href={`/services/${service.slug}`} className="btn btn-primary">
            Explore {service.shortTitle.toLowerCase()}
            <ArrowRight />
          </Link>
          <span className="text-sm text-muted">
            Typical engagement: <strong className="font-semibold text-ink-900">{service.outcomes[1].value}</strong>{" "}
            {service.outcomes[1].label.toLowerCase()}
          </span>
        </div>
      </Reveal>
    </article>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Advice that changes the numbers, <em className="italic text-copper-300">not just the slides.</em>
          </>
        }
        description="Six connected practices, one way of working. Whether you need a single decisive answer or a partner through a multi-year transformation, we shape the engagement around the outcome — not the other way round."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Services" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary">
            Discuss your challenge
            <ArrowRight />
          </Link>
          <Link href="/case-studies" className="btn btn-secondary">
            See the results
          </Link>
        </div>
      </PageHero>

      {/* All services */}
      <section className="section bg-paper" aria-labelledby="all-services-heading">
        <div className="wrap">
          <SectionHeading
            eyebrow="Our practices"
            title={<span id="all-services-heading">Where we do our best work</span>}
            description="Each practice can stand alone, and most of our engagements combine two or three. Every one is led by a partner with operational experience in the field."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={(i % 3) * 90} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed blocks */}
      <section className="section border-y border-ink-900/[0.08] bg-paper-2/50" aria-labelledby="in-depth-heading">
        <div className="wrap">
          <SectionHeading
            eyebrow="A closer look"
            title={<span id="in-depth-heading">Two practices, in more detail</span>}
            description="A sense of what the work looks like when we are in the middle of it — the questions we ask, the outputs you receive and how long it takes."
          />
          <div className="mt-16 grid gap-20 lg:gap-24">
            {detailed.map((service, i) => (
              <DetailedService key={service.slug} service={service} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section bg-paper" aria-labelledby="approach-heading">
        <div className="wrap">
          <SectionHeading
            eyebrow="Our approach"
            title={<span id="approach-heading">Diagnose. Decide. Deliver. Embed.</span>}
            description="Four stages that keep engagements honest and keep momentum where it belongs — with your team. Most clients describe our work as demanding, direct and refreshingly free of jargon."
          />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-sm border border-ink-900/[0.08] bg-ink-900/[0.08] md:grid-cols-2 xl:grid-cols-4">
            {approachSteps.map((step, i) => (
              <li key={step.step} className="bg-white p-7 sm:p-8">
                <Reveal delay={i * 90}>
                  <span className="display text-[2.4rem] leading-none text-copper-600">{step.step}</span>
                  <h3 className="display mt-5 text-[1.75rem] leading-none text-ink-900">{step.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-[1.7] text-muted">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Engagement models */}
      <section className="section border-t border-ink-900/[0.08] bg-paper-2/50" aria-labelledby="engagement-heading">
        <div className="wrap">
          <SectionHeading
            eyebrow="Engagement models"
            title={<span id="engagement-heading">Three ways to work with us</span>}
            description="Clear scope, fixed prices and no surprise change requests. We will recommend the lightest model that can genuinely answer your question."
            align="center"
          />
          <div className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-3">
            {engagementModels.map((model, i) => (
              <Reveal key={model.name} delay={i * 100} className="h-full">
                <div
                  className={`flex h-full flex-col rounded-sm p-8 ${
                    model.featured
                      ? "on-dark bg-ink-900 text-paper shadow-[var(--shadow-lift)]"
                      : "border border-ink-900/[0.09] bg-white text-ink-900"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="display text-[1.85rem] leading-none">{model.name}</h3>
                    {model.featured && (
                      <span className="rounded-sm bg-copper-500 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-white">
                        Most common
                      </span>
                    )}
                  </div>
                  <p className={`mt-3 text-sm ${model.featured ? "text-paper/60" : "text-muted"}`}>
                    {model.duration} · {model.price}
                  </p>
                  <p className={`mt-4 text-[0.95rem] leading-[1.7] ${model.featured ? "text-paper/70" : "text-muted"}`}>
                    {model.summary}
                  </p>
                  <ul className={`mt-6 grid flex-1 gap-3 border-t pt-6 text-sm ${model.featured ? "border-white/10" : "border-ink-900/[0.08]"}`}>
                    {model.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 leading-snug">
                        <CheckIcon
                          width={15}
                          height={15}
                          className={`mt-0.5 shrink-0 ${model.featured ? "text-copper-300" : "text-copper-600"}`}
                        />
                        <span className={model.featured ? "text-paper/80" : "text-ink-900/80"}>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`btn mt-8 w-full ${model.featured ? "btn-primary" : "btn-secondary"}`}
                  >
                    Start a conversation
                    <ArrowRight />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted">
            Prices shown are indicative and exclude VAT and travel. Every proposal is fixed-price and agreed in writing.
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Not sure where to start?"
        title={
          <>
            Tell us what you are weighing up. <em className="italic text-copper-300">We&apos;ll tell you honestly</em>{" "}
            whether we can help.
          </>
        }
        body="A 30-minute call with a partner, at no cost and with no obligation. If another firm is better placed to help, we will say so."
        primary={{ label: "Book a discovery call", href: "/contact" }}
        secondary={{ label: "Read our insights", href: "/insights" }}
      />
    </>
  );
}

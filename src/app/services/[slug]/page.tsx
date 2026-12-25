import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CaseCard } from "@/components/cards";
import { ArrowRight, CheckIcon, serviceIcons } from "@/components/icons";
import { services, serviceBySlug } from "@/lib/services";
import { caseStudies } from "@/lib/cases";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug[slug];
  if (!service) return {};
  return {
    title: `${service.title} — ${service.tagline}`,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | Northline Advisory`,
      description: service.description,
      url: `/services/${service.slug}`,
      images: [{ url: service.image, width: 1200, height: 900, alt: service.imageAlt }],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = serviceBySlug[slug];
  if (!service) notFound();

  const Icon = serviceIcons[service.icon];
  const related = caseStudies.filter((c) => c.services.includes(service.title)).slice(0, 3);
  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`Practice ${service.number}`}
        title={service.title}
        description={
          <>
            <span className="block font-medium text-copper-300">{service.tagline}</span>
            <span className="mt-3 block">{service.description}</span>
          </>
        }
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary">
            Discuss a {service.shortTitle.toLowerCase()} engagement
            <ArrowRight />
          </Link>
          <Link href="/services" className="btn btn-secondary">
            All services
          </Link>
        </div>
      </PageHero>

      {/* Visual + at a glance */}
      <section className="section bg-paper" aria-labelledby="overview-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-ink-800 shadow-[var(--shadow-card)]">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 94vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={120} className="flex flex-col justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-sm bg-ink-900 text-copper-300">
              <Icon />
            </span>
            <h2 id="overview-heading" className="display mt-6 text-[clamp(1.9rem,3.4vw,2.6rem)] text-ink-900">
              What this looks like in practice
            </h2>
            <dl className="mt-7 grid gap-px overflow-hidden rounded-sm border border-ink-900/[0.08] bg-ink-900/[0.08]">
              {service.outcomes.map((o) => (
                <div key={o.label} className="flex items-baseline gap-5 bg-white px-5 py-4">
                  <dt className="sr-only">{o.label}</dt>
                  <dd className="display w-32 shrink-0 text-[1.9rem] leading-none text-copper-600">{o.value}</dd>
                  <dd className="text-sm leading-snug text-muted">{o.label}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-muted/85">
              Figures are averages across Northline engagements in this practice, 2022–2026.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Deliverables + approach */}
      <section className="section border-y border-ink-900/[0.08] bg-paper-2/50" aria-labelledby="deliverables-heading">
        <div className="wrap grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Deliverables</p>
            <h2 id="deliverables-heading" className="display mt-5 text-[clamp(2rem,3.8vw,3rem)] text-ink-900">
              What you get
            </h2>
            <p className="mt-1 text-[1.0625rem] font-medium text-copper-700">{service.tagline}</p>
            <ul className="mt-8 grid gap-4">
              {service.deliverables.map((item, i) => (
                <li key={item} className="flex items-start gap-4 border-b border-ink-900/[0.08] pb-4 text-[0.9875rem] leading-[1.6] text-ink-900/85">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-copper-600 text-white">
                    <CheckIcon width={13} height={13} />
                  </span>
                  <span>
                    <span className="mr-2 text-xs font-semibold tabular-nums text-muted/60">0{i + 1}</span>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <p className="eyebrow">How we do it</p>
            <h2 className="display mt-5 text-[clamp(2rem,3.8vw,3rem)] text-ink-900">Our approach</h2>
            <ol className="mt-8 grid gap-6">
              {service.approach.map((step, i) => (
                <li key={step.title} className="card p-6 sm:p-7">
                  <div className="flex items-baseline gap-4">
                    <span className="display text-[1.7rem] leading-none text-copper-600">0{i + 1}</span>
                    <h3 className="display text-[1.5rem] leading-none text-ink-900">{step.title}</h3>
                  </div>
                  <p className="mt-3 pl-0 text-[0.95rem] leading-[1.7] text-muted sm:pl-[3.1rem]">{step.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Related cases */}
      {related.length > 0 && (
        <section className="section bg-paper" aria-labelledby="related-cases-heading">
          <div className="wrap">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="eyebrow">Proof</p>
                <h2 id="related-cases-heading" className="display mt-5 text-[clamp(2rem,3.8vw,3rem)] text-ink-900">
                  Recent {service.shortTitle.toLowerCase()} work
                </h2>
              </div>
              <Link href="/case-studies" className="link-arrow shrink-0 lg:pb-2">
                All case studies <ArrowRight width={16} height={16} />
              </Link>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((study, i) => (
                <Reveal key={study.slug} delay={i * 100} className="h-full">
                  <CaseCard study={study} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other services */}
      <section className="section border-t border-ink-900/[0.08] bg-paper-2/50" aria-labelledby="other-services-heading">
        <div className="wrap">
          <p className="eyebrow">Keep exploring</p>
          <h2 id="other-services-heading" className="display mt-5 text-[clamp(2rem,3.8vw,3rem)] text-ink-900">
            Other practices
          </h2>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-sm border border-ink-900/[0.08] bg-ink-900/[0.08] md:grid-cols-3">
            {otherServices.map((s) => (
              <li key={s.slug} className="bg-white">
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col justify-between gap-8 p-7 transition-colors hover:bg-paper">
                  <div>
                    <span className="text-xs font-medium tracking-[0.18em] text-muted/65">{s.number}</span>
                    <h3 className="display mt-3 text-[1.6rem] leading-[1.1] text-ink-900">{s.title}</h3>
                    <p className="mt-2 text-sm text-copper-700">{s.tagline}</p>
                  </div>
                  <span className="link-arrow">
                    Learn more <ArrowRight width={16} height={16} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        eyebrow="Start a conversation"
        title={
          <>
            Considering a {service.shortTitle.toLowerCase()} question? <em className="italic text-copper-300">Let&apos;s talk it through.</em>
          </>
        }
        body="Share the situation and timing. A partner will come back within one business day with a view on whether we can help — and what the first two weeks would look like."
        primary={{ label: "Get in touch", href: "/contact" }}
        secondary={{ label: "View engagement models", href: "/services#engagement-heading" }}
      />
    </>
  );
}

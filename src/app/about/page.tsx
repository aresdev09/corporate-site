import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ArrowRight, CheckIcon } from "@/components/icons";
import { values, timeline, leadershipMessage, credibility } from "@/lib/team";
import { offices } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — Independent, senior-led and built for mid-market companies",
  description:
    "Northline Advisory was founded in 2009 to bring FTSE-quality strategy, operations and digital advice to mid-market companies. Meet our story, values and leadership.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Northline"
        title={
          <>
            A small firm with a simple idea: <em className="italic text-copper-300">tell the truth, then help.</em>
          </>
        }
        description="We started in 2009 with three clients and one belief — that mid-market companies deserve the same quality of advice as the largest corporations, delivered by the people who actually do the work."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About" }]}
      >
        <div className="flex flex-wrap gap-8 border-t border-white/10 pt-7 text-sm text-paper/65">
          <div>
            <span className="display block text-[2rem] leading-none text-paper">2009</span>
            <span className="mt-1 block">Founded in London</span>
          </div>
          <div className="hidden h-12 w-px bg-white/10 sm:block" aria-hidden="true" />
          <div>
            <span className="display block text-[2rem] leading-none text-paper">46</span>
            <span className="mt-1 block">People across three offices</span>
          </div>
          <div className="hidden h-12 w-px bg-white/10 sm:block" aria-hidden="true" />
          <div>
            <span className="display block text-[2rem] leading-none text-paper">14</span>
            <span className="mt-1 block">Countries served</span>
          </div>
          <div className="hidden h-12 w-px bg-white/10 sm:block" aria-hidden="true" />
          <div>
            <span className="display block text-[2rem] leading-none text-paper">B Corp</span>
            <span className="mt-1 block">Certified in 2025</span>
          </div>
        </div>
      </PageHero>

      {/* Story */}
      <section className="section bg-paper" aria-labelledby="story-heading">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 id="story-heading" className="display mt-5 text-[clamp(2.1rem,4.2vw,3.3rem)] text-ink-900">
              Founded on a conviction that has not changed since
            </h2>
            <div className="mt-6 grid gap-5 text-[1.0625rem] leading-[1.8] text-muted">
              <p>
                <span className="display float-left mr-3 mt-1 text-[3.6rem] leading-[0.78] text-copper-600">E</span>
                leonor Hart spent a decade in corporate development, first in a listed group and then in a
                private-equity-backed manufacturer. Again and again she watched capable mid-market leadership teams
                buy advice designed for companies ten times their size: long studies, junior teams, and a report that
                arrived after the decision had been made.
              </p>
              <p>
                In 2009 she opened Northline with three clients, three people and a model that has proved stubbornly
                durable. We hire experienced practitioners instead of growing by the layer. We work on a small number
                of engagements at a time. And we organise our whole business around a single question: will this
                recommendation still be working in twelve months&apos; time?
              </p>
              <p>
                Today we are 46 people across London, Amsterdam and New York, supporting more than 240 engagements
                since 2009. We have turned down more than we have accepted — and we still believe that is the right
                ratio.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/team" className="btn btn-primary">
                Meet the team
                <ArrowRight />
              </Link>
              <Link href="/careers" className="link-arrow">
                Join us <ArrowRight width={16} height={16} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative">
              <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-ink-800 shadow-[var(--shadow-card)]">
                <Image
                  src="/images/about/office-london.jpg"
                  alt="The light-filled Northline office in Finsbury Circus, London"
                  fill
                  sizes="(min-width: 1024px) 46vw, 92vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-4 hidden w-52 overflow-hidden rounded-sm border-4 border-paper bg-ink-800 shadow-[var(--shadow-lift)] sm:block lg:-left-10 lg:w-64">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/about/floor.jpg"
                    alt="Northline colleagues in conversation in an open-plan office"
                    fill
                    sizes="256px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute -right-4 -top-4 -z-10 hidden h-40 w-40 border border-copper-400/50 sm:block" aria-hidden="true" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission */}
      <section className="on-dark relative isolate overflow-hidden bg-ink-900 text-paper" aria-labelledby="mission-heading">
        <div className="bg-grid-dark absolute inset-0 -z-10 opacity-50" aria-hidden="true" />
        <div className="glow-copper absolute -left-40 top-1/2 -z-10 h-[32rem] w-[32rem] -translate-y-1/2 opacity-50" aria-hidden="true" />
        <div className="wrap section grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Our mission</p>
            <h2 id="mission-heading" className="display mt-6 text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.08] text-paper">
              To make mid-market companies the <em className="italic text-copper-300">best-run businesses</em> in their
              markets — and to make ourselves unnecessary as fast as we possibly can.
            </h2>
          </Reveal>
          <Reveal delay={120} className="flex flex-col justify-end gap-6">
            {[
              { title: "Independent", body: "No audit arm, no banking fees, no software resale. Our only revenue is our advice — and our only product is the result." },
              { title: "Senior by design", body: "Every engagement is led by a partner and staffed with experienced practitioners. The people you meet are the people who do the work." },
              { title: "Measured honestly", body: "We agree the metrics before we start, publish them when we finish, and track them for a year after." },
            ].map((item) => (
              <div key={item.title} className="border-l border-copper-400/60 pl-5">
                <h3 className="display text-[1.5rem] leading-none text-paper">{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-[1.7] text-paper/60">{item.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-paper" aria-labelledby="values-heading">
        <div className="wrap">
          <SectionHeading
            eyebrow="What we stand for"
            title={<span id="values-heading">Five values we actually use</span>}
            description="They are part of every hiring decision, every performance review and every conversation about a difficult piece of work."
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-ink-900/[0.08] bg-ink-900/[0.08] sm:grid-cols-2 lg:grid-cols-6">
            {values.map((value, i) => (
              <Reveal
                key={value.title}
                delay={i * 80}
                className={`bg-white p-7 sm:p-8 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
              >
                <span className="display text-[1.8rem] leading-none text-copper-600">0{i + 1}</span>
                <h3 className="display mt-5 text-[1.6rem] leading-[1.12] text-ink-900">{value.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-[1.7] text-muted">{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section border-y border-ink-900/[0.08] bg-paper-2/50" aria-labelledby="timeline-heading">
        <div className="wrap grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <div className="lg:sticky lg:top-36">
              <Reveal>
                <p className="eyebrow">Milestones</p>
                <h2 id="timeline-heading" className="display mt-5 text-[clamp(2.1rem,4vw,3.1rem)] text-ink-900">
                  Our story so far
                </h2>
                <p className="mt-5 max-w-sm text-[1.0625rem] leading-[1.75] text-muted">
                  Sixteen years of steady, deliberate growth. We have never raised outside capital and have no plans
                  to sell — which means our advice answers to our clients only.
                </p>
                <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-ink-900/10 pt-6">
                  {offices.map((office) => (
                    <div key={office.city}>
                      <dt className="display text-[1.5rem] leading-none text-ink-900">{office.city}</dt>
                      <dd className="mt-1.5 text-xs leading-snug text-muted">{office.role}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>

          <ol className="relative">
            <span aria-hidden="true" className="absolute left-[4.6rem] top-2 hidden h-[calc(100%-1rem)] w-px bg-ink-900/12 sm:block" />
            {timeline.map((item, i) => (
              <Reveal key={item.year} delay={i * 60}>
                <li className="group relative grid gap-2 border-b border-ink-900/10 py-7 first:pt-0 sm:grid-cols-[5.5rem_1fr] sm:gap-8">
                  <span className="display relative z-10 text-[1.9rem] leading-none text-copper-600 sm:bg-paper-2/50">{item.year}</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-[4.39rem] top-[2.1rem] hidden h-2.5 w-2.5 rounded-full border-2 border-copper-500 bg-paper-2 transition-colors group-hover:bg-copper-500 sm:block"
                  />
                  <div className="sm:pl-8">
                    <h3 className="display text-[1.6rem] leading-[1.15] text-ink-900">{item.title}</h3>
                    <p className="mt-2 max-w-2xl text-[0.95rem] leading-[1.75] text-muted">{item.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Leadership message */}
      <section className="section bg-paper" aria-labelledby="leadership-heading">
        <div className="wrap">
          <div className="on-dark relative isolate overflow-hidden rounded-sm bg-ink-900 px-6 py-12 text-paper sm:px-12 sm:py-16 lg:px-16">
            <div className="bg-grid-dark absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
            <div className="glow-copper absolute -bottom-40 -right-20 -z-10 h-[26rem] w-[26rem] opacity-50" aria-hidden="true" />
            <div className="grid items-center gap-10 lg:grid-cols-[0.42fr_1fr] lg:gap-16">
              <Reveal>
                <div className="relative mx-auto aspect-[4/5] w-full max-w-[17rem] overflow-hidden rounded-sm bg-ink-800">
                  <Image
                    src={leadershipMessage.image}
                    alt={`${leadershipMessage.name}, ${leadershipMessage.role} at Northline Advisory`}
                    fill
                    sizes="(min-width: 1024px) 22vw, 60vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-5 text-center lg:text-left">
                  <p className="display text-[1.55rem] leading-none text-paper">{leadershipMessage.name}</p>
                  <p className="mt-1.5 text-sm text-copper-300">{leadershipMessage.role}</p>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <p className="eyebrow">A message from our founder</p>
                <h2 id="leadership-heading" className="sr-only">
                  Leadership message from {leadershipMessage.name}
                </h2>
                <blockquote className="mt-6">
                  <p className="display text-[clamp(1.65rem,3vw,2.45rem)] leading-[1.32] text-paper">
                    &ldquo;{leadershipMessage.quote}&rdquo;
                  </p>
                </blockquote>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-paper/55">
                  <span className="display text-[1.6rem] italic text-copper-300">Eleanor Hart</span>
                  <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden="true" />
                  <span>Founder &amp; Managing Partner, since 2009</span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="border-t border-ink-900/[0.08] bg-paper-2/50" aria-label="Accreditations and certifications">
        <div className="wrap grid gap-x-8 gap-y-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {credibility.map((item, i) => (
            <Reveal key={item.label} delay={i * 70} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink-900 text-copper-300">
                <CheckIcon width={13} height={13} />
              </span>
              <div>
                <p className="text-sm font-semibold leading-snug text-ink-900">{item.label}</p>
                <p className="mt-0.5 text-xs text-muted">Since {item.year}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Work with us"
        title={
          <>
            Let&apos;s find out whether we are <em className="italic text-copper-300">the right firm for you.</em>
          </>
        }
        body="No pitch theatre, no long credentials deck. A partner will listen to your situation and give you a straight view of whether Northline can help."
        primary={{ label: "Get in touch", href: "/contact" }}
        secondary={{ label: "Meet the team", href: "/team" }}
      />
    </>
  );
}

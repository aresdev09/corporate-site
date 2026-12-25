import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { TeamCard } from "@/components/cards";
import { ArrowRight } from "@/components/icons";
import { team } from "@/lib/team";

export const metadata: Metadata = {
  title: "Team — Senior practitioners who stay on the work",
  description:
    "Meet the partners, directors and consultants of Northline Advisory. Senior people on every engagement, across strategy, operations, digital, data and transactions.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our team"
        title={
          <>
            Senior people, <em className="italic text-copper-300">on the work.</em>
          </>
        }
        description="We hire experienced practitioners and keep teams small. The partner you meet at the first conversation is the partner who leads your engagement — and the person who signs off the result."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Team" }]}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-paper/65">
          <span><strong className="font-semibold text-paper">38</strong> senior practitioners</span>
          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
          <span><strong className="font-semibold text-paper">11</strong> partners and directors</span>
          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
          <span><strong className="font-semibold text-paper">3</strong> offices — London, Amsterdam, New York</span>
        </div>
      </PageHero>

      <section className="section bg-paper" aria-labelledby="team-heading">
        <div className="wrap">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Leadership &amp; practice leads</p>
              <h2 id="team-heading" className="display mt-5 text-[clamp(2.1rem,4vw,3.1rem)] text-ink-900">
                The people you will actually work with
              </h2>
            </div>
            <p className="max-w-sm text-[0.95rem] leading-[1.7] text-muted lg:pb-1.5">
              Every member of our team has run the function they now advise. Between them, they bring more than 180
              years of operating and advisory experience.
            </p>
          </div>

          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.slug} delay={(i % 4) * 80} className="h-full">
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Associate network */}
      <section className="border-t border-ink-900/[0.08] bg-paper-2/50" aria-labelledby="network-heading">
        <div className="wrap grid items-center gap-8 py-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Beyond the core team</p>
            <h2 id="network-heading" className="display mt-4 text-[clamp(1.8rem,3.2vw,2.5rem)] text-ink-900">
              A trusted network of specialists, brought in only when the work calls for it
            </h2>
            <p className="mt-4 max-w-2xl text-[1.0625rem] leading-[1.75] text-muted">
              For specialist disciplines — regulatory, tax, ESG, deep engineering — we draw on a small network of
              independent experts we have worked with for years. They are named in the proposal, introduced to your
              team and managed by us. No surprises, no subcontractor mark-ups.
            </p>
          </Reveal>
          <Reveal delay={120} className="lg:justify-self-end">
            <Link href="/contact" className="btn btn-primary">
              Talk to a partner
              <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Hiring band */}
      <section className="section bg-paper" aria-labelledby="hiring-heading">
        <div className="wrap">
          <Reveal>
            <div className="on-dark relative isolate overflow-hidden rounded-sm bg-ink-900 p-8 text-paper sm:p-12 lg:p-16">
              <div className="bg-grid-dark absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
              <div className="glow-copper absolute -right-24 -top-24 -z-10 h-[24rem] w-[24rem] opacity-50" aria-hidden="true" />
              <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr]">
                <div>
                  <p className="eyebrow">Careers at Northline</p>
                  <h2 id="hiring-heading" className="display mt-5 max-w-xl text-[clamp(2rem,4vw,3.1rem)] text-paper">
                    Good people do not join consultancies. They join <em className="italic text-copper-300">people.</em>
                  </h2>
                  <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.75] text-paper/65">
                    We have four open roles across London, Amsterdam and New York — and we always make room for an
                    exceptional person who is not on the list.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:justify-end">
                  <Link href="/careers" className="btn btn-primary">
                    See open roles
                    <ArrowRight />
                  </Link>
                  <Link href="/about" className="btn btn-secondary">
                    Life at Northline
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ContactForm, ContactFormFootnote } from "@/components/forms";
import { StaticMap } from "@/components/static-map";
import { ClockIcon, LinkedInIcon, MailIcon, PhoneIcon, PinIcon, XSocialIcon } from "@/components/icons";
import { company, offices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Talk to a partner about your next decision",
  description:
    "Contact Northline Advisory in London, Amsterdam or New York. Tell us what you are weighing up and a partner will reply within one business day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Start with a conversation. <em className="italic text-copper-300">No pitch, no obligation.</em>
          </>
        }
        description="Tell us what you are weighing up and a partner will reply within one business day. If we are not the right firm for you, we will say so — and point you to someone who is."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="section bg-paper" aria-labelledby="contact-form-heading">
        <div className="wrap grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Form */}
          <div>
            <p className="eyebrow">Send us a message</p>
            <h2 id="contact-form-heading" className="display mt-5 text-[clamp(2rem,3.8vw,3rem)] text-ink-900">
              What can we help you decide?
            </h2>
            <p className="mt-4 max-w-xl text-[1.0625rem] leading-[1.75] text-muted">
              Fields marked with an asterisk are required. We treat every enquiry in confidence and never share your
              details.
            </p>
            <div className="mt-8">
              <ContactForm />
              <ContactFormFootnote />
            </div>
          </div>

          {/* Contact details */}
          <aside aria-label="Contact details" className="grid content-start gap-6">
            <Reveal>
              <div className="card p-7">
                <h3 className="display text-[1.6rem] leading-none text-ink-900">Direct lines</h3>
                <ul className="mt-6 grid gap-5 text-[0.95rem]">
                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-900 text-copper-300">
                      <PhoneIcon width={16} height={16} />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.16em] text-muted">Call us</span>
                      <a href={company.phoneHref} className="mt-0.5 block font-medium text-ink-900 transition-colors hover:text-copper-700">
                        {company.phone}
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-900 text-copper-300">
                      <MailIcon width={16} height={16} />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.16em] text-muted">Email us</span>
                      <a href={`mailto:${company.email}`} className="mt-0.5 block font-medium text-ink-900 transition-colors hover:text-copper-700">
                        {company.email}
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-900 text-copper-300">
                      <ClockIcon width={16} height={16} />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.16em] text-muted">Working hours</span>
                      <span className="mt-0.5 block font-medium text-ink-900">{company.hours}</span>
                    </span>
                  </li>
                </ul>

                <div className="mt-7 flex items-center gap-3 border-t border-ink-900/[0.08] pt-6">
                  <span className="text-xs uppercase tracking-[0.16em] text-muted">Follow</span>
                  <a
                    href={company.socials[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={company.socials[0].label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/15 text-ink-900 transition-colors hover:border-copper-600 hover:bg-copper-600 hover:text-white"
                  >
                    <LinkedInIcon width={16} height={16} />
                  </a>
                  <a
                    href={company.socials[1].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={company.socials[1].label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/15 text-ink-900 transition-colors hover:border-copper-600 hover:bg-copper-600 hover:text-white"
                  >
                    <XSocialIcon width={15} height={15} />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="on-dark relative isolate overflow-hidden rounded-sm bg-ink-900 p-7 text-paper">
                <div className="bg-grid-dark absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
                <p className="eyebrow">What happens next</p>
                <ol className="mt-5 grid gap-4 text-[0.9375rem] leading-[1.65] text-paper/70">
                  <li className="flex gap-3">
                    <span className="display shrink-0 text-[1.2rem] leading-none text-copper-300">01</span>
                    A partner reads your message personally — usually the same day.
                  </li>
                  <li className="flex gap-3">
                    <span className="display shrink-0 text-[1.2rem] leading-none text-copper-300">02</span>
                    A 30-minute call to understand the situation, at no cost.
                  </li>
                  <li className="flex gap-3">
                    <span className="display shrink-0 text-[1.2rem] leading-none text-copper-300">03</span>
                    If we can help, you receive a fixed-price proposal within a week.
                  </li>
                </ol>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Offices */}
      <section className="section border-t border-ink-900/[0.08] bg-paper-2/50" aria-labelledby="offices-heading">
        <div className="wrap">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Our offices</p>
              <h2 id="offices-heading" className="display mt-5 text-[clamp(2rem,3.8vw,3rem)] text-ink-900">
                Three offices, one team
              </h2>
              <p className="mt-4 text-[1.0625rem] leading-[1.75] text-muted">
                We work where our clients do. Drop in for a coffee if you are nearby — it is always worth calling ahead.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {offices.map((office, i) => (
              <Reveal key={office.city} delay={i * 90} className="h-full">
                <article className="card flex h-full flex-col p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="display text-[1.85rem] leading-none text-ink-900">{office.city}</h3>
                      <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-copper-700">{office.role}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-copper-50 text-copper-700">
                      <PinIcon width={18} height={18} />
                    </span>
                  </div>
                  <address className="mt-6 flex-1 text-[0.95rem] not-italic leading-[1.75] text-muted">
                    {office.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink-900/[0.08] pt-5 text-sm">
                    <a href={office.phoneHref} className="font-medium text-ink-900 transition-colors hover:text-copper-700">
                      {office.phone}
                    </a>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address.join(", "))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-arrow text-[0.8125rem]"
                    >
                      Open in Maps
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Static map */}
          <Reveal delay={120} className="mt-10">
            <StaticMap />
            <p className="mt-3 text-xs text-muted">
              Northline Advisory headquarters — 18 Finsbury Circus, London EC2M 7EB (2 minutes from Moorgate and Liverpool Street stations).
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

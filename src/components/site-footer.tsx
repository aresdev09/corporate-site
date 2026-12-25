import Link from "next/link";
import { company, offices, primaryNav, utilityNav } from "@/lib/site";
import { services } from "@/lib/services";
import { Logo } from "@/components/logo";
import { NewsletterForm } from "@/components/forms";
import { LinkedInIcon, MailIcon, PhoneIcon, PinIcon, XSocialIcon } from "@/components/icons";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-ink-950 text-paper">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-copper-500/70 to-transparent" aria-hidden="true" />
      <div className="bg-grid-dark absolute inset-0 -z-10 opacity-40" aria-hidden="true" />

      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="wrap grid gap-8 py-14 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow">The Northline Brief</p>
            <h2 className="display mt-4 text-[clamp(1.9rem,3.4vw,2.6rem)] text-paper">
              One useful idea, once a month.
            </h2>
            <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-paper/60">
              A short, practical note on strategy, operations and technology for mid-market leaders. Written by our
              partners, read in five minutes.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      {/* Main columns */}
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.2fr]">
        <div>
          <Logo variant="light" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-paper/60">
            An independent strategy, operations and digital consultancy for mid-market companies. Senior people,
            measurable outcomes, and advice that is built to be handed over.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={company.socials[0].href}
              aria-label={company.socials[0].label}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-paper/70 transition-colors hover:border-copper-400 hover:text-paper"
            >
              <LinkedInIcon />
            </a>
            <a
              href={company.socials[1].href}
              aria-label={company.socials[1].label}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-paper/70 transition-colors hover:border-copper-400 hover:text-paper"
            >
              <XSocialIcon />
            </a>
          </div>
        </div>

        <nav aria-label="Quick links">
          <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-paper/45">Company</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {[...primaryNav, ...utilityNav].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-paper/75 transition-colors hover:text-copper-300">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-paper/45">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="text-paper/75 transition-colors hover:text-copper-300">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-paper/45">Get in touch</h3>
          <ul className="mt-5 space-y-4 text-sm text-paper/75">
            <li className="flex gap-3">
              <PinIcon className="mt-0.5 shrink-0 text-copper-400" />
              <span>
                {offices[0].address[0]}
                <br />
                {offices[0].address[1]}
                <br />
                <span className="text-paper/45">Also in Amsterdam &amp; New York</span>
              </span>
            </li>
            <li>
              <a href={company.phoneHref} className="flex items-center gap-3 transition-colors hover:text-copper-300">
                <PhoneIcon className="shrink-0 text-copper-400" />
                {company.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 transition-colors hover:text-copper-300">
                <MailIcon className="shrink-0 text-copper-400" />
                {company.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-4 py-6 text-xs text-paper/45 md:flex-row md:items-center md:justify-between">
          <p>© {year} {company.legalName} All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-paper">
              Privacy notice
            </Link>
            <Link href="/terms" className="transition-colors hover:text-paper">
              Terms of business
            </Link>
            <span className="hidden lg:inline">{company.registration}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

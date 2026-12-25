import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Northline Advisory collects, uses and protects personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy notice"
        description="How we handle personal information at Northline Advisory — and what this demonstration website does and does not collect."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Privacy notice" }]}
      />
      <section className="section bg-paper">
        <div className="wrap-narrow prose-northline">
          <p className="rounded-sm border border-copper-200 bg-copper-50 px-5 py-4 text-[0.95rem] leading-relaxed text-copper-700">
            <strong className="font-semibold">Demonstration notice.</strong> This website is a front-end demonstration.
            The contact and newsletter forms on this site do not transmit, store or share any information you enter.
          </p>

          <h2>1. Who we are</h2>
          <p>
            {company.legalName} (&ldquo;Northline&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is a management consultancy
            registered in England &amp; Wales (No. 06842190), with its registered office at 18 Finsbury Circus, London
            EC2M 7EB. We are the controller of the personal information described in this notice.
          </p>

          <h2>2. Information we collect</h2>
          <p>In the ordinary course of business, we may collect:</p>
          <ul>
            <li>Contact details you provide when you get in touch — name, company, email address, telephone number and the content of your message.</li>
            <li>Information gathered during a client engagement, to the extent needed to deliver the services agreed.</li>
            <li>Technical information such as IP address, browser type and pages visited, collected by our hosting provider for security and service integrity.</li>
          </ul>

          <h2>3. How we use it</h2>
          <p>
            We use your information to respond to enquiries, provide and improve our services, meet our legal and
            regulatory obligations, and — where you have opted in — send the Northline Brief. We do not sell personal
            information and do not use it for automated decision-making.
          </p>

          <h2>4. Legal basis</h2>
          <p>
            We rely on legitimate interests (responding to enquiries and running our business), contract performance
            (delivering services to clients) and consent (newsletter communications and optional cookies). You may
            withdraw consent at any time.
          </p>

          <h2>5. Sharing and retention</h2>
          <p>
            We share information only with trusted service providers who support our operations (for example hosting,
            email and accounting), under written agreements and only as necessary. We retain enquiry records for up to
            24 months, engagement records for seven years, and anything longer only where the law requires it.
          </p>

          <h2>6. Your rights</h2>
          <p>
            You have the right to access, correct, erase or restrict the processing of your personal information, to
            object to processing, and to data portability. To exercise any of these rights, email{" "}
            <a href={`mailto:${company.email}`} className="font-medium text-copper-700 underline decoration-copper-300 underline-offset-4">
              {company.email}
            </a>
            . You can also complain to the Information Commissioner&apos;s Office (ico.org.uk).
          </p>

          <h2>7. Cookies</h2>
          <p>
            This website does not set advertising or analytics cookies. If we introduce analytics in future, we will
            ask for your consent first and update this notice.
          </p>

          <h2>8. Contact</h2>
          <p>
            For any privacy question, contact {company.legalName}, 18 Finsbury Circus, London EC2M 7EB, or email{" "}
            <a href={`mailto:${company.email}`} className="font-medium text-copper-700 underline decoration-copper-300 underline-offset-4">
              {company.email}
            </a>
            .
          </p>
          <p className="text-sm text-muted">Last updated: 1 December 2026.</p>
        </div>
      </section>
    </>
  );
}

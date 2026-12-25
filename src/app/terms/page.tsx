import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of business",
  description: "The terms on which Northline Advisory provides consulting services and operates this website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of business"
        description="The standard terms that apply to our engagements and to your use of this website."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Terms of business" }]}
      />
      <section className="section bg-paper">
        <div className="wrap-narrow prose-northline">
          <h2>1. Scope of services</h2>
          <p>
            We provide advisory services as described in a written proposal or statement of work agreed with you.
            Anything not set out in that document is outside scope and would be agreed separately before work
            begins.
          </p>

          <h2>2. Proposals and fees</h2>
          <p>
            Proposals are valid for 30 days unless stated otherwise. Our fees are fixed in advance and exclusive of
            VAT, expenses and travel, which are recharged at cost unless agreed otherwise. Invoices are payable
            within 30 days of the invoice date.
          </p>

          <h2>3. Your responsibilities</h2>
          <p>
            To do our best work we need timely access to information, people and premises, and a nominated point of
            contact. Where inputs are delayed, we will tell you what the effect on timing or scope is expected to be.
          </p>

          <h2>4. Our commitments</h2>
          <p>
            We deliver services with reasonable skill and care, consistent with the standards of our profession. We
            carry professional indemnity and public liability insurance, and we follow our ISO 27001 information
            security management system on every engagement.
          </p>

          <h2>5. Confidentiality and data protection</h2>
          <p>
            Both parties agree to keep confidential information confidential and to use it only for the purposes of
            the engagement, except where disclosure is required by law. Where we process personal data on your behalf
            we do so under a data processing agreement.
          </p>

          <h2>6. Intellectual property</h2>
          <p>
            On full payment of our fees, you own the deliverables prepared specifically for you. We retain ownership
            of our methods, tools and models, and may reuse general know-how and anonymised learnings.
          </p>

          <h2>7. Liability</h2>
          <p>
            Our aggregate liability under any engagement is limited to the fees paid to us in the twelve months
            preceding the claim, or £1,000,000 if greater. Neither party excludes liability for death or personal
            injury, fraud or any other liability that cannot lawfully be limited. Neither party is liable for indirect
            or consequential loss, including loss of profit.
          </p>

          <h2>8. Termination</h2>
          <p>
            Either party may end an engagement on 30 days&apos; written notice. Work performed to the date of
            termination is payable, and we will hand over all work in progress reasonably requested.
          </p>

          <h2>9. Website use</h2>
          <p>
            The content on this website is provided for general information only and does not constitute advice. The
            images used are for illustrative purposes and depict models rather than our personnel. Contact forms on
            this demonstration site do not transmit or store data.
          </p>

          <h2>10. Governing law</h2>
          <p>
            These terms and any engagement are governed by the laws of England and Wales, and the courts of England
            and Wales have exclusive jurisdiction. {company.legalName} · {company.registration}.
          </p>
          <p className="text-sm text-muted">Last updated: 1 December 2026.</p>
        </div>
      </section>
    </>
  );
}

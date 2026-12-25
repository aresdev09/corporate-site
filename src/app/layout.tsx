import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { company, offices, siteUrl } from "@/lib/site";

const defaultTitle = "Northline Advisory — Strategy, Operations & Digital for Mid-Market Leaders";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Northline Advisory",
  },
  description: company.description,
  applicationName: company.name,
  keywords: [
    "management consultancy",
    "strategy consulting",
    "mid-market advisory",
    "digital transformation",
    "operations consulting",
    "supply chain consulting",
    "commercial due diligence",
    "data analytics consulting",
    "London consultancy",
  ],
  authors: [{ name: company.name, url: siteUrl }],
  creator: company.name,
  publisher: company.legalName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: company.name,
    title: defaultTitle,
    description: company.description,
    images: [
      {
        url: "/og/og-image.png",
        width: 1200,
        height: 630,
        alt: "Northline Advisory — clarity for the decisions that move your business",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: company.description,
    images: ["/og/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1c2b",
  width: "device-width",
  initialScale: 1,
};

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: company.name,
        legalName: company.legalName,
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/logo-mark.png`,
          width: 512,
          height: 512,
        },
        description: company.description,
        foundingDate: String(company.founded),
        founder: { "@type": "Person", name: "Eleanor Hart" },
        email: company.email,
        telephone: company.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: offices[0].address[0],
          addressLocality: "London",
          postalCode: "EC2M 7EB",
          addressCountry: "GB",
        },
        areaServed: ["GB", "NL", "DE", "US"],
        numberOfEmployees: { "@type": "QuantitativeValue", value: 46 },
        sameAs: company.socials.map((s) => s.href),
        contactPoint: {
          "@type": "ContactPoint",
          telephone: company.phone,
          contactType: "sales",
          email: company.email,
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: company.name,
        description: company.description,
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-GB",
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className="no-js">
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.remove('no-js');" }}
        />
        <OrganizationJsonLd />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-ink-900 focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-paper focus:shadow-lg"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}

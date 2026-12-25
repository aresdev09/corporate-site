export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const company = {
  name: "Northline Advisory",
  legalName: "Northline Advisory Group Ltd.",
  shortName: "Northline",
  tagline: "Clarity for the decisions that move your business.",
  description:
    "Northline Advisory is an independent strategy, operations and digital consultancy for mid-market companies. Senior teams, measurable outcomes, and no slideware that stays on the shelf.",
  founded: 2009,
  email: "hello@northlineadvisory.com",
  careersEmail: "careers@northlineadvisory.com",
  phone: "+44 20 7946 0812",
  phoneHref: "tel:+442079460812",
  hours: "Monday – Friday, 08:30 – 18:00 (GMT)",
  registration: "Registered in England & Wales, No. 06842190 · VAT GB 982 4417 06",
  socials: [
    { name: "LinkedIn", href: "https://www.linkedin.com/company/northline-advisory", label: "Northline Advisory on LinkedIn" },
    { name: "X", href: "https://x.com/northlineadv", label: "Northline Advisory on X" },
  ],
};

export const offices = [
  {
    city: "London",
    role: "Headquarters",
    address: ["18 Finsbury Circus", "London EC2M 7EB", "United Kingdom"],
    phone: "+44 20 7946 0812",
    phoneHref: "tel:+442079460812",
  },
  {
    city: "Amsterdam",
    role: "Benelux & DACH",
    address: ["Keizersgracht 391", "1016 EJ Amsterdam", "Netherlands"],
    phone: "+31 20 808 4417",
    phoneHref: "tel:+31208084417",
  },
  {
    city: "New York",
    role: "North America",
    address: ["260 Madison Avenue, 8th Floor", "New York, NY 10016", "United States"],
    phone: "+1 212 555 0184",
    phoneHref: "tel:+12125550184",
  },
];

export const primaryNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Contact", href: "/contact" },
];

export const utilityNav = [
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
];

export const stats = [
  { value: "240+", label: "Engagements delivered across 14 countries" },
  { value: "94%", label: "Of clients return for a second engagement" },
  { value: "€1.2B", label: "Measured client value unlocked since 2009" },
  { value: "38", label: "Senior practitioners — no layers, no hand-offs" },
];

export const clientLogos = [
  { name: "Halloway Group", style: "serif" },
  { name: "Meridian Freight", style: "wide" },
  { name: "Alderbrook Health", style: "sans" },
  { name: "Fern & Field", style: "serifItalic" },
  { name: "Carrow Bank", style: "wide" },
  { name: "Verdant Energy", style: "sans" },
] as const;

export const testimonial = {
  quote:
    "Northline did something no consultancy had done before: they left us stronger than they found us. The plan was sharp, but the real difference was the team that built it alongside ours — and the fact that it was still standing a year later.",
  name: "Ines Vandermeer",
  role: "CEO, Meridian Freight Group",
  initials: "IV",
};

export const ctaCopy = {
  eyebrow: "Start a conversation",
  title: "Have a decision in front of you that matters?",
  body: "Tell us what you are weighing up. One of our partners will respond within one business day — no pitch deck, no obligation, just a straight read on whether we can help.",
};

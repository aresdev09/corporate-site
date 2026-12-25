export type Role = {
  title: string;
  location: string;
  type: string;
  team: string;
  description: string;
  requirements: string[];
};

export const roles: Role[] = [
  {
    title: "Senior Consultant — Strategy",
    location: "London",
    type: "Full time",
    team: "Strategy & Growth",
    description:
      "You will own a workstream on growth and commercial engagements, working directly with partners and client leadership, and turn messy evidence into a clear recommendation.",
    requirements: [
      "5+ years of strategy consulting or in-house strategy experience",
      "Commercial acumen: you are comfortable with a P&L, a model and a negotiation",
      "Evidence of leading a project or workstream end to end",
      "The right to work in the UK",
    ],
  },
  {
    title: "Manager — Data & Analytics",
    location: "Amsterdam",
    type: "Full time",
    team: "Data & Analytics",
    description:
      "You will lead the design and delivery of data strategies and management dashboards for mid-market clients, and coach analysts and client teams through both.",
    requirements: [
      "6+ years across analytics, data engineering or BI",
      "Experience with one or more of Power BI, Tableau, dbt or a modern warehouse",
      "Fluent English; Dutch or German a plus",
      "Comfortable presenting to a CFO",
    ],
  },
  {
    title: "Principal — Operations",
    location: "New York",
    type: "Full time",
    team: "Operations & Supply Chain",
    description:
      "You will lead operations engagements across North America — from diagnostics to shop-floor delivery — and take responsibility for client outcomes and the growth of the practice.",
    requirements: [
      "8–12 years in operations, manufacturing, supply chain or consulting",
      "A track record of delivering measurable EBITDA improvement",
      "Experience leading teams and building client relationships",
      "Willing to travel to client sites up to three days per week",
    ],
  },
  {
    title: "Analyst — Transactions & Due Diligence",
    location: "London",
    type: "Full time",
    team: "Transactions",
    description:
      "You will support commercial due diligence and integration projects: market research, customer interviews, data analysis and the two-page decision papers our clients read first.",
    requirements: [
      "1–3 years in corporate finance, M&A, transaction services or consulting",
      "Strong analytical and numerical skills; Excel to a high standard",
      "Curiosity about how businesses really make money",
    ],
  },
];

export const benefits = [
  {
    title: "Do work that matters",
    body: "Two or three clients at a time, never more. You will be in the room with senior leaders and see the outcome of your advice within months.",
  },
  {
    title: "Senior craft, no pyramid",
    body: "Teams of three or four. No layered approvals, no billable-hours games, no writing slides nobody reads.",
  },
  {
    title: "Grow faster than the role",
    body: "A personal development budget of £3,000 a year, an external mentor from year two, and a clear path to partner for anyone who wants it.",
  },
  {
    title: "A life outside work",
    body: "Hybrid working with a four-day office pattern, 28 days of holiday plus bank holidays, and sabbaticals after four years.",
  },
];

export const hiringSteps = [
  { step: "01", title: "Conversation", body: "A 30-minute call with a member of our people team to understand what you want from your next role." },
  { step: "02", title: "Case interview", body: "A real, current client problem discussed with a partner. No brain teasers, no tests for the sake of it." },
  { step: "03", title: "Team meeting", body: "Meet the people you would work with, and two of our clients if it helps you decide." },
  { step: "04", title: "Offer", body: "We make decisions within 48 hours — and always give feedback in person." },
];

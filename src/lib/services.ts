export type ServiceIconName =
  | "compass"
  | "circuit"
  | "chart"
  | "flow"
  | "people"
  | "briefcase";

export type Service = {
  slug: string;
  number: string;
  icon: ServiceIconName;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  approach: { title: string; body: string }[];
  outcomes: { value: string; label: string }[];
  featured: boolean;
};

export const services: Service[] = [
  {
    slug: "strategy-growth",
    number: "01",
    icon: "compass",
    title: "Strategy & Growth",
    shortTitle: "Strategy",
    tagline: "Decide where to play — and what to stop doing.",
    description:
      "We help leadership teams choose a winning position in their market, price it properly, and turn it into a plan with owners, numbers and dates. No 200-page decks: a decision, a roadmap, and the first three moves already under way.",
    image: "/images/services/strategy.jpg",
    imageAlt: "Two colleagues reviewing a strategy document and charts at a meeting table",
    deliverables: [
      "Market and competitor assessment with a clear view of where you can win",
      "Growth options analysis: build, buy, partner or exit",
      "Pricing and commercial model review",
      "3-year financial and operating plan with milestones",
      "Board-ready investment case and 90-day mobilisation plan",
    ],
    approach: [
      {
        title: "Frame the decision",
        body: "We start with the choice you actually need to make, not a blank sheet. Two weeks of interviews, analysis and market interviews to agree the real question.",
      },
      {
        title: "Test the options",
        body: "We size credible options with the data you have and the data you are missing, then pressure-test them with your commercial team and one independent lens.",
      },
      {
        title: "Commit and mobilise",
        body: "Once the route is chosen we build the plan — owners, targets, cash impact — and stay close until the first milestones are delivered.",
      },
    ],
    outcomes: [
      { value: "+12%", label: "Average revenue growth in year one" },
      { value: "6–8 wks", label: "Typical time to a board-ready plan" },
      { value: "3", label: "Growth options tested, minimum" },
    ],
    featured: true,
  },
  {
    slug: "digital-transformation",
    number: "02",
    icon: "circuit",
    title: "Digital Transformation",
    shortTitle: "Digital",
    tagline: "Technology that earns its keep.",
    description:
      "We turn a sprawling technology estate into a sequenced roadmap your CFO will fund and your teams will actually adopt. From ERP and CRM choices to automation and modern data foundations, we stay vendor-neutral and commercially ruthless.",
    image: "/images/services/digital.jpg",
    imageAlt: "Software team examining code and system architecture on screens",
    deliverables: [
      "Current-state technology and spend review",
      "Application and integration roadmap, sequenced by value",
      "Business case for each initiative, with payback period",
      "Vendor selection and negotiation support",
      "Delivery governance, architecture review and programme assurance",
    ],
    approach: [
      {
        title: "Diagnose the estate",
        body: "Six weeks, four walls off. We map spend, systems, data flows and the pain points your teams have learned to live with.",
      },
      {
        title: "Sequence by value",
        body: "Every initiative gets a business case and a slot. We phase the roadmap so that early wins fund the heavier work.",
      },
      {
        title: "Stay accountable",
        body: "We lead or assure delivery, hold vendors to the terms you signed, and track benefits against the original case.",
      },
    ],
    outcomes: [
      { value: "22%", label: "Average annual IT cost reduction" },
      { value: "4:1", label: "Typical return on transformation spend" },
      { value: "100%", label: "Vendor-neutral recommendations" },
    ],
    featured: true,
  },
  {
    slug: "data-analytics",
    number: "03",
    icon: "chart",
    title: "Data & Analytics",
    shortTitle: "Data",
    tagline: "From reporting burden to decision advantage.",
    description:
      "We help companies stop producing reports nobody reads and start running the business on a small set of trusted numbers. That includes the unglamorous work: ownership, definitions, quality, and adoption. Then, where it pays, practical AI.",
    image: "/images/services/data.jpg",
    imageAlt: "Analytics dashboard with charts and performance metrics on a laptop screen",
    deliverables: [
      "Data strategy and roadmap tied to commercial priorities",
      "Design of a single KPI model every function signs up to",
      "BI tool and architecture selection, warehouse and governance design",
      "Practical AI use cases assessed for value, effort and risk",
      "Analytics team design and enablement",
    ],
    approach: [
      {
        title: "Agree the numbers",
        body: "Four to six weeks to define the 12–15 metrics the executive team runs the business on, with one owner and one definition each.",
      },
      {
        title: "Build the backbone",
        body: "We design the data model, pipeline and reporting layer — keeping the stack small and the critical path short.",
      },
      {
        title: "Make it stick",
        body: "Dashboards only count when managers use them. We train, track adoption and retire the reports they replace.",
      },
    ],
    outcomes: [
      { value: "−60%", label: "Reduction in ad-hoc reporting requests" },
      { value: "3 wks", label: "To a first live management dashboard" },
      { value: "8 / 10", label: "Average manager adoption score" },
    ],
    featured: false,
  },
  {
    slug: "operations-supply-chain",
    number: "04",
    icon: "flow",
    title: "Operations & Supply Chain",
    shortTitle: "Operations",
    tagline: "Margin you can find without leaving the building.",
    description:
      "Most mid-market companies are sitting on 3–5 points of margin they cannot yet see. We find it in planning, purchasing, inventory, and in the daily routines that shape the shop floor — then help your people hold the gain.",
    image: "/images/services/operations.jpg",
    imageAlt: "Operations manager reviewing production schedules with a colleague",
    deliverables: [
      "End-to-end operational diagnostic and EBITDA opportunity map",
      "Demand, supply and S&OP planning improvement",
      "Procurement and supplier renegotiation programme",
      "Continuous improvement routines and shop-floor operating cadence",
      "Resilience review: critical dependencies and contingency plans",
    ],
    approach: [
      {
        title: "Go and see",
        body: "We spend time where the work happens — sites, warehouses, daily stand-ups — before we touch a spreadsheet.",
      },
      {
        title: "Find and prove",
        body: "The first 30 days focus on quick, verifiable wins that fund the programme and buy credibility.",
      },
      {
        title: "Hold the gain",
        body: "We build the routines, KPIs and capability into your management system so the improvement outlives our involvement.",
      },
    ],
    outcomes: [
      { value: "+6.4pp", label: "Average EBITDA margin improvement" },
      { value: "14 wks", label: "Typical time to first measurable result" },
      { value: "8–12×", label: "Typical ROI on the engagement" },
    ],
    featured: true,
  },
  {
    slug: "organisation-change",
    number: "05",
    icon: "people",
    title: "Organisation & Change",
    shortTitle: "Organisation",
    tagline: "Design the company your strategy needs.",
    description:
      "New strategies fail in old structures. We help you design the operating model, roles and capabilities the next phase requires — and bring your people with you instead of dragging them along.",
    image: "/images/services/change.jpg",
    imageAlt: "Team workshop with sticky notes on a whiteboard mapping a new operating model",
    deliverables: [
      "Target operating model: structure, roles, decision rights and spans",
      "Capability assessment and workforce plan",
      "Leadership team effectiveness and alignment",
      "Change and communication programme",
      "Culture and engagement measurement with follow-up",
    ],
    approach: [
      {
        title: "Start with the work",
        body: "We design from the value-creating work backwards, not from the org chart forwards.",
      },
      {
        title: "Involve the people who will run it",
        body: "Co-design with your managers gives you a model that survives contact with Monday morning.",
      },
      {
        title: "Support the transition",
        body: "From communication to line-manager toolkits, we plan and support the move as carefully as the design.",
      },
    ],
    outcomes: [
      { value: "−2", label: "Average management layers removed" },
      { value: "84%", label: "Leader-to-team change readiness score" },
      { value: "12 wks", label: "Typical operating model redesign" },
    ],
    featured: false,
  },
  {
    slug: "transactions",
    number: "06",
    icon: "briefcase",
    title: "Transactions & Due Diligence",
    shortTitle: "Transactions",
    tagline: "See what you are really buying — and what it will take to grow.",
    description:
      "We provide commercial due diligence and integration support for mid-market investors and family shareholders. You get a clear view of the numbers behind the promise and a plan to protect the value you paid for.",
    image: "/images/services/transactions.jpg",
    imageAlt: "Two business partners shaking hands after a successful negotiation",
    deliverables: [
      "Commercial due diligence: market, customers, revenue quality",
      "Operational due diligence: cost base, systems, capability",
      "Sales-side readiness and exit preparation",
      "Post-merger integration planning and synergy tracking",
      "Carve-out operating model design",
    ],
    approach: [
      {
        title: "Sharp mandate",
        body: "We agree the five questions that will change your price or your decision. Everything else is secondary.",
      },
      {
        title: "Evidence in the field",
        body: "Customer interviews, supplier calls and site visits — not just the data room.",
      },
      {
        title: "From findings to plan",
        body: "Our reports end with a 100-day plan, a synergy case and the risks most likely to bite.",
      },
    ],
    outcomes: [
      { value: "120+", label: "Transactions supported since 2014" },
      { value: "3 wks", label: "Typical turnaround for a commercial DD" },
      { value: "0", label: "Bankers or brokers on our payroll" },
    ],
    featured: false,
  },
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

export const engagementModels = [
  {
    name: "Sprint",
    duration: "4–6 weeks",
    price: "From £35k",
    summary: "A decisive, senior-led piece of work for a single high-stakes question.",
    points: ["One partner, one small team", "Clear answer in weeks, not quarters", "Board-ready outputs", "Fixed price"],
    featured: false,
  },
  {
    name: "Programme",
    duration: "3–6 months",
    price: "From £120k",
    summary: "Hands-on support to design and deliver a transformation, with your team alongside ours.",
    points: ["Partner-led weekly cadence", "Workstreams across strategy, ops and tech", "Benefit tracking built in", "Capability transfer as standard"],
    featured: true,
  },
  {
    name: "Retained advisory",
    duration: "12 months",
    price: "From £4k / month",
    summary: "An experienced partner on call as an independent sounding board for the leadership team.",
    points: ["Named partner, guaranteed access", "Monthly leadership review", "On-call for board and investment topics", "Cancel with 60 days' notice"],
    featured: false,
  },
];

export const approachSteps = [
  {
    step: "01",
    title: "Diagnose",
    body: "We listen, dig into the numbers and walk the floor. Most engagements start with two weeks of structured diagnosis before we recommend anything.",
  },
  {
    step: "02",
    title: "Decide",
    body: "We narrow the options and put a clear recommendation on the table with the challenge, the case and the risks laid out.",
  },
  {
    step: "03",
    title: "Deliver",
    body: "Our people work alongside yours on the first waves of change. We stay accountable for measurable outcomes, not deliverables.",
  },
  {
    step: "04",
    title: "Embed",
    body: "We build the routines, metrics and skills into your organisation, then step back. That is what makes us worth the fee.",
  },
];

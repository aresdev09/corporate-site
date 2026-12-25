export type CaseStudy = {
  slug: string;
  industry: string;
  client: string;
  clientProfile: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  services: string[];
  duration: string;
  geography: string;
  challenge: string[];
  approach: { title: string; body: string }[];
  outcome: string[];
  metrics: { value: string; label: string }[];
  quote: { text: string; name: string; role: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "halloway-group",
    industry: "Manufacturing",
    client: "Halloway Group",
    clientProfile: "Precision components, UK & Czech Republic · £184M revenue · 1,100 employees",
    title: "A precision manufacturer rebuilt its margin from the shop floor up",
    summary:
      "Halloway's order book was full but its margin had thinned for three consecutive years. We found £21M of annualised value hiding in planning, purchasing and machine downtime — and delivered most of it in six months.",
    image: "/images/cases/manufacturing.jpg",
    imageAlt: "Engineer reviewing technical drawings and precision-machined components at a workbench",
    featured: true,
    services: ["Operations & Supply Chain", "Data & Analytics"],
    duration: "7 months",
    geography: "United Kingdom, Czech Republic",
    challenge: [
      "Halloway Group supplies machined components to aerospace and energy customers. Between 2022 and 2024, demand grew 18% while EBITDA margin fell from 12.8% to 9.1%. The board had a clear sense that the problem lived somewhere in the factory — but three previous internal improvement programmes had produced reports rather than savings.",
      "Pricing had been raised twice, orders were consistently late, and overtime had become the default planning tool. The commercial team blamed operations; operations blamed expedited purchasing. Nobody had a shared set of numbers to settle the argument.",
    ],
    approach: [
      { title: "Diagnose with the people who run the plant", body: "Two weeks on site across both facilities — shadowing planners, buyers and shift leaders, and rebuilding the cost-to-serve model from the general ledger up." },
      { title: "Fix planning first", body: "We introduced a single S&OP cadence with one demand forecast and one capacity plan, replacing eleven departmental spreadsheets with a weekly 90-minute decision forum." },
      { title: "Retender the tail", body: "The top 40 suppliers represented 8% of spend but 40% of expediting cost. Working with the procurement lead, we consolidated and renegotiated, cutting rush orders by two-thirds." },
      { title: "Put downtime on the board", body: "A simple hourly OEE feed from the CNC cells gave shift leaders and the board the same live view. Machine availability moved from 71% to 86% in five months." },
    ],
    outcome: [
      "EBITDA margin recovered to 15.5% within two quarters, £21M of annualised savings identified and £17M realised in the first year. On-time-in-full delivery rose from 82% to 97%, overtime fell by 41%, and the S&OP forum is still running monthly — led by Halloway's own planning director.",
    ],
    metrics: [
      { value: "+6.4pp", label: "EBITDA margin improvement" },
      { value: "£21M", label: "Annualised value identified" },
      { value: "97%", label: "On-time-in-full delivery" },
    ],
    quote: {
      text: "They did not arrive with a template. They spent time on the floor, asked hard questions, and then helped us fix the things we had been arguing about for years.",
      name: "Rachel Thorne",
      role: "Chief Executive, Halloway Group",
    },
  },
  {
    slug: "meridian-freight",
    industry: "Logistics",
    client: "Meridian Freight Group",
    clientProfile: "European freight & warehousing · €410M revenue · 22 sites",
    title: "A freight group turned network complexity into a 19% cost advantage",
    summary:
      "Meridian had grown through acquisition into 22 sites and four operating systems. We redesigned the network and the planning model, cutting cost per shipment by 19% while raising service levels.",
    image: "/images/cases/logistics.jpg",
    imageAlt: "Container terminal at a port with cranes and stacked shipping containers",
    featured: true,
    services: ["Operations & Supply Chain", "Digital Transformation"],
    duration: "9 months",
    geography: "Netherlands, Belgium, Germany",
    challenge: [
      "Twelve acquisitions in eight years had left Meridian with 22 depots, four transport management systems and no single view of network cost. The same lane could be planned five different ways depending on which legacy business handled it. Integration had been deliberately slow to avoid disrupting customers — but the cost of that caution had reached €28M a year.",
      "The executive team wanted a five-year technology replacement. We argued for a different order: simplify the network and the operating model first, then let the technology decision follow.",
    ],
    approach: [
      { title: "Build one cost model", body: "A single lane-level profitability model across all 22 sites showed that 31% of routes were loss-making and 14% of volume carried 80% of the margin." },
      { title: "Redesign the network", body: "We closed four depots, converted two to cross-docks and rebalanced line-haul schedules. Every change was modelled for service impact before it was made." },
      { title: "One planning model", body: "A common transport planning process and KPI set went live in eight weeks, ahead of any system change. The four TMS platforms were then wrapped behind one integration layer instead of being replaced." },
      { title: "Make service visible", body: "Live OTIF dashboards and a daily exception call gave the customer team the data to resolve issues before customers called." },
    ],
    outcome: [
      "Cost per shipment fell 19% and OTIF rose from 93.1% to 99.1%. The technology programme was rescoped from an estimated €14M replacement to a €3.2M integration — a decision that alone paid for the engagement twelve times over.",
    ],
    metrics: [
      { value: "−19%", label: "Cost per shipment" },
      { value: "99.1%", label: "On-time-in-full" },
      { value: "€3.2M", label: "Tech spend, down from €14M" },
    ],
    quote: {
      text: "Northline did something no consultancy had done before: they left us stronger than they found us. The plan was sharp, but the real difference was the team that built it alongside ours.",
      name: "Ines Vandermeer",
      role: "Chief Executive, Meridian Freight Group",
    },
  },
  {
    slug: "alderbrook-health",
    industry: "Healthcare",
    client: "Alderbrook Health",
    clientProfile: "Private clinic network, UK · £96M revenue · 14 clinics",
    title: "A clinic network cut waiting times in half without adding capacity",
    summary:
      "Patient demand was growing faster than Alderbrook could hire. By redesigning scheduling around patient need rather than clinician convenience, we doubled throughput — and improved patient satisfaction.",
    image: "/images/cases/healthcare.jpg",
    imageAlt: "Healthcare professional reviewing patient notes in a bright modern clinic",
    featured: false,
    services: ["Operations & Supply Chain", "Organisation & Change"],
    duration: "6 months",
    geography: "United Kingdom",
    challenge: [
      "Alderbrook's 14 clinics had a 34-day average wait for an initial consultation, and a patient satisfaction score sliding from 4.6 to 3.9. Recruitment of clinicians was capped by a national shortage, so adding capacity was not an option. Cancellations and no-shows ran at 14%, and clinic templates left large gaps in clinician calendars.",
      "The executive team had already tried a central call centre. It had made the experience worse and the wait times longer.",
    ],
    approach: [
      { title: "Map the patient journey", body: "We followed 40 patients end-to-end and timed every step. The find: the average patient made 4.2 touches to book and rebook, and 70% of cancellations happened more than 48 hours out." },
      { title: "Redesign the appointment shapes", body: "Working with the clinical leadership, we introduced tiered consultation lengths, group follow-ups for routine cases and a simple digital rescheduling flow." },
      { title: "Pool the clinics", body: "Appointments were moved into shared virtual pools across the network, so a freed slot in one city could be offered to any waiting patient." },
      { title: "Rethink the role of the front desk", body: "We redesigned the clinical administrative role and trained 46 people as patient coordinators, with a monthly operating review across sites." },
    ],
    outcome: [
      "The average wait fell from 34 days to 16, and appointment throughput rose 31% with no increase in clinical headcount. Cancellations dropped to 5%, and the patient satisfaction score recovered to 4.7. Alderbrook has since rolled the model into two newly acquired clinics.",
    ],
    metrics: [
      { value: "−52%", label: "Average waiting time" },
      { value: "+31%", label: "Appointment throughput" },
      { value: "4.7/5", label: "Patient satisfaction" },
    ],
    quote: {
      text: "Our clinicians were sceptical, and rightly so. The team worked with them rather than around them, and the results won the argument.",
      name: "Dr. Owen Marshall",
      role: "Medical Director, Alderbrook Health",
    },
  },
  {
    slug: "fern-and-field",
    industry: "Retail",
    client: "Fern & Field",
    clientProfile: "Omnichannel homeware retail · £220M revenue · 140 stores",
    title: "A 140-store retailer became genuinely omnichannel in nine months",
    summary:
      "Fern & Field's stores, website and warehouse each ran their own view of stock. We rebuilt the operating model around a single inventory truth — and online revenue grew 27%.",
    image: "/images/cases/retail.jpg",
    imageAlt: "Homeware store interior with shelves of ceramics and a customer browsing",
    featured: false,
    services: ["Digital Transformation", "Data & Analytics"],
    duration: "9 months",
    geography: "United Kingdom, Ireland",
    challenge: [
      "Stores held 60% of inventory but could not sell from it. Online stockouts of bestsellers sat at 18% while the same items gathered dust three miles away. Click-and-collect existed as a website feature but was not integrated with store replenishment, so staff were regularly searching shelves for orders the system claimed were ready.",
      "The board had approved a €6M replatforming programme. We asked to pause it and fix the operating model first — a request that was, initially, not welcomed.",
    ],
    approach: [
      { title: "One inventory truth", body: "We defined a single stock ledger and unified inventory ownership under the supply chain director, ending the commercial tug-of-war between channels." },
      { title: "Make stores a fulfilment channel", body: "Ship-from-store, click-and-collect and returns-anywhere were piloted in eight stores, with new pick, pack and handover routines and a simple incentive for staff." },
      { title: "Replan the range", body: "A demand-signal review cut long-tail SKUs by 22% and moved replenishment to weekly, freeing shelf space and cash." },
      { title: "Only then replatform", body: "With clean data and agreed processes, the website replatform was re-sequenced to a phased, lower-cost rollout." },
    ],
    outcome: [
      "Online revenue grew 27% with click-and-collect attached to 18% of web orders. Stockouts fell to 6% and total inventory dropped by £11M. The replatforming budget was reduced by 40%.",
    ],
    metrics: [
      { value: "+27%", label: "Online revenue growth" },
      { value: "−34%", label: "Bestseller stockouts" },
      { value: "£11M", label: "Inventory released" },
    ],
    quote: {
      text: "The most valuable thing they did was stop us spending money. Then they helped us spend less of it, better.",
      name: "Harriet Clarke",
      role: "Chief Operating Officer, Fern & Field",
    },
  },
  {
    slug: "carrow-bank",
    industry: "Financial Services",
    client: "Carrow Bank",
    clientProfile: "SME lending bank · £1.6B loan book · 420 employees",
    title: "A challenger bank cut SME loan decisions from days to minutes",
    summary:
      "Carrow's credit team was drowning in manual data entry, while brokers took their clients to faster competitors. We redesigned the lending journey and its credit automation — tripling approval speed to 4 minutes.",
    image: "/images/cases/financial.jpg",
    imageAlt: "Finance professional analysing lending data and financial reports at a desk",
    featured: false,
    services: ["Digital Transformation", "Data & Analytics"],
    duration: "8 months",
    geography: "United Kingdom",
    challenge: [
      "A £3M loan to a bakery took Carrow 3.4 days to decide, with 11 hand-offs between sales, credit and operations. Only 18% of applications were auto-approved, and underwriting staff spent their days rekeying the same figures from bank statements and management accounts.",
      "The bank was losing broker accounts to two newer competitors. It needed to decide quickly without loosening its credit standards — a balance it would not compromise on.",
    ],
    approach: [
      { title: "Redesign the journey first", body: "We mapped the end-to-end journey with underwriters and brokers, removing four hand-offs and a duplicated data-entry step before any technology was touched." },
      { title: "Automate the right steps", body: "Working with the credit risk team, we defined a rules engine for the 62% of applications that fit clear policy criteria, with full audit trails and human review retained for exceptions." },
      { title: "Give underwriters the numbers, not the spreadsheets", body: "Cash flow, credit bureau and covenant data were brought into one underwriting view with automatic flagging of anomalies." },
      { title: "Train the human side", body: "Underwriters were reskilled from data processing to complex-case judgement. Redundancy was ruled out from day one — the team grew the book without growing headcount." },
    ],
    outcome: [
      "Median decision time fell from 3.4 days to 4 minutes for standard applications, while manual interventions dropped 55%. Cost to serve fell 41% per loan and the broker Net Promoter Score rose 22 points. Credit losses have not increased since launch.",
    ],
    metrics: [
      { value: "4 min", label: "Median decision time, from 3.4 days" },
      { value: "−41%", label: "Cost to serve per loan" },
      { value: "+22", label: "Broker NPS improvement" },
    ],
    quote: {
      text: "They understood the regulator, the risk team and the broker all at once. That is rarer than it should be.",
      name: "Sanjay Mehta",
      role: "Chief Risk Officer, Carrow Bank",
    },
  },
  {
    slug: "verdant-energy",
    industry: "Energy",
    client: "Verdant Energy",
    clientProfile: "Renewable energy developer · €2.4B pipeline · 5 markets",
    title: "Five countries, one operating model — without slowing the pipeline",
    summary:
      "Verdant's rapid expansion across five European markets had produced five ways of working and a fragile pipeline. We designed a common operating model and phase-gate process that cut approval time by a week per project.",
    image: "/images/cases/energy.jpg",
    imageAlt: "Solar panel array under a clear sky at a renewable energy site",
    featured: false,
    services: ["Organisation & Change", "Strategy & Growth"],
    duration: "5 months",
    geography: "Germany, Spain, Poland, Netherlands, France",
    challenge: [
      "Verdant develops solar and onshore wind projects and had grown from two to five markets in three years. Each country operated with its own governance, assumptions and grid-connection approach. Development directors reported to the centre, but decisions took months to surface, and two flagship projects had slipped because of avoidable grid-connection delays.",
      "The founder-CEO wanted to scale without losing the entrepreneurial speed that had got the company this far. The leadership team wanted clarity on who decided what.",
    ],
    approach: [
      { title: "Design the target operating model", body: "Working with the country directors, we designed a market-led model: a central development playbook, local delivery teams, and a single investment committee with clear thresholds." },
      { title: "One phase-gate process", body: "We built a five-stage project lifecycle with standard deliverables, a shared risk register and linked decision rights — piloted in Spain before a Europe-wide rollout." },
      { title: "Rebuild the investment committee", body: "Decision papers were standardised to two pages with a financial appendix. Monthly meetings were replaced with a fortnightly standing date and written approvals on file." },
      { title: "Develop the leaders", body: "A targeted development programme for the five country directors — with peer mentoring and a 360 review at six months — accompanied the new structure." },
    ],
    outcome: [
      "Project approval time fell by 22 days on average, and the shared risk register flagged two grid-connection risks before they became delays. The leadership team reported a materially clearer decision landscape, and Verdant's pipeline converted from 1.8 GW to 2.4 GW in 12 months while headcount grew only 9%.",
    ],
    metrics: [
      { value: "−22 days", label: "Average project approval time" },
      { value: "2.4 GW", label: "Pipeline in 12 months, from 1.8 GW" },
      { value: "+9%", label: "Headcount growth only" },
    ],
    quote: {
      text: "We grew up without losing what made us different. I did not think both were possible.",
      name: "Koen Visser",
      role: "Founder & CEO, Verdant Energy",
    },
  },
];

export const caseBySlug = Object.fromEntries(caseStudies.map((c) => [c.slug, c]));
export const caseIndustries = ["All", ...Array.from(new Set(caseStudies.map((c) => c.industry)))];

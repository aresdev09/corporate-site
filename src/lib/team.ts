export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  image: string;
  linkedin: string;
  email: string;
  focus: string[];
};

export const team: TeamMember[] = [
  {
    slug: "eleanor-hart",
    name: "Eleanor Hart",
    role: "Managing Partner",
    location: "London",
    bio: "Eleanor founded Northline in 2009 after a decade in corporate development. She leads the firm's strategy practice and has advised more than 60 leadership teams on their most consequential decisions.",
    image: "/images/team/eleanor-hart.jpg",
    linkedin: "https://www.linkedin.com/in/eleanor-hart-northline",
    email: "eleanor.hart@northlineadvisory.com",
    focus: ["Strategy", "Board advisory"],
  },
  {
    slug: "marcus-okafor",
    name: "Marcus Okafor",
    role: "Partner, Strategy & Growth",
    location: "London",
    bio: "Marcus specialises in commercial strategy and pricing for B2B companies. He has helped manufacturers and distributors across Europe reprice, reposition and grow without losing their best customers.",
    image: "/images/team/marcus-okafor.jpg",
    linkedin: "https://www.linkedin.com/in/marcus-okafor-northline",
    email: "marcus.okafor@northlineadvisory.com",
    focus: ["Growth", "Pricing"],
  },
  {
    slug: "priya-raman",
    name: "Priya Raman",
    role: "Partner, Digital & Technology",
    location: "Amsterdam",
    bio: "Priya leads our digital practice. A former CTO in a private-equity-backed group, she is equally at home in an architecture review and a boardroom, and she has never recommended a system she would not run herself.",
    image: "/images/team/priya-raman.jpg",
    linkedin: "https://www.linkedin.com/in/priya-raman-northline",
    email: "priya.raman@northlineadvisory.com",
    focus: ["Digital", "AI adoption"],
  },
  {
    slug: "daniel-lindqvist",
    name: "Daniel Lindqvist",
    role: "Director, Operations",
    location: "Amsterdam",
    bio: "Daniel spent twelve years running supply chains for industrial groups before moving to advisory. He is at his best on a warehouse floor, surrounded by the people who make the numbers happen.",
    image: "/images/team/daniel-lindqvist.jpg",
    linkedin: "https://www.linkedin.com/in/daniel-lindqvist-northline",
    email: "daniel.lindqvist@northlineadvisory.com",
    focus: ["Operations", "Supply chain"],
  },
  {
    slug: "sofia-marchetti",
    name: "Sofia Marchetti",
    role: "Director, Data & Analytics",
    location: "Amsterdam",
    bio: "Sofia turns messy data estates into trusted management information. She has built and led analytics teams on both sides of the table, and is impatient with dashboards that change no decisions.",
    image: "/images/team/sofia-marchetti.jpg",
    linkedin: "https://www.linkedin.com/in/sofia-marchetti-northline",
    email: "sofia.marchetti@northlineadvisory.com",
    focus: ["Data", "Analytics"],
  },
  {
    slug: "james-whitfield",
    name: "James Whitfield",
    role: "Principal, Transactions",
    location: "London",
    bio: "James leads our due diligence work for investors and family shareholders. He has supported more than 80 transactions, and is known for being the person who asks the awkward question first.",
    image: "/images/team/james-whitfield.jpg",
    linkedin: "https://www.linkedin.com/in/james-whitfield-northline",
    email: "james.whitfield@northlineadvisory.com",
    focus: ["Due diligence", "Integration"],
  },
  {
    slug: "amara-nwosu",
    name: "Amara Nwosu",
    role: "Senior Manager, Organisation & Change",
    location: "New York",
    bio: "Amara works with leadership teams on operating model design and the human side of transformation. She has a gift for making difficult conversations productive and change feel possible.",
    image: "/images/team/amara-nwosu.jpg",
    linkedin: "https://www.linkedin.com/in/amara-nwosu-northline",
    email: "amara.nwosu@northlineadvisory.com",
    focus: ["Operating model", "Change"],
  },
  {
    slug: "thomas-berg",
    name: "Thomas Berg",
    role: "Head of People & Operations",
    location: "London",
    bio: "Thomas runs the firm — from how we hire and develop consultants to how we deliver engagements on time. He is the reason clients see the same standard of team on every piece of work.",
    image: "/images/team/thomas-berg.jpg",
    linkedin: "https://www.linkedin.com/in/thomas-berg-northline",
    email: "thomas.berg@northlineadvisory.com",
    focus: ["Talent", "Delivery quality"],
  },
];

export const values = [
  {
    title: "Candour over comfort",
    body: "If we do not believe the plan, we say so — in the meeting, not in a follow-up memo. Our clients pay for an honest second opinion.",
  },
  {
    title: "Evidence before opinion",
    body: "Strong views are welcome. They still have to survive the data, the customer calls and the site visits.",
  },
  {
    title: "Small teams, senior attention",
    body: "You get the people you met in the pitch. No leverage pyramid, no rotating analysts, no hand-off to the B-team.",
  },
  {
    title: "Built to be handed over",
    body: "We measure success by what remains once we leave: routines, capability and results that do not need a consultant to continue.",
  },
  {
    title: "Commercial at the core",
    body: "Every recommendation is tested against cash, margin and risk. Good ideas that do not move the P&L are hobbies, not strategies.",
  },
];

export const timeline = [
  { year: "2009", title: "Northline is founded", body: "Eleanor Hart opens the firm in a two-room office in Finsbury Circus with three clients and one conviction: mid-market companies deserve the same quality of advice as the FTSE 100." },
  { year: "2012", title: "Operations practice launched", body: "Daniel Lindqvist joins to build the operations practice. The first shop-floor programme returns 5.1 points of margin in seven months." },
  { year: "2015", title: "Amsterdam office opens", body: "The firm crosses the Channel to serve Benelux and DACH clients. Today the Amsterdam team is our largest outside London." },
  { year: "2018", title: "Digital & Data practice", body: "Priya Raman and Sofia Marchetti launch our digital and analytics practices, bringing technology to the heart of the strategy conversation." },
  { year: "2021", title: "New York office opens", body: "Northline establishes a North American presence to support transatlantic clients and private-equity sponsors." },
  { year: "2023", title: "200th engagement delivered", body: "We mark 200 projects by donating 200 days of advisory time to mid-market charities through the Northline Foundation." },
  { year: "2025", title: "Certified B Corporation", body: "Northline becomes a Certified B Corporation and commits to publishing the measured impact of every engagement we deliver." },
];

export const leadershipMessage = {
  quote:
    "I started Northline because I kept meeting capable leadership teams who were being sold complexity. Sixteen years and more than 200 engagements later, the idea has not changed: hire experienced people, tell the truth, and stay until the result is real.",
  name: "Eleanor Hart",
  role: "Founder & Managing Partner",
  image: "/images/team/eleanor-hart.jpg",
};

export const credibility = [
  { label: "Certified B Corporation", year: "2025" },
  { label: "ISO 27001 certified", year: "2024" },
  { label: "Management Consultancies Association member", year: "2011" },
  { label: "Carbon neutral, Scope 1–3", year: "2024" },
];

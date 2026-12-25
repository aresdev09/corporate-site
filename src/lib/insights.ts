export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateLabel: string;
  readTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: ArticleBlock[];
};

export const articles: Article[] = [
  {
    slug: "operating-model-is-the-strategy",
    title: "The operating model is the strategy",
    category: "Strategy",
    date: "2026-11-18",
    dateLabel: "18 November 2026",
    readTime: "8 min read",
    author: "Eleanor Hart",
    authorRole: "Managing Partner",
    excerpt:
      "Most strategies fail in the twelve months after the launch meeting — not because the thinking was wrong, but because the company was never redesigned to carry it out.",
    image: "/images/insights/operating-model.jpg",
    imageAlt: "Laptop displaying performance analytics beside a notebook on a desk",
    body: [
      { type: "paragraph", text: "Ask a leadership team what their strategy is and most will hand you a deck. Ask them who decides whether a customer gets a non-standard discount, who owns the forecast, or which projects get funded when cash is tight, and the answer is frequently less clear. The gap between those two answers is where value quietly leaks out of a company." },
      { type: "paragraph", text: "Over the last five years we have reviewed the operating models of more than a hundred mid-market businesses. The pattern is consistent: strategy is treated as a document, while the operating model — the way work is organised, decisions are taken and performance is managed — evolves by accident. The result is a company that is aiming at a new target while being steered by its old habits." },
      { type: "heading", text: "Three symptoms to look for" },
      { type: "list", items: ["Decisions escalate beyond the level they should. A pricing exception reaches the board; a hiring approval takes three weeks.", "The management pack is large but contested. Two functions report different versions of the same number, so meetings are spent reconciling rather than deciding.", "Change lives inside projects. Improvement only happens when a programme pays for it, and stops when the programme ends."] },
      { type: "paragraph", text: "None of these problems looks like a strategy problem. Each one is a design flaw in the operating model: decision rights that are unclear, accountability for key numbers that is split, or management routines that exist to report rather than to decide." },
      { type: "heading", text: "Start with the work, not the org chart" },
      { type: "quote", text: "Design the operating model around the twenty decisions that create the most value, and most of the structure question answers itself." },
      { type: "paragraph", text: "When we redesign an operating model we start with a list of the decisions that most affect value: what to sell, at what price, to whom, with what capacity, at what level of risk. For each one we agree who recommends, who decides, who must be consulted and what data informs the choice. Only then do we draw lines and boxes." },
      { type: "paragraph", text: "That order matters. An operating model built from the org chart produces a different structure for every executive's personal experience. A model built from decisions produces something a whole leadership team can defend — and a company that can execute a strategy without fighting itself." },
      { type: "heading", text: "What to do Monday morning" },
      { type: "paragraph", text: "Pick one recurring decision — pricing approvals work well — and follow it from request to resolution for ten cases. Note who was involved, how long it took and what information was used. If the answer surprises the executive team, you have found the right place to start." },
    ],
  },
  {
    slug: "what-mid-market-leaders-get-wrong-about-ai",
    title: "What mid-market leaders get wrong about AI adoption",
    category: "Technology",
    date: "2026-10-14",
    dateLabel: "14 October 2026",
    readTime: "6 min read",
    author: "Priya Raman",
    authorRole: "Partner, Digital & Technology",
    excerpt:
      "The companies getting real value from AI are not the ones with the largest pilots. They are the ones that started with a very specific kind of problem.",
    image: "/images/insights/ai-adoption.jpg",
    imageAlt: "Team working together around a table in a bright modern office",
    body: [
      { type: "paragraph", text: "There is a moment we see in almost every AI conversation with a mid-market leadership team. Someone asks whether the company is 'doing enough on AI'. The board is uncertain, a competitor mentioned it on an earnings call, and a pilot is proposed. Six months later the pilot has produced an interesting demo and no P&L impact." },
      { type: "paragraph", text: "It is not a failure of technology. It is a failure of framing. 'Adopting AI' is not a problem any business needs solving. 'Our quotes take four days to produce' is." },
      { type: "heading", text: "Start with the workflow, not the model" },
      { type: "paragraph", text: "The useful question is not where AI could go, but where work is already slow, repetitive and expensive. Our clients have obtained the greatest returns in document-heavy processes: supplier onboarding, claims handling, contract review, first-draft customer responses and internal knowledge search. In each case the process was already a pain point before anyone mentioned AI." },
      { type: "heading", text: "The four questions we ask before any AI investment" },
      { type: "list", items: ["What is the current cost or cycle time of this task, measured?", "Who is accountable for the output, and what happens when it is wrong?", "Would a simpler automation get 70% of the benefit for 20% of the effort?", "How will we know at 90 days whether this is working?"] },
      { type: "quote", text: "If a use case works only when nothing goes wrong, it is a demo — not a business case." },
      { type: "paragraph", text: "The second common error is organisational. When AI is placed in a central 'innovation' team, it is separated from the people who own the process and the budget. High-performing implementations sit in the function, with a product owner from the business and a clear operational metric, supported by a small central team that sets standards and reusable components." },
      { type: "heading", text: "Keep the setting and the plumbing simple" },
      { type: "paragraph", text: "Regulated companies need audits, permissioning and vendor review. But the standards do not have to be complicated. A written policy on approved tools, a clear rule about what data may enter a model, and a named owner for each use case will cover most of the risk. Bureaucracy is not governance." },
      { type: "paragraph", text: "For most mid-market companies the question in the coming year is not whether to use AI, but whether they will use it on the problems that matter. The organisations that win will be the ones that can point to a process, a number and an owner before they point to a model." },
    ],
  },
  {
    slug: "pricing-is-the-fastest-lever",
    title: "Pricing is the fastest lever you are not pulling",
    category: "Commercial",
    date: "2026-09-23",
    dateLabel: "23 September 2026",
    readTime: "7 min read",
    author: "Marcus Okafor",
    authorRole: "Partner, Strategy & Growth",
    excerpt:
      "A one percent price improvement typically does more for operating profit than a ten percent cut in volume costs. Yet most mid-market companies review price once a year, and then only to follow competitors.",
    image: "/images/insights/pricing.jpg",
    imageAlt: "Financial analyst reviewing pricing spreadsheets with a calculator nearby",
    body: [
      { type: "paragraph", text: "In our work with manufacturers, distributors and B2B service providers, pricing is almost always the largest untapped source of margin. The reason is arithmetic: for a typical company with 10% operating margin, a 1% price improvement produces roughly a 10% increase in operating profit. To obtain the same result through cost reduction, you would need to cut billions of indirect spend — or, more realistically, several rounds of hard and unpopular cost work." },
      { type: "paragraph", text: "Price is also where years of small, rational-seeming decisions accumulate: a discount here to keep a customer, a price match there, a legacy rate left unchanged since 2019. Individually each decision made sense. Together they have quietly moved the company's effective price to a place no one chose." },
      { type: "heading", text: "The pocket price problem" },
      { type: "paragraph", text: "The single most powerful exercise we run is the pocket-price waterfall. For every order over the last twelve months we reconstruct the price the customer actually paid after terms, rebates, bonuses, freight allowances and early-payment discounts. In the last twenty analyses, the spread between the highest and lowest pocket price for the same product was between 18% and 42%. In every case, the leadership team was surprised." },
      { type: "quote", text: "The list price is a wish. The pocket price is the truth — and most companies have never measured it." },
      { type: "heading", text: "What good pricing work looks like" },
      { type: "list", items: ["Segment by willingness to pay and cost to serve, not by revenue size.", "Set target pocket prices by segment and track them monthly, not annually.", "Give sales clear guardrails and a fast escalation path for exceptions.", "Fix the discount architecture before raising list prices.", "Communicate increases with a reason, a calculation and a date."] },
      { type: "paragraph", text: "Price increases are uncomfortable. The work that makes them succeed is rarely the number itself — it is the preparation. We identify which customers value what, prepare the arithmetic each account manager needs, and rehearse the conversation before the first email goes out. Companies that do this report attrition far below what they feared, and the customers who stay are more profitable and often easier to serve." },
      { type: "paragraph", text: "If you have not reviewed your effective pricing in the last eighteen months, the largest single lever available to you is probably sitting untouched in your own invoice data." },
    ],
  },
  {
    slug: "due-diligence-before-the-data-room-opens",
    title: "Due diligence starts before the data room opens",
    category: "Transactions",
    date: "2026-09-02",
    dateLabel: "2 September 2026",
    readTime: "5 min read",
    author: "James Whitfield",
    authorRole: "Principal, Transactions",
    excerpt:
      "The best commercial due diligence does not begin with the data room. It begins with a list of the four or five questions that would most change the price or the decision.",
    image: "/images/insights/due-diligence.jpg",
    imageAlt: "Business professionals working through documents at a meeting table",
    body: [
      { type: "paragraph", text: "A data room is a beautifully organised place to avoid making a decision. There are hundreds of documents, every one of them relevant, and a deadline. The teams who get the most from due diligence are those who know precisely what they are looking for before they open the first folder." },
      { type: "paragraph", text: "When we start a commercial due diligence, the first deliverable is not a workplan. It is a one-page memo naming the four or five questions that would most change the valuation or the decision to proceed. Typical examples: Is the top customer's contract truly long-term? Is the growth coming from the market or from price? Can the founder's relationships be transferred? How much of the margin is genuine?" },
      { type: "heading", text: "Triangulate everything" },
      { type: "paragraph", text: "The data room tells you what management wants you to know. The field tells you what is happening. We insist on customer interviews, distributor conversations and site visits in every commercial assignment. The divergence between the two is where the real value of the work sits." },
      { type: "quote", text: "If management's story and the data agree perfectly, one of them is not being read carefully." },
      { type: "heading", text: "Four red flags we always test" },
      { type: "list", items: ["Revenue concentration that is increasing, not decreasing.", "Gross margin improving in a year when input costs rose and price did not.", "A management team where every decision passes through one person.", "Maintenance capex below depreciation for three consecutive years."] },
      { type: "paragraph", text: "None of these is fatal on its own. Each needs an explanation and a plan. The point of due diligence is not to produce a document that covers everything — it is to give the buyer or investor the confidence to say yes, or the evidence to pay a different price." },
    ],
  },
];

export const articleBySlug = Object.fromEntries(articles.map((a) => [a.slug, a]));

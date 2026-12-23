export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  icon: "layers" | "compass" | "cpu" | "sparkles" | "barChart" | "trendingUp";
  category: "Finance" | "Technology" | "Growth";
  overview: string;
  deliverables: string[];
  outcomes: string[];
  idealFor: string;
}

export interface ApproachStep {
  number: string;
  title: string;
  shortDescription: string;
  detail: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  tag: string;
  summary: string;
  challenges: string[];
  howWeHelp: string;
  focusMetrics: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "accounting-financial-operations",
    title: "Accounting & Financial Operations",
    shortDescription:
      "Bookkeeping, financial reporting and accounting process optimization.",
    icon: "layers",
    category: "Finance",
    overview:
      "Accurate, timely financials are the operating system of every durable company. We modernize close workflows, standardize charts of accounts, and build audit-ready reporting so leadership never flies blind.",
    deliverables: [
      "Monthly close management and GAAP-aligned financial reporting",
      "Chart of accounts architecture and multi-entity consolidation",
      "AP/AR workflow streamlining and automated bank reconciliations",
      "Close-cycle documentation and internal control frameworks",
    ],
    outcomes: [
      "Faster, predictable monthly close cycles",
      "Clean financials ready for lenders, boards, and diligence",
      "Zero manual spreadsheet reconciliation bottlenecks",
    ],
    idealFor: "Growing businesses outgrowing ad-hoc bookkeeping or delayed monthly financials.",
  },
  {
    id: "fractional-cfo-advisory",
    title: "Fractional CFO & Advisory",
    shortDescription:
      "Financial strategy, forecasting, budgeting and executive-level support.",
    icon: "compass",
    category: "Finance",
    overview:
      "Get senior financial leadership without the full-time executive overhead. We partner directly with founders and operators on cash management, capital allocation, board reporting, and strategic scenario planning.",
    deliverables: [
      "Rolling 13-week cash flow and multi-year financial forecasts",
      "Annual operating budgets and department-level accountability",
      "Board decks, investor updates, and debt/equity raise readiness",
      "Pricing, margin, and unit economics advisory",
    ],
    outcomes: [
      "Confident hiring, pricing, and capital allocation decisions",
      "Clear runway visibility under best-, base-, and downside cases",
      "Institutional-grade financial narrative for stakeholders",
    ],
    idealFor: "Founders and CEOs navigating inflection points, expansion, or capital planning.",
  },
  {
    id: "financial-systems-implementation",
    title: "Financial Systems Implementation",
    shortDescription:
      "Accounting software, ERP systems and financial technology integration.",
    icon: "cpu",
    category: "Technology",
    overview:
      "Disconnected tools create silent operational drag. We architect, migrate, and integrate modern finance stacks—connecting ERP, billing, spend management, payroll, and banking into one reliable source of truth.",
    deliverables: [
      "ERP and accounting platform selection, migration, and configuration",
      "Spend management, corporate card, and AP automation rollouts",
      "Billing, CRM, payroll, and inventory system integrations",
      "Data hygiene standards and team enablement playbooks",
    ],
    outcomes: [
      "Real-time visibility across revenue, spend, and cash",
      "Elimination of duplicate data entry across disconnected apps",
      "Scalable infrastructure that supports 3x–5x transaction volume",
    ],
    idealFor: "Companies migrating off legacy setups or stitching together fragmented financial tools.",
  },
  {
    id: "ai-business-automation",
    title: "AI & Business Automation",
    shortDescription:
      "Intelligent workflows, process automation and operational efficiency.",
    icon: "sparkles",
    category: "Technology",
    overview:
      "We apply practical AI and deterministic automation where it actually moves the needle—eliminating repetitive back-office tasks, accelerating data extraction, and building reliable internal workflows with human oversight.",
    deliverables: [
      "Workflow audits to pinpoint high-ROI automation candidates",
      "Automated invoice processing, categorization, and exception routing",
      "AI-assisted variance commentary and executive reporting pipelines",
      "Cross-functional workflow orchestration across finance and operations",
    ],
    outcomes: [
      "Reclaimed hours every week across finance and ops teams",
      "Lower error rates in high-volume administrative processes",
      "Higher revenue per employee without sacrificing control",
    ],
    idealFor: "Teams buried in manual data handling who want pragmatic, measurable automation.",
  },
  {
    id: "financial-planning-analysis",
    title: "Financial Planning & Analysis",
    shortDescription:
      "Performance dashboards, profitability analysis and financial modeling.",
    icon: "barChart",
    category: "Growth",
    overview:
      "Numbers only create value when they inform action. We translate raw ledger and operational data into clear executive dashboards, cohort analyses, and driver-based models that illuminate what drives profit.",
    deliverables: [
      "Executive KPI dashboards with live variance tracking",
      "Customer, product, channel, and SKU-level profitability analysis",
      "Driver-based three-statement models and sensitivity scenarios",
      "Monthly budget-vs-actual reviews with clear action items",
    ],
    outcomes: [
      "Instant clarity on which products, clients, or channels generate margin",
      "Faster response to cost creep or revenue shifts",
      "Shared metrics language across leadership",
    ],
    idealFor: "Leadership teams ready to move from backward-looking reports to forward-looking decisions.",
  },
  {
    id: "business-growth-strategy",
    title: "Business Growth & Strategy",
    shortDescription:
      "Scalable financial infrastructure and strategic decision-making.",
    icon: "trendingUp",
    category: "Growth",
    overview:
      "Sustainable growth requires aligning financial discipline with operational execution. We help leadership design scalable commercial models, evaluate expansion initiatives, and prepare the business for its next chapter.",
    deliverables: [
      "Growth initiative ROI modeling and market expansion analysis",
      "Operating cadence design and leadership KPI alignment",
      "M&A readiness, buy-side/sell-side financial preparation",
      "Long-term enterprise value and margin expansion roadmaps",
    ],
    outcomes: [
      "Disciplined expansion backed by rigorous unit economics",
      "Stronger EBITDA and enterprise valuation multiples",
      "A clear, repeatable path from current scale to next milestone",
    ],
    idealFor: "Owners and executives building toward a major growth milestone, acquisition, or exit.",
  },
];

export const approachSteps: ApproachStep[] = [
  {
    number: "01",
    title: "Assess",
    shortDescription: "Understand the business and identify opportunities.",
    detail:
      "We audit your financial operations, tech stack, data quality, and strategic goals to uncover hidden friction and highest-leverage wins.",
  },
  {
    number: "02",
    title: "Strategize",
    shortDescription: "Develop a tailored financial and operational roadmap.",
    detail:
      "We design a pragmatic, sequenced plan aligning accounting structure, systems architecture, automation, and executive KPIs with your growth targets.",
  },
  {
    number: "03",
    title: "Implement",
    shortDescription: "Build better systems, processes and workflows.",
    detail:
      "We execute alongside your team—configuring platforms, establishing clean reporting cadences, and deploying reliable automated workflows.",
  },
  {
    number: "04",
    title: "Optimize",
    shortDescription: "Continuously improve performance and scalability.",
    detail:
      "As your business evolves, we refine forecasts, sharpen unit economics, and expand your financial infrastructure ahead of new complexity.",
  },
];

export const industriesData: IndustryItem[] = [
  {
    id: "consumer-brands-ecommerce",
    title: "Consumer brands and e-commerce",
    tag: "Inventory & Margin Clarity",
    summary:
      "Unify multichannel revenue, inventory valuation, fulfillment costs, and marketing spend into true contribution margin visibility.",
    challenges: [
      "Reconciling payouts across Shopify, Amazon, retail, and payment processors",
      "Tracking landed COGS, inventory turnover, and working capital strain",
      "Measuring true contribution margin after ad spend and returns",
    ],
    howWeHelp:
      "We connect commerce, inventory, and accounting systems so founders see real-time SKU profitability and cash flow before placing the next PO.",
    focusMetrics: ["Contribution Margin", "Inventory Days", "Cash Conversion Cycle"],
  },
  {
    id: "technology-saas",
    title: "Technology and SaaS",
    tag: "Recurring Revenue Intelligence",
    summary:
      "Build institutional-grade recurring revenue reporting, cohort retention analytics, and capital-efficient growth models.",
    challenges: [
      "Deferred revenue recognition and billing-to-ledger reconciliation",
      "Aligning ARR, NRR, CAC payback, and burn multiple in one place",
      "Preparing board-ready reporting for Series A/B or strategic investors",
    ],
    howWeHelp:
      "We automate subscription accounting, construct driver-based SaaS models, and deliver crisp monthly executive and board packages.",
    focusMetrics: ["Net Revenue Retention", "CAC Payback", "Burn Multiple"],
  },
  {
    id: "startups-growing-businesses",
    title: "Startups and growing businesses",
    tag: "Scalable Foundations",
    summary:
      "Put clean financial foundations and lightweight automation in place early so rapid growth never turns into back-office chaos.",
    challenges: [
      "Outgrowing founder-managed spreadsheets and basic bookkeeping",
      "Managing runway, hiring plans, and scenario sensitivity",
      "Selecting the right tools without over-engineering or overspending",
    ],
    howWeHelp:
      "We deploy a lean, modular finance stack and fractional CFO cadence that scales smoothly as headcount and revenue accelerate.",
    focusMetrics: ["Cash Runway", "Hiring Capacity", "Close Speed"],
  },
  {
    id: "professional-services",
    title: "Professional services",
    tag: "Utilization & Project Profitability",
    summary:
      "Connect time, billing, project delivery, and financial reporting to protect margins and improve cash collection across engagements.",
    challenges: [
      "Understanding margin by client, practice area, and engagement type",
      "Reducing WIP leakage, billing delays, and accounts receivable aging",
      "Forecasting capacity and hiring ahead of pipeline demand",
    ],
    howWeHelp:
      "We streamline project accounting, automate invoicing workflows, and build partner-level dashboards tying utilization directly to EBITDA.",
    focusMetrics: ["Utilization Rate", "Realization & Margin", "AR Days"],
  },
  {
    id: "small-midsize-businesses",
    title: "Small and midsize businesses",
    tag: "Modern Operating Leverage",
    summary:
      "Modernize established operations with better financial visibility, streamlined systems, and practical automation that drives durable profit.",
    challenges: [
      "Legacy software and manual processes slowing down financial reporting",
      "Limited visibility into cash flow, pricing power, and departmental costs",
      "Planning for expansion, lender covenants, or long-term succession",
    ],
    howWeHelp:
      "We upgrade financial systems without disrupting daily operations and serve as a steady strategic partner for owners and leadership teams.",
    focusMetrics: ["EBITDA Margin", "Operating Cash Flow", "Return on Capital"],
  },
];

export const principlesData = [
  {
    title: "Clarity over complexity",
    description:
      "Financial strategy shouldn't hide behind jargon or 40-tab spreadsheets. We distill data into clear signals leadership can act on immediately.",
  },
  {
    title: "Systems before headcount",
    description:
      "Throwing manual hours at broken processes doesn't scale. We fix the underlying architecture and automate the routine before adding overhead.",
  },
  {
    title: "Partner mindset, not vendor distance",
    description:
      "We integrate into your operating cadence with the accountability of an internal leader—focused on durable enterprise value, not billable busywork.",
  },
  {
    title: "Built for the next stage",
    description:
      "Every chart of accounts, ERP integration, and financial model we design is engineered to support where your company is going—not just where it is today.",
  },
];

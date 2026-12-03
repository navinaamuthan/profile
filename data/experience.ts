export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  /** Decimal years, for the career chart. 2024.5 is mid 2024. */
  span?: [number, number];
  lane?: "product" | "enterprise" | "consulting" | "research";
  /** Up to three headline numbers shown on the collapsed row. */
  kpis?: string[];
  summary: string;
  points: string[];
  tools: string[];
};

export const experience: Experience[] = [
  {
    company: "RetailCache (via ISCG)",
    role: "Project Lead",
    period: "Oct 2026 to Present",
    span: [2026.75, 2027.0], lane: "consulting",
    location: "Dublin",
    kpis: ["3 workstreams", "Fraud analytics", "Client-facing"],
    summary:
      "Leading a fashion retail engagement through the Irish Strategy Consulting Group: three workstreams, a lead on each, and direct accountability to the client. The remit is decision-ready insight, not raw analysis.",
    points: [
      "Set the technical strategy for the engagement and run three workstreams that feed one another: sentiment research explains why customers leave, loss modelling quantifies what that costs, and a white paper carries both to market",
      "Designed and ran customer sentiment research to identify the real satisfaction and attrition drivers for the client",
      "Built a quantitative loss-based market sizing model so the client can size where value leaks and decide where to invest",
      "Working on the data behind the client's fraud detection platform, including cyber fraud analysis, with the team building a model to detect and counter it",
      "Positioning the white paper as a market-facing publication that establishes both the client and ISCG as credible voices in the sector",
    ],
    tools: ["Technical strategy", "Fraud analytics", "Quantitative modelling", "Market research", "Client delivery"],
  },
  {
    company: "pS-Eau (LEWAP / UNESCO)",
    role: "Project Lead",
    period: "Feb 2026 to Apr 2026",
    span: [2026.08, 2026.3], lane: "consulting",
    location: "Dublin · remote with Lebanon",
    kpis: ["Scope 3 → 5 deliverables","Team of 5"],
    summary:
      "Led end-to-end delivery for a UNESCO-backed initiative supporting the Lebanese Water Actors Platform (LEWAP), owning scope, timeline, and stakeholder relationships independently.",
    points: [
      "Owned stakeholder engagement across senior leadership, including communication cadence and dependency mapping for a multi-party international programme",
      "Designed governance frameworks and scalable outreach systems that moved the organisation closer to financial independence",
      "Widened scope from 3 to 5 deliverables after identifying a data visibility gap, leading a team of 5 to deliver a partnership development strategy, outreach templates, and stakeholder engagement OKR tracker",
      "Operated in an ambiguous, fast-moving environment, turning undefined scope into structured deliverables on a fixed timeline",
    ],
    tools: ["Stakeholder engagement", "Product management", "Python", "Governance", "Reporting"],
  },
  {
    company: "e2open",
    role: "Product Engineer (Implementation), Planning Suite",
    period: "Sep 2024 to Jun 2025",
    span: [2024.67, 2025.45], lane: "enterprise",
    location: "Bangalore",
    kpis: ["80% ML efficiency","25% faster delivery","120+ countries"],
    summary:
      "Owned enterprise systems implementation and data pipeline management for global supply chain clients spanning 120+ countries.",
    points: [
      "Improved ML model efficiency by 80% for three Fortune 500 clients by finding performance bottlenecks and shipping targeted fixes with engineering",
      "Cut delivery cycles 25% by resolving recurring production and data quality failures across 100,000+ records and 6+ external providers",
      "Replaced hand re-keyed files with API-first REST integrations across 6+ providers, cutting manual provider-data effort by about 20%",
      "Delivered financial dashboards and reporting used by client leadership for revenue and cost tracking",
      "Worked at the intersection of enterprise SaaS delivery and data engineering, translating operational processes into scalable pipelines",
    ],
    tools: [
      "Business intelligence",
      "Python",
      "ML",
      "Data pipelines",
      "Productisation",
      "Client delivery",
    ],
  },
  {
    company: "White House India",
    role: "Business Analyst",
    period: "Jan 2024 to Aug 2024",
    span: [2024.0, 2024.6], lane: "enterprise",
    location: "Chennai",
    kpis: ["Production & inventory analytics"],
    summary:
      "Owned end-to-end business analysis on-site in Chennai, turning production, inventory, and demand data into recommendations for planning and operations teams.",
    points: [
      "Analysed production line and inventory data to identify inefficiencies and demand patterns, presenting findings to planning and merchandising stakeholders",
      "Built early-stage forecasting models on operational datasets, validating outputs against actual production and inventory outcomes",
      "Partnered with merchandising, planning, and operations to scope ambiguous questions into structured, data-backed analysis",
      "Worked hands-on with manufacturing data under tooling constraints, using Python and statistical methods without dedicated data infrastructure",
      "Documented findings and process gaps, contributing to clearer decision-making across cross-functional teams",
    ],
    tools: ["Product management", "Data science", "Python", "Forecasting", "Stakeholder communication"],
  },
  {
    company: "iQube Innovation Center",
    role: "Product Manager, AI/ML Team",
    period: "Feb 2021 to Dec 2023",
    span: [2021.08, 2023.95], lane: "product",
    location: "Coimbatore",
    kpis: ["10,000+ users","€110K revenue","CSAT 3.2 → 4.6"],
    summary:
      "Owned product vision and roadmap for four production AI systems used by 10,000+ people, leading a cross-functional team of 12+ engineers and researchers from discovery to launch.",
    points: [
      "Lifted CSAT from 3.2 to 4.6 by defining success metrics before launch and iterating on evidence",
      "Ran six concurrent AI product initiatives while cutting iteration cycles by 35%",
      "Shipped a chatbot, NLP recommendation engine, ML prediction model, and agent-based automation, generating about €110K in platform revenue",
      "Bridged AI research and shippable product across discovery, delivery, and launch",
    ],
    tools: ["Product management", "Agile delivery", "NLP", "Machine learning", "Roadmapping", "Analytics"],
  },
  {
    company: "Indian Institute of Technology Madras",
    role: "Summer Research Intern",
    period: "May 2023 to Jul 2023",
    span: [2023.33, 2023.55], lane: "research",
    location: "Chennai",
    kpis: ["92% accuracy"],
    summary:
      "Applied ensemble machine learning methods to real-world behavioural datasets under academic supervision.",
    points: [
      "Built ensemble models (Random Forest, XGBoost) reaching 92% predictive accuracy on 500+ records",
      "Handled sensitive participant data with methodological rigor, informing later work on responsible data handling and AI governance",
    ],
    tools: ["Random Forest", "XGBoost", "Statistical analysis", "Python"],
  },
  {
    company: "Samsung R&D Institute India",
    role: "Generative AI and Data, Research Intern",
    period: "Nov 2022 to Apr 2023",
    span: [2022.83, 2023.3], lane: "research",
    kpis: ["65% faster algorithm"],
    summary:
      "Combined LLM engineering with systems-level optimisation inside Samsung's research infrastructure.",
    points: [
      "Engineered a generative AI chatbot from architecture and prompt design through deployment, improving production Python algorithm performance by 65%",
      "Built a pipeline to optimise energy efficiency for code execution, reducing the computational cost of production workloads",
      "Built real-time performance monitoring dashboards adopted for operational visibility",
    ],
    tools: ["Python", "Generative AI", "Software development", "Monitoring"],
  },
  {
    company: "Omdena",
    role: "ML Engineer",
    period: "Nov 2022 to Mar 2023",
    span: [2022.83, 2023.2], lane: "research",
    location: "Remote",
    kpis: ["15% lower latency","+10% accuracy"],
    summary:
      "Machine learning engineer across Omdena chapters, contributing to a Lublin cost-of-living chatbot and a funded open-source project classifying fake news in a Mongolian political context.",
    points: [
      "Worked with data collection and ML teams to curate datasets, develop pipelines, and integrate components on a distributed global team",
      "Served as lead ML engineer on a funded fake-news classification project, ranking GPT-4 Turbo rationale embeddings with Pinecone and reducing latency by 15%",
      "Fine-tuned the SLM ComprehendIt on Hugging Face, improving accuracy by 10% using web-scraped Mongolian rationales",
    ],
    tools: ["Machine learning", "NLP", "Pinecone", "Hugging Face", "Python"],
  },
];

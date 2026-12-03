/**
 * The "Hiring for…" switcher. One lane per role family, in Navina's
 * preference order. Every proof point is from her verified record.
 */
export type RoleLane = {
  id: string;
  label: string;
  short: string;
  pitch: string;
  proof: { stat: string; line: string }[];
  work: { name: string; href: string }[];
  tools: string[];
};

export const roleLanes: RoleLane[] = [
  {
    id: "pm",
    label: "AI Product Manager",
    short: "Product",
    pitch:
      "I have owned an AI roadmap end to end: discovery, success metrics, launch and iteration, with engineers, researchers and paying users in the loop.",
    proof: [
      { stat: "10,000+", line: "users across four production AI systems I owned at iQube, generating about €110K in platform revenue" },
      { stat: "3.2 → 4.6", line: "CSAT lift, by defining success metrics before launch and iterating on user evidence" },
      { stat: "−35%", line: "iteration cycle time while leading 12+ engineers across six concurrent programmes" },
    ],
    work: [
      { name: "Atlas PRD", href: "#project-atlas-prd" },
      { name: "IGNITRIX", href: "#project-ignitrix" },
      { name: "AIEF", href: "#project-aief" },
    ],
    tools: ["Roadmaps", "PRDs", "KPI design", "A/B testing", "Agile", "Stakeholder management"],
  },
  {
    id: "solutions",
    label: "Solutions & Forward Deployed",
    short: "Solutions",
    pitch:
      "I sit with the client, find the real bottleneck, and ship the fix with engineering. Enterprise delivery is where I learned to be calm under pressure.",
    proof: [
      { stat: "80%", line: "ML model efficiency gain for three Fortune 500 clients at e2open, by finding bottlenecks and shipping targeted fixes" },
      { stat: "−25%", line: "delivery cycles, by resolving recurring production and data quality failures across 120+ countries" },
      { stat: "100,000+", line: "records flowing through API-first REST integrations I specified across 6+ providers" },
    ],
    work: [
      { name: "IGNITRIX", href: "#project-ignitrix" },
      { name: "AuditAI", href: "#project-auditai" },
      { name: "Ready72", href: "#project-ready72" },
    ],
    tools: ["Python", "SQL", "REST APIs", "C# / .NET", "Azure", "Client delivery"],
  },
  {
    id: "strategy",
    label: "AI Strategy & Governance",
    short: "Strategy",
    pitch:
      "I can explain what the EU AI Act means for your roadmap, then build the tooling that proves you comply. Consulting rigour, engineer's hands.",
    proof: [
      { stat: "4 in 1", line: "governance frameworks, including the EU AI Act, unified in one ontology for my MSc dissertation (AIEF)" },
      { stat: "3 → 5", line: "deliverables on a UNESCO-backed programme after I spotted a data visibility gap, leading a team of 5" },
      { stat: "3", line: "workstreams I lead for RetailCache via ISCG, from sentiment research to a market-facing white paper" },
    ],
    work: [
      { name: "AIEF", href: "#project-aief" },
      { name: "AuditAI", href: "#project-auditai" },
      { name: "Essays", href: "#writing" },
    ],
    tools: ["EU AI Act", "GDPR (certified)", "Risk frameworks", "Market sizing", "OKRs", "Exec communication"],
  },
  {
    id: "data",
    label: "Data & Business Analyst",
    short: "Data",
    pitch:
      "I turn messy operational data into a decision someone can act on by Monday, and I explain it so the room actually believes it.",
    proof: [
      { stat: "92%", line: "predictive accuracy with Random Forest and XGBoost ensembles at IIT Madras" },
      { stat: "Loss model", line: "a quantitative loss-based market sizing model for a fashion retail client, built as RetailCache project lead" },
      { stat: "8 mo", line: "of production and inventory analytics at White House India, presented to planning and merchandising" },
    ],
    work: [
      { name: "AuditAI", href: "#project-auditai" },
      { name: "EIREVAL", href: "#project-eireval" },
      { name: "Experience", href: "#experience" },
    ],
    tools: ["SQL", "Python", "Power BI", "Tableau", "Excel", "Forecasting"],
  },
];

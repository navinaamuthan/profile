import type { Viz } from "@/components/StatViz";

/**
 * The role switcher. One lane per role family, in Navina's own preference
 * order. Every proof point maps to something on her verified record.
 */
export type RoleLane = {
  id: string;
  label: string;
  short: string;
  pitch: string;
  proof: { stat: string; line: string; source: string; viz?: Viz }[];
  work: { name: string; href: string }[];
  tools: string[];
};

export const roleLanes: RoleLane[] = [
  {
    id: "pm",
    label: "AI Product Manager",
    short: "product",
    pitch:
      "I have owned an AI roadmap end to end, with engineers, researchers and paying users in the loop, and I decide what ships by what the numbers do afterwards.",
    proof: [
      { stat: "10,000+", line: "people used the four production AI systems I owned, worth about €110K in platform revenue", source: "iQube", viz: { kind: "grid", filled: 36, total: 36 } },
      { stat: "3.2 to 4.6", line: "CSAT, by setting the success metric before launch and iterating on user evidence", source: "iQube", viz: { kind: "delta", from: 3.2, to: 4.6, max: 5 } },
      { stat: "35% faster", line: "iteration cycles while leading 12+ engineers across six concurrent programmes", source: "iQube", viz: { kind: "bar", value: 0.35 } },
    ],
    work: [
      { name: "Atlas PRD", href: "/projects#work-atlas-prd" },
      { name: "IGNITRIX", href: "/projects#work-ignitrix" },
      { name: "AIEF", href: "/projects#work-aief" },
    ],
    tools: ["Roadmaps", "PRDs", "Success metrics", "A/B testing", "Agile delivery", "Stakeholder management"],
  },
  {
    id: "solutions",
    label: "Solutions and forward deployed",
    short: "solutions",
    pitch:
      "I sit with the client, find the bottleneck that is actually costing them, and ship the fix with engineering. Enterprise delivery is where I learned to stay calm.",
    proof: [
      { stat: "80%", line: "ML model efficiency gain for three Fortune 500 clients, by finding bottlenecks and shipping targeted fixes", source: "e2open", viz: { kind: "bar", value: 0.8 } },
      { stat: "25% faster", line: "delivery cycles, by resolving the production and data quality failures that kept recurring", source: "e2open", viz: { kind: "bar", value: 0.25 } },
      { stat: "100,000+", line: "records moved onto API-first REST integrations I specified across six providers", source: "e2open", viz: { kind: "grid", filled: 36, total: 36 } },
    ],
    work: [
      { name: "IGNITRIX", href: "/projects#work-ignitrix" },
      { name: "AuditAI", href: "/projects#work-auditai" },
      { name: "Ready72", href: "/projects#work-ready72" },
    ],
    tools: ["Python", "SQL", "REST APIs", "C# and .NET", "Azure", "Client delivery"],
  },
  {
    id: "strategy",
    label: "AI strategy and governance",
    short: "strategy",
    pitch:
      "I can tell you what the EU AI Act means for your roadmap on Monday, and build the tooling that proves you comply by the end of the quarter.",
    proof: [
      { stat: "Four frameworks", line: "including the EU AI Act, unified in one ontology so every finding traces to a requirement", source: "MSc dissertation, AIEF", viz: { kind: "grid", filled: 4, total: 4 } },
      { stat: "3 to 5", line: "deliverables on a UNESCO-backed programme after I found a data visibility gap, leading a team of five", source: "pS-Eau and LEWAP", viz: { kind: "delta", from: 3, to: 5, max: 5 } },
      { stat: "Three workstreams", line: "I lead for a fashion retail client, from sentiment research to a market-facing white paper", source: "RetailCache via ISCG", viz: { kind: "grid", filled: 3, total: 3 } },
    ],
    work: [
      { name: "AIEF", href: "/projects#work-aief" },
      { name: "AuditAI", href: "/projects#work-auditai" },
      { name: "Field notes", href: "/writing" },
    ],
    tools: ["EU AI Act", "GDPR, certified", "Risk frameworks", "Market sizing", "OKRs", "Executive communication"],
  },
  {
    id: "data",
    label: "Data and business analyst",
    short: "data",
    pitch:
      "I turn operational mess into a decision someone can act on by Monday, and I present it so the room believes the number.",
    proof: [
      { stat: "92%", line: "predictive accuracy from Random Forest and XGBoost ensembles on behavioural data", source: "IIT Madras", viz: { kind: "bar", value: 0.92 } },
      { stat: "Loss model", line: "sizing where a fashion retailer leaks value, plus the data behind their fraud detection work", source: "RetailCache via ISCG" },
      { stat: "8 months", line: "of production and inventory analytics presented to planning and merchandising", source: "White House India", viz: { kind: "bar", value: 0.66 } },
    ],
    work: [
      { name: "AuditAI", href: "/projects#work-auditai" },
      { name: "EIREVAL", href: "/projects#work-eireval" },
      { name: "Experience", href: "/work" },
    ],
    tools: ["SQL", "Python", "Power BI", "Tableau", "Forecasting", "Market sizing"],
  },
];

/**
 * The hero centrepiece: a working EU AI Act risk classifier.
 *
 * Simplified from the Act's own tiers, and grounded in the same source
 * material as the AIEF ontology (Navina's MSc dissertation). Each case
 * below cites the article or annex that actually governs it.
 */
export type Tier = "prohibited" | "high" | "transparency" | "minimal";

export const tiers: Record<Tier, { name: string; weight: number; gloss: string }> = {
  prohibited: { name: "Prohibited", weight: 100, gloss: "Cannot be placed on the EU market at all." },
  high: { name: "High risk", weight: 72, gloss: "Allowed, with the heaviest obligations in the Act." },
  transparency: { name: "Transparency", weight: 38, gloss: "Allowed, provided people know they are dealing with AI." },
  minimal: { name: "Minimal risk", weight: 12, gloss: "No obligations beyond existing law." },
};

export type Case = {
  id: string;
  system: string;
  context: string;
  tier: Tier;
  basis: string;
  obligations: string[];
  /** What Navina would actually do first, in her own voice. */
  firstMove: string;
};

export const cases: Case[] = [
  {
    id: "cv",
    system: "CV screening",
    context: "Ranks applicants for a shortlist",
    tier: "high",
    basis: "Annex III, point 4(a)",
    obligations: [
      "Risk management system across the whole lifecycle",
      "Data governance, including bias examination of training data",
      "Human oversight that can actually override the model",
      "Logging, technical documentation, conformity assessment",
    ],
    firstMove:
      "Measure selection rates across protected groups before anyone argues about intent. That is the pipeline I built in AuditAI.",
  },
  {
    id: "credit",
    system: "Credit scoring",
    context: "Assesses creditworthiness of individuals",
    tier: "high",
    basis: "Annex III, point 5(b)",
    obligations: [
      "Bias testing and documented data provenance",
      "Explanation of the decision to the affected person",
      "Human oversight and post-market monitoring",
      "Registration in the EU database before deployment",
    ],
    firstMove:
      "Statistical parity and disparate impact, rerun on every data refresh rather than once at launch. AuditAI does exactly this on lending data.",
  },
  {
    id: "emotion",
    system: "Emotion recognition",
    context: "Infers emotion of staff at work",
    tier: "prohibited",
    basis: "Article 5(1)(f)",
    obligations: [
      "No conformity route exists: the practice itself is banned",
      "Narrow carve-outs only for medical or safety reasons",
    ],
    firstMove:
      "Kill it in discovery, before engineering spends a quarter on it. Knowing which ideas are dead on arrival is most of the value.",
  },
  {
    id: "exam",
    system: "Exam scoring",
    context: "Grades students or assigns places",
    tier: "high",
    basis: "Annex III, point 3(b)",
    obligations: [
      "Accuracy and robustness held to a documented standard",
      "Human review of outcomes that affect a person's education",
      "Record keeping for the lifetime of the system",
    ],
    firstMove:
      "Agree the appeal path before the model ships. If a student cannot contest a grade, the system is not finished.",
  },
  {
    id: "chatbot",
    system: "Support chatbot",
    context: "Answers customer questions",
    tier: "transparency",
    basis: "Article 50",
    obligations: [
      "Tell people they are interacting with an AI system",
      "Label synthetic audio, image, video or text as generated",
    ],
    firstMove:
      "Disclosure in the first message, not the footer, and a grounded answer with a citation. That was the whole point of Ready72.",
  },
  {
    id: "spam",
    system: "Spam filter",
    context: "Sorts inbound mail",
    tier: "minimal",
    basis: "Outside the risk tiers",
    obligations: ["Nothing beyond GDPR and existing product law", "Voluntary codes of conduct if you want them"],
    firstMove:
      "Ship it. Governance effort should go where the Act says the harm is, not spread evenly for the look of it.",
  },
];

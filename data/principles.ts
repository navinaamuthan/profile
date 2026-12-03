/** How Navina works. Each principle is earned by a specific piece of her work. */
export const principles: { title: string; body: string; proof: string }[] = [
  {
    title: "Define the metric before the launch.",
    body: "If we cannot say what success looks like on day one, we will argue about it on day ninety.",
    proof: "iQube: CSAT 3.2 → 4.6",
  },
  {
    title: "Compliance is a pipeline, not a checkbox.",
    body: "Fairness and risk checks should rerun every time the data changes, not live in a slide.",
    proof: "AuditAI",
  },
  {
    title: "If the AI cannot cite it, it is not safe to ship.",
    body: "Grounding and verification come before polish, especially when people act on the answer.",
    proof: "Ready72",
  },
  {
    title: "Make models argue before users trust them.",
    body: "A second agent attacking the first surfaces errors a single confident model never will.",
    proof: "IGNITRIX",
  },
  {
    title: "The handoff to a human is a feature.",
    body: "In high-stakes AI, knowing when to step aside is part of the product.",
    proof: "PPD Talkbot",
  },
  {
    title: "Turn fog into deliverables.",
    body: "Ambiguous scope is the job. I write it down, size it, and ship it on the date.",
    proof: "LEWAP: scope 3 → 5",
  },
];

export const firstNinety = [
  {
    span: "Days 1 to 30",
    verb: "Listen",
    body: "Shadow users, sit with engineering, sales and support, and map the data and decisions. Find where trust breaks.",
  },
  {
    span: "Days 31 to 60",
    verb: "Ship",
    body: "One measurable quick win, with its success metric written down before it launches.",
  },
  {
    span: "Days 61 to 90",
    verb: "Own",
    body: "A metric, a slice of the roadmap, and a written strategy the team can push back on.",
  },
];

export const journey = [
  { city: "Chennai", years: "Home", note: "Where it started. Later: business analysis at White House India and ML research at IIT Madras." },
  { city: "Coimbatore", years: "2021 to 2023", note: "Product Manager at iQube while finishing my degree: four AI systems, 10,000+ users." },
  { city: "Bangalore", years: "2024 to 2025", note: "e2open: Fortune 500 enterprise delivery across 120+ countries." },
  { city: "Dublin", years: "2025 to now", note: "Trinity MSc with Distinction. Consulting for RetailCache and a UNESCO-backed programme." },
];

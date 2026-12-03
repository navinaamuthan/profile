export type Project = {
  name: string;
  flagship?: boolean;
  featured?: boolean;
  tag: string;
  summary: string;
  problem: string;
  solution: string;
  architecture?: string;
  decisions?: string[];
  tech: string[];
  metrics: string[];
  lesson: string;
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    name: "AIEF",
    flagship: true,
    tag: "Research, AI Governance",
    summary:
      "An ontology-driven engine that assesses an AI research proposal against four governance frameworks at once.",
    problem:
      "AI ethics review is fragmented: TCD REAMS, the EU AI Act, Horizon Europe, and ACM/NeurIPS guidelines each demand their own compliance pass, with no shared way to trace a finding back to a specific requirement or fundamental right.",
    solution:
      "My MSc dissertation, built as a real tool: a 207-requirement OWL ontology spanning TCD REAMS, the EU AI Act (Article 27 FRIA), Horizon Europe Ethics by Design, and ACM/NeurIPS guidelines, mapped to the EU Charter of Fundamental Rights. A free-text research proposal goes in; a structured, traceable ethics assessment comes out, backed by a SHACL symbolic assessor and a retrieval-augmented LLM pipeline, with a full diagnostic methodology (perspective-stratified annotation, reliability analysis, perturbation testing) proving the assessor actually works.",
    architecture:
      "OWL ontology and knowledge graph published at a persistent w3id.org URI, SHACL shapes for symbolic rule-based assessment, a Groq/Ollama-backed RAG pipeline for LLM-assisted evaluation, a diagnostic pipeline generating reliability and perturbation results as LaTeX tables, and a Next.js demo webapp.",
    decisions: [
      "Ontology over prompt engineering alone, so every finding traces to a specific requirement, not a model's guess",
      "Four frameworks in one graph instead of four separate checklists, because real research proposals get reviewed against all of them",
      "A full diagnostic methodology, including perturbation testing, so the assessor's reliability is measured, not assumed",
    ],
    tech: ["Python", "OWL", "SHACL", "RDF", "SPARQL", "Groq LLM API", "RAG", "Next.js", "TypeScript"],
    metrics: ["207 governance requirements", "4 frameworks in one ontology", "Published persistent URI (w3id.org/aief)"],
    lesson: "A review is only worth something if every finding traces back to a requirement.",
    github: "https://github.com/navinaamuthan/ai-ethics-framework-tool",
    live: "https://w3id.org/aief/",
  },
  {
    name: "AuditAI",
    featured: true,
    tag: "Credit risk, Responsible AI",
    summary:
      "A credit-risk model, fairness checks, and an automated audit report you can rerun when the data changes.",
    problem:
      "Credit and high-risk AI systems need repeatable risk reporting: bias metrics, data quality checks, and documentation that stakeholders can trust, not a one-off spreadsheet.",
    solution:
      "End-to-end product: a Python pipeline trains a credit risk model, quantifies bias across protected attributes (statistical parity, disparate impact, equalized odds), classifies the system under the EU AI Act, and uses an LLM to write the audit report so every sentence traces back to a number. Interactive Next.js dashboard for monitoring outputs.",
    architecture:
      "Modular Python services for data quality, model training, fairness engine, and risk classification; Groq-hosted Llama 3.3 70B for the narrative report; Next.js and TypeScript dashboard with Recharts. Clear module boundaries so each stage is testable and reusable.",
    decisions: [
      "Quantitative findings first, LLM narrative second, so every sentence in the report traces to a number",
      "German Credit dataset because regulators and researchers already use it to study lending bias",
      "Article-by-article EU AI Act mapping instead of a vague compliance score",
    ],
    tech: ["Python", "scikit-learn", "JavaScript", "TypeScript", "Next.js", "React", "Groq LLM API", "Recharts"],
    metrics: ["3 fairness metrics, 2 protected attributes", "EU AI Act Annex III classification", "9-section audit report"],
    lesson: "Bias checks belong in the pipeline, so they rerun every time the data moves.",
    github: "https://github.com/navinaamuthan/audit-ai",
  },
  {
    name: "IGNITRIX",
    featured: true,
    tag: "Full-stack, Agentic AI",
    summary:
      "A dual-agent financial advisor with a React frontend, Node gateway, and retrieval grounding.",
    problem:
      "Financial guidance from a single LLM is confident, fluent, and sometimes wrong. Users cannot tell which.",
    solution:
      "A dual-agent adversarial system with a React frontend: Maya diagnoses financial health, Nash attacks her conclusions, and a Collaboration Engine reconciles the argument before anything reaches the user. Grounded through an MCP retrieval layer. Built end to end in 48 hours at the Google Cloud Agentic AI Hackathon; handles about 50 to 60 real users' financial data.",
    architecture:
      "Maya (diagnostic agent), Nash (adversarial strategy agent), Collaboration Engine for challenge cycles and reconciliation, FI Money MCP retrieval layer, React frontend behind a Node.js gateway. Services are modular, actively gated, and never expose unauthenticated reasoning paths.",
    decisions: [
      "Adversarial pairing rather than relying on a single model's self-reported confidence",
      "MCP retrieval instead of full data ingestion, so each agent sees only what its reasoning step needs",
      "Backend gateway between frontend and agents, so no unauthenticated request ever triggers reasoning",
    ],
    tech: ["React", "JavaScript", "Node.js", "Google ADK", "Vertex AI", "MCP", "Firebase", "Python"],
    metrics: ["Top 0.5% of 50,000+ teams", "Grand Finalist", "Built in 48 hours", "~50-60 real users' data"],
    lesson: "Adversarial review between agents surfaces errors that a single model will miss.",
    github: "https://github.com/navinaamuthan/ignitrix-financial-dual-agent-ai",
  },
  {
    name: "EIREVAL",
    featured: true,
    tag: "LLM Evaluation",
    summary:
      "Benchmarking how well LLMs actually understand Irish and EU financial regulation.",
    problem:
      "Nobody knew how well LLMs actually understand Irish and EU financial regulation, and guessing is not a compliance strategy.",
    solution:
      "An evaluation harness benchmarking LLM performance on Irish and EU financial regulation, built to put numbers on what models get right and where they hallucinate. Designed for repeatable, diagnosable runs.",
    tech: ["Python", "LLM Evaluation", "Financial Regulation", "Test harnesses"],
    metrics: ["Regulation-grounded eval set"],
    lesson: "Nobody had measured this, so I measured it.",
    github: "https://github.com/navinaamuthan/eireval",
  },
  {
    name: "Ready72",
    tag: "Hackathon, AI for Public Safety",
    summary:
      "A power-outage resilience planner that turns a government emergency booklet into a cited, household-specific emergency plan.",
    problem:
      "Government emergency guides are generic PDFs. When the power goes out, nobody reads 40 pages to figure out what applies to their household.",
    solution:
      "Built at the Build for Ireland hackathon (OpenAI x Give(a)Go x Dogpatch Labs): an AI planner and grounding verifier that takes a government booklet and generates a household-specific emergency plan with citations. A built-in verifier caught planted faults in adversarial testing. Team of 4; led the pitch, built the AI planner and integration layer.",
    tech: ["Python", "OpenAI API", "RAG", "Adversarial Testing"],
    metrics: ["Build for Ireland hackathon", "Adversarial fault detection verified", "Team of 4"],
    github: "https://github.com/navinaamuthan/ready72",
    lesson: "If the AI can't cite where it got the answer, the answer isn't safe to follow.",
  },
  {
    name: "Atlas PRD",
    tag: "Product Thinking",
    summary:
      "Product specification for a cross-border credit passport, published as a live site.",
    problem:
      "Migrants lose their credit history at every border. A cash credit passport needs a spec before it needs code.",
    solution:
      "Problem framing, user segments, success metrics and a rollout strategy for a product that would let migrants carry their credit history across borders. Published as a site rather than a PDF so people actually read it.",
    tech: ["Product Strategy", "PRD", "Fintech", "UX writing"],
    metrics: ["Live hosted spec"],
    lesson: "People actually read a spec when you publish it as a website.",
    github: "https://github.com/navinaamuthan/atlas-prd",
    live: "https://atlas-prd.vercel.app",
  },
  {
    name: "PPD Talkbot (Chatner)",
    tag: "Full-stack, AI for Health",
    summary:
      "A fine-tuned voice-enabled chatbot helping new mothers recognise postpartum depression early.",
    problem:
      "Postpartum depression is underdiagnosed, and new mothers often will not raise symptoms with anyone before they escalate.",
    solution:
      "Final-year project pairing PPD prediction models with a Django chatbot powered by a fine-tuned OpenAI model: multi-turn empathetic chat, Whisper voice input, spoken responses, and guardrails that push severe cases toward professional help.",
    tech: ["Python", "Django", "JavaScript", "Fine-tuned OpenAI model", "Whisper", "scikit-learn", "TTS"],
    metrics: ["EDA to deployed chatbot, end to end", "Team of 3"],
    lesson: "The most important thing it does is hand the mother over to a clinician.",
    github: "https://github.com/navinaamuthan/Post-Partum-Depression-Analysis",
  },
  {
    name: "Omdena Lublin",
    tag: "Open Source ML, Conversational AI",
    summary: "A cost-of-living chatbot for Lublin, built with a distributed volunteer team.",
    problem:
      "People arriving in Lublin had no straight answer on what living there actually costs, and the data that existed was scattered across sources nobody reads.",
    solution:
      "Led the ML work on a conversational assistant answering cost-of-living questions from collected financial data, shipped to more than 500 users by a volunteer team spread across several countries.",
    tech: ["Python", "NLP", "Conversational AI", "Data collection"],
    metrics: ["500+ users", "ML lead", "Distributed team"],
    lesson: "Define the interfaces between people as carefully as the ones between services.",
  },
  {
    name: "Omdena Mongolia",
    tag: "Open Source ML, Misinformation",
    summary: "A funded project classifying fake news in a Mongolian political context.",
    problem:
      "Misinformation detection research is dominated by English. A Mongolian political context had almost no usable training material.",
    solution:
      "Lead ML engineer on a funded open-source build: ranked GPT-4 Turbo rationale embeddings with Pinecone to cut latency, and fine-tuned the small language model ComprehendIt on Hugging Face using web-scraped Mongolian rationales.",
    tech: ["Python", "Pinecone", "Hugging Face", "GPT-4 Turbo", "Fine-tuning"],
    metrics: ["15% lower latency", "+10% accuracy", "Lead ML engineer"],
    lesson: "In a low-resource language the data work is the whole job.",
  },
  {
    name: "Omdena Autism Screening",
    tag: "Open Source ML, Health",
    summary: "Early screening models for autism in toddlers, where a false negative is a missed child.",
    problem:
      "Screening models in paediatric health are judged on accuracy, but the two kinds of error are not equal: a missed child costs years.",
    solution:
      "Contributed as ML engineer to a distributed team building autism prediction models for toddlers, working on messy real-world screening data without dedicated infrastructure.",
    tech: ["Python", "scikit-learn", "Classification", "Remote collaboration"],
    metrics: ["Paediatric screening data", "Volunteer ML team"],
    lesson: "Pick which error you can live with before you pick the model.",
  },
  {
    name: "Omdena Kano State",
    tag: "Open Source ML, Agriculture",
    summary: "Sustainable farming AI for smallholder farmers in Kano State, Nigeria.",
    problem:
      "Smallholder farmers rarely get tooling built for their conditions, their crops or their data, because the data mostly does not exist yet.",
    solution:
      "Worked with data collection and ML teams to curate datasets and build pipelines for a sustainable farming model, on a global volunteer team.",
    tech: ["Python", "ML pipelines", "Data curation", "Remote collaboration"],
    metrics: ["Smallholder focus", "Global volunteer team"],
    lesson: "You write everything for strangers, because the next contributor is one.",
  },
];

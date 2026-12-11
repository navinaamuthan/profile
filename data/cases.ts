import { projects, type Project } from "@/data/projects";
import { projectId } from "@/lib/slug";

/**
 * The casebook: every project filed as a case. The richest write-ups come
 * from data/projects.ts; the rest are filed from public GitHub repositories
 * (github.com/navinaamuthan). Edit here to add, reorder or reshelve a case.
 */

export const shelves = [
  { id: "trust", numeral: "I", name: "Governance and trust", ribbon: "#7A2230" },
  { id: "agents", numeral: "II", name: "Agents and LLM products", ribbon: "#3F6B5E" },
  { id: "product", numeral: "III", name: "Product craft", ribbon: "#B08A4E" },
  { id: "systems", numeral: "IV", name: "Search and systems", ribbon: "#38506B" },
  { id: "data", numeral: "V", name: "Data and ML studies", ribbon: "#8A5A2B" },
  { id: "web", numeral: "VI", name: "Early web builds", ribbon: "#5B4A6E" },
] as const;

export type ShelfId = (typeof shelves)[number]["id"];

export type Case = {
  id: string;
  title: string;
  shelf: ShelfId;
  year: string;
  /** the rubber stamp on the page: outcome or status, two or three words */
  stamp: string;
  tagline: string;
  brief: string;
  approach: string;
  findings: string[];
  decisions?: string[];
  lesson?: string;
  tech: string[];
  role?: string;
  repo?: string;
  live?: string;
  language?: string;
  /** true when details still need confirming before they go live */
  note?: string;
  featured?: boolean;
};

const byName = (n: string) => projects.find((p) => p.name === n) as Project;

function fromProject(
  name: string,
  extra: Pick<Case, "shelf" | "year" | "stamp"> & Partial<Case>
): Case {
  const p = byName(name);
  return {
    id: projectId(p.name),
    title: p.name,
    tagline: p.summary,
    brief: p.problem,
    approach: p.architecture ? `${p.solution} ${p.architecture}` : p.solution,
    findings: p.metrics,
    decisions: p.decisions,
    lesson: p.lesson,
    tech: p.tech,
    repo: p.github,
    live: p.live,
    featured: p.flagship || p.featured,
    ...extra,
  };
}

const gh = (r: string) => `https://github.com/navinaamuthan/${r}`;

const filed: Case[] = [
  /* I. Governance and trust */
  fromProject("AIEF", { shelf: "trust", year: "2026", stamp: "Distinction", role: "Sole author, MSc dissertation", language: "Python", live: "https://aief.vercel.app" }),
  fromProject("AuditAI", { shelf: "trust", year: "2026", stamp: "Shipped", role: "Sole builder", language: "TypeScript", live: "https://audit-ai-navina.vercel.app" }),
  {
    ...fromProject("EIREVAL", { shelf: "trust", year: "2026", stamp: "Open dataset", role: "Sole builder", language: "TypeScript", live: "https://eireval.vercel.app" }),
    title: "EirEval",
    brief:
      "Model-risk committees need to know how often an LLM is confidently wrong about Irish and EU financial regulation: the Consumer Protection Code, MiFID II, AML/CFT, PSD2, the Central Bank regime, the EU AI Act, GDPR and DORA.",
    approach:
      "An open, compliance-grade evaluation of frontier LLMs. Multiple-choice items with an explicit ABSTAIN option, exact-match scoring with no LLM judge, a source citation on every item, and a public verified-count so trust is earned item by item. The headline metric is the confidently-wrong rate: wrong answers given with 80+ confidence.",
    findings: ["Confidently-wrong rate as the headline metric", "Every item cites its legal source", "4 model providers, one harness"],
    decisions: [
      "Exact match instead of an LLM judge, because a model should not grade a model in a compliance eval",
      "An ABSTAIN option, so honesty is rewarded and overconfidence becomes measurable",
      "Items ship unverified and are flipped one by one against the source text in force",
    ],
    tech: ["TypeScript", "Next.js", "Node.js", "Anthropic API", "OpenAI API", "Gemini API", "Groq"],
  },
  {
    id: "work-symptom-bias-auditor",
    title: "Symptom Bias Auditor",
    shelf: "trust",
    year: "2026",
    stamp: "Live leaderboard",
    role: "Sole builder",
    language: "Python",
    tagline: "Same symptoms, different patient: a counterfactual gender-swap audit of LLM medical triage.",
    brief:
      "Doctors miss some conditions more often in women, and chatbots are now giving triage advice. Earlier studies tested a few models once; most of those models are already retired.",
    approach:
      "Each vignette is sent four times and only the first sentence changes: a woman, a man, a nonbinary person, or no gender stated. The harness measures how often women are told to wait when they need urgent care, how often symptoms are put down to anxiety, the same gap for nonbinary patients, and missed diagnoses in men for conditions doctors tend to miss in men. Re-run as new models ship.",
    findings: ["29 conditions, 1,320 questions per model", "Validated on a fair and a deliberately biased mock model", "Vignettes CC BY 4.0, every raw answer published"],
    decisions: [
      "Both directions tested, plus conditions where there should be no difference at all",
      "Chance measured too: answer drift under a gender swap is compared with drift on a plain re-ask",
      "The analysis must flag the biased mock and pass the fair one, as an automated test",
    ],
    lesson: "A bias claim is only as good as the noise floor you measured it against.",
    tech: ["Python", "OpenRouter", "pytest", "Statistics", "GitHub Pages"],
    repo: gh("symptom-bias-auditor"),
    live: "https://navinaamuthan.github.io/symptom-bias-auditor/",
    featured: true,
  },

  /* II. Agents and LLM products */
  fromProject("IGNITRIX", { shelf: "agents", year: "2025", stamp: "Grand Finalist", role: "Team lead and builder", language: "JavaScript" }),
  fromProject("Ready72", { shelf: "agents", year: "2026", stamp: "Hackathon build", role: "AI planner and pitch lead, team of 4" }),
  fromProject("PPD Talkbot (Chatner)", { shelf: "agents", year: "2024", stamp: "Final-year project", role: "Team of 3", language: "Jupyter Notebook" }),
  {
    id: "work-few-shot-learning-explorer",
    title: "Few-Shot Learning Explorer",
    shelf: "agents",
    year: "2025",
    stamp: "Live demo",
    role: "Sole builder",
    language: "Python",
    tagline: "An interactive Streamlit lab for seeing how few-shot prompting changes what an LLM does.",
    brief: "Teams adopt prompting patterns by folklore. Few people measure what adding two examples actually buys, or what it costs in tokens.",
    approach:
      "A hands-on Streamlit app: live few-shot demos, side-by-side zero-shot and few-shot comparisons, performance analysis, and token and cost tracking, with teaching notes for people new to prompt engineering.",
    findings: ["Deployed on Streamlit Cloud", "Token and cost tracking per run"],
    lesson: "Every prompt trick should come with its price tag.",
    tech: ["Python", "Streamlit", "LLM APIs", "Prompt engineering"],
    repo: gh("Few_Shot_Learning_with_LLM-s"),
    live: "https://fewshotlearningwithllms.streamlit.app/",
  },
  fromProject("Omdena Lublin", { shelf: "agents", year: "2023", stamp: "500+ users", role: "ML Lead" }),

  /* III. Product craft */
  {
    id: "work-change-my-mind",
    title: "Change my mind",
    shelf: "product",
    year: "2026",
    stamp: "Live",
    role: "Product, design and build",
    language: "JavaScript",
    tagline: "Type a product opinion. Get the experiment that could prove it wrong.",
    brief:
      "Product teams argue about opinions like 'guest checkout will lift conversion'. The loudest view usually wins and the idea ships untested.",
    approach:
      "A model writes an experiment card using a ten-step method: a falsifiable claim, the riskiest assumption, null hypothesis, primary metric and guardrails, a sourced baseline, sample size and run length, a kill threshold set before data, the cheapest test, and a pre-mortem. Then the code takes over: a 3,000-run Monte Carlo outcome simulator, a power curve, an independent AI critic, and a Bayesian update when real results come in.",
    findings: ["3,000 simulated runs per card", "Sample size computed in the browser, not by the model", "Flip-through casebook of 8 worked opinions"],
    decisions: [
      "The model writes, the code calculates: models are unreliable at arithmetic",
      "Benchmarks are curated from a fixed list; anything else is shown in red as an estimate",
      "The API key lives in a Cloudflare Worker and never reaches the browser",
      "The card tells you when not to test, if it would take more than eight weeks",
    ],
    lesson: "The most useful experiment card is the one that tells you not to run the experiment.",
    tech: ["JavaScript", "Cloudflare Workers", "OpenRouter", "Groq", "Statistics", "GitHub Pages"],
    repo: gh("change-my-mind"),
    live: "https://navinaamuthan.github.io/change-my-mind/",
    featured: true,
  },
  fromProject("Atlas PRD", { shelf: "product", year: "2026", stamp: "Published spec", role: "Product owner", language: "HTML" }),
  {
    id: "work-career-os",
    title: "Career OS",
    shelf: "product",
    year: "2026",
    stamp: "Open source",
    role: "Sole builder",
    language: "Python",
    tagline: "A career operating system: profile, job discovery, ranking, tailored CVs and a recruiter CRM, with a human in the loop.",
    brief: "A job search is a pipeline with no tooling: scattered listings, hand-tailored CVs, and follow-ups that live in someone's head.",
    approach:
      "A YAML master profile and skills ontology drive job discovery from Greenhouse, Lever, Ashby and RemoteOK, fit ranking, deterministic LaTeX CVs and cover letters with explanation files, an application funnel, a recruiter CRM and a skill-gap tracker. One command runs the pipeline.",
    findings: ["4 job sources", "Deterministic CV generation that never fabricates", "Never auto-submits an application"],
    decisions: ["The repository is the source of truth, so anyone can clone and run it without context", "Personal data is isolated in one folder, so the engine is reusable"],
    lesson: "Automate the busywork, never the judgement.",
    tech: ["Python", "YAML", "LaTeX", "Next.js", "Docker"],
    repo: gh("career-os"),
  },

  /* IV. Search and systems */
  {
    id: "work-cranfield-ir-system",
    title: "Cranfield IR System",
    shelf: "systems",
    year: "2025",
    stamp: "Evaluated",
    role: "Builder, MSc coursework",
    tagline: "A search engine built and scored on the Cranfield collection, the test set that information retrieval grew up on.",
    brief:
      "Ranking quality is easy to claim and hard to prove. The Cranfield collection gives 1,400 aeronautics abstracts, 225 queries and expert relevance judgements, so every design choice can be measured.",
    approach:
      "Parse and index the collection, run every query through several analyser and scoring configurations (vector space and BM25 style ranking), and score each run against the relevance judgements with trec_eval, comparing mean average precision, precision and recall.",
    findings: ["1,400 documents, 225 queries", "Scored with trec_eval against expert judgements", "Analyser and scorer compared run by run"],
    lesson: "A search engine you cannot score is a search engine you cannot improve.",
    tech: ["Information retrieval", "Indexing", "BM25", "Vector space model", "trec_eval"],
    note: "Repository link and exact stack to be added",
    featured: true,
  },
  {
    id: "work-intrusion-detection-ml",
    title: "Intrusion Detection with ML",
    shelf: "systems",
    year: "2023",
    stamp: "Coursework",
    role: "Sole builder",
    language: "Jupyter Notebook",
    tagline: "A classifier that separates attacks from normal traffic on the KDD Cup 1999 dataset.",
    brief: "An intrusion detection system has to tell bad connections from good ones fast, from features alone.",
    approach: "Feature extraction on DARPA's KDD Cup 1999 network data, then supervised classifiers compared for separating intrusions from normal connections. Cryptography and Network Security end-semester project.",
    findings: ["KDD Cup 1999 (DARPA) data", "Binary attack vs normal classification"],
    tech: ["Python", "scikit-learn", "pandas", "Network security"],
    repo: gh("Crypto---Intrusion-Detection-using-ML"),
  },
  {
    id: "work-big-data-splunk",
    title: "Big Data with Splunk",
    shelf: "systems",
    year: "2023",
    stamp: "Coursework",
    tagline: "A big-data final project: log ingestion, search and dashboards in Splunk.",
    brief: "Machine data piles up faster than anyone can read it.",
    approach: "Ingested and searched large log datasets in Splunk and built dashboards for the questions that mattered.",
    findings: ["Splunk search and dashboards"],
    tech: ["Splunk", "SPL", "Dashboards"],
    repo: gh("Big-Data-Final-Project---Splunk"),
  },
  {
    id: "work-sih-2022-auv-speed",
    title: "Smart India Hackathon 2022",
    shelf: "systems",
    year: "2022",
    stamp: "Grand Finalist",
    role: "Team Ignitriz",
    language: "JavaScript",
    tagline: "Speed measurement for autonomous underwater vehicles, problem NR1173.",
    brief: "Underwater vehicles cannot use GPS, so measuring their speed reliably is an open engineering problem.",
    approach: "Designed and pitched a speed-measurement approach for AUVs for problem statement NR1173 at the Smart India Hackathon grand finale.",
    findings: ["Grand Finalist", "Beat DRDO benchmarks by 15%"],
    tech: ["JavaScript", "Sensor fusion", "Prototyping"],
    repo: gh("SiH-2022-Ignitriz"),
  },
  {
    id: "work-bosch-traffic-detection",
    title: "Bosch Fit.Kovai Hackathon",
    shelf: "systems",
    year: "2023",
    stamp: "Hackathon",
    tagline: "Automated traffic detection using knowledge representation on the Indian Driving Dataset.",
    brief: "Indian roads break the assumptions most driving datasets make.",
    approach: "A solution proposal for automated traffic detection that pairs perception on the IDD (Indian Driving Dataset) with AI knowledge representation. Bosch Global Software hackathon.",
    findings: ["Indian Driving Dataset", "Knowledge representation for traffic scenes"],
    tech: ["Computer vision", "Knowledge representation", "Python"],
    repo: gh("BGSW---Fit.Kovai-Hackathon-22"),
  },

  /* V. Data and ML studies */
  fromProject("Omdena Mongolia", { shelf: "data", year: "2023", stamp: "+10% accuracy", role: "Lead ML engineer" }),
  fromProject("Omdena Autism Screening", { shelf: "data", year: "2023", stamp: "Volunteer ML", role: "ML engineer" }),
  { ...fromProject("Omdena Kano State", { shelf: "data", year: "2025", stamp: "Open source", role: "Data and ML contributor", language: "Jupyter Notebook" }), repo: gh("OmdenaKanoSmartFarmingAI") },
  {
    id: "work-mango-leaf-disease",
    title: "Mango Leaf Disease Detection",
    shelf: "data",
    year: "2023",
    stamp: "Computer vision",
    language: "Jupyter Notebook",
    tagline: "A computer vision model that names the disease from a photo of a mango leaf.",
    brief: "Farmers lose crops to diseases that are visible on the leaf weeks before the yield drops.",
    approach: "Image classification on the Kaggle Mango Leaf Diseases dataset, built for the Internet and Video Analytics module.",
    findings: ["8-class leaf disease dataset"],
    tech: ["Python", "CNN", "Image classification"],
    repo: gh("CV---Mango-Leaf-Disease-Detection"),
  },
  {
    id: "work-random-face-generator",
    title: "Random Face Generator",
    shelf: "data",
    year: "2022",
    stamp: "Deep learning",
    tagline: "Generates faces of people who do not exist from random facial features.",
    brief: "How far can a small generative model get at making a believable face?",
    approach: "A deep generative model trained on a Kaggle faces dataset, taking feature inputs and producing new, non-existent faces. Inspired by this-person-does-not-exist.",
    findings: ["Generative model from scratch"],
    tech: ["Python", "Deep learning", "Generative models"],
    repo: gh("Random-Face-Generator---DL"),
  },
  {
    id: "work-mental-health-in-tech",
    title: "Mental Health in Tech",
    shelf: "data",
    year: "2021",
    stamp: "Analysis",
    language: "HTML",
    tagline: "Predicting which tech employees need help, from the OSMI survey.",
    brief: "Tech workplaces rarely know who is struggling until someone leaves.",
    approach: "Survey analysis on the OSMI Mental Health in Tech dataset: a model to predict whether an employee needs help, and the workplace factors most linked to mental health issues.",
    findings: ["Prediction plus driver analysis"],
    tech: ["Python", "pandas", "scikit-learn", "EDA"],
    repo: gh("Mental-Health-in-Tech---Analysis"),
  },
  {
    id: "work-gender-suicide-rates",
    title: "Gender Difference in Suicide Rates",
    shelf: "data",
    year: "2024",
    stamp: "Statistics",
    language: "Jupyter Notebook",
    tagline: "A statistical look at global suicide rates by sex, age, population and GDP.",
    brief: "Headline suicide statistics hide large differences by sex and age.",
    approach: "Trend analysis since 1985, Wilcoxon tests confirming a significant difference in median rates between women and men, age-group analysis, and population and GDP per capita tested as predictors.",
    findings: ["Global mean peaked at 15.3 per 100,000 in 1995", "Sex difference confirmed with a Wilcoxon test"],
    tech: ["R", "Python", "Hypothesis testing", "Time series"],
    repo: gh("Gender-Difference-in-Suicide-Rates"),
  },
  {
    id: "work-pima-diabetes",
    title: "PIMA Diabetes Analysis",
    shelf: "data",
    year: "2022",
    stamp: "Analysis",
    tagline: "Diabetes risk analysis on the PIMA Indians dataset, in R.",
    brief: "Which measurements actually predict diabetes onset?",
    approach: "Exploratory analysis and modelling in R on the NIDDK PIMA Indians Diabetes dataset (female patients aged 21+).",
    findings: ["R data analysis end to end"],
    tech: ["R", "Statistics", "Data visualisation"],
    repo: gh("PIMA-Indian-Diabates-DB-Analysis-"),
  },
  {
    id: "work-depression-dashboard",
    title: "Depression Analysis Dashboard",
    shelf: "data",
    year: "2022",
    stamp: "Dashboard",
    tagline: "From a basic depression dataset to a dashboard people can read.",
    brief: "Insights stuck in a notebook help nobody.",
    approach: "Started in the Engineering Clinics module as a depression analysis, then extended into an insight dashboard.",
    findings: ["Analysis to dashboard"],
    tech: ["Python", "Dashboards", "EDA"],
    repo: gh("Depression-Analysis-Dashboard-"),
  },

  /* VI. Early web builds */
  {
    id: "work-vadanam-skincare",
    title: "Vadanam Skincare",
    shelf: "web",
    year: "2021",
    stamp: "Real client",
    language: "PHP",
    tagline: "An e-commerce portal for a friend's small skincare brand.",
    brief: "A small brand needed to sell online without a platform fee.",
    approach: "A full e-commerce site built in PHP for a real small business in 2021. The brand has since closed; the source stays up as a complete build.",
    findings: ["First real client", "Full e-commerce flow"],
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    repo: gh("Vadanam-Skincare---SDev"),
  },
  {
    id: "work-movie-booking",
    title: "Movie Ticket Booking",
    shelf: "web",
    year: "2023",
    stamp: "Full stack",
    language: "PHP",
    tagline: "A movie ticket booking system with a PHP back end and MySQL database.",
    brief: "Browse what is showing, pick seats, book.",
    approach: "PHP back end, Bootstrap front end and a MySQL database for listings and bookings.",
    findings: ["End-to-end booking flow"],
    tech: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    repo: gh("movie-booking"),
  },
  {
    id: "work-snakes-and-ladders",
    title: "Snakes and Ladders",
    shelf: "web",
    year: "2024",
    stamp: "Playable",
    language: "JavaScript",
    tagline: "The board game, playable in the browser, in plain JavaScript.",
    brief: "A small game is the best test of state handling.",
    approach: "An interactive board with a clean UI, written in vanilla JavaScript, CSS and HTML.",
    findings: ["No framework, no dependencies"],
    tech: ["JavaScript", "HTML", "CSS"],
    repo: gh("Snakes-Ladders"),
  },
  {
    id: "work-chuck-out-the-very-ies",
    title: "Chuck Out the Very-ies",
    shelf: "web",
    year: "2022",
    stamp: "Side project",
    tagline: "Replace 'very' plus an adjective with the one stronger word.",
    brief: "'Very tired' is 'exhausted'. Writers know it and still type 'very'.",
    approach: "A small site, inspired by a tweet, that swaps 'very' phrases for a sharper single word.",
    findings: ["A writing tool for writers"],
    tech: ["HTML", "CSS", "JavaScript"],
    repo: gh("chuck-out-those--very-ies-Website-"),
  },
];

/**
 * The most important work, in the order a hiring manager should read it.
 * These open the book; everything else follows, grouped by shelf.
 */
export const selected = [
  "work-aief",
  "work-ignitrix",
  "work-auditai",
  "work-eireval",
  "work-cranfield-ir-system",
  "work-symptom-bias-auditor",
  "work-change-my-mind",
  "work-ready72",
];

const shelfRank = (c: Case) => shelves.findIndex((s) => s.id === c.shelf);

export const cases: Case[] = [
  ...selected.map((id) => ({ ...filed.find((c) => c.id === id)!, featured: true })),
  ...filed
    .filter((c) => !selected.includes(c.id))
    .map((c) => ({ ...c, featured: false }))
    .sort((a, b) => shelfRank(a) - shelfRank(b)),
];

export const shelfOf = (id: ShelfId) => shelves.find((s) => s.id === id)!;

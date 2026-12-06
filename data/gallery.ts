/**
 * Photos from the record. Each one points at the achievement or project it
 * belongs to, and the track record points back, so the two read as one story.
 */
export type Shot = {
  id: string;
  src: string;
  w: number;
  h: number;
  caption: string;
  place: string;
  year: string;
  tag: "Hackathons" | "Events" | "Awards" | "Consulting";
  /** Title in data/awards.ts this photo belongs to. */
  award?: string;
  /** Project name in data/projects.ts this photo belongs to. */
  project?: string;
};

export const gallery: Shot[] = [
  {
    id: "agentic-ai-day",
    src: "/gallery/google-agentic-ai-day.jpg",
    w: 1050,
    h: 1400,
    caption: "On stage at Google Cloud Agentic AI Day",
    place: "Google Cloud Agentic AI Hackathon",
    year: "2025",
    tag: "Hackathons",
    award: "Google Cloud Agentic AI Hackathon",
    project: "IGNITRIX",
  },
  {
    id: "hackathon-floor",
    src: "/gallery/google-hackathon-floor.jpg",
    w: 960,
    h: 1280,
    caption: "The build floor, 48 hours to ship IGNITRIX",
    place: "Google Cloud Agentic AI Hackathon",
    year: "2025",
    tag: "Hackathons",
    award: "Google Cloud Agentic AI Hackathon",
    project: "IGNITRIX",
  },
  {
    id: "bfi-dogpatch",
    src: "/gallery/build-for-ireland-dogpatch.jpg",
    w: 1280,
    h: 854,
    caption: "Team Ready72 at Dogpatch Labs",
    place: "Build for Ireland Hackathon",
    year: "2026",
    tag: "Hackathons",
    award: "Build for Ireland Hackathon",
    project: "Ready72",
  },
  {
    id: "bfi-heads-down",
    src: "/gallery/build-for-ireland-heads-down.jpg",
    w: 853,
    h: 1280,
    caption: "Heads down on the grounding verifier",
    place: "Build for Ireland Hackathon",
    year: "2026",
    tag: "Hackathons",
    award: "Build for Ireland Hackathon",
    project: "Ready72",
  },
  {
    id: "trinity-award",
    src: "/gallery/trinity-career-skills-award.jpg",
    w: 1170,
    h: 780,
    caption: "Receiving the Trinity Career Skills Award",
    place: "Trinity College Dublin",
    year: "2026",
    tag: "Awards",
    award: "Trinity Career Skills Award",
  },
  {
    id: "iscg",
    src: "/gallery/iscg-team.jpg",
    w: 1400,
    h: 1050,
    caption: "With the Irish Strategy Consulting Group",
    place: "ISCG, Dublin",
    year: "2026",
    tag: "Consulting",
  },
  {
    id: "jpmc-ignite",
    src: "/gallery/jpmc-ignite.jpg",
    w: 1400,
    h: 1050,
    caption: "IGNITE at JPMorgan Chase",
    place: "Dublin",
    year: "2026",
    tag: "Events",
  },
];

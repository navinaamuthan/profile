/** Lane colours for the career chart and anywhere else work is grouped. */
export const laneColour: Record<string, string> = {
  product: "#FFE24A",
  enterprise: "#0A0A0A",
  consulting: "#9DB6D3",
  research: "#8FD8C6",
};

export const laneLabel: Record<string, string> = {
  product: "Product",
  enterprise: "Enterprise delivery",
  consulting: "Consulting",
  research: "Research",
};

/** Study, drawn behind the work so the overlap is visible. */
export const study: { label: string; span: [number, number]; note: string }[] = [
  { label: "BE Information Science", span: [2021.0, 2024.4], note: "Anna University, 9.2/10" },
  { label: "MSc Computer Science", span: [2025.67, 2026.45], note: "Trinity College Dublin, Distinction" },
];

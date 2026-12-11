import { personal } from "@/data/personal";

const LI = "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3v-11zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11z";
const GH = "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z";

/** LinkedIn and GitHub, as real labelled buttons rather than tiny icons. */
export default function SocialLinks({ size = "md", dark = false }: { size?: "sm" | "md"; dark?: boolean }) {
  const items = [
    [personal.linkedin, "LinkedIn", LI, "#0A66C2"],
    [personal.github, "GitHub", GH, "#24292F"],
  ] as const;
  const pad = size === "sm" ? "px-2.5 py-1 text-small" : "px-4 py-2.5 text-base";
  return (
    <span className="flex flex-wrap items-center gap-2">
      {items.map(([href, label, d, brand]) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`group inline-flex items-center gap-2 border font-semibold transition-colors ${pad} ${
            dark ? "border-paper/35 text-paper hover:bg-paper hover:text-ink" : "border-ink/30 bg-sheet/60 hover:border-ink hover:bg-sheet"
          }`}
        >
          <svg viewBox="0 0 24 24" className={size === "sm" ? "h-4 w-4" : "h-5 w-5"} fill={dark ? "currentColor" : brand} aria-hidden>
            <path d={d} />
          </svg>
          {label}
        </a>
      ))}
    </span>
  );
}

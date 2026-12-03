const paths: Record<string, React.ReactNode> = {
  product: (
    <>
      <rect x="3" y="4" width="8" height="6" />
      <rect x="13" y="14" width="8" height="6" />
      <path d="M7 10v4a3 3 0 0 0 3 3h3" />
    </>
  ),
  languages: (
    <>
      <path d="M8 7 3.5 12 8 17" />
      <path d="M16 7l4.5 5L16 17" />
      <path d="M13.5 5l-3 14" />
    </>
  ),
  data: (
    <>
      <rect x="3" y="12" width="4" height="8" />
      <rect x="10" y="7" width="4" height="13" />
      <rect x="17" y="3" width="4" height="17" />
    </>
  ),
  ai: (
    <>
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="5" cy="17" r="2.2" />
      <circle cx="19" cy="17" r="2.2" />
      <path d="M10.3 6.8 6.6 15M13.7 6.8 17.4 15M7.2 17h9.6" />
    </>
  ),
  engineering: (
    <>
      <path d="M12 3 21 8l-9 5-9-5 9-5z" />
      <path d="M3 13l9 5 9-5" />
      <path d="M3 17.5 12 22l9-4.5" />
    </>
  ),
  governance: (
    <>
      <path d="M12 3 20 6v6c0 4.5-3.4 7.8-8 9-4.6-1.2-8-4.5-8-9V6l8-3z" />
      <path d="m8.5 12 2.5 2.5L16 9.8" />
    </>
  ),
};

export default function SkillIcon({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-6 w-6 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {paths[id] ?? paths.product}
    </svg>
  );
}

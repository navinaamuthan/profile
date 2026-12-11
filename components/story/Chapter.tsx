/** Shared type for a chapter's text column: a small kicker, a big title, one line. */
export default function ChapterText({
  kicker,
  title,
  line,
  dark = false,
  children,
}: {
  kicker: string;
  title: string;
  line: string;
  dark?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="max-w-md">
      <p className={`fell text-[1.1rem] ${dark ? "text-mark/80" : "text-maroon"}`}>{kicker.replace(/^\d+\s+/, "")}</p>
      <h2 className={`mt-4 text-[clamp(2.6rem,5.2vw,4.6rem)] leading-[0.95] ${dark ? "text-paper" : ""}`}>{title}</h2>
      <p className={`mt-6 text-[1.2rem] leading-relaxed ${dark ? "text-paper/65" : "text-slate"}`}>{line}</p>
      {children ? <div className="mt-9">{children}</div> : null}
    </div>
  );
}

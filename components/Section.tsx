export default function Section({
  id,
  index,
  label,
  title,
  intro,
  dark = false,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title?: React.ReactNode;
  intro?: React.ReactNode;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={dark ? "on-dark relative z-[2] bg-navy text-paper" : "relative z-[2]"}
    >
      <div className="mx-auto max-w-page px-6 py-20 md:px-10 lg:py-28">
        <header className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
          <div>
            <p className="label flex items-center gap-3">
              <span className={dark ? "text-marigold" : "text-accent"}>{index}</span>
              <span aria-hidden className={`h-px w-8 ${dark ? "bg-paper/30" : "bg-line"}`} />
              <span>{label}</span>
            </p>
            <h2 className="mt-5 max-w-3xl font-display text-[clamp(2rem,4.6vw,3.6rem)] font-medium leading-[1.04]">
              {title ?? label}
            </h2>
          </div>
          {intro ? (
            <p className={`max-w-md text-base leading-relaxed ${dark ? "text-paper/70" : "text-muted"}`}>
              {intro}
            </p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  );
}

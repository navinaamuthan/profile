export default function SectionHead({
  title,
  standfirst,
  aside,
}: {
  title: string;
  standfirst?: string;
  aside?: React.ReactNode;
}) {
  return (
    <header className="rule-top grid gap-6 pt-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16">
      <h2 className="max-w-3xl text-[clamp(2.1rem,5vw,4rem)]">{title}</h2>
      {standfirst && !aside && (
        <p className="max-w-read text-base text-slate lg:pt-2">{standfirst}</p>
      )}
      {aside}
    </header>
  );
}

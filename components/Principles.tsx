import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { principles, firstNinety } from "@/data/principles";

export default function Principles() {
  return (
    <Section
      id="principles"
      index="04"
      label="How I work"
      dark
      title={
        <>
          A user manual for <em className="italic text-marigold">working with me.</em>
        </>
      }
      intro="Six rules I did not read in a book. Each one was earned on a specific project, named underneath."
    >
      <ol className="grid gap-px overflow-hidden rounded-card border border-paper/15 bg-paper/15 md:grid-cols-2 lg:grid-cols-3">
        {principles.map((p, i) => (
          <li key={p.title} className="flex flex-col bg-navy p-7 lg:p-8">
            <span className="font-display text-sm italic text-marigold">No. {i + 1}</span>
            <h3 className="mt-4 font-display text-[1.6rem] font-medium leading-tight text-paper">{p.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-paper/70">{p.body}</p>
            <p className="label mt-auto pt-6 !text-mist">Earned on · {p.proof}</p>
          </li>
        ))}
      </ol>

      <div className="mt-20">
        <Reveal>
          <p className="label">If you hire me</p>
          <h3 className="mt-4 max-w-2xl font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-medium leading-tight">
            What my first 90 days look like.
          </h3>
        </Reveal>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {firstNinety.map((s, i) => (
            <Reveal key={s.span} delay={i * 100}>
              <li className="relative border-t-2 border-marigold pt-6">
                <p className="label">{s.span}</p>
                <p className="mt-3 font-display text-4xl italic text-paper">{s.verb}.</p>
                <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-paper/70">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}

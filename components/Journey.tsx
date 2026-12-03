import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { journey } from "@/data/principles";
import { personal } from "@/data/personal";

export default function Journey() {
  return (
    <Section
      id="story"
      index="05"
      label="The story so far"
      title={
        <>
          Chennai to Dublin, <em className="italic text-accent">one ship at a time.</em>
        </>
      }
      intro="Four cities, one through-line: take something ambiguous, make it real, and make sure people can trust it."
    >
      <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
        <span aria-hidden className="absolute left-0 right-0 top-[11px] hidden h-px bg-ink/25 md:block" />
        {journey.map((j, i) => (
          <Reveal key={j.city} delay={i * 90}>
            <li className="relative">
              <span
                aria-hidden
                className={`relative z-[1] block h-[23px] w-[23px] rounded-full border-2 ${
                  i === journey.length - 1 ? "border-accent bg-accent ring-4 ring-accent/20" : "border-ink bg-paper"
                }`}
              >
              </span>
              <p className="label mt-6">{j.years}</p>
              <p className="mt-2 font-display text-[2.4rem] font-normal leading-none">{j.city}</p>
              <p className="mt-3 max-w-[16rem] text-[15px] leading-relaxed text-ink/75">{j.note}</p>
            </li>
          </Reveal>
        ))}
      </ol>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {personal.education.map((e) => (
          <div key={e.school} className="card flex items-baseline justify-between gap-6 p-6">
            <div>
              <p className="font-display text-xl font-medium">{e.school}</p>
              <p className="mt-1 text-[15px] text-ink/75">{e.degree}</p>
            </div>
            <p className="label shrink-0 text-right !text-accent">{e.detail}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

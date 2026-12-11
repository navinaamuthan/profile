import SectionHead from "@/components/SectionHead";
import { principles, journey } from "@/data/principles";

const tints = ["#E2A43A", "#8FB59E", "#8EA3B5", "#E2A43A", "#8FB59E", "#8EA3B5"];

export default function Craft() {
  return (
    <section id="craft" className="border-y border-stone bg-sheet px-5 py-14 md:px-8 lg:py-18">
      <div className="mx-auto max-w-page">
        <SectionHead
          title="How I work"
        />

        <ol className="mt-10 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <li key={p.title} className="row py-5 pr-6">
              <h3 className="flex items-start gap-2.5 text-[1.15rem]">
                <span
                  aria-hidden
                  className="mt-[0.4em] h-3 w-3 shrink-0 border border-ink"
                  style={{ background: tints[i % tints.length] }}
                />
                {p.title}
              </h3>
              <p className="ml-[1.4rem] mt-1.5 text-small leading-relaxed text-slate">{p.body}</p>
              <p className="ident ml-[1.4rem] mt-2">{p.proof}</p>
            </li>
          ))}
        </ol>

        <ol className="mt-10 grid gap-px bg-stone sm:grid-cols-2 lg:grid-cols-4">
          {journey.map((j, i) => (
            <li key={j.city} className="relative bg-sheet p-4">
              <span
                aria-hidden
                className="absolute left-0 top-0 h-[3px] bg-ink"
                style={{ width: `${25 * (i + 1)}%` }}
              />
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-xl">{j.city}</h3>
                <p className="ident shrink-0">{j.years}</p>
              </div>
              <p className="mt-1.5 text-small text-slate">{j.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

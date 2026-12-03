import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { awards } from "@/data/awards";
import { certifications } from "@/data/certifications";

const isWin = (o: string) => /winner|top 0\.5/i.test(o);

export default function Recognition() {
  const rank = (o: string) => (isWin(o) ? 0 : /finalist/i.test(o) ? 1 : 2);
  const ranked = [...awards].sort((a, b) => rank(a.outcome) - rank(b.outcome));
  return (
    <Section
      id="recognition"
      index="07"
      label="Recognition"
      title={
        <>
          Competitions, community, <em className="italic text-accent">credentials.</em>
        </>
      }
    >
      <Reveal>
        <table className="w-full border-t border-ink text-left">
          <caption className="sr-only">Awards and leadership roles</caption>
          <thead className="sr-only">
            <tr>
              <th>Year</th>
              <th>Title</th>
              <th>Outcome</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((a) => (
              <tr key={a.title} className="group border-b border-line align-baseline">
                <td className="label w-24 py-5 pr-4 !text-ink/60">{a.year}</td>
                <td className="py-5 pr-6">
                  <span className="font-display text-[1.2rem] font-medium leading-snug transition-colors group-hover:text-accent md:text-[1.35rem]">
                    {a.title}
                  </span>
                  {a.scale ? <span className="mt-1 block text-[13px] text-muted">{a.scale}</span> : null}
                </td>
                <td className="py-5 text-right">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[12.5px] font-semibold ${
                      isWin(a.outcome) ? "bg-marigold text-ink" : "bg-accent/[0.08] text-accent"
                    }`}
                  >
                    {a.outcome}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>

      <div className="mt-14">
        <p className="label" id="certifications">
          Certifications
        </p>
        <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c) => (
            <li key={c.id} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
              {c.url ?? c.image ? (
                <a href={c.url ?? c.image} target="_blank" rel="noopener noreferrer" className="link text-[15px] font-medium">
                  {c.title}
                </a>
              ) : (
                <span className="text-[15px] font-medium">{c.title}</span>
              )}
              <span className="label shrink-0 !text-[10.5px]">{c.issued}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

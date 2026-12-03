import SectionHead from "@/components/SectionHead";
import { awards } from "@/data/awards";
import { certifications } from "@/data/certifications";

const isWin = (o: string) => /winner|top 0\.5/i.test(o);

export default function Ledger() {
  const rank = (o: string) => (isWin(o) ? 0 : /finalist/i.test(o) ? 1 : 2);
  const ranked = [...awards].sort((a, b) => rank(a.outcome) - rank(b.outcome));

  return (
    <section id="record" className="border-t border-stone bg-sheet px-5 py-16 md:px-8 lg:py-20">
      <div className="mx-auto max-w-page">
        <SectionHead
          title="The record"
          standfirst="Competitions, elected roles and certifications, with the outcome stated plainly rather than dressed up."
        />

        <table className="mt-12 w-full border-t border-ink text-left">
          <caption className="sr-only">Awards, leadership roles and their outcomes</caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">Year</th>
              <th scope="col">Title</th>
              <th scope="col">Outcome</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((a) => (
              <tr key={a.title} className="row align-baseline">
                <td className="ident w-20 py-4 pr-4">{a.year}</td>
                <td className="py-4 pr-6">
                  <span className="font-display text-[1.15rem] font-bold tracking-tight">{a.title}</span>
                  {a.scale ? <span className="mt-0.5 block text-small text-slate">{a.scale}</span> : null}
                </td>
                <td className="py-4 text-right text-small font-semibold">
                  <span className={isWin(a.outcome) ? "mark-text is-marked" : "text-slate"}>{a.outcome}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-12">
          <h3 id="certifications" className="text-xl">
            Certifications
          </h3>
          <ul className="mt-4 grid gap-x-12 border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <li key={c.id} className="row flex items-baseline justify-between gap-4 py-3">
                {c.url ?? c.image ? (
                  <a
                    href={c.url ?? c.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-medium underline-grow"
                  >
                    {c.title}
                  </a>
                ) : (
                  <span className="text-base font-medium">{c.title}</span>
                )}
                <span className="ident shrink-0">{c.issued}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

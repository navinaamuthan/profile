import Image from "next/image";
import SectionHead from "@/components/SectionHead";
import { principles, journey } from "@/data/principles";

const tints = ["#FFE24A", "#8FD8C6", "#9DB6D3", "#FFE24A", "#8FD8C6", "#9DB6D3"];
import { personal } from "@/data/personal";

export default function Craft() {
  return (
    <section id="craft" className="border-y border-stone bg-sheet px-5 py-14 md:px-8 lg:py-18">
      <div className="mx-auto max-w-page">
        <SectionHead
          title="How I work"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] lg:gap-16">
          <ol className="grid border-t border-ink sm:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.title} className="row py-5 sm:odd:border-r sm:odd:pr-7 sm:even:pl-7">
                <h3 className="flex items-start gap-2.5 text-[1.2rem]">
                  <span
                    aria-hidden
                    className="mt-[0.45em] h-3 w-3 shrink-0 border border-ink"
                    style={{ background: tints[i % tints.length] }}
                  />
                  {p.title}
                </h3>
                <p className="ml-[1.4rem] mt-1.5 text-small leading-relaxed text-slate">{p.body}</p>
                <p className="ident ml-[1.4rem] mt-2">{p.proof}</p>
              </li>
            ))}
          </ol>

          <aside>
            <Image
              src="/portrait.jpg"
              alt={`Portrait of ${personal.name}`}
              width={372}
              height={640}
              sizes="(min-width: 1024px) 304px, 60vw"
              className="w-full max-w-[18rem] border border-ink object-cover"
            />
            <ol className="mt-8 border-t border-ink">
              {journey.map((j) => (
                <li key={j.city} className="row py-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl">{j.city}</h3>
                    <p className="ident shrink-0">{j.years}</p>
                  </div>
                  <p className="mt-1.5 text-small text-slate">{j.note}</p>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}

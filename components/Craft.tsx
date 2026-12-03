import Image from "next/image";
import SectionHead from "@/components/SectionHead";
import { principles, journey } from "@/data/principles";
import { personal } from "@/data/personal";

export default function Craft() {
  return (
    <section id="craft" className="border-y border-stone bg-sheet px-5 py-16 md:px-8 lg:py-20">
      <div className="mx-auto max-w-page">
        <SectionHead
          title="How I think about building this stuff"
          standfirst="Six rules I did not get from a book. Each one cost me something on a specific project, named underneath it."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] lg:gap-16">
          <ol className="border-t border-ink">
            {principles.map((p) => (
              <li key={p.title} className="row grid gap-x-10 gap-y-2 py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,14rem)]">
                <div>
                  <h3 className="text-[1.35rem]">{p.title}</h3>
                  <p className="mt-2 max-w-[56ch] text-base text-slate">{p.body}</p>
                </div>
                <p className="ident sm:pt-2 sm:text-right">{p.proof}</p>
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

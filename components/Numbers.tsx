import Reveal from "@/components/Reveal";

const numbers: [string, string, string][] = [
  ["10,000+", "people used AI products I owned", "iQube"],
  ["€110K", "platform revenue from that portfolio", "iQube"],
  ["80%", "ML model efficiency gain, three Fortune 500 clients", "e2open"],
  ["120+", "countries in the delivery footprint", "e2open"],
  ["Top 0.5%", "of 50,000+ at the Google Cloud Agentic AI Hackathon", "IGNITRIX"],
  ["Distinction", "MSc Computer Science, Intelligent Systems", "Trinity College Dublin"],
];

export default function Numbers() {
  return (
    <section aria-label="Impact in numbers" className="relative z-[2]">
      <div className="mx-auto max-w-page px-6 py-20 md:px-10 lg:py-24">
        <p className="label">Receipts</p>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-ink pt-10 lg:grid-cols-3">
          {numbers.map(([n, line, src], i) => (
            <Reveal key={n} delay={(i % 3) * 80}>
              <p className="font-display text-[clamp(2.6rem,6vw,4.8rem)] font-normal leading-none">
                {n.startsWith("Top") ? (
                  <>
                    <span className="text-[0.5em] italic text-muted">Top </span>
                    {n.replace("Top ", "")}
                  </>
                ) : (
                  n
                )}
              </p>
              <p className="mt-3 max-w-[16rem] text-[15px] leading-snug text-ink/80">{line}</p>
              <p className="label mt-2 !text-accent">{src}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

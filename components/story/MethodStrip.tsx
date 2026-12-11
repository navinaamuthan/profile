import Link from "next/link";

/** The product method in four steps, each with the case that proved it. */
const steps = [
  ["I", "Discover", "Find the riskiest assumption and test it the cheapest way first.", "Change my mind", "/projects#work-change-my-mind"],
  ["II", "Define", "Agree the metric before the launch, so day ninety is not an argument.", "iQube, CSAT 3.2 to 4.6", "/work"],
  ["III", "Ship", "Production, not prototypes: real users, real data, real on-call.", "4 AI systems, 10,000+ users", "/work"],
  ["IV", "Audit", "Put fairness, risk and grounding checks in the pipeline, not a slide.", "AuditAI and AIEF", "/projects#work-auditai"],
] as const;

export default function MethodStrip() {
  return (
    <section aria-labelledby="method" className="px-6 py-20 md:px-10">
      <div className="mx-auto max-w-page border-y border-ink/30">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pt-6">
          <h2 id="method" className="text-[clamp(1.8rem,3vw,2.4rem)]">How I run a product</h2>
          <p className="text-small italic text-slate">Four steps, each one earned on a named project.</p>
        </div>
        <ol className="mt-5 grid md:grid-cols-4">
          {steps.map(([n, title, body, proof, href], i) => (
            <li key={n} className={`group relative py-6 md:px-6 ${i ? "border-t border-stone md:border-l md:border-t-0" : "md:pl-0"}`}>
              <p className="fell text-[1.05rem] text-maroon">
                {n}. {title}
              </p>
              <p className="mt-2 text-base leading-snug">{body}</p>
              <Link href={href} className="mt-3 inline-block font-mono text-[0.74rem] text-slate underline-grow hover:text-maroon">
                proof: {proof}
              </Link>
              {i < steps.length - 1 && (
                <span aria-hidden className="absolute -right-2 top-7 hidden h-4 w-4 rotate-45 border-r border-t border-brass bg-paper md:block" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

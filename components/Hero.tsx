import Image from "next/image";
import { personal } from "@/data/personal";

const spec: [string, string][] = [
  ["Role", "AI Product · Solutions · Strategy"],
  ["Based", "Dublin, Ireland"],
  ["Degree", "MSc CS, Trinity · Distinction"],
  ["Status", "Available immediately"],
  ["Work auth", personal.workAuth],
];

const proof = [
  "Trinity College Dublin",
  "Samsung R&D Institute India",
  "IIT Madras",
  "e2open",
  "Google Cloud Agentic AI Hackathon · Top 0.5%",
  "Bloomberg BPuzzled · Winner",
  "Deloitte Case Competition · Finalist",
  "Smart India Hackathon · Finalist",
  "AWS SheBuilds",
  "Aspire Leaders Program",
];

export default function Hero() {
  return (
    <section id="top" className="relative z-[2] overflow-hidden pt-16">
      {/* soft light behind the headline */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[42rem] w-[42rem] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(157,182,211,0.55), transparent)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-0 h-[26rem] w-[26rem] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(232,163,61,0.35), transparent)" }}
      />

      <div className="relative mx-auto grid max-w-page items-end gap-14 px-6 pb-16 pt-14 md:px-10 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20 lg:pb-20">
        <div>
          <p className="rise label flex flex-wrap items-center gap-x-3 gap-y-1" style={{ animationDelay: "80ms" }}>
            <span className="text-ink">Navina Ganapathy Amuthan</span>
            <span aria-hidden className="h-px w-6 bg-line" />
            <span>AI Product Manager · Dublin</span>
          </p>

          <h1 className="mt-7 font-display text-[clamp(3.1rem,9.2vw,8.4rem)] font-normal leading-[0.92]">
            <span className="sr-only">Navina Ganapathy Amuthan, AI Product Manager in Dublin. </span>
            <span className="mask">
              <span style={{ animationDelay: "120ms" }}>I ship AI</span>
            </span>
            <span className="mask">
              <span style={{ animationDelay: "230ms" }}>people can</span>
            </span>
            <span className="mask">
              <span style={{ animationDelay: "340ms" }}>
                <em className="underline-marigold font-normal italic text-accent">
                  trust.
                  <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden>
                    <path
                      d="M2 14 C 40 4, 90 4, 120 10 S 180 16, 198 6"
                      fill="none"
                      stroke="#E8A33D"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </em>
              </span>
            </span>
          </h1>

          <p className="rise mt-9 max-w-xl text-lg leading-relaxed text-ink/80" style={{ animationDelay: "520ms" }}>
            I work where engineers, clients and regulators meet, and take AI from{" "}
            <strong className="font-semibold text-ink">roadmap to production to audit</strong>. Four production AI
            systems, 10,000+ users, three Fortune 500 clients, and a Trinity MSc with Distinction on EU AI Act
            governance.
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "650ms" }}>
            <a href="#fit" className="btn btn-primary">
              See if I fit your role
              <span aria-hidden>→</span>
            </a>
            <a href={personal.resumeUrl} className="btn btn-ghost">
              Download CV
            </a>
            <a href={`mailto:${personal.email}?subject=Role%20for%20Navina`} className="link ml-2 text-sm font-semibold">
              {personal.email}
            </a>
          </div>
        </div>

        <aside className="rise" style={{ animationDelay: "420ms" }} aria-label="At a glance">
          <div className="card overflow-hidden shadow-[0_40px_80px_-48px_rgba(11,22,34,0.55)]">
            <div className="relative">
              <Image
                src="/portrait.jpg"
                alt={`Portrait of ${personal.name}`}
                width={372}
                height={640}
                priority
                sizes="(min-width: 1024px) 352px, 90vw"
                className="aspect-[4/4.6] w-full object-cover object-[50%_22%]"
              />
              <span className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-paper/90 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                <span className="pulse-dot" aria-hidden />
                Open to roles
              </span>
            </div>
            <dl className="divide-y divide-line px-5 py-2">
              {spec.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="label shrink-0">{k}</dt>
                  <dd className="text-right text-[13px] font-medium leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

      <div className="relative border-y border-line bg-surface/60">
        <div className="marquee overflow-hidden py-4" aria-label="Where my work has been recognised">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <ul key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
                {proof.map((p) => (
                  <li key={p} className="flex items-center whitespace-nowrap px-6 text-sm font-medium text-ink/70">
                    <span className="mr-6 text-marigold" aria-hidden>
                      ✦
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

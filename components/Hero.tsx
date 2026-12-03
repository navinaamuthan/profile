"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import RiskConsole from "@/components/RiskConsole";
import { personal } from "@/data/personal";

/** The four facts a Dublin recruiter checks first. Marked word is the operative one. */
const facts: { lead: string; mark: string }[] = [
  { lead: "MSc Computer Science, Trinity College Dublin", mark: "Distinction" },
  { lead: "Based in", mark: "Dublin" },
  { lead: "Start date", mark: "Available immediately" },
  { lead: "Valid visa", mark: "No sponsorship required" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(".h-line > span", { yPercent: 108, duration: 1.05, stagger: 0.085 })
          .to(".mark-text", { attr: {}, duration: 0 }, 0.55)
          .add(() => document.querySelector(".hero-mark")?.classList.add("is-marked"), 0.55)
          .from(".hero-meta", { opacity: 0, y: 12, duration: 0.7 }, 0.72)
          .from(".hero-cta > *", { opacity: 0, y: 10, duration: 0.6, stagger: 0.07 }, 0.86)
          .from(".hero-console", { opacity: 0, y: 24, duration: 0.9 }, 0.4)
          .from(".hero-facts", { opacity: 0, y: 16, duration: 0.7 }, 0.95)
          .add(() => {
            document
              .querySelectorAll<HTMLElement>(".fact-mark")
              .forEach((el, i) => setTimeout(() => el.classList.add("is-marked"), i * 110));
          }, 1.15);
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        document.querySelector(".hero-mark")?.classList.add("is-marked");
        document.querySelectorAll(".fact-mark").forEach((el) => el.classList.add("is-marked"));
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <section id="top" ref={root} className="px-5 pb-14 pt-24 md:px-8 lg:pb-20 lg:pt-28">
      <div className="mx-auto max-w-page">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,33rem)] lg:gap-12">
          <div className="flex flex-col justify-center">
            <h1 className="lines text-[clamp(3rem,7.4vw,5.8rem)] leading-[0.94]">
              <span className="h-line">
                <span>I ship AI that</span>
              </span>
              <span className="h-line">
                <span>
                  <span className="mark-text mark-strong hero-mark">people can trust</span>
                </span>
              </span>
            </h1>

            <p className="hero-meta mt-8 max-w-[38ch] text-lead text-slate">
              I work where engineers, clients and regulators meet, and take AI systems from roadmap to
              production to audit.
            </p>

            <div className="hero-cta mt-8 flex flex-wrap items-center gap-3">
              <a href="#fit" className="btn btn-solid">
                See what I fit
              </a>
              <a href={personal.resumeUrl} className="btn btn-line">
                Download CV
              </a>
              <button onClick={copy} className="btn btn-line" aria-live="polite">
                {copied ? "Email copied" : "Copy email"}
              </button>
            </div>

          </div>

          <div className="hero-console lg:pt-2">
            <RiskConsole />
          </div>
        </div>

        <ul className="hero-facts mt-12 grid border border-ink bg-panel sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <li
              key={f.mark}
              className="border-b border-paper/15 px-5 pb-6 pt-5 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <p className="text-micro text-paper/50">{f.lead}</p>
              <p className="mt-2 font-display text-[1.1rem] font-bold leading-[1.45] text-paper">
                <span className="fact-mark mark-text" style={{ ["--d" as string]: `${i * 90}ms` }}>
                  {f.mark}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { personal } from "@/data/personal";
import Tilt from "@/components/Tilt";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** The four facts a Dublin recruiter checks first. The marked phrase is the operative one. */
const jump: [string, string, string][] = [
  ["01", "experience", "Work history"],
  ["02", "work", "Projects"],
  ["03", "toolkit", "Skills"],
  ["04", "record", "Track record"],
  ["05", "fit", "What I fit"],
  ["06", "craft", "How I work"],
  ["07", "notes", "Writing"],
  ["08", "console", "Risk console"],
  ["09", "gallery", "Gallery"],
  ["10", "contact", "Contact"],
];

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
          .add(() => document.querySelector(".hero-mark")?.classList.add("is-marked"), 0.6)
          .from(".hero-plate", { opacity: 0, scale: 0.97, duration: 1, transformOrigin: "50% 60%" }, 0.3)
          .from(".hero-swatch", { x: 0, y: 0, opacity: 0, duration: 0.8 }, 0.55)
          .from(".hero-meta", { opacity: 0, y: 12, duration: 0.7 }, 0.75)
          .from(".hero-cta > *", { opacity: 0, y: 10, duration: 0.6, stagger: 0.07 }, 0.88)
          .from(".hero-facts", { opacity: 0, y: 16, duration: 0.7 }, 1)
          .add(() => {
            document
              .querySelectorAll<HTMLElement>(".fact-mark")
              .forEach((el, i) => setTimeout(() => el.classList.add("is-marked"), i * 110));
          }, 1.2)
          .from(".hero-jump li", { opacity: 0, y: 10, duration: 0.5, stagger: 0.035 }, 1.3);

        gsap.registerPlugin(ScrollTrigger);
        gsap.to(".hero-plate-wrap", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: 0.6 },
        });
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
    <section id="top" ref={root} className="px-5 pb-12 pt-24 md:px-8 lg:pb-14 lg:pt-28">
      <div className="mx-auto max-w-page">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] lg:gap-16">
          <div>
            <h1 className="lines text-[clamp(3.1rem,8.4vw,6.6rem)] leading-[0.92]">
              <span className="h-line">
                <span>I ship AI that</span>
              </span>
              <span className="h-line">
                <span>
                  <span className="mark-text mark-strong hero-mark">people can trust</span>
                </span>
              </span>
            </h1>

            <p className="hero-meta mt-8 max-w-[40ch] text-lead text-slate">
              I take AI products from roadmap to production, then make sure they hold up when a regulator, a client or a user checks.
            </p>

            <div className="hero-cta mt-8 flex flex-wrap items-center gap-3">
              <a href="#experience" className="btn btn-solid">
                See my work history
              </a>
              <a href={personal.resumeUrl} className="btn btn-line">
                Download CV
              </a>
              <button onClick={copy} className="btn btn-line" aria-live="polite">
                {copied ? "Email copied" : "Copy email"}
              </button>
            </div>
          </div>

          {/* The portrait sits on a printed registration offset: a block of the
              signal colour, slightly out of alignment behind the plate. */}
          <figure className="hero-plate-wrap mx-auto w-full max-w-[19rem] lg:mx-0 lg:max-w-none">
            <Tilt max={6} lift={10} className="relative">
              <span
                aria-hidden
                className="hero-swatch absolute inset-0 translate-x-[18px] translate-y-[18px] bg-mark"
              />
              <Image
                src="/portrait.jpg"
                alt={`Portrait of ${personal.name}`}
                width={495}
                height={660}
                priority
                sizes="(min-width: 1024px) 336px, 76vw"
                className="hero-plate relative block w-full border border-ink object-cover"
              />
              <span aria-hidden className="tilt-sheen absolute inset-0" />
            </Tilt>
            <figcaption className="ident mt-5 flex items-baseline justify-between gap-3">
              <span>Navina Ganapathy Amuthan</span>
              <span>Dublin</span>
            </figcaption>
          </figure>
        </div>

        <ul className="hero-facts mt-14 grid border border-ink bg-panel sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <li
              key={f.mark}
              className="border-b border-paper/15 px-5 pb-6 pt-5 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <p className="text-micro text-paper/50">{f.lead}</p>
              <p className="mt-2 font-display text-[1.1rem] font-bold leading-[1.45] text-paper">
                <span className="fact-mark mark-text">{f.mark}</span>
              </p>
            </li>
          ))}
        </ul>

        <nav className="hero-jump mt-3" aria-label="Everything on this page">
          <ul className="grid grid-cols-2 gap-px bg-stone sm:grid-cols-5">
            {jump.map(([n, id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="group flex items-baseline gap-2.5 bg-paper px-4 py-3 transition-colors hover:bg-mark"
                >
                  <span className="ident group-hover:!text-ink">{n}</span>
                  <span className="text-small font-semibold">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

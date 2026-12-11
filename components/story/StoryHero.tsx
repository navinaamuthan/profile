"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { personal } from "@/data/personal";
import { cases } from "@/data/cases";
import SocialLinks from "@/components/SocialLinks";

const glance = [
  ["+80%", "ML efficiency", "e2open, for three Fortune 500 clients"],
  ["10,000+", "users", "across four production AI systems at iQube"],
  ["Top 0.5%", "of 50,000+", "Google Cloud Agentic AI Hackathon, Grand Finalist"],
  ["Distinction", "MSc Computer Science", "Trinity College Dublin"],
];

const facts = [
  ["Right to work", "Stamp 1G, no sponsorship needed"],
  ["Start date", "Available now"],
  ["Based in", "Dublin, open to the EU"],
];

/** One screen for a recruiter: who, what, proof, and how to reach her. */
export default function StoryHero({ preview = false }: { preview?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <section
      id="top"
      className={`relative flex min-h-[100svh] items-center px-6 pb-16 pt-28 md:px-10 ${preview ? "pointer-events-none" : ""}`}
    >
      <div className="mx-auto grid w-full max-w-page items-center gap-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-20">
        <div>
          <p className="fell text-[0.9rem] uppercase tracking-[0.14em] text-slate">AI Product Manager, Dublin</p>
          <h1 className="mt-5 text-[clamp(3rem,6vw,6rem)] leading-[0.95]">
            I ship AI that <span className="mark-text mark-strong is-marked">people can trust</span>
          </h1>
          <p className="mt-7 max-w-[36rem] text-[1.35rem] leading-relaxed text-slate">
            I take AI products from roadmap to production, then make sure they hold up when a regulator, a
            client or a user checks.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href={personal.resumeUrl} className="btn btn-solid !px-6 !py-3.5 text-base">
              Download CV
            </a>
            <Link href="/projects" className="btn btn-line !px-6 !py-3.5 text-base">
              Open the casebook
              <span className="font-mono text-[0.72rem] text-slate">{cases.length}</span>
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <SocialLinks />
            <button onClick={copy} className="px-2 py-2.5 text-base font-semibold underline-grow" aria-live="polite">
              {copied ? "Email copied" : "Copy email"}
            </button>
          </div>

          {/* at a glance: the four numbers a recruiter would otherwise hunt for */}
          <div className="relative mt-12 max-w-2xl border border-ink/25 bg-sheet/50 px-6 pb-5 pt-6">
                        <p className="fell absolute -top-2.5 left-5 bg-paper px-2 text-[0.78rem] uppercase tracking-[0.14em] text-slate">At a glance</p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
              {glance.map(([n, u, where]) => (
                <div key={n}>
                  <dt className="sr-only">{u}</dt>
                  <dd>
                    <span className="block font-display text-[1.7rem] font-semibold leading-none">{n}</span>
                    <span className="mt-1 block text-small font-semibold">{u}</span>
                    <span className="mt-0.5 block text-micro leading-snug text-slate">{where}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <dl className="mt-8 grid max-w-2xl grid-cols-3 gap-6">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-micro text-slate">{k}</dt>
                <dd className="mt-0.5 text-small font-semibold leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* a mounted photograph, held by paper corners */}
        <figure className="mx-auto w-full max-w-[24rem] lg:max-w-none">
          <div className="relative rotate-[1.2deg] bg-sheet p-3 pb-12 shadow-[0_24px_50px_-24px_rgba(50,25,10,0.55)] transition-transform duration-500 hover:rotate-0">
            <div className="relative aspect-[4/5] overflow-hidden bg-stone">
              <Image
                src="/portrait.jpg"
                alt={`Portrait of ${personal.name}`}
                fill
                priority={!preview}
                sizes="(min-width: 1024px) 34vw, 90vw"
                className="object-cover object-[50%_25%] [filter:sepia(0.12)_saturate(0.95)]"
              />
            </div>
            {["-left-1 -top-1", "-right-1 -top-1 rotate-90", "-bottom-1 -right-1 rotate-180", "-bottom-1 -left-1 -rotate-90"].map((p) => (
              <span key={p} aria-hidden className={`absolute h-7 w-7 bg-leather ${p}`} style={{ clipPath: "polygon(0 0,100% 0,0 100%)" }} />
            ))}
            <figcaption className="absolute inset-x-0 bottom-3 text-center font-display text-small italic text-slate">
              Navina, Dublin. Open to roles in Ireland and the EU
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}

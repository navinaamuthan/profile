"use client";

import { useState } from "react";
import Image from "next/image";
import { personal } from "@/data/personal";

const facts = [
  ["MSc Computer Science", "Trinity College Dublin, Distinction"],
  ["Start date", "Available now"],
  ["Right to work", "No sponsorship needed"],
];

/** One screen, one idea. Yellow appears once on the whole page: under the claim. */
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
          <p className="ident">AI Product Manager, Dublin</p>
          <h1 className="mt-6 text-[clamp(3rem,6vw,6rem)] leading-[0.93]">
            I ship AI that <span className="mark-text mark-strong is-marked">people can trust</span>
          </h1>
          <p className="mt-8 max-w-[34rem] text-[1.25rem] leading-relaxed text-slate">
            I take AI products from roadmap to production, then make sure they hold up when a regulator, a
            client or a user checks.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={personal.resumeUrl} className="btn btn-solid !px-6 !py-3.5 text-base">
              Download CV
            </a>
            <button onClick={copy} className="btn btn-line !px-6 !py-3.5 text-base" aria-live="polite">
              {copied ? "Email copied" : "Copy email"}
            </button>
          </div>

          <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-stone pt-6">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-micro text-slate">{k}</dt>
                <dd className="mt-1 text-small font-semibold leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="mx-auto w-full max-w-[24rem] lg:max-w-none">
          <div className="relative">
          <span aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 border border-ink" />
          <div className="relative aspect-[4/5] overflow-hidden bg-stone">
            <Image
              src="/portrait.jpg"
              alt={`Portrait of ${personal.name}`}
              fill
              priority={!preview}
              sizes="(min-width: 1024px) 34vw, 90vw"
              className="object-cover object-[50%_25%]"
            />
          </div>
          </div>
          <figcaption className="mt-7 flex items-center gap-2 text-small text-slate">
            <span className="pulse-dot" aria-hidden />
            Open to roles in Ireland and the EU
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

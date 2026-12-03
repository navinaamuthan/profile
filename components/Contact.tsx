"use client";

import { useState } from "react";
import LocalTime from "@/components/LocalTime";
import { personal } from "@/data/personal";

export default function Contact() {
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
    <footer id="contact" className="on-dark relative z-[2] overflow-hidden bg-navy text-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 right-[-10rem] h-[36rem] w-[36rem] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(closest-side, #E8A33D, transparent)" }}
      />
      <div className="relative mx-auto max-w-page px-6 pb-10 pt-24 md:px-10 lg:pt-32">
        <p className="label flex items-center gap-3">
          <span className="text-marigold">09</span>
          <span aria-hidden className="h-px w-8 bg-paper/30" />
          <span>Contact</span>
        </p>
        <h2 className="mt-6 max-w-5xl font-display text-[clamp(2.8rem,8vw,7rem)] font-normal leading-[0.95]">
          Let&apos;s build something people can <em className="italic text-marigold">trust.</em>
        </h2>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/75">
          Hiring for AI product, solutions, strategy or data? I&apos;m in Dublin, I can start immediately, and I need no sponsorship. I reply within a day.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href={`mailto:${personal.email}?subject=Role%20for%20Navina`} className="btn btn-marigold">
            Email me <span aria-hidden>→</span>
          </a>
          <button type="button" onClick={copy} className="btn btn-ghost-dark" aria-live="polite">
            {copied ? "Copied ✓" : "Copy email"}
          </button>
          <a href={personal.resumeUrl} className="btn btn-ghost-dark">
            Download CV
          </a>
        </div>

        <dl className="mt-20 grid gap-8 border-t border-paper/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="label">Email</dt>
            <dd className="mt-2">
              <a href={`mailto:${personal.email}`} className="link-dark break-all text-[15px]">
                {personal.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="label">Phone</dt>
            <dd className="mt-2">
              <a href={`tel:${personal.phone.replace(/\s/g, "")}`} className="link-dark text-[15px]">
                {personal.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="label">Elsewhere</dt>
            <dd className="mt-2 flex gap-5 text-[15px]">
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="link-dark">
                LinkedIn ↗
              </a>
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="link-dark">
                GitHub ↗
              </a>
            </dd>
          </div>
          <div>
            <dt className="label">Dublin time</dt>
            <dd className="mt-2 font-mono text-[15px]">
              <LocalTime /> · IST
            </dd>
          </div>
        </dl>

        <div className="mt-16 flex flex-wrap items-end justify-between gap-6 border-t border-paper/15 pt-8">
          <p className="font-display text-[clamp(3rem,12vw,10rem)] font-normal italic leading-none text-paper/[0.08]" aria-hidden>
            Navina.
          </p>
          <p className="label">© {new Date().getFullYear()} Navina Ganapathy Amuthan · Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
}

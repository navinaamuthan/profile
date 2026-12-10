"use client";

import { useState } from "react";
import LocalTime from "@/components/LocalTime";
import { personal } from "@/data/personal";
import GraphWriter from "@/components/GraphWriter";

function CopyField({ label, value, href }: { label: string; value: string; href: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = href;
    }
  };
  return (
    <div className="row flex items-center justify-between gap-6 py-4" style={{ borderColor: "rgba(250,250,248,0.18)" }}>
      <div className="min-w-0">
        <p className="text-micro text-paper/50">{label}</p>
        <a href={href} className="block truncate text-lead font-medium text-paper underline-grow">
          {value}
        </a>
      </div>
      <button
        onClick={copy}
        className="btn shrink-0 !py-2 !px-3.5 text-small"
        aria-label={`Copy ${label.toLowerCase()}`}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

export default function Colophon() {
  return (
    <footer id="contact" className="console on-panel px-5 pb-10 pt-20 md:px-8 lg:pt-28">
      <div className="mx-auto max-w-page">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-20">
          <div>
            <h2 className="max-w-[14ch] text-[clamp(2.6rem,7.5vw,6rem)] text-paper">
              Let&apos;s build something people can trust.
            </h2>
            <p className="mt-7 max-w-[46ch] text-lead text-paper/70">
              I am in Dublin, I can start immediately, and I need no sponsorship. Tell me what the role
              actually needs and I will tell you straight whether I am the right person for it.
            </p>
            <p className="mt-7 flex flex-wrap gap-3">
              <a href={`mailto:${personal.email}?subject=Role%20for%20Navina`} className="btn">
                Write to me
              </a>
              <a href={personal.resumeUrl} className="btn">
                Download CV
              </a>
            </p>
          </div>

          <div>
            <CopyField label="Email" value={personal.email} href={`mailto:${personal.email}`} />
            <CopyField label="Phone" value={personal.phone} href={`tel:${personal.phone.replace(/\s/g, "")}`} />
            <div
              className="row flex items-center justify-between gap-6 py-4"
              style={{ borderColor: "rgba(250,250,248,0.18)" }}
            >
              <div>
                <p className="text-micro text-paper/50">Elsewhere</p>
                <p className="mt-0.5 flex gap-6 text-lead font-medium">
                  <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="underline-grow">
                    LinkedIn
                  </a>
                  <a href={personal.github} target="_blank" rel="noopener noreferrer" className="underline-grow">
                    GitHub
                  </a>
                </p>
              </div>
            </div>
            <div
              className="row flex items-center justify-between gap-6 py-4"
              style={{ borderColor: "rgba(250,250,248,0.18)" }}
            >
              <div>
                <p className="text-micro text-paper/50">Dublin time</p>
                <p className="mt-0.5 text-lead font-medium">
                  <LocalTime />
                </p>
              </div>
              <p className="text-small text-paper/60">Usually replies within a day</p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <GraphWriter />
        </div>

        <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-paper/15 pt-6">
          <p className="max-w-[58ch] text-small text-paper/45">
            Built by hand in Next.js and TypeScript, typeset in Bricolage Grotesque and IBM Plex, and
            animated with GSAP. The risk console classifies against Regulation 2024/1689.
          </p>
          <p className="ident !text-paper/45">
            {new Date().getFullYear()} Navina Ganapathy Amuthan
          </p>
        </div>
      </div>
    </footer>
  );
}

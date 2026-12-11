"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import Colophon from "@/components/Colophon";
import SocialLinks from "@/components/SocialLinks";
import { pages } from "@/data/pages";
import { personal } from "@/data/personal";

export default function PageShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const i = pages.findIndex((p) => p.href === path);
  const prev = i > 0 ? pages[i - 1] : null;
  const next = i >= 0 && i < pages.length - 1 ? pages[i + 1] : null;

  return (
    <>
      <header className="temple-edge no-print sticky top-0 z-50 border-b border-ink/60 bg-paper/95">
        <div className="mx-auto flex h-14 max-w-page items-center gap-5 px-5 md:px-8">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="Home">
            <span className="seal h-9 w-9 font-display text-[16px] font-semibold transition-transform group-hover:-rotate-12">
              N
            </span>
            <span className="hidden text-small font-semibold md:inline">Home</span>
          </Link>

          <nav aria-label="Pages" className="-mx-1 flex flex-1 gap-1 overflow-x-auto">
            {pages.map((p) => {
              const on = p.href === path;
              return (
                <Link
                  key={p.href}
                  href={p.href}
                  aria-current={on ? "page" : undefined}
                  className={`relative shrink-0 px-2.5 py-1.5 text-small font-semibold transition-colors ${
                    on ? "text-ink" : "text-slate hover:text-ink"
                  }`}
                >
                  {p.label}
                  {on && (
                    <motion.span
                      layoutId="page-tab"
                      className="absolute inset-x-1 -bottom-[11px] h-[3px] bg-maroon"
                      transition={{ type: "spring", stiffness: 500, damping: 40 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-palette"))}
            className="hidden shrink-0 items-center gap-2 border border-ink/25 px-2.5 py-1 text-small text-slate transition-colors hover:border-ink hover:text-ink lg:inline-flex"
            aria-label="Search everything"
          >
            Search <kbd className="kbd !h-[18px] !min-w-[18px] !text-[10px]">&#8984;K</kbd>
          </button>
          <span className="hidden shrink-0 xl:block"><SocialLinks size="sm" /></span>
          <a href={personal.resumeUrl} className="btn btn-solid hidden shrink-0 !px-3.5 !py-2 text-small sm:inline-flex">
            CV
          </a>
        </div>
      </header>

      <main id="main">{children}</main>

      {(prev || next) && (
        <nav aria-label="Next page" className="no-print border-t border-ink">
          <div className="mx-auto grid max-w-page grid-cols-2">
            {prev ? (
              <Link href={prev.href} className="group border-r border-stone px-5 py-6 transition-colors hover:bg-mark md:px-8">
                <span className="ident">Previous</span>
                <span className="mt-1 block font-display text-xl font-bold">{prev.label}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={next.href} className="group px-5 py-6 text-right transition-colors hover:bg-mark md:px-8">
                <span className="ident">Next</span>
                <span className="mt-1 block font-display text-xl font-bold">{next.label}</span>
              </Link>
            ) : (
              <span />
            )}
          </div>
        </nav>
      )}

      <Colophon />
    </>
  );
}

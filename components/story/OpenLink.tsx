"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { bloom } from "@/lib/bloom";

/** The one call to action in each chapter. It blooms into the page it names. */
export default function OpenLink({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const router = useRouter();
  return (
    <a
      ref={ref}
      href={href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        if (ref.current) bloom(ref.current, href, router.push, dark ? "#FAFAF8" : "#000000");
      }}
      className={`group inline-flex items-center gap-3 border px-5 py-3 text-base font-semibold transition-colors ${
        dark
          ? "border-paper/40 text-paper hover:border-paper hover:bg-paper hover:text-ink"
          : "border-ink text-ink hover:bg-ink hover:text-paper"
      }`}
    >
      {children}
      <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M2 8h11M9 4l4 4-4 4" />
      </svg>
    </a>
  );
}

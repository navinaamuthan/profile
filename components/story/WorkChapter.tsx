"use client";

import { useRouter } from "next/navigation";
import CareerChart from "@/components/CareerChart";
import ChapterText from "@/components/story/Chapter";
import OpenLink from "@/components/story/OpenLink";
import { experience } from "@/data/experience";

export default function WorkChapter() {
  const router = useRouter();
  return (
    <section className="px-6 py-28 md:px-10 lg:py-40">
      <div className="mx-auto grid max-w-page items-center gap-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <ChapterText
          kicker="01 Work history"
          title="Five years, four kinds of work"
          line={`Product at iQube, enterprise delivery at e2open, research at Samsung and IIT Madras, and now ${experience[0].role.toLowerCase()} at ${experience[0].company.replace(/ \(.*\)/, "")}.`}
        >
          <OpenLink href="/work">Open work history</OpenLink>
        </ChapterText>
        <div>
          <CareerChart activeId={null} onPick={() => router.push("/work")} />
        </div>
      </div>
    </section>
  );
}

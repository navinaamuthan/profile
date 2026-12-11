import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Casebook from "@/components/casebook/Casebook";
import { cases } from "@/data/cases";

export const metadata: Metadata = {
  title: "Projects: the Casebook",
  description: `${cases.length} projects filed as cases: the brief, the approach, the trade-offs and the result, from AI governance and agents to search systems and early web builds.`,
};

export default function Page() {
  return (
    <PageShell>
      <Casebook />
    </PageShell>
  );
}

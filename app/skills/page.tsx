import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Toolkit from "@/components/Toolkit";

export const metadata: Metadata = {
  title: "Skills",
  description: "The tools Navina uses, and where each one was proved.",
};

export default function Page() {
  return (
    <PageShell>
      <Toolkit />
    </PageShell>
  );
}

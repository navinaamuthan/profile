import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ConsoleSection from "@/components/ConsoleSection";

export const metadata: Metadata = {
  title: "Risk console",
  description: "Classify an AI system against the EU AI Act.",
};

export default function Page() {
  return (
    <PageShell>
      <ConsoleSection />
    </PageShell>
  );
}

import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Work from "@/components/Work";

export const metadata: Metadata = {
  title: "Projects",
  description: "Eleven builds, each with what it does, how it is built, and the trade-offs.",
};

export default function Page() {
  return (
    <PageShell>
      <Work />
    </PageShell>
  );
}

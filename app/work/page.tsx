import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Experience from "@/components/Experience";

export const metadata: Metadata = {
  title: "Work history",
  description: "Roles from 2021 to now: product, enterprise delivery, consulting and research.",
};

export default function Page() {
  return (
    <PageShell>
      <Experience />
    </PageShell>
  );
}

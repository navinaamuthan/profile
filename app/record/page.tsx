import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Ledger from "@/components/Ledger";

export const metadata: Metadata = {
  title: "Track record",
  description: "Wins, finals, elected roles and certifications.",
};

export default function Page() {
  return (
    <PageShell>
      <Ledger />
    </PageShell>
  );
}

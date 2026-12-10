import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import FieldNotes from "@/components/FieldNotes";

export const metadata: Metadata = {
  title: "Writing",
  description: "Longer arguments about governing AI.",
};

export default function Page() {
  return (
    <PageShell>
      <FieldNotes />
    </PageShell>
  );
}

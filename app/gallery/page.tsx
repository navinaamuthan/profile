import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Hackathons, awards, consulting and events, in photos.",
};

export default function Page() {
  return (
    <PageShell>
      <Gallery />
    </PageShell>
  );
}

import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Craft from "@/components/Craft";
import RoleFit from "@/components/RoleFit";
import OffTheClock from "@/components/story/OffTheClock";

export const metadata: Metadata = {
  title: "About",
  description: "How Navina works, and the role she fits.",
};

export default function Page() {
  return (
    <PageShell>
      <Craft />
      <RoleFit />
      <OffTheClock />
    </PageShell>
  );
}

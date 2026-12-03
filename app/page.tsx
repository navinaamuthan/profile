import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import RoleFit from "@/components/RoleFit";
import Experience from "@/components/Experience";
import Toolkit from "@/components/Toolkit";
import Work from "@/components/Work";
import Craft from "@/components/Craft";
import FieldNotes from "@/components/FieldNotes";
import Ledger from "@/components/Ledger";
import Colophon from "@/components/Colophon";
import CommandPalette from "@/components/CommandPalette";

export default function Home() {
  return (
    <>
      <a href="#fit" className="skip-link">
        Skip to main content
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <RoleFit />
        <Experience />
        <Toolkit />
        <Work />
        <Craft />
        <FieldNotes />
        <Ledger />
      </main>
      <Colophon />
      <CommandPalette />
    </>
  );
}

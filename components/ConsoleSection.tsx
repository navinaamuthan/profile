import RiskConsole from "@/components/RiskConsole";

export default function ConsoleSection() {
  return (
    <section id="console" className="px-5 py-16 md:px-8 lg:py-24">
      <div className="mx-auto max-w-page">
        <div className="rule-top grid gap-6 pt-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
          <h2 className="max-w-3xl text-[clamp(2.1rem,5vw,4rem)]">
            Classify a system against the EU AI Act
          </h2>
          <p className="max-w-read text-base text-slate lg:pt-2">
            Most people talk about AI governance. This is a working piece of it. Pick a system and it
            returns the tier, the article that governs it, and what you would owe the regulator.
          </p>
        </div>

        <div className="mt-10">
          <RiskConsole />
        </div>
      </div>
    </section>
  );
}

import RiskConsole from "@/components/RiskConsole";

export default function ConsoleSection() {
  return (
    <section id="console" className="px-5 py-16 md:px-8 lg:py-24">
      <div className="mx-auto max-w-page">
        <div className="rule-top grid gap-6 pt-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
          <h2 className="max-w-3xl text-[clamp(2.1rem,5vw,4rem)]">
            Try the thing I actually do
          </h2>
          <p className="max-w-read text-base text-slate lg:pt-2">
            Pick a system. The console gives you its risk tier under the EU AI Act, the article that puts it there, and what you would owe a regulator.
          </p>
        </div>

        <div className="mt-10">
          <RiskConsole />
        </div>
      </div>
    </section>
  );
}

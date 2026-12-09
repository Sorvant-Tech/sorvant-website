import { GHANA_REGULATORS } from "@/data/mockData";

export function GhanaRegulatoryContext() {
  return (
    <section
      id="ghana-context"
      className="border-b border-border bg-surface-navy py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="w-full">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
            Ghana Regulatory Context
          </p>
          <h2 className="mt-4 text-4xl leading-[1.12] font-semibold tracking-tight text-balance text-white sm:text-4xl">
            <span className="text-white">The regulators</span>{" "}
            <span className="text-muted">your organisation answers to.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Sorvant tracks directives from the authorities that regulate Ghanaian
            businesses. Your register only includes the ones that apply to your
            licences and activities.
          </p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GHANA_REGULATORS.map((reg) => (
            <div
              key={reg.abbr}
              className="flex items-start justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3.5 transition-colors hover:border-white/20 hover:bg-white/[0.05]"
            >
              <div>
                <h3 className="text-sm font-medium text-white">
                  {reg.name}
                  {reg.abbr.length <= 4 && !reg.name.includes(`(${reg.abbr})`)
                    ? ` (${reg.abbr})`
                    : ""}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{reg.domain}</p>
              </div>
              <span className="shrink-0 rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-300">
                {reg.abbr}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-8 border-t border-white/10 pt-6 text-xs leading-relaxed text-slate-400">
          Coverage depends on your organisation&apos;s activities and licences and on
          the content available in Sorvant. Listing a regulator here does not mean
          Sorvant partners with it or connects to its systems.
        </p>
      </div>
    </section>
  );
}

import { GHANA_REGULATORS } from "@/data/mockData";

export function GhanaRegulatoryContext() {
  return (
    <section
      id="ghana-context"
      className="border-b border-border bg-surface-navy py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
            Ghana Regulatory Context
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Designed for Ghana&apos;s regulatory landscape.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Manage regulatory requirements across the different authorities that oversee
            Ghanaian businesses and institutions.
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
          Note: Regulatory coverage and applicability depend on the organisation&apos;s
          activities, licences, and the supported content available on the platform. Listing
          an authority does not imply an official partnership, endorsement, or direct
          regulatory system integration.
        </p>
      </div>
    </section>
  );
}

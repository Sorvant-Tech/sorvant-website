const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "Regulatory instruments and requirements are added to the central regulatory library.",
  },
  {
    step: "02",
    title: "Analyse",
    description:
      "Requirements are structured into traceable regulatory obligations.",
  },
  {
    step: "03",
    title: "Assess",
    description:
      "Determine which obligations apply to each organisation and legal entity.",
  },
  {
    step: "04",
    title: "Act",
    description:
      "Assign owners, create remediation tasks, and track progress.",
  },
  {
    step: "05",
    title: "Evidence",
    description:
      "Maintain supporting documentation and demonstrate compliance.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-b border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
            Operating Workflow
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            From regulation to action.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-body">
            A repeatable five-stage lifecycle that turns dense legal instruments into
            accountable operational tasks and verifiable audit records.
          </p>
        </div>

        {/* Desktop horizontal timeline / Mobile vertical timeline */}
        <div className="relative mt-14">
          {/* Desktop horizontal connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-10 left-10 hidden h-px bg-border lg:block"
          />

          <ol className="relative space-y-8 lg:grid lg:grid-cols-5 lg:gap-6 lg:space-y-0">
            {/* Mobile vertical connector */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-5 bottom-5 left-5 w-px bg-border lg:hidden"
            />

            {WORKFLOW_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className="relative flex items-start gap-4 pl-0 lg:flex-col lg:gap-5"
              >
                <div
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold ${
                    idx === 0 || idx === WORKFLOW_STEPS.length - 1
                      ? "border-accent bg-accent text-white"
                      : "border-border bg-surface text-foreground"
                  }`}
                >
                  {item.step}
                </div>

                <div className="pt-1 lg:pt-0">
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

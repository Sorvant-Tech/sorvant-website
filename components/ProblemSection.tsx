"use client";

import {
  EyeSlash,
  GitFork,
  Question,
  Stack,
} from "@phosphor-icons/react";

const PROBLEMS = [
  {
    title: "Regulatory complexity",
    description:
      "Directives and circulars come from BoG, SEC, NCA, DPC, CSA, and other regulators, each in its own format.",
    icon: Stack,
  },
  {
    title: "Unclear applicability",
    description:
      "You have to work out which requirements apply to your licences and activities yourself.",
    icon: Question,
  },
  {
    title: "Fragmented compliance operations",
    description:
      "Obligations live in one spreadsheet, tasks in email, and evidence in shared drives. Nobody can see the full picture.",
    icon: GitFork,
  },
  {
    title: "Limited visibility",
    description:
      "Leadership cannot see, in one place, what is compliant, what is late, and what is still open.",
    icon: EyeSlash,
  },
];

export function ProblemSection() {
  return (
    <section className="border-b border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="w-full">
          <p className="type-eyebrow text-accent-text">
            The Compliance Gap
          </p>
          <h2 className="type-section-heading mt-4 text-foreground">
            <span className="text-foreground">
              Compliance shouldn’t be managed across disconnected
              spreadsheets.
            </span>
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-body text-pretty">
            When BoG, NCA, the Energy Commission, and other regulators expect more
            each year, tracking obligations in spreadsheets means missed deadlines
            and surprises at audit time.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div
                key={problem.title}
                className="flex flex-col justify-between rounded-xl border border-border bg-surface-subtle/50 p-6 transition-colors hover:border-border-strong hover:bg-surface"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-foreground">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-muted">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="type-card-heading mt-5 text-foreground">
                    {problem.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body text-pretty">
                    {problem.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

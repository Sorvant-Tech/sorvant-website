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
      "Regulations are spread across multiple regulators, instruments, directives, and guidelines.",
    icon: Stack,
  },
  {
    title: "Unclear applicability",
    description:
      "Organisations struggle to determine which requirements apply to their specific licences, activities, and operations.",
    icon: Question,
  },
  {
    title: "Fragmented compliance operations",
    description:
      "Obligations, owners, remediation tasks, and evidence are often managed in disconnected systems.",
    icon: GitFork,
  },
  {
    title: "Limited visibility",
    description:
      "Management teams lack a reliable view of compliance status, outstanding actions, and regulatory exposure.",
    icon: EyeSlash,
  },
];

export function ProblemSection() {
  return (
    <section className="border-b border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
            The Compliance Gap
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Compliance shouldn&apos;t be managed across disconnected spreadsheets.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-body">
            As regulatory expectations tighten across Ghana&apos;s financial, communications,
            energy, and industrial sectors, manual tracking creates blind spots before audits.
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
                  <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                    {problem.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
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

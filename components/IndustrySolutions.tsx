"use client";

import {
  Bank,
  Broadcast,
  Factory,
  FirstAidKit,
  HardHat,
  Lightning,
} from "@phosphor-icons/react";

const INDUSTRIES = [
  {
    name: "Financial Services",
    icon: Bank,
    segments: [
      "Banks",
      "Payment Service Providers",
      "Fintechs",
      "Microfinance institutions",
      "Insurance providers",
    ],
  },
  {
    name: "Telecommunications & ICT",
    icon: Broadcast,
    segments: [
      "Telecom operators",
      "Internet service providers",
      "Technology companies",
      "Data and cloud service providers",
    ],
  },
  {
    name: "Healthcare & Pharmaceuticals",
    icon: FirstAidKit,
    segments: [
      "Hospitals",
      "Clinics",
      "Laboratories",
      "Pharmaceutical businesses",
    ],
  },
  {
    name: "Energy & Utilities",
    icon: Lightning,
    segments: [
      "Energy companies",
      "Utility providers",
      "Energy service businesses",
    ],
  },
  {
    name: "Mining & Extractives",
    icon: HardHat,
    segments: [
      "Mining companies",
      "Extractive businesses",
      "Supporting service providers",
    ],
  },
  {
    name: "Manufacturing & Other Industries",
    icon: Factory,
    segments: [
      "Manufacturers",
      "Food processing businesses",
      "Logistics companies",
      "Other compliance-intensive organisations",
    ],
  },
];

export function IndustrySolutions() {
  return (
    <section
      id="industries"
      className="border-b border-border bg-surface-subtle py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
            Industry Solutions
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            One compliance platform. Multiple industries.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-body">
            Designed to support diverse regulatory environments through configurable
            industry and regulatory content packs tailored to your organisation&apos;s
            licences and operations.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => {
            const Icon = industry.icon;
            return (
              <div
                key={industry.name}
                className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-subtle text-foreground">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {industry.name}
                  </h3>
                </div>

                <ul className="mt-5 space-y-2 border-t border-border pt-4">
                  {industry.segments.map((segment) => (
                    <li
                      key={segment}
                      className="flex items-center gap-2.5 text-sm text-body"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{segment}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

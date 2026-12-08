"use client";

import {
  Books,
  CheckCircle,
  FlowArrow,
  FolderLock,
} from "@phosphor-icons/react";

const VALUE_PROPS = [
  {
    label: "Centralised regulatory intelligence",
    icon: Books,
  },
  {
    label: "Organisation-specific obligations",
    icon: CheckCircle,
  },
  {
    label: "Structured compliance workflows",
    icon: FlowArrow,
  },
  {
    label: "Audit-ready evidence management",
    icon: FolderLock,
  },
];

export function ValueStrip() {
  return (
    <section
      aria-label="Core platform capabilities"
      className="border-b border-border bg-surface-subtle"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {VALUE_PROPS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label} className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-accent-text">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-foreground">
                  {item.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

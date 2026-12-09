"use client";

import { useState } from "react";
import {
  CheckCircleIcon,
  FileSearchIcon,
  SparkleIcon,
  TagIcon,
  UserCheckIcon,
  WarningIcon,
} from "@phosphor-icons/react";
import { AI_REVIEW_ITEMS } from "@/data/mockData";

const CAPABILITIES = [
  {
    title: "From directive to draft obligations",
    description:
      "Reads long directives, statutes, and circulars and returns one obligation per clause, with a link to the source text.",
    icon: FileSearchIcon,
  },
  {
    title: "Tagged by regulator, deadline, and owner",
    description:
      "Tags each obligation by regulator, sector, deadline, and owner, so you can see what applies to which entity.",
    icon: TagIcon,
  },
  {
    title: "A person reviews every obligation first",
    description:
      "Nothing goes live on its own. Each draft obligation waits in a review queue until a compliance officer checks it and signs it off.",
    icon: UserCheckIcon,
  },
];

type ReviewDecision = "Pending Human Review" | "Approved" | "Changes Requested";

export function AiIntelligenceSection() {
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [decisions, setDecisions] = useState<Record<string, ReviewDecision>>({
    "ai-1": "Pending Human Review",
    "ai-2": "Pending Human Review",
  });

  const item = AI_REVIEW_ITEMS[activeItemIndex] ?? AI_REVIEW_ITEMS[0];
  const currentStatus = decisions[item.id] ?? item.initialStatus;

  function updateDecision(status: ReviewDecision) {
    setHasInteracted(true);
    setDecisions((prev) => ({ ...prev, [item.id]: status }));
  }

  return (
    <section className="border-b border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="w-full">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-accent-text">
            <SparkleIcon size={13} weight="fill" aria-hidden="true" />
            <span>How Sorvant reads new regulations</span>
          </div>

          <h2 className="type-section-heading mt-4 text-foreground">
            <span className="text-foreground">Upload a directive.</span>{" "}
            <span className="text-muted">Get obligations back.</span>
          </h2>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-body text-pretty">
            Sorvant reads the directive and returns draft obligations linked to
            the exact clause they came from. A compliance officer reviews each
            one and signs it off before it enters your register.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Three Capabilities */}
          <div className="lg:col-span-5">
            <div className="space-y-6">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div key={cap.title} className="flex items-start gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-subtle text-accent-text">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="type-list-heading text-foreground">
                        {cap.title}
                      </h3>
                      <p className="mt-1 max-w-md text-sm leading-relaxed text-body text-pretty">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive AI Review Mockup */}
          <div className="lg:col-span-7">
            <div className="surface-mockup overflow-hidden rounded-xl bg-surface">
              {/* Mockup Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-subtle px-5 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground">
                    Extraction Review Queue
                  </span>
                  <span className="rounded bg-surface px-2 py-0.5 font-mono text-[11px] text-muted ring-1 ring-border">
                    Human review required
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {AI_REVIEW_ITEMS.map((entry, index) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setActiveItemIndex(index)}
                      className={`rounded px-2.5 py-1 text-[11px] font-medium transition-[transform,background-color,color] duration-150 ease-out motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent] ${
                        activeItemIndex === index
                          ? "bg-ink text-ink-foreground"
                          : "bg-surface text-muted ring-1 ring-border hover:text-foreground"
                      }`}
                    >
                      Document {index + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mockup Body */}
              <div className="space-y-4 p-5 sm:p-6">
                {/* Document & Match Row */}
                <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-start sm:justify-between">
                  {/* Every item is stacked in a single grid cell (inactive
                      ones visibility:hidden) so this block — and therefore
                      the whole card — always takes the tallest item's
                      height. Switching documents then never resizes the
                      card or shifts anything below it, at any width. */}
                  <div className="grid">
                    {AI_REVIEW_ITEMS.map((entry) => (
                      <div
                        key={entry.id}
                        aria-hidden={entry.id !== item.id || undefined}
                        className={`col-start-1 row-start-1 ${
                          entry.id === item.id ? "" : "invisible"
                        }`}
                      >
                        <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                          Regulatory Document
                        </p>
                        <p className="mt-1 text-sm font-semibold text-foreground">
                          {entry.documentName}
                        </p>
                        <p className="mt-0.5 text-xs text-muted">
                          {entry.regulator} · {entry.sourceReference}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="grid shrink-0 justify-items-start sm:justify-items-end">
                    {AI_REVIEW_ITEMS.map((entry) => (
                      <div
                        key={entry.id}
                        aria-hidden={entry.id !== item.id || undefined}
                        className={`col-start-1 row-start-1 flex flex-col items-start gap-1.5 sm:items-end ${
                          entry.id === item.id ? "" : "invisible"
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-subtle px-2.5 py-1 text-xs font-medium text-foreground">
                          <span className="h-2 w-2 rounded-full bg-accent" />
                          Match score:{" "}
                          <span className="font-mono font-semibold text-accent-text">
                            {entry.confidence}%
                          </span>
                        </span>
                        <span className="text-[11px] text-muted">
                          {entry.classification}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Extracted Requirement — stacked the same way as the
                    document header above, so its height is the tallest
                    item's on every document. */}
                <div className="rounded-lg border border-border bg-surface-subtle p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Extracted Requirement
                  </p>
                  <div className="mt-1.5 grid">
                    {AI_REVIEW_ITEMS.map((entry) => (
                      <p
                        key={entry.id}
                        aria-hidden={entry.id !== item.id || undefined}
                        className={`col-start-1 row-start-1 text-sm leading-relaxed text-body ${
                          entry.id === item.id ? "" : "invisible"
                        }`}
                      >
                        “{entry.extractedRequirement}”
                      </p>
                    ))}
                  </div>
                </div>

                {/* Suggested Obligation — stacked likewise. */}
                <div className="rounded-lg border bg-accent/5 border-accent/25 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-accent-text">
                    Suggested Compliance Obligation
                  </p>
                  <div className="mt-1.5 grid">
                    {AI_REVIEW_ITEMS.map((entry) => (
                      <p
                        key={entry.id}
                        aria-hidden={entry.id !== item.id || undefined}
                        className={`col-start-1 row-start-1 text-sm font-medium leading-relaxed text-foreground ${
                          entry.id === item.id ? "" : "invisible"
                        }`}
                      >
                        {entry.suggestedObligation}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Reviewer Status + Actions */}
                <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-muted">Reviewer status:</span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-semibold ${
                        currentStatus === "Approved"
                          ? "bg-accent text-white"
                          : currentStatus === "Changes Requested"
                          ? "bg-ink text-ink-foreground"
                          : "bg-surface-subtle text-body ring-1 ring-border"
                      }`}
                    >
                      {currentStatus === "Approved" && (
                        <CheckCircleIcon
                          key={`${item.id}-approved`}
                          size={12}
                          weight="fill"
                          aria-hidden="true"
                          className={hasInteracted ? "animate-icon-in" : undefined}
                        />
                      )}
                      {currentStatus === "Changes Requested" && (
                        <WarningIcon
                          key={`${item.id}-changes`}
                          size={12}
                          weight="fill"
                          aria-hidden="true"
                          className={hasInteracted ? "animate-icon-in" : undefined}
                        />
                      )}
                      {currentStatus}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => updateDecision("Changes Requested")}
                      className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-surface px-3.5 text-xs font-medium text-body transition-[transform,background-color,color] duration-150 ease-out hover:bg-surface-subtle hover:text-foreground motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]"
                    >
                      Request Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => updateDecision("Approved")}
                      className="inline-flex h-9 items-center justify-center rounded-md bg-accent px-4 text-xs font-medium text-white transition-[transform,background-color] duration-150 ease-out hover:bg-accent-hover motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]"
                    >
                      Approve Obligation
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import {
  CheckCircle,
  FileSearchIcon,
  Sparkle,
  Tag,
  UserCheck,
  Warning,
} from "@phosphor-icons/react";
import { AI_REVIEW_ITEMS } from "@/data/mockData";

const CAPABILITIES = [
  {
    title: "Document analysis and obligation extraction",
    description:
      "Parse lengthy directives, statutes, and circulars into discrete, actionable obligation statements linked back to exact clauses.",
    icon: FileSearchIcon,
  },
  {
    title: "Regulatory requirement classification",
    description:
      "Categorise obligations by risk domain, sector, reporting cadence, and functional owner to accelerate applicability mapping.",
    icon: Tag,
  },
  {
    title: "Human-in-the-loop review and approval",
    description:
      "Every AI-suggested obligation enters a structured review queue so compliance officers verify, refine, and sign off before publication.",
    icon: UserCheck,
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
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Copy + Three Capabilities */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-accent-text">
              <Sparkle size={13} weight="fill" aria-hidden="true" />
              <span>AI-Assisted Compliance</span>
            </div>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Regulatory intelligence, accelerated by AI.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-body">
              Use AI-assisted analysis to turn complex regulatory documents into
              structured, traceable compliance information—with human review and approval
              built into the process.
            </p>

            <div className="mt-8 space-y-6">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div key={cap.title} className="flex items-start gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-subtle text-accent-text">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">
                        {cap.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-body">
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
                    Human-in-the-loop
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
                {/* Document & Confidence Row */}
                <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                      Regulatory Document
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      {item.documentName}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {item.regulator} · {item.sourceReference}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-subtle px-2.5 py-1 text-xs font-medium text-foreground">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      AI Confidence:{" "}
                      <span className="font-mono font-semibold text-accent-text">
                        {item.confidence}%
                      </span>
                    </span>
                    <span className="text-[11px] text-muted">
                      {item.classification}
                    </span>
                  </div>
                </div>

                {/* Extracted Requirement */}
                <div className="rounded-lg border border-border bg-surface-subtle p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Extracted Requirement
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">
                    &ldquo;{item.extractedRequirement}&rdquo;
                  </p>
                </div>

                {/* Suggested Obligation */}
                <div className="rounded-lg border border-accent/25 bg-accent/[0.05] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-accent-text">
                    Suggested Compliance Obligation
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-foreground">
                    {item.suggestedObligation}
                  </p>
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
                        <CheckCircle
                          key={`${item.id}-approved`}
                          size={12}
                          weight="fill"
                          aria-hidden="true"
                          className={hasInteracted ? "animate-icon-in" : undefined}
                        />
                      )}
                      {currentStatus === "Changes Requested" && (
                        <Warning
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

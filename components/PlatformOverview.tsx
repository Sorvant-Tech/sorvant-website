"use client";

import {
  BooksIcon,
  ChartLineUpIcon,
  Check,
  CheckIcon,
  ClipboardTextIcon,
  FilePdfIcon,
  FolderOpenIcon,
  ListChecksIcon,
  SlidersHorizontalIcon,
} from "@phosphor-icons/react";

export function PlatformOverview() {
  return (
    <section
      id="platform"
      className="border-b border-border bg-surface-subtle py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="w-full">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
            Platform Overview
          </p>
          <h2 className="mt-4 text-4xl leading-[1.12] font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            <span className="text-foreground">
              One register for obligations,
            </span>{" "}
            <span className="text-muted">tasks, and evidence.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            Sorvant keeps the regulation, the obligation it creates, who owns the
            work, and the evidence together, so nothing lives in a separate
            spreadsheet.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* 1. Regulatory Intelligence */}
          <FeatureCard
            icon={BooksIcon}
            title="Regulatory Library"
            description="Every directive, circular, and guideline from your regulators, kept in one searchable library."
          >
            <div className="rounded-lg border border-border bg-surface-subtle p-3 text-[11px]">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="font-semibold text-foreground">
                  Regulatory Library
                </span>
                <span className="rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted ring-1 ring-border">
                  412 instruments
                </span>
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="flex items-center justify-between rounded bg-surface px-2.5 py-1.5 ring-1 ring-border">
                  <span className="truncate font-medium text-foreground">
                    BoG Cyber Directive
                  </span>
                  <span className="ml-2 shrink-0 text-[10px] font-medium text-accent-text">
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between rounded bg-surface px-2.5 py-1.5 ring-1 ring-border">
                  <span className="truncate font-medium text-foreground">
                    Act 843 — Data Protection
                  </span>
                  <span className="ml-2 shrink-0 text-[10px] font-medium text-muted">
                    Statute
                  </span>
                </div>
              </div>
            </div>
          </FeatureCard>

          {/* 2. Obligation Management */}
          <FeatureCard
            icon={ClipboardTextIcon}
            title="Obligation Management"
            description="Each requirement becomes a register entry with its source clause attached, so anyone can check where it came from."
          >
            <div className="rounded-lg border border-border bg-surface-subtle p-3 text-[11px]">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="font-mono text-[10px] font-semibold text-accent-text">
                  OBL-BOG-042
                </span>
                <span className="text-[10px] text-muted">
                  Sec. 14.2(b)
                </span>
              </div>
              <p className="mt-2 font-medium text-foreground">
                Notify BoG within 24 hours of material cyber incident
              </p>
              <div className="mt-2.5 flex items-center gap-2 text-[10px] text-muted">
                <span className="rounded bg-surface px-1.5 py-0.5 ring-1 ring-border">
                  Owner: CISO
                </span>
                <span className="rounded bg-surface px-1.5 py-0.5 ring-1 ring-border">
                  Source clause attached
                </span>
              </div>
            </div>
          </FeatureCard>

          {/* 3. Applicability Assessment */}
          <FeatureCard
            icon={SlidersHorizontalIcon}
            title="Applicability Assessment"
            description="Each requirement is checked against your licences, entities, and activities. Only the ones that apply enter your register."
          >
            <div className="rounded-lg border border-border bg-surface-subtle p-3 text-[11px]">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                Your licences
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="flex items-center justify-between rounded bg-surface px-2.5 py-1.5 ring-1 ring-border">
                  <span className="text-body">Licence: DEMI (BoG)</span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-accent-text">
                    <Check size={11} weight="bold" aria-hidden="true" />
                    Applies
                  </span>
                </div>
                <div className="flex items-center justify-between rounded bg-surface px-2.5 py-1.5 ring-1 ring-border">
                  <span className="text-body">Cross-border transfers</span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-foreground">
                    <CheckIcon size={11} weight="bold" aria-hidden="true" />
                    Applies
                  </span>
                </div>
              </div>
            </div>
          </FeatureCard>

          {/* 4. Compliance Operations */}
          <FeatureCard
            icon={ListChecksIcon}
            title="Compliance Operations"
            description="Every obligation gets an owner and a due date. You track the work until it is done."
          >
            <div className="rounded-lg border border-border bg-surface-subtle p-3 text-[11px]">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="font-semibold text-foreground">
                  Remediation Queue
                </span>
                <span className="text-[10px] text-muted">3 active</span>
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="flex items-center justify-between rounded bg-surface px-2.5 py-1.5 ring-1 ring-border">
                  <span className="truncate text-foreground">
                    AML policy annual sign-off
                  </span>
                  <span className="ml-2 shrink-0 rounded bg-accent/10 px-1.5 py-0.5 text-[10px] font-semibold text-accent-text">
                    In Progress
                  </span>
                </div>
                <div className="flex items-center justify-between rounded bg-surface px-2.5 py-1.5 ring-1 ring-border">
                  <span className="truncate text-foreground">
                    DPO registration filing
                  </span>
                  <span className="ml-2 shrink-0 rounded bg-ink px-1.5 py-0.5 text-[10px] font-semibold text-ink-foreground">
                    Due Soon
                  </span>
                </div>
              </div>
            </div>
          </FeatureCard>

          {/* 5. Evidence Management */}
          <FeatureCard
            icon={FolderOpenIcon}
            title="Evidence Management"
            description="Policies, logs, and sign-offs are filed against the obligation they support."
          >
            <div className="rounded-lg border border-border bg-surface-subtle p-3 text-[11px]">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="font-semibold text-foreground">
                  Linked Evidence
                </span>
                <span className="text-[10px] font-medium text-accent-text">
                  Verified
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2.5 rounded bg-surface p-2 ring-1 ring-border">
                <FilePdfIcon
                  size={18}
                  className="shrink-0 text-foreground"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="truncate font-medium text-foreground">
                    Q4_Incident_Response_Drill_Log.pdf
                  </p>
                  <p className="text-[10px] text-muted">
                    Reviewed by Internal Audit · 04 Dec
                  </p>
                </div>
              </div>
            </div>
          </FeatureCard>

          {/* 6. Reporting & Audit Readiness */}
          <FeatureCard
            icon={ChartLineUpIcon}
            title="Reporting & Audit Readiness"
            description="Dashboards show what is compliant, what is late, and what still needs review. Export the full history for an audit."
          >
            <div className="rounded-lg border border-border bg-surface-subtle p-3 text-[11px]">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground">
                  Board Compliance Pack
                </span>
                <span className="font-mono text-[10px] font-semibold text-accent-text">
                  92% ready
                </span>
              </div>
              <div className="mt-2.5 flex items-end gap-1.5 h-10">
                <div className="h-5 flex-1 rounded-xs bg-border-strong" />
                <div className="h-7 flex-1 rounded-xs bg-faint" />
                <div className="h-6 flex-1 rounded-xs bg-muted" />
                <div className="h-9 flex-1 rounded-xs bg-accent" />
                <div className="h-10 flex-1 rounded-xs bg-ink" />
              </div>
              <p className="mt-2 text-[10px] text-muted">
                Full audit history, exported per regulator
              </p>
            </div>
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  children: React.ReactNode;
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  children,
}: FeatureCardProps) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong">
      <div>
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-subtle text-accent-text">
          <Icon size={20} aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-body">
          {description}
        </p>
      </div>
      <div className="mt-6">{children}</div>
    </div>
  );
}

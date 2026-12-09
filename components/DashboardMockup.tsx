"use client";

import { useState, useSyncExternalStore } from "react";
import { Select } from "@base-ui/react/select";
import { Tooltip } from "@base-ui/react/tooltip";
import {
  BooksIcon,
  BuildingsIcon,
  CaretUpDownIcon,
  CellTowerIcon,
  ChartBarIcon,
  CheckIcon,
  CheckSquareOffsetIcon,
  ClipboardTextIcon,
  ClockCountdownIcon,
  FileTextIcon,
  FolderOpenIcon,
  GearSixIcon,
  InfoIcon,
  ListChecksIcon,
  SlidersHorizontalIcon,
  SquaresFourIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { siteConfig } from "@/config/site";
import { ORGANISATIONS_DATA } from "@/data/mockData";

const SIDEBAR_ITEMS = [
  { id: "overview", label: "Overview", icon: SquaresFourIcon },
  { id: "library", label: "Regulatory Library", icon: BooksIcon },
  { id: "register", label: "Compliance Register", icon: ClipboardTextIcon },
  { id: "applicability", label: "Applicability", icon: SlidersHorizontalIcon },
  { id: "tasks", label: "Tasks & Remediation", icon: ListChecksIcon },
  { id: "evidence", label: "Evidence", icon: FolderOpenIcon },
  { id: "reports", label: "Reports", icon: ChartBarIcon },
  { id: "settings", label: "Settings", icon: GearSixIcon },
] as const;

type SidebarId = (typeof SIDEBAR_ITEMS)[number]["id"];

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function DashboardMockup() {
  const [selectedOrgId, setSelectedOrgId] = useState<string>(
    ORGANISATIONS_DATA[0].id
  );
  const [activeNav, setActiveNav] = useState<SidebarId>("overview");
  const isClient = useIsClient();

  const org =
    ORGANISATIONS_DATA.find((o) => o.id === selectedOrgId) ??
    ORGANISATIONS_DATA[0];

  return (
    <div className="surface-mockup overflow-hidden rounded-xl bg-surface">
      {/* Window Chrome Bar */}
      <div className="flex items-center justify-between border-b border-border bg-surface-subtle px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="ml-2 hidden text-[11px] font-mono text-muted sm:inline">
            app.{siteConfig.brandName.toLowerCase()}.com.gh / workspace / overview
          </span>
        </div>

        <Tooltip.Provider delay={150}>
          <Tooltip.Root>
            <Tooltip.Trigger
              aria-label="About this workspace preview"
              className="inline-flex items-center gap-1.5 rounded border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-muted transition-colors hover:text-foreground"
            >
              <InfoIcon size={12} aria-hidden="true" />
              <span>Sample workspace</span>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Positioner sideOffset={6} className="z-50">
                <Tooltip.Popup className="max-w-xs rounded-md border border-border bg-ink px-3 py-2 text-xs text-ink-foreground shadow-lg transition-[transform,opacity] duration-150 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:translate-y-1 `motion-safe:data-ending-style:translate-y-1">
                  Illustrative compliance workspace using sample Ghanaian regulatory data.
                </Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
        </Tooltip.Provider>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr]">
        {/* Application Sidebar */}
        <aside
          aria-label="Workspace navigation preview"
          className="hidden border-r border-border bg-surface-subtle/70 p-3 lg:flex lg:flex-col lg:justify-between"
        >
          <div>
            <div className="mb-3 flex items-center gap-2 px-2.5 py-1.5">
              <span className="flex h-6 w-6 items-center justify-center rounded bg-ink text-[11px] font-semibold text-ink-foreground">
                {siteConfig.brandName.slice(0, 1)}
              </span>
              <span className="text-xs font-semibold tracking-tight text-foreground">
                {siteConfig.brandName} OS
              </span>
            </div>

            <ul className="space-y-0.5">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setActiveNav(item.id)}
                      className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-1.5 text-left text-xs font-medium transition-[background-color,color] duration-150 ease-out ${
                        isActive
                          ? "surface-card-ring bg-surface text-foreground"
                          : "text-muted hover:bg-surface/60 hover:text-foreground"
                      }`}
                    >
                      <Icon
                        size={15}
                        weight={isActive ? "fill" : "regular"}
                        className={isActive ? "text-accent-text" : "text-muted"}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-6 rounded-lg border border-border bg-surface p-2.5">
            <p className="text-[11px] font-medium text-foreground">
              Audit Readiness
            </p>
            <p className="mt-0.5 text-[11px] text-muted">
              {org.licenceType}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
              <div
                className="h-full rounded-full bg-accent transition-[width] duration-300 ease-out"
                style={{
                  width: `${org.statusBreakdown[0]?.percentage ?? 75}%`,
                }}
              />
            </div>
          </div>
        </aside>

        {/* Main Dashboard Area */}
        <div className="min-w-0 p-4 sm:p-6">
          {/* Header Row: Welcome + Organisation Selector */}
          <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                  Compliance Overview
                </h2>
                <span className="rounded bg-surface-subtle px-2 py-0.5 text-[11px] font-medium text-body ring-1 ring-border">
                  {org.sector}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-muted">
                Welcome back, Compliance Lead. Reviewing obligations for{" "}
                <span className="font-medium text-body">{org.name}</span>.
              </p>
            </div>

            {/* Organisation Selector using Base UI Select */}
            <div className="w-full shrink-0 sm:w-auto">
              <Select.Root
                value={selectedOrgId}
                onValueChange={(val) => {
                  if (val) setSelectedOrgId(val);
                }}
              >
                <Select.Trigger
                  aria-label="Select organisation"
                  className="inline-flex h-9 w-full items-center justify-between gap-2 rounded-md border border-border bg-surface px-3 text-xs font-medium text-foreground transition-colors hover:bg-surface-subtle sm:w-auto sm:min-w-57.5"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <BuildingsIcon
                      size={14}
                      className="shrink-0 text-accent-text"
                      aria-hidden="true"
                    />
                    <Select.Value />
                  </span>
                  <Select.Icon>
                    <CaretUpDownIcon
                      size={13}
                      className="text-muted"
                      aria-hidden="true"
                    />
                  </Select.Icon>
                </Select.Trigger>
                <Select.Portal>
                  <Select.Positioner sideOffset={6} className="z-50">
                    <Select.Popup className="min-w-65 overscroll-contain rounded-lg border border-border bg-surface p-1 shadow-lg transition-[transform,opacity] duration-150 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:-translate-y-1 motion-safe:data-ending-style:-translate-y-1">
                      {ORGANISATIONS_DATA.map((item) => (
                        <Select.Item
                          key={item.id}
                          value={item.id}
                          className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-xs text-body outline-none select-none data-highlighted:bg-surface-subtle data-highlighted:text-foreground"
                        >
                          <div>
                            <Select.ItemText className="font-medium text-foreground">
                              {item.name}
                            </Select.ItemText>
                            <div className="text-[11px] text-muted">
                              {item.sector}
                            </div>
                          </div>
                          <Select.ItemIndicator>
                            <CheckIcon
                              size={14}
                              className="text-accent-text"
                              aria-hidden="true"
                            />
                          </Select.ItemIndicator>
                        </Select.Item>
                      ))}
                    </Select.Popup>
                  </Select.Positioner>
                </Select.Portal>
              </Select.Root>
            </div>
          </div>

          {/* KPI Summary Strip */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <KpiCard
              label="Total obligations"
              value={org.kpis.totalObligations}
              sublabel="In library"
              icon={FileTextIcon}
            />
            <KpiCard
              label="Applicable obligations"
              value={org.kpis.applicableObligations}
              sublabel="Scoped to licence"
              icon={CheckSquareOffsetIcon}
              highlight
            />
            <KpiCard
              label="Pending reviews"
              value={org.kpis.pendingReviews}
              sublabel="Awaiting sign-off"
              icon={ClockCountdownIcon}
            />
            <KpiCard
              label="Overdue tasks"
              value={org.kpis.overdueTasks}
              sublabel="Requires action"
              icon={WarningCircleIcon}
              darkEmphasis
            />
          </div>

          {/* Middle Row: Compliance Status Visualisation + Recent Regulatory Updates */}
          <div className="mt-4 grid gap-4 lg:grid-cols-12">
            {/* Compliance Status Visualisation (Recharts) */}
            <div className="min-w-0 rounded-lg border border-border bg-surface p-4 lg:col-span-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Compliance Status
                </h3>
                <span className="text-[11px] font-mono text-muted">
                  {org.kpis.applicableObligations} applicable
                </span>
              </div>

              <div className="mt-3 h-37 w-full">
                {isClient ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={org.statusBreakdown}
                      layout="vertical"
                      margin={{ top: 2, right: 16, left: 0, bottom: 2 }}
                    >
                      <XAxis type="number" hide />
                      <YAxis
                        type="category"
                        dataKey="status"
                        width={102}
                        tick={{ fontSize: 11, fill: "var(--text-body)" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <RechartsTooltip
                        cursor={{ fill: "var(--surface-subtle)" }}
                        contentStyle={{
                          borderRadius: "6px",
                          border: "1px solid var(--border-subtle)",
                          backgroundColor: "var(--surface-card)",
                          color: "var(--foreground)",
                          fontSize: "11px",
                          boxShadow: "0 4px 12px rgba(8,11,18,0.08)",
                        }}
                      />
                      <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={16}>
                        {org.statusBreakdown.map((entry) => (
                          <CellTowerIcon key={entry.status} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full items-center justify-center rounded bg-surface-subtle text-xs text-muted">
                    Loading status breakdown…
                  </div>
                )}
              </div>

              <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-border pt-3">
                {org.statusBreakdown.map((item) => (
                  <div
                    key={item.status}
                    className="flex min-w-0 items-center justify-between gap-1.5 text-[11px]"
                  >
                    <span className="inline-flex min-w-0 items-center gap-1.5 text-body">
                      <span
                        className="h-2 w-2 shrink-0 rounded-xs"
                        style={{ backgroundColor: item.fill }}
                      />
                      <span className="truncate">{item.status}</span>
                    </span>
                    <span className="shrink-0 font-mono font-medium text-foreground">
                      {item.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Regulatory Updates Panel */}
            <div className="min-w-0 rounded-lg border border-border bg-surface p-4 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Recent Regulatory Updates
                </h3>
                <span className="text-[11px] font-medium text-accent-text">
                  {org.recentUpdates.length} tracked
                </span>
              </div>

              <ul className="mt-3 divide-y divide-border">
                {org.recentUpdates.map((upd) => (
                  <li
                    key={upd.id}
                    className="flex flex-col gap-1.5 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-foreground">
                        {upd.title}
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted">
                        <span>{upd.regulator}</span>
                        <span aria-hidden="true">·</span>
                        <span>{upd.date}</span>
                      </div>
                    </div>
                    <span
                      className={`inline-flex shrink-0 self-start items-center rounded px-2 py-0.5 text-[10px] font-semibold sm:self-auto ${
                        upd.impactStatus === "High Impact"
                          ? "bg-ink text-ink-foreground"
                          : upd.impactStatus === "Medium Impact"
                          ? "bg-accent/10 text-accent-text"
                          : "bg-surface-subtle text-muted ring-1 ring-border"
                      }`}
                    >
                      {upd.impactStatus}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Row: Remediation Tasks Panel */}
          <div className="mt-4 min-w-0 rounded-lg border border-border bg-surface p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                Remediation Tasks
              </h3>
              <span className="text-[11px] text-muted">
                Assigned owners &amp; due dates
              </span>
            </div>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-130 text-left text-xs">
                <thead>
                  <tr className="border-b border-border text-[11px] font-medium text-muted">
                    <th className="pb-2 font-medium">Task</th>
                    <th className="pb-2 font-medium">Assigned Owner</th>
                    <th className="pb-2 font-medium">Due Date</th>
                    <th className="pb-2 text-right font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {org.remediationTasks.map((task) => (
                    <tr key={task.id}>
                      <td className="py-2 pr-3 font-medium text-foreground">
                        {task.title}
                      </td>
                      <td className="py-2 pr-3 text-body">{task.owner}</td>
                      <td className="py-2 pr-3 font-mono text-[11px] text-muted">
                        {task.dueDate}
                      </td>
                      <td className="py-2 text-right">
                        <span
                          className={`inline-flex items-center rounded px-2 py-0.5 text-[10px] font-semibold ${
                            task.status === "Overdue"
                              ? "bg-ink text-ink-foreground"
                              : task.status === "In Progress"
                              ? "bg-accent/10 text-accent-text"
                              : task.status === "Completed"
                              ? "bg-surface-subtle text-foreground ring-1 ring-border"
                              : "bg-surface-subtle text-muted ring-1 ring-border"
                          }`}
                        >
                          {task.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface KpiCardProps {
  label: string;
  value: number;
  sublabel: string;
  icon: React.ElementType;
  highlight?: boolean;
  darkEmphasis?: boolean;
}

function KpiCard({
  label,
  value,
  sublabel,
  icon: Icon,
  highlight,
  darkEmphasis,
}: KpiCardProps) {
  return (
    <div
      className={`min-w-0 rounded-lg border p-3 ${
        darkEmphasis
          ? "border-border bg-ink text-ink-foreground"
          : "border-border bg-surface-subtle/60 text-foreground"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={`text-[11px] font-medium ${
            darkEmphasis ? "text-ink-foreground/75" : "text-muted"
          }`}
        >
          {label}
        </span>
        <Icon
          size={14}
          className={`shrink-0 ${
            darkEmphasis
              ? "text-ink-foreground"
              : highlight
              ? "text-accent-text"
              : "text-muted"
          }`}
          aria-hidden="true"
        />
      </div>
      <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
        <span className="font-mono text-xl font-semibold tracking-tight tabular-nums">
          {value}
        </span>
        <span
          className={`text-[10px] ${
            darkEmphasis ? "text-ink-foreground/65" : "text-muted"
          }`}
        >
          {sublabel}
        </span>
      </div>
    </div>
  );
}

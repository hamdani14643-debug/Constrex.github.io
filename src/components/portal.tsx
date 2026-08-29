"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity, CalendarCheck, FileCheck2, ShieldCheck, TrendingUp } from "lucide-react";
import { Tag } from "@/components/ui";
import { Counter } from "@/components/motion";
import { formatPKR, cn } from "@/lib/utils";

export type PortalProject = {
  code: string;
  name: string;
  client: string | null;
  segment: string | null;
  city: string | null;
  progress: number;
  stage: string | null;
  status: string;
  budgetUtilised: number;
  budgetTotal: number;
  milestones: { label: string; date: string; done: boolean }[] | null;
};

const fallbackProjects: PortalProject[] = [
  {
    code: "CX-P-0001",
    name: "Gulberg Residence",
    client: "Private client",
    segment: "Residential",
    city: "Islamabad",
    progress: 62,
    stage: "Services & finishes",
    status: "active",
    budgetUtilised: 48500000,
    budgetTotal: 78000000,
    milestones: [
      { label: "Mobilisation & setting out", date: "Completed", done: true },
      { label: "Foundations & raft", date: "Completed", done: true },
      { label: "Ground floor slab", date: "Completed", done: true },
      { label: "First floor slab", date: "Completed", done: true },
      { label: "Blockwork & roof slab", date: "Completed", done: true },
      { label: "MEP first fix", date: "In progress", done: false },
      { label: "Plaster & waterproofing", date: "Scheduled", done: false },
      { label: "Flooring & stone", date: "Scheduled", done: false },
      { label: "Joinery & painting", date: "Scheduled", done: false },
      { label: "Commissioning & snagging", date: "Scheduled", done: false },
    ],
  },
  {
    code: "CX-P-0002",
    name: "DHA Phase 6 Villa",
    client: "Overseas client",
    segment: "Residential",
    city: "Lahore",
    progress: 34,
    stage: "Gray structure",
    status: "active",
    budgetUtilised: 21700000,
    budgetTotal: 64000000,
    milestones: [
      { label: "Mobilisation & setting out", date: "Completed", done: true },
      { label: "Dewatering & excavation", date: "Completed", done: true },
      { label: "Basement raft & tanking", date: "Completed", done: true },
      { label: "Basement walls", date: "In progress", done: false },
      { label: "Ground floor slab", date: "Scheduled", done: false },
      { label: "First floor slab", date: "Scheduled", done: false },
      { label: "Roof slab & blockwork", date: "Scheduled", done: false },
      { label: "MEP first fix", date: "Scheduled", done: false },
      { label: "Finishes", date: "Scheduled", done: false },
      { label: "Handover", date: "Scheduled", done: false },
    ],
  },
  {
    code: "CX-P-0003",
    name: "Main Boulevard Plaza",
    client: "Corporate client",
    segment: "Commercial",
    city: "Islamabad",
    progress: 81,
    stage: "Facade & fit-out",
    status: "active",
    budgetUtilised: 168000000,
    budgetTotal: 205000000,
    milestones: [
      { label: "Design & authority approval", date: "Completed", done: true },
      { label: "Foundations & raft", date: "Completed", done: true },
      { label: "Frame, levels 1–5", date: "Completed", done: true },
      { label: "Frame, levels 6–9", date: "Completed", done: true },
      { label: "Blockwork & plaster", date: "Completed", done: true },
      { label: "MEP installation", date: "Completed", done: true },
      { label: "Facade mock-up panel", date: "Completed", done: true },
      { label: "Facade installation", date: "In progress", done: false },
      { label: "Interior fit-out", date: "In progress", done: false },
      { label: "Commissioning & occupancy", date: "Scheduled", done: false },
    ],
  },
];

const visits = [
  { code: "CX-P-0001", inspector: "Site Engineer — Structure", finding: "First fix conduit secured at slab level; hold point cleared for plaster.", safety: "Pass" },
  { code: "CX-P-0002", inspector: "Quality & Compliance", finding: "Basement tanking continuity verified at all junctions; flood test passed.", safety: "Pass" },
  { code: "CX-P-0003", inspector: "Facade Engineer", finding: "Mock-up panel approved with revised sealant tone; bulk procurement released.", safety: "Pass" },
];

export function PortalDashboard({ projects }: { projects: PortalProject[] }) {
  const data = projects.length ? projects : fallbackProjects;
  const [activeCode, setActiveCode] = useState(data[0]?.code ?? "");
  const active = data.find((p) => p.code === activeCode) ?? data[0];

  const totals = useMemo(() => {
    const budget = data.reduce((s, p) => s + p.budgetTotal, 0);
    const utilised = data.reduce((s, p) => s + p.budgetUtilised, 0);
    const avgProgress = Math.round(data.reduce((s, p) => s + p.progress, 0) / data.length);
    return { budget, utilised, avgProgress };
  }, [data]);

  const variance = active ? active.budgetTotal - active.budgetUtilised : 0;

  return (
    <div className="flex flex-col gap-12">
      {/* KPI strip */}
      <div className="grid gap-px bg-[rgb(var(--line)/0.12)] sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Activity, label: "Active projects", value: data.length, display: String(data.length) },
          { icon: TrendingUp, label: "Portfolio budget", value: totals.budget, display: `PKR ${formatPKR(totals.budget, true)}` },
          { icon: FileCheck2, label: "Certified to date", value: totals.utilised, display: `PKR ${formatPKR(totals.utilised, true)}` },
          { icon: CalendarCheck, label: "Average progress", value: totals.avgProgress, display: `${totals.avgProgress}%` },
        ].map((k) => (
          <div key={k.label} className="flex flex-col gap-3 bg-[rgb(var(--bone))] p-7">
            <k.icon className="h-4 w-4 text-[rgb(var(--bronze))]" strokeWidth={1.4} />
            <p className="display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-none">{k.display}</p>
            <p className="eyebrow">{k.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-[19rem_1fr] lg:gap-12">
        {/* Project list */}
        <div className="flex flex-col gap-3">
          <p className="eyebrow mb-2">Your projects</p>
          {data.map((p) => (
            <button
              key={p.code}
              type="button"
              onClick={() => setActiveCode(p.code)}
              aria-pressed={p.code === activeCode}
              className={cn(
                "flex flex-col gap-3 border p-5 text-left transition-all duration-500",
                p.code === activeCode
                  ? "border-[rgb(var(--bronze))] bg-[rgb(var(--bronze)/0.07)]"
                  : "border-[rgb(var(--line)/0.14)] hover:border-[rgb(var(--line)/0.3)]",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[0.6rem] tracking-[0.16em] text-[rgb(var(--ink)/0.45)]">{p.code}</span>
                <Tag>{p.city ?? "—"}</Tag>
              </div>
              <span className="text-[1.05rem]">{p.name}</span>
              <span className="text-[0.8rem] text-[rgb(var(--ink)/0.55)]">{p.stage ?? "—"}</span>
              <span className="h-1 w-full bg-[rgb(var(--line)/0.12)]">
                <motion.span
                  className="block h-full bg-[rgb(var(--bronze))]"
                  initial={{ width: 0 }}
                  animate={{ width: `${p.progress}%` }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                />
              </span>
              <span className="font-mono text-[0.68rem] text-[rgb(var(--ink)/0.5)]">{p.progress}% complete</span>
            </button>
          ))}
        </div>

        {/* Detail */}
        {active && (
          <div className="flex flex-col gap-10">
            <div className="border border-[rgb(var(--line)/0.14)] bg-[rgb(var(--paper))] p-8 md:p-10">
              <div className="mb-8 flex flex-wrap items-start justify-between gap-6">
                <div>
                  <p className="eyebrow mb-3">{active.code}</p>
                  <h2 className="display text-[clamp(1.6rem,3.4vw,2.4rem)]">{active.name}</h2>
                  <p className="mt-2 text-[0.88rem] text-[rgb(var(--ink)/0.55)]">
                    {active.client} · {active.segment} · {active.city}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Tag>{active.status}</Tag>
                  <p className="display text-[2.4rem] leading-none text-[rgb(var(--bronze))]">
                    <Counter to={active.progress} suffix="%" />
                  </p>
                </div>
              </div>

              <dl className="grid gap-8 border-t border-[rgb(var(--line)/0.12)] pt-8 sm:grid-cols-3">
                {[
                  ["Current stage", active.stage ?? "—"],
                  ["Contract sum", `PKR ${formatPKR(active.budgetTotal, true)}`],
                  ["Certified to date", `PKR ${formatPKR(active.budgetUtilised, true)}`],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-col gap-1.5">
                    <dt className="eyebrow">{k}</dt>
                    <dd className="text-[0.98rem]">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8">
                <div className="mb-2 flex items-baseline justify-between">
                  <p className="eyebrow">Budget utilisation</p>
                  <p className="font-mono text-[0.72rem] text-[rgb(var(--ink)/0.55)]">
                    {Math.round((active.budgetUtilised / active.budgetTotal) * 100)}% · variance PKR {formatPKR(variance, true)}
                  </p>
                </div>
                <div className="h-2.5 w-full bg-[rgb(var(--line)/0.12)]">
                  <motion.div
                    className="h-full bg-[rgb(var(--bronze))]"
                    initial={{ width: 0 }}
                    animate={{ width: `${(active.budgetUtilised / active.budgetTotal) * 100}%` }}
                    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            </div>

            {/* Milestones */}
            <div className="border border-[rgb(var(--line)/0.14)] p-8 md:p-10">
              <p className="eyebrow mb-8">Programme milestones</p>
              <ol className="relative flex flex-col gap-0 border-l border-[rgb(var(--line)/0.16)] pl-8">
                {(active.milestones ?? []).map((m, i) => (
                  <motion.li
                    key={m.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.045, ease: [0.16, 1, 0.3, 1] }}
                    className="relative flex items-baseline justify-between gap-6 py-4"
                  >
                    <span
                      className={cn(
                        "absolute -left-[2.14rem] top-[1.15rem] h-2.5 w-2.5 rounded-full",
                        m.done ? "bg-[rgb(var(--bronze))]" : "border border-[rgb(var(--line)/0.3)] bg-[rgb(var(--bone))]",
                      )}
                    />
                    <span className={cn("text-[0.95rem]", m.done ? "text-[rgb(var(--ink))]" : "text-[rgb(var(--ink)/0.55)]")}>
                      {m.label}
                    </span>
                    <span className="shrink-0 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[rgb(var(--ink)/0.42)]">
                      {m.date}
                    </span>
                  </motion.li>
                ))}
              </ol>
            </div>

            {/* Inspection log */}
            <div className="border border-[rgb(var(--line)/0.14)] p-8 md:p-10">
              <p className="eyebrow mb-8">Recent inspections</p>
              <div className="flex flex-col divide-y divide-[rgb(var(--line)/0.1)]">
                {visits.map((v) => (
                  <div key={`${v.code}-${v.inspector}`} className="flex flex-col gap-2 py-5 md:flex-row md:items-baseline md:gap-8">
                    <p className="w-56 shrink-0 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[rgb(var(--ink)/0.5)]">
                      {v.inspector}
                    </p>
                    <p className="pretty flex-1 text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.68)]">{v.finding}</p>
                    <span className="flex w-20 shrink-0 items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[rgb(var(--bronze))]">
                      <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} /> {v.safety}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Building2, FileText, Mail, TrendingUp, Users } from "lucide-react";
import { Tag } from "@/components/ui";
import { cn, formatPKR } from "@/lib/utils";

type Lead = {
  id: number;
  reference: string;
  name: string;
  email: string;
  phone: string;
  city: string | null;
  service: string | null;
  segment: string | null;
  plotSize: string | null;
  budget: string | null;
  score: number;
  status: string;
  createdAt: string;
};

type Quotation = {
  id: number;
  reference: string;
  name: string;
  scope: string;
  specification: string | null;
  estimateLow: number | null;
  estimateHigh: number | null;
  city: string | null;
  createdAt: string;
};

type BoqRequest = {
  id: number;
  reference: string;
  name: string;
  documentType: string | null;
  city: string | null;
  status: string;
  createdAt: string;
};

type Application = {
  id: number;
  reference: string;
  name: string;
  role: string;
  location: string | null;
  status: string;
  createdAt: string;
};

type Vendor = {
  id: number;
  reference: string;
  company: string;
  category: string;
  city: string | null;
  status: string;
  createdAt: string;
};

type Payload = {
  totals: {
    leads: number;
    quotations: number;
    boqRequests: number;
    subscribers: number;
    applications: number;
    vendors: number;
    pipelineScore: number;
  };
  leads: Lead[];
  quotations: Quotation[];
  boqRequests: BoqRequest[];
  applications: Application[];
  vendors: Vendor[];
};

const empty: Payload = {
  totals: { leads: 0, quotations: 0, boqRequests: 0, subscribers: 0, applications: 0, vendors: 0, pipelineScore: 0 },
  leads: [],
  quotations: [],
  boqRequests: [],
  applications: [],
  vendors: [],
};

type TabKey = "leads" | "quotations" | "boq" | "applications" | "vendors";

export function AdminConsole() {
  const [data, setData] = useState<Payload>(empty);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [tab, setTab] = useState<TabKey>("leads");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/admin", { cache: "no-store" });
        const json = await res.json();
        if (!cancelled && json?.ok) setData(json as Payload);
        if (!cancelled) setState("ready");
      } catch {
        if (!cancelled) setState("error");
      }
    }
    load();
    const id = setInterval(load, 20000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const kpis = useMemo(
    () => [
      { icon: Users, label: "Leads captured", value: String(data.totals.leads) },
      { icon: FileText, label: "Quotations issued", value: String(data.totals.quotations) },
      { icon: Mail, label: "BOQ requests", value: String(data.totals.boqRequests) },
      { icon: Building2, label: "Vendors registered", value: String(data.totals.vendors) },
      { icon: TrendingUp, label: "Applications", value: String(data.totals.applications) },
      { icon: TrendingUp, label: "Newsletter", value: String(data.totals.subscribers) },
    ],
    [data],
  );

  const rows = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const match = (s: string) => !q || s.toLowerCase().includes(q);
    switch (tab) {
      case "leads":
        return data.leads
          .filter((l) => match(`${l.reference} ${l.name} ${l.email} ${l.service ?? ""} ${l.city ?? ""} ${l.status}`))
          .map((l) => ({
            key: `l-${l.id}`,
            cols: [l.reference, l.name, l.service ?? "—", l.city ?? "—", l.budget ?? "—", String(l.score), l.status],
          }));
      case "quotations":
        return data.quotations
          .filter((x) => match(`${x.reference} ${x.name} ${x.scope} ${x.city ?? ""}`))
          .map((x) => ({
            key: `q-${x.id}`,
            cols: [
              x.reference,
              x.name,
              x.scope,
              x.specification ?? "—",
              x.estimateLow != null ? formatPKR(x.estimateLow, true) : "—",
              x.estimateHigh != null ? formatPKR(x.estimateHigh, true) : "—",
              x.city ?? "—",
            ],
          }));
      case "boq":
        return data.boqRequests
          .filter((x) => match(`${x.reference} ${x.name} ${x.documentType ?? ""} ${x.city ?? ""}`))
          .map((x) => ({ key: `b-${x.id}`, cols: [x.reference, x.name, x.documentType ?? "—", x.city ?? "—", x.status] }));
      case "applications":
        return data.applications
          .filter((x) => match(`${x.reference} ${x.name} ${x.role} ${x.location ?? ""}`))
          .map((x) => ({ key: `a-${x.id}`, cols: [x.reference, x.name, x.role, x.location ?? "—", x.status] }));
      default:
        return data.vendors
          .filter((x) => match(`${x.reference} ${x.company} ${x.category} ${x.city ?? ""}`))
          .map((x) => ({ key: `v-${x.id}`, cols: [x.reference, x.company, x.category, x.city ?? "—", x.status] }));
    }
  }, [tab, filter, data]);

  const headings: Record<TabKey, string[]> = {
    leads: ["Reference", "Name", "Service", "City", "Budget band", "Score", "Status"],
    quotations: ["Reference", "Name", "Scope", "Specification", "Estimate low", "Estimate high", "City"],
    boq: ["Reference", "Name", "Document type", "City", "Status"],
    applications: ["Reference", "Name", "Role", "Location", "Status"],
    vendors: ["Reference", "Company", "Category", "City", "Status"],
  };

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-px bg-[rgb(var(--line)/0.12)] sm:grid-cols-3 lg:grid-cols-6">
        {kpis.map((k) => (
          <div key={k.label} className="flex flex-col gap-3 bg-[rgb(var(--bone))] p-6">
            <k.icon className="h-4 w-4 text-[rgb(var(--bronze))]" strokeWidth={1.4} />
            <p className="display text-[1.9rem] leading-none">{k.value}</p>
            <p className="eyebrow">{k.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4 border border-[rgb(var(--line)/0.14)] bg-[rgb(var(--paper))] p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(headings) as TabKey[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setTab(k)}
                aria-pressed={tab === k}
                className={cn(
                  "border px-4 py-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] transition-colors duration-400",
                  tab === k
                    ? "border-[rgb(var(--bronze))] text-[rgb(var(--bronze))]"
                    : "border-[rgb(var(--line)/0.16)] text-[rgb(var(--ink)/0.55)] hover:text-[rgb(var(--ink))]",
                )}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="admin-filter" className="sr-only">
              Filter records
            </label>
            <input
              id="admin-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter…"
              className="w-48 border-b border-[rgb(var(--line)/0.2)] bg-transparent py-2 text-[0.85rem] outline-none focus:border-[rgb(var(--bronze))]"
            />
            <Tag>{rows.length}</Tag>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[52rem] border-collapse text-left">
            <thead>
              <tr>
                {headings[tab].map((h) => (
                  <th key={h} scope="col" className="border-b border-[rgb(var(--line)/0.16)] pb-3 pr-6 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-[rgb(var(--ink)/0.45)]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={headings[tab].length} className="py-10 text-center text-[0.88rem] text-[rgb(var(--ink)/0.5)]">
                    {state === "loading"
                      ? "Loading records…"
                      : state === "error"
                        ? "Database unavailable. Records will appear when the connection is restored."
                        : "No records yet. Submissions from the website appear here in real time."}
                  </td>
                </tr>
              ) : (
                rows.map((r, i) => (
                  <motion.tr
                    key={r.key}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(i * 0.02, 0.4) }}
                    className="border-b border-[rgb(var(--line)/0.08)] hover:bg-[rgb(var(--line)/0.03)]"
                  >
                    {r.cols.map((c, j) => (
                      <td
                        key={j}
                        className={cn(
                          "py-3.5 pr-6 text-[0.84rem]",
                          j === 0 ? "font-mono text-[0.72rem] text-[rgb(var(--bronze))]" : "text-[rgb(var(--ink)/0.72)]",
                        )}
                      >
                        {c}
                      </td>
                    ))}
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <p className="text-[0.74rem] leading-relaxed text-[rgb(var(--ink)/0.45)]">
          Lead score combines budget band, plot size, service and location. A score of 70 or above is flagged as
          priority and routed to the duty client relations lead. Refreshes automatically every twenty seconds.
        </p>
      </div>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Field, SubmitButton, FormStatus, Tag } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { cityFactors, specBands, scopeMultipliers } from "@/lib/content";
import { formatPKR } from "@/lib/utils";

type Result = {
  band: string;
  rate: number;
  structure: number;
  addOns: { label: string; amount: number }[];
  design: number;
  contingency: number;
  low: number;
  high: number;
  total: number;
  perSqft: number;
  months: number;
  disclaimer: string;
};

const CITIES = Object.keys(cityFactors);
const SCOPES = Object.keys(scopeMultipliers);
const SPECS = specBands.map((b) => b.label);

export function Estimator() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "Islamabad",
    specification: "Premium",
    scope: "Turnkey (design to handover)",
    coveredArea: "5000",
    basementArea: "0",
    landscapeArea: "0",
    solar: "0",
    pool: false,
    lift: false,
    smart: false,
  });
  const [result, setResult] = useState<Result | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const covered = Number(form.coveredArea) || 0;
  const basement = Number(form.basementArea) || 0;

  /* Live local model so the figure reacts instantly as the client types. */
  const live = useMemo(() => {
    if (covered < 100) return null;
    const band = specBands.find((b) => b.label === form.specification) ?? specBands[1];
    const cityFactor = cityFactors[form.city] ?? 1;
    const scopeFactor = scopeMultipliers[form.scope] ?? 1;
    const structure = covered * band.rate * cityFactor * scopeFactor + basement * band.rate * cityFactor * 1.55 * scopeFactor;
    const extras =
      (form.pool ? 4200000 : 0) + (form.lift ? 4800000 : 0) + (form.smart ? 2600000 : 0) + (Number(form.solar) || 0) * 320000 + (Number(form.landscapeArea) || 0) * 5200;
    const subtotal = structure + extras;
    const design = subtotal * (form.scope.startsWith("Turnkey") ? 0.06 : 0.04);
    const contingency = subtotal * 0.07;
    const total = subtotal + design + contingency;
    return { rate: Math.round(band.rate * cityFactor * scopeFactor), total };
  }, [form, covered, basement]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setMessage("");
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          coveredArea: covered,
          basementArea: basement,
          city: form.city,
          specification: form.specification,
          scope: form.scope,
          pool: form.pool,
          lift: form.lift,
          smart: form.smart,
          solar: Number(form.solar) || 0,
          landscapeArea: Number(form.landscapeArea) || 0,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Could not compute estimate");
      setResult(json as Result);
      setState("done");

      // Capture as a quotation record for follow-up if contact details given.
      if (form.email && form.name && form.phone) {
        await fetch("/api/intake", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            kind: "quotation",
            name: form.name,
            email: form.email,
            phone: form.phone,
            city: form.city,
            scope: form.scope,
            coveredArea: covered,
            specification: form.specification,
            estimateLow: json.low,
            estimateHigh: json.high,
            estimateRate: json.perSqft,
            notes: `Basement ${basement} sq ft · solar ${form.solar} kWp · pool ${form.pool} · lift ${form.lift} · smart ${form.smart} · landscape ${form.landscapeArea} sq yd`,
            source: "ai-estimator",
          }),
        }).catch(() => undefined);
      }
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Please try again.");
    }
  }

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <form onSubmit={submit} className="flex flex-col gap-8 border border-[rgb(var(--line)/0.14)] bg-[rgb(var(--paper))] p-7 md:p-10">
        <div className="flex items-center gap-3">
          <Sparkles className="h-4 w-4 text-[rgb(var(--bronze))]" strokeWidth={1.5} />
          <p className="eyebrow">Estimator inputs</p>
        </div>

        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label className="eyebrow" htmlFor="coveredArea">Covered area (sq ft, excluding basement)</label>
            <input
              id="coveredArea"
              type="number"
              min={200}
              value={form.coveredArea}
              onChange={(e) => set("coveredArea", e.target.value)}
              className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="eyebrow" htmlFor="basementArea">Basement area (sq ft)</label>
            <input
              id="basementArea"
              type="number"
              min={0}
              value={form.basementArea}
              onChange={(e) => set("basementArea", e.target.value)}
              className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]"
            />
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label className="eyebrow" htmlFor="est-city">City</label>
            <select
              id="est-city"
              value={form.city}
              onChange={(e) => set("city", e.target.value)}
              className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="eyebrow" htmlFor="est-scope">Scope of contract</label>
            <select
              id="est-scope"
              value={form.scope}
              onChange={(e) => set("scope", e.target.value)}
              className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]"
            >
              {SCOPES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <p className="eyebrow">Specification band</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {specBands.map((b) => (
              <button
                key={b.key}
                type="button"
                onClick={() => set("specification", b.label)}
                aria-pressed={form.specification === b.label}
                className={`flex flex-col gap-1.5 border p-4 text-left transition-all duration-500 ${
                  form.specification === b.label
                    ? "border-[rgb(var(--bronze))] bg-[rgb(var(--bronze)/0.08)]"
                    : "border-[rgb(var(--line)/0.16)] hover:border-[rgb(var(--line)/0.34)]"
                }`}
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-[0.98rem]">{b.label}</span>
                  <span className="font-mono text-[0.66rem] text-[rgb(var(--bronze))]">
                    {formatPKR(b.rate)}/sq ft
                  </span>
                </span>
                <span className="text-[0.78rem] leading-relaxed text-[rgb(var(--ink)/0.55)]">{b.note}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
          <div className="flex flex-col gap-2">
            <label className="eyebrow" htmlFor="landscapeArea">Landscape area (sq yd)</label>
            <input id="landscapeArea" type="number" min={0} value={form.landscapeArea} onChange={(e) => set("landscapeArea", e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="eyebrow" htmlFor="solar">Solar PV (kWp)</label>
            <input id="solar" type="number" min={0} step={1} value={form.solar} onChange={(e) => set("solar", e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]" />
          </div>
          <div className="flex flex-col gap-3 pt-6">
            {([
              ["pool", "Swimming pool"],
              ["lift", "Lift / elevator"],
              ["smart", "Smart automation"],
            ] as const).map(([key, label]) => (
              <label key={key} className="flex items-center gap-3 text-[0.88rem] text-[rgb(var(--ink)/0.72)]">
                <input
                  type="checkbox"
                  checked={form[key]}
                  onChange={(e) => set(key, e.target.checked)}
                  className="h-4 w-4 accent-[rgb(var(--bronze))]"
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        <div className="border-t border-[rgb(var(--line)/0.12)] pt-8">
          <p className="eyebrow mb-6">Optional — save this estimate and have it reviewed</p>
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
            <Field label="Name" name="est-name" placeholder="Your name" />
            <Field label="Email" name="est-email" type="email" placeholder="you@email.com" />
            <Field label="Phone" name="est-phone" type="tel" placeholder="+92 3xx xxxxxxx" />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <SubmitButton state={state} label="Calculate estimate" />
          {live && (
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[rgb(var(--ink)/0.5)]">
              Live · {formatPKR(live.rate)}/sq ft · {formatPKR(live.total, true)} PKR
            </p>
          )}
        </div>
        <FormStatus state={state} message={message} />
      </form>

      <div className="lg:sticky lg:top-28 lg:self-start">
        {result ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="border border-[rgb(var(--line)/0.14)] bg-[rgb(var(--paper))] p-8 md:p-10"
          >
            <p className="eyebrow mb-6">Indicative budget</p>
            <p className="display text-[clamp(2.2rem,5vw,3.4rem)] leading-none">
              {formatPKR(result.low, true)} – {formatPKR(result.high, true)}
            </p>
            <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[rgb(var(--ink)/0.5)]">
              PKR · {formatPKR(result.perSqft)}/sq ft blended · {result.months} months indicative
            </p>

            <dl className="mt-9 flex flex-col divide-y divide-[rgb(var(--line)/0.1)]">
              {[
                ["Specification band", result.band],
                ["Base rate (city & scope adjusted)", `${formatPKR(result.rate)}/sq ft`],
                ["Structure, services & finishes", formatPKR(result.structure)],
                ...result.addOns.map((a) => [a.label, formatPKR(a.amount)] as [string, string]),
                ["Design & documentation", formatPKR(result.design)],
                ["Contingency (7%)", formatPKR(result.contingency)],
                ["Indicative total", formatPKR(result.total)],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="text-[0.88rem] text-[rgb(var(--ink)/0.62)]">{k}</dt>
                  <dd className="font-mono text-[0.82rem] tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>

            <p className="pretty mt-8 border-l-2 border-[rgb(var(--bronze))] pl-4 text-[0.78rem] leading-relaxed text-[rgb(var(--ink)/0.55)]">
              {result.disclaimer}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              <Tag>Not a quotation</Tag>
              <Tag>Excludes land</Tag>
              <Tag>Excludes authority fees</Tag>
            </div>
          </motion.div>
        ) : (
          <div className="border border-dashed border-[rgb(var(--line)/0.24)] p-8 md:p-10">
            <p className="eyebrow mb-5">How this works</p>
            <ol className="space-y-4">
              {[
                "Enter covered area by level, including any basement.",
                "Select the city — labour and material rates differ materially across Pakistan.",
                "Choose the specification band that matches your ambition.",
                "Add scope: gray structure only, finishes and MEP, or full turnkey.",
                "Include the items that move budgets most: pool, lift, automation, solar, landscape.",
              ].map((s, i) => (
                <li key={s} className="flex gap-4 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.65)]">
                  <span className="font-mono text-[0.62rem] text-[rgb(var(--bronze))]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
            <p className="pretty mt-8 text-[0.8rem] leading-relaxed text-[rgb(var(--ink)/0.5)]">
              The model runs live in your browser and is verified server-side. It produces an indicative range for
              planning — never a contract price.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function EstimateTeaser() {
  return (
    <Reveal>
      <div className="border border-[rgb(var(--line)/0.14)] p-8 md:p-10">
        <p className="eyebrow mb-4">Indicative turnkey rates</p>
        <div className="grid gap-6 sm:grid-cols-2">
          {specBands.map((b) => (
            <div key={b.key} className="border-t border-[rgb(var(--line)/0.12)] pt-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-[1.05rem]">{b.label}</p>
                <p className="font-mono text-[0.72rem] text-[rgb(var(--bronze))]">
                  {formatPKR(b.rate)}/sq ft
                </p>
              </div>
              <p className="pretty mt-1.5 text-[0.82rem] leading-relaxed text-[rgb(var(--ink)/0.55)]">{b.note}</p>
            </div>
          ))}
        </div>
        <p className="pretty mt-8 text-[0.78rem] leading-relaxed text-[rgb(var(--ink)/0.48)]">
          Base rates for Islamabad, shown before city adjustment and scope factor. Indicative only, subject to market
          movement and design resolution. Not a quotation.
        </p>
      </div>
    </Reveal>
  );
}

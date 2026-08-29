"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Tag } from "@/components/ui";
import { materialRates } from "@/lib/content";
import { formatPKR } from "@/lib/utils";

/* ============================================================
   1. CONCRETE VOLUME & MATERIAL CALCULATOR
   ============================================================ */

function concreteForGrade(grade: string, volume: number) {
  // Nominal mix ratios by mass approximation per 100 cft of wet concrete
  const ratios: Record<string, { cement: number; sand: number; crush: number }> = {
    "1:1.5:3 (M20 approx.)": { cement: 8.5, sand: 12.5, crush: 25 },
    "1:2:4 (M15 approx.)": { cement: 6.4, sand: 13.4, crush: 26.6 },
    "1:3:6 (M10 approx.)": { cement: 4.5, sand: 14, crush: 28 },
  };
  const r = ratios[grade] ?? ratios["1:2:4 (M15 approx.)"];
  const k = volume / 100;
  const cementBags = Math.ceil(r.cement * k);
  const sand = r.sand * k;
  const crush = r.crush * k;
  const steelTonnes = volume * 0.09; // ~4% steel by volume → ~0.09 t/cft benchmark for framed RCC
  return { cementBags, sand, crush, steelTonnes };
}

export function ConcreteCalculator() {
  const [length, setLength] = useState("20");
  const [width, setWidth] = useState("15");
  const [thickness, setThickness] = useState("0.5");
  const [grade, setGrade] = useState("1:2:4 (M15 approx.)");

  const volume = useMemo(() => {
    const v = (Number(length) || 0) * (Number(width) || 0) * (Number(thickness) || 0);
    return v > 0 ? v : 0;
  }, [length, width, thickness]);

  const takeoff = useMemo(() => concreteForGrade(grade, volume), [grade, volume]);

  const cost =
    takeoff.cementBags * materialRates.cementBag +
    takeoff.sand * materialRates.sand +
    takeoff.crush * materialRates.crush +
    takeoff.steelTonnes * materialRates.steel;
  const withLabour = cost * (1 + materialRates.labourRatio / (1 - materialRates.labourRatio));

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
      <div className="flex flex-col gap-8">
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
          <div className="flex flex-col gap-2">
            <label className="eyebrow" htmlFor="c-length">Length (ft)</label>
            <input id="c-length" type="number" value={length} onChange={(e) => setLength(e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="eyebrow" htmlFor="c-width">Width (ft)</label>
            <input id="c-width" type="number" value={width} onChange={(e) => setWidth(e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="eyebrow" htmlFor="c-thickness">Thickness (ft)</label>
            <input id="c-thickness" type="number" step="0.05" value={thickness} onChange={(e) => setThickness(e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]" />
          </div>
        </div>
        <div className="flex max-w-sm flex-col gap-2">
          <label className="eyebrow" htmlFor="c-grade">Nominal mix</label>
          <select
            id="c-grade"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]"
          >
            {["1:1.5:3 (M20 approx.)", "1:2:4 (M15 approx.)", "1:3:6 (M10 approx.)"].map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
        <p className="pretty text-[0.82rem] leading-relaxed text-[rgb(var(--ink)/0.5)]">
          Nominal mixes are shown for illustration. Structural elements must use a designed mix specified by the
          engineer of record, batched and cube-tested. Nominal mixes are not a substitute for mix design in framed RCC.
        </p>
      </div>

      <ResultPanel
        heading="Material take-off"
        rows={[
          ["Wet concrete volume", `${volume.toFixed(1)} cft`],
          ["Cement", `${takeoff.cementBags} bags (50 kg)`],
          ["Sand", `${takeoff.sand.toFixed(1)} cft`],
          ["Crush", `${takeoff.crush.toFixed(1)} cft`],
          ["Reinforcement (benchmark 0.09 t/cft)", `${takeoff.steelTonnes.toFixed(2)} tonnes`],
          ["Material cost", `PKR ${formatPKR(withLabour * 0.66)}`],
          ["With labour & wastage", `PKR ${formatPKR(withLabour)}`],
        ]}
        note="Benchmark quantities for planning only. Actual take-off must come from the structural drawing and bar bending schedule."
      />
    </div>
  );
}

/* ============================================================
   2. BRICKWORK CALCULATOR
   ============================================================ */

export function BrickworkCalculator() {
  const [length, setLength] = useState("30");
  const [height, setHeight] = useState("10");
  const [thickness, setThickness] = useState("0.75");

  const area = (Number(length) || 0) * (Number(height) || 0);
  const cft = area * (Number(thickness) || 0);
  const bricks = Math.ceil(cft * 13.5); // ~13.5 bricks per cft of 9" brickwork with mortar
  const cementBags = Math.ceil((cft * 0.03) * 1.0);
  const sand = cft * 0.3;
  const cost = bricks * materialRates.bricks + cementBags * materialRates.cementBag + sand * materialRates.sand;
  const withLabour = cost * 1.5;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
        <div className="flex flex-col gap-2">
          <label className="eyebrow" htmlFor="b-length">Wall length (ft)</label>
          <input id="b-length" type="number" value={length} onChange={(e) => setLength(e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="eyebrow" htmlFor="b-height">Wall height (ft)</label>
          <input id="b-height" type="number" value={height} onChange={(e) => setHeight(e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="eyebrow" htmlFor="b-thickness">Thickness (ft)</label>
          <input id="b-thickness" type="number" step="0.0417" value={thickness} onChange={(e) => setThickness(e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]" />
        </div>
      </div>
      <ResultPanel
        heading="Brickwork take-off"
        rows={[
          ["Wall face area", `${area.toFixed(1)} sq ft`],
          ["Masonry volume", `${cft.toFixed(1)} cft`],
          ["Bricks (A-class, with mortar)", `${bricks.toLocaleString("en-US")}`],
          ["Cement for mortar", `${cementBags} bags`],
          ["Sand for mortar", `${sand.toFixed(1)} cft`],
          ["Material cost", `PKR ${formatPKR(cost)}`],
          ["With labour", `PKR ${formatPKR(withLabour)}`],
        ]}
        note="Assumes 9-inch brickwork at approximately 13.5 bricks per cft including mortar joints. Deduct openings for a project take-off."
      />
    </div>
  );
}

/* ============================================================
   3. COVERED AREA CONVERTER
   ============================================================ */

const MARLA_SQFT = 272.25;
const KANAL_SQFT = 5445;

export function CoveredAreaConverter() {
  const [marla, setMarla] = useState("10");
  const [coverage, setCoverage] = useState("65");
  const [floors, setFloors] = useState("2");
  const [basement, setBasement] = useState("0");

  const plotSqft = (Number(marla) || 0) * MARLA_SQFT;
  const perFloor = plotSqft * ((Number(coverage) || 0) / 100);
  const total = perFloor * (Number(floors) || 0) + (Number(basement) || 0) * plotSqft;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className="eyebrow" htmlFor="a-marla">Plot size (marla)</label>
          <input id="a-marla" type="number" step="0.5" value={marla} onChange={(e) => setMarla(e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="eyebrow" htmlFor="a-coverage">Ground coverage (%)</label>
          <input id="a-coverage" type="number" value={coverage} onChange={(e) => setCoverage(e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="eyebrow" htmlFor="a-floors">Floors above ground</label>
          <input id="a-floors" type="number" value={floors} onChange={(e) => setFloors(e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="eyebrow" htmlFor="a-basement">Basement levels</label>
          <input id="a-basement" type="number" value={basement} onChange={(e) => setBasement(e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]" />
        </div>
        <p className="pretty sm:col-span-2 text-[0.82rem] leading-relaxed text-[rgb(var(--ink)/0.5)]">
          1 marla = 272.25 sq ft · 1 kanal = 20 marla = 5,445 sq ft. Coverage limits are set by the relevant
          development authority and vary by zone — verify before design.
        </p>
      </div>
      <ResultPanel
        heading="Covered area"
        rows={[
          ["Plot area", `${formatPKR(plotSqft)} sq ft`],
          ["Plot area", `${((Number(marla) || 0) / 20).toFixed(2)} kanal`],
          ["Per-floor covered area", `${formatPKR(perFloor)} sq ft`],
          ["Floors above ground", floors],
          ["Basement area", `${formatPKR((Number(basement) || 0) * plotSqft)} sq ft`],
          ["Total covered area", `${formatPKR(total)} sq ft`],
        ]}
        note="Covered area is measured to the external face of walls. Contracts must state whether the rate applies to covered area, built-up area or carpet area — they are not interchangeable."
      />
    </div>
  );
}

/* ============================================================
   4. TIMELINE CALCULATOR
   ============================================================ */

export function TimelineCalculator() {
  const [coveredArea, setCoveredArea] = useState("5000");
  const [basement, setBasement] = useState("0");
  const [spec, setSpec] = useState("premium");
  const [turnkey, setTurnkey] = useState("yes");

  const area = (Number(coveredArea) || 0) + (Number(basement) || 0);
  const structure = Math.max(5, Math.round(area / 1500));
  const specMonths = spec === "signature" ? 5 : spec === "luxury" ? 4 : spec === "premium" ? 2.5 : 1.5;
  const basementMonths = Number(basement) > 0 ? 2.5 : 0;
  const design = turnkey === "yes" ? 3.5 : 1.5;
  const finishes = structure * 0.8 + specMonths;
  const total = Math.round((design + structure + basementMonths + finishes + 0.75) * 10) / 10;

  const stages = [
    { label: "Design & approvals", months: design },
    { label: "Basement & excavation", months: basementMonths },
    { label: "Gray structure", months: structure + basementMonths },
    { label: "Services & finishes", months: finishes },
    { label: "Commissioning & snagging", months: 0.75 },
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className="eyebrow" htmlFor="t-area">Covered area, above ground (sq ft)</label>
          <input id="t-area" type="number" value={coveredArea} onChange={(e) => setCoveredArea(e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="eyebrow" htmlFor="t-basement">Basement area (sq ft)</label>
          <input id="t-basement" type="number" value={basement} onChange={(e) => setBasement(e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="eyebrow" htmlFor="t-spec">Specification</label>
          <select id="t-spec" value={spec} onChange={(e) => setSpec(e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]">
            <option value="standard">Standard</option>
            <option value="premium">Premium</option>
            <option value="luxury">Luxury</option>
            <option value="signature">Signature</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="eyebrow" htmlFor="t-turnkey">Design included?</label>
          <select id="t-turnkey" value={turnkey} onChange={(e) => setTurnkey(e.target.value)} className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] outline-none focus:border-[rgb(var(--bronze))]">
            <option value="yes">Yes — turnkey, design to handover</option>
            <option value="no">No — drawings already available</option>
          </select>
        </div>
      </div>
      <ResultPanel
        heading="Indicative programme"
        rows={[
          ...stages.map((s) => [s.label, `${s.months} months`] as [string, string]),
          ["Total, design to handover", `${total} months`],
        ]}
        note="Indicative only, assuming uninterrupted labour, timely approvals and no unbuilt design change. A project programme with critical path is issued after drawings are developed."
        bars={stages.map((s) => ({ label: s.label, value: s.months }))}
      />
    </div>
  );
}

/* ============================================================
   RESULT PANEL
   ============================================================ */

function ResultPanel({
  heading,
  rows,
  note,
  bars,
}: {
  heading: string;
  rows: [string, string][];
  note: string;
  bars?: { label: string; value: number }[];
}) {
  const max = bars ? Math.max(...bars.map((b) => b.value), 1) : 1;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="border border-[rgb(var(--line)/0.14)] bg-[rgb(var(--paper))] p-8"
    >
      <p className="eyebrow mb-6">{heading}</p>
      <dl className="flex flex-col divide-y divide-[rgb(var(--line)/0.1)]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-6 py-3">
            <dt className="text-[0.86rem] text-[rgb(var(--ink)/0.62)]">{k}</dt>
            <dd className="font-mono text-[0.8rem] tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
      {bars && (
        <div className="mt-7 flex flex-col gap-3">
          {bars.map((b) => (
            <div key={b.label} className="flex items-center gap-4">
              <span className="w-40 shrink-0 text-[0.76rem] text-[rgb(var(--ink)/0.55)]">{b.label}</span>
              <span className="h-1.5 flex-1 bg-[rgb(var(--line)/0.1)]">
                <motion.span
                  className="block h-full bg-[rgb(var(--bronze))]"
                  initial={{ width: 0 }}
                  animate={{ width: `${(b.value / max) * 100}%` }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                />
              </span>
              <span className="w-16 shrink-0 text-right font-mono text-[0.7rem]">{b.value}m</span>
            </div>
          ))}
        </div>
      )}
      <p className="pretty mt-7 border-l-2 border-[rgb(var(--bronze))] pl-4 text-[0.76rem] leading-relaxed text-[rgb(var(--ink)/0.55)]">
        {note}
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Tag>Planning tool</Tag>
        <Tag>Not a quotation</Tag>
      </div>
    </motion.div>
  );
}

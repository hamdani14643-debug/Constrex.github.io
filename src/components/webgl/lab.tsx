"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Layers, Maximize2, Minus, Plus, RotateCw, ScanLine } from "lucide-react";
import { useEffect, useState } from "react";
import { LazyTower, useDarkMode } from "@/components/webgl/lazy";
import { TOWER_STAGES } from "@/components/webgl/tower";
import { cn } from "@/lib/utils";

/* ============================================================
   STRUCTURE LAB
   Scroll-scrubbed, drag-orbit architectural model. Each step of
   the scrubber builds the next stage of the tower, mirroring the
   documented construction sequence.
   ============================================================ */

export function StructureLab() {
  const dark = useDarkMode();
  const [stage, setStage] = useState(1);
  const [explode, setExplode] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);
  const [hint, setHint] = useState(true);
  const [zoom, setZoom] = useState(1);

  // Auto-advance through the construction sequence until the user takes over.
  useEffect(() => {
    if (!autoSpin || explode) return;
    const id = setInterval(() => {
      setStage((s) => (s >= TOWER_STAGES.length - 1 ? 0 : s + 1));
    }, 3400);
    return () => clearInterval(id);
  }, [autoSpin, explode]);

  const current = TOWER_STAGES[stage];

  const take = (fn: () => void) => () => {
    setHint(false);
    setAutoSpin(false);
    fn();
  };

  return (
    <div className="relative">
      {/* stage rail */}
      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-4">
          <p className="eyebrow">Interactive model — drag to orbit, scroll to zoom</p>
          <div className="flex flex-wrap gap-2">
            {TOWER_STAGES.map((s, i) => (
              <button
                key={s.key}
                type="button"
                onClick={take(() => setStage(i))}
                aria-pressed={stage === i}
                className={cn(
                  "group relative overflow-hidden border px-4 py-3 text-left transition-all duration-500",
                  stage === i
                    ? "border-[rgb(var(--bronze))] text-[rgb(var(--ink))]"
                    : "border-[rgb(var(--line)/0.18)] text-[rgb(var(--ink)/0.55)] hover:border-[rgb(var(--line)/0.4)]",
                )}
              >
                <span className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[0.58rem] tracking-[0.18em] text-[rgb(var(--bronze))]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.82rem]">{s.label}</span>
                </span>
                {stage === i && (
                  <motion.span
                    layoutId="lab-rail"
                    className="absolute inset-x-0 bottom-0 h-px bg-[rgb(var(--bronze))]"
                    transition={{ type: "spring", stiffness: 220, damping: 26 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <LabToggle
            active={explode}
            onClick={take(() => setExplode((v) => !v))}
            icon={<Layers className="h-3.5 w-3.5" strokeWidth={1.5} />}
            label={explode ? "Assembled" : "Exploded"}
          />
          <LabToggle
            active={autoSpin}
            onClick={() => {
              setHint(false);
              setAutoSpin((v) => !v);
            }}
            icon={<RotateCw className="h-3.5 w-3.5" strokeWidth={1.5} />}
            label={autoSpin ? "Orbiting" : "Static"}
          />
          <div className="flex items-center gap-2 border border-[rgb(var(--line)/0.18)] px-2 py-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.2).toFixed(2)))}
              aria-label="Zoom out"
              className="flex h-7 w-7 items-center justify-center text-[rgb(var(--ink)/0.6)] transition-colors hover:text-[rgb(var(--bronze))]"
            >
              <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
            <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[rgb(var(--ink)/0.4)]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.2).toFixed(2)))}
              aria-label="Zoom in"
              className="flex h-7 w-7 items-center justify-center text-[rgb(var(--ink)/0.6)] transition-colors hover:text-[rgb(var(--bronze))]"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {/* model stage */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[rgb(var(--line)/0.16)] bg-[rgb(var(--paper))] sm:aspect-[16/10] lg:aspect-[16/8]">
        <div className="grid-lines pointer-events-none absolute inset-0 z-[2] opacity-70" />
        <LazyTower
          active={stage}
          explode={explode ? 1 : 0}
          dark={dark}
          zoom={zoom}
        />

        {/* readout */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] flex flex-col gap-3 bg-gradient-to-t from-[rgb(var(--paper))] to-transparent p-6 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.key}
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-[rgb(var(--bronze))]">
                Stage {String(stage + 1).padStart(2, "0")} / {String(TOWER_STAGES.length).padStart(2, "0")}
              </p>
              <p className="display mt-2 text-[clamp(1.4rem,3vw,2.1rem)]">{current.label}</p>
              <p className="pretty mt-1 max-w-md text-[0.86rem] text-[rgb(var(--ink)/0.6)]">{current.note}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* corner instrumentation */}
        <div className="pointer-events-none absolute left-6 top-6 z-[3] flex flex-col gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[rgb(var(--ink)/0.4)]">
          <span>CONSTREX / MODEL-01</span>
          <span className="text-[rgb(var(--bronze))]">● LIVE</span>
          <span>SCALE 1:200</span>
        </div>
        <div className="pointer-events-none absolute right-6 top-6 z-[3] flex items-center gap-2 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[rgb(var(--ink)/0.4)]">
          <ScanLine className="h-3 w-3" strokeWidth={1.5} /> WEBGL
        </div>

        <AnimatePresence>
          {hint && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute right-6 bottom-6 z-[4] flex items-center gap-2 border border-[rgb(var(--line)/0.2)] bg-[rgb(var(--paper)/0.8)] px-3 py-2 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[rgb(var(--ink)/0.55)] backdrop-blur-md"
            >
              <Maximize2 className="h-3 w-3" strokeWidth={1.5} /> Drag to explore
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* progress rail */}
      <div className="mt-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-[rgb(var(--line)/0.16)]">
          <motion.div
            className="h-full bg-[rgb(var(--bronze))]"
            animate={{ width: `${((stage + 1) / TOWER_STAGES.length) * 100}%` }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-[rgb(var(--ink)/0.45)]">
          {String(stage + 1).padStart(2, "0")} — {current.label}
        </span>
      </div>
    </div>
  );
}

function LabToggle({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex items-center gap-2.5 border px-4 py-3 font-mono text-[0.58rem] uppercase tracking-[0.18em] transition-all duration-500",
        active
          ? "border-[rgb(var(--bronze))] text-[rgb(var(--bronze))]"
          : "border-[rgb(var(--line)/0.18)] text-[rgb(var(--ink)/0.5)] hover:border-[rgb(var(--line)/0.4)]",
      )}
    >
      {icon}
      {label}
    </button>
  );
}

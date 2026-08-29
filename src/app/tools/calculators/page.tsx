import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead } from "@/components/ui";
import { BreadcrumbSchema } from "@/components/schema";
import {
  BrickworkCalculator,
  ConcreteCalculator,
  CoveredAreaConverter,
  TimelineCalculator,
} from "@/components/calculators";

export const metadata: Metadata = {
  title: "Construction Calculators — Concrete, Brickwork, Covered Area, Timeline | CONSTREX",
  description:
    "Free construction calculators for Pakistan: concrete volume and material take-off, brickwork quantity, covered area and marla conversion, and an indicative project timeline calculator.",
  alternates: { canonical: "/tools/calculators" },
};

const tools = [
  { id: "concrete", label: "Concrete & RCC" },
  { id: "brickwork", label: "Brickwork" },
  { id: "area", label: "Covered area" },
  { id: "timeline", label: "Timeline" },
];

export default function CalculatorsPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Construction Calculators", path: "/tools/calculators" }]} />
      <PageHero
        eyebrow="Construction calculators"
        title={"Quantities,\nnot guesses."}
        lead="Four planning calculators built on standard ratios and current Pakistani material rates. Useful for ordering, budgeting and sanity-checking — never a substitute for a measured take-off."
        image="/media/gray-structure.jpg"
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Tools" }, { name: "Calculators" }]} />
        <nav aria-label="Calculator index" className="mb-12 flex flex-wrap gap-2">
          {tools.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              className="border border-[rgb(var(--line)/0.16)] px-4 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[rgb(var(--ink)/0.6)] transition-colors duration-500 hover:border-[rgb(var(--bronze))] hover:text-[rgb(var(--ink))]"
            >
              {t.label}
            </a>
          ))}
        </nav>

        <div id="concrete" className="scroll-mt-28">
          <div className="mb-10 max-w-3xl">
            <SectionHead
              eyebrow="Calculator 01"
              title="Concrete volume & material take-off"
              lead="Enter slab, footing or beam dimensions to estimate wet concrete volume, cement, sand, crush and benchmark reinforcement."
            />
          </div>
          <ConcreteCalculator />
        </div>
      </Section>

      <Section id="brickwork" className="scroll-mt-28">
        <div className="mb-10 max-w-3xl">
          <SectionHead
            eyebrow="Calculator 02"
            title="Brickwork quantity"
            lead="Wall dimensions to brick count, mortar cement and sand, and indicative material plus labour cost."
          />
        </div>
        <BrickworkCalculator />
      </Section>

      <Section id="area" className="scroll-mt-28">
        <div className="mb-10 max-w-3xl">
          <SectionHead
            eyebrow="Calculator 03"
            title="Covered area & plot conversion"
            lead="Convert marla and kanal to square feet, apply ground coverage and floor count, and derive total covered area."
          />
        </div>
        <CoveredAreaConverter />
      </Section>

      <Section id="timeline" className="scroll-mt-28">
        <div className="mb-10 max-w-3xl">
          <SectionHead
            eyebrow="Calculator 04"
            title="Project timeline"
            lead="An indicative programme from design to handover based on covered area, basement, specification band and whether design is included."
          />
        </div>
        <TimelineCalculator />
      </Section>

      <Section border={false}>
        <div className="border border-[rgb(var(--line)/0.14)] p-8 md:p-10">
          <p className="eyebrow mb-6">Material rates used in these calculators</p>
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Cement (50 kg bag)", "PKR 1,420"],
              ["Steel reinforcement (Grade 60, per tonne)", "PKR 285,000"],
              ["Sand (per cft, washed)", "PKR 1,450"],
              ["Crush / aggregate (per cft)", "PKR 2,100"],
              ["Brick, A-class (each)", "PKR 19"],
              ["Brick ballast (per cft)", "PKR 1,180"],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-[rgb(var(--line)/0.12)] pt-4">
                <dt className="eyebrow mb-1.5">{k}</dt>
                <dd className="font-mono text-[0.9rem]">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="pretty mt-8 max-w-3xl text-[0.78rem] leading-relaxed text-[rgb(var(--ink)/0.48)]">
            Rates are indicative benchmarks for estimating only and move with the market, region and order volume.
            Verify current rates before ordering. Labour is applied as an indicative proportion of material cost in the
            brickwork and concrete tools.
          </p>
        </div>
      </Section>

      <CtaBand
        title="Need a measured take-off?"
        lead="These tools plan. A bill of quantities commits. Send us drawings and we will measure them properly, with rate analysis on every line."
        primary={{ href: "/boq", label: "Request a BOQ" }}
        secondary={{ href: "/tools/estimator", label: "Cost estimator" }}
      />
    </>
  );
}

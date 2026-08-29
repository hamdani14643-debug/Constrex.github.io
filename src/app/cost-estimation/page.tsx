import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, FaqBlock, PageHero, Prose, Section } from "@/components/blocks";
import { SectionHead, Tag, TextLink } from "@/components/ui";
import { BreadcrumbSchema, FaqSchema, ServiceSchema } from "@/components/schema";
import { specBands, cityFactors } from "@/lib/content";
import { EstimateTeaser } from "@/components/estimator";
import { Reveal } from "@/components/motion";
import { formatPKR } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Construction Cost Estimation Services in Pakistan | CONSTREX",
  description:
    "Preliminary and detailed construction cost estimation in Pakistan: methodology, specification bands, city rate factors, escalation, contingency and how a budget becomes a contract price.",
  alternates: { canonical: "/cost-estimation" },
};

const faqs = [
  { q: "What is the difference between a preliminary estimate and a detailed estimate?", a: "A preliminary estimate guides a decision to proceed. It is built from area, typology and specification band, and carries a tolerance of roughly ±15–25%. A detailed estimate is built from a measured bill of quantities against developed drawings, with rate analysis, and becomes the basis of a contract price." },
  { q: "Why do rates differ between cities in Pakistan?", a: "Labour rates, material haulage distance from crushers and mills, local availability of skilled trades, and regional approval costs. A project in Islamabad and an identical project in a smaller city can differ by several percent on structure alone." },
  { q: "How do you handle escalation?", a: "Rates are fixed where the market allows, long-lead materials are procured early, and a stated contingency is carried. Where escalation is unavoidable it is evidenced with invoices, not asserted. Cost position is reported monthly." },
  { q: "How much contingency should I carry?", a: "5–8% on a well-documented new build, 10–15% on a renovation, more where design is unresolved. A contractor who tells you contingency is unnecessary is describing their estimating, not your risk." },
  { q: "What is not included in a construction cost estimate?", a: "Land, development authority fees and approval charges, utility connection charges, legal and financing costs, and FF&E unless expressly included." },
];

export default function CostEstimationPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Cost Estimation", path: "/cost-estimation" }]} />
      <ServiceSchema
        name="Construction Cost Estimation"
        description="Preliminary and detailed construction cost estimation, budget modelling, escalation management and cost verification in Pakistan."
        path="/cost-estimation"
      />
      <FaqSchema items={faqs} />

      <PageHero
        eyebrow="Cost & Contracts"
        title={"From budget\nto binding\nprice."}
        lead="How an indicative range becomes a contract sum — the method, the assumptions, the escalation strategy and the contingency you should genuinely carry."
        image="/media/commercial.jpg"
        meta={[
          { label: "Estimate types", value: "Preliminary · Detailed" },
          { label: "Tolerance", value: "±15–25% → ±3–5%" },
          { label: "Escalation", value: "Managed & evidenced" },
          { label: "Contingency", value: "5 – 15% by project type" },
        ]}
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Services", href: "/services" }, { name: "Cost Estimation" }]} />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="Method" title="Three passes, each more honest than the last." />
          <Prose
            paragraphs={[
              "**Pass one — budget opinion.** Free, and worth exactly what a free estimate is worth. Built from covered area, typology and a specification band, it tells you whether your ambition and your budget are in the same district. Tolerance ±25%.",
              "**Pass two — preliminary estimate.** Prepared once a concept design exists. Areas are taken by level, systems are identified, principal finishes are assumed and allowances are stated line by line. Tolerance ±10–15%. This is the point at which most clients decide to proceed or to reduce scope.",
              "**Pass three — detailed estimate and BOQ.** Prepared from developed drawings. Every item measured, every significant rate analysed, exclusions stated. Tolerance ±3–5%, and the basis of a contract sum. This is the only figure we will allow a client to rely on.",
              "Skipping straight to pass three is impossible — you cannot measure what has not been drawn. Trying to is why projects overrun.",
            ]}
          />
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <SectionHead eyebrow="Reference" title="Specification bands and city factors." />
          <div className="flex flex-col gap-10">
            <EstimateTeaser />
            <Reveal>
              <div>
                <p className="eyebrow mb-5">City rate factors (base = Islamabad)</p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(cityFactors).map(([city, factor]) => (
                    <Tag key={city}>
                      {city} · {(factor * 100).toFixed(0)}%
                    </Tag>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section>
        <div className="mb-14">
          <SectionHead eyebrow="Cost drivers" title="What actually moves the number." />
        </div>
        <div className="grid gap-x-14 gap-y-0 md:grid-cols-2">
          {[
            { t: "Basement", b: "Adds excavation, retention or shoring, tanking, dewatering and a raft designed for uplift. Frequently the single largest cost surprise on a project." },
            { t: "Structural form", b: "Cantilevers, transfers, long spans and double-height volumes all require structure that must be designed and priced early — never improvised on site." },
            { t: "Envelope and cladding", b: "Stone, terracotta and composite systems require engineered substructures, fixings and mock-up panels. A facade is an assembly, not a finish." },
            { t: "Services scope", b: "VRF against splits, full Building Management System, solar, standby generation, water treatment. Services can exceed the cost of the structure." },
            { t: "Finishes and FF&E", b: "The most elastic category and the one most often under-budgeted. We state provisional sums openly rather than burying an optimistic assumption." },
            { t: "External works", b: "Boundary wall, gate, driveway, landscape, pool and external lighting. Regularly excluded from quotations and then discovered mid-project." },
            { t: "Site conditions", b: "Access, working space, water table, soil bearing capacity and haulage distance all affect cost and should be assessed before pricing." },
            { t: "Programme", b: "A compressed programme costs more in overtime, overlapping trades and accelerated procurement. Time can be bought, but never for free." },
          ].map((x, i) => (
            <Reveal key={x.t} delay={(i % 2) * 0.04}>
              <div className="border-t border-[rgb(var(--line)/0.12)] py-7">
                <h3 className="text-[1.12rem]">{x.t}</h3>
                <p className="pretty mt-2 text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{x.b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="Worked example" title="A 5,000 sq ft premium turnkey villa." />
          <div>
            <dl className="flex flex-col divide-y divide-[rgb(var(--line)/0.1)] border-y border-[rgb(var(--line)/0.1)]">
              {[
                ["Covered area", "5,000 sq ft"],
                ["Specification band", "Premium"],
                ["Base rate", `PKR ${formatPKR(specBands[1].rate)}/sq ft`],
                ["Structure, services & finishes", `PKR ${formatPKR(specBands[1].rate * 5000)}`],
                ["Swimming pool & water treatment", "PKR 42,00,000"],
                ["Lift supply & installation", "PKR 48,00,000"],
                ["Smart home & cabling", "PKR 26,00,000"],
                ["Solar PV 20 kWp grid-tied", "PKR 64,00,000"],
                ["Design & documentation (6%)", "PKR 53,40,000"],
                ["Contingency (7%)", "PKR 62,30,000"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="text-[0.9rem] text-[rgb(var(--ink)/0.62)]">{k}</dt>
                  <dd className="font-mono text-[0.84rem] tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 flex items-baseline justify-between gap-6 border-t-2 border-[rgb(var(--bronze))] pt-5">
              <span className="text-[1.05rem]">Indicative total</span>
              <span className="font-mono text-[1.05rem] tabular-nums text-[rgb(var(--bronze))]">
                PKR {formatPKR(specBands[1].rate * 5000 + 4200000 + 4800000 + 2600000 + 6400000 + 5340000 + 6230000)}
              </span>
            </p>
            <p className="pretty mt-6 text-[0.78rem] leading-relaxed text-[rgb(var(--ink)/0.5)]">
              Illustrative arithmetic for demonstration, excluding land, authority fees, utility connections, boundary
              wall and landscape. Not a quotation. Model your own figures in the AI Cost Estimator.
            </p>
            <div className="mt-8">
              <TextLink href="/tools/estimator">Open the AI Cost Estimator</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <FaqBlock items={faqs} title="Cost questions" />
      <CtaBand
        title="Bring us a budget. We will test it."
        lead="Before you commit to a design fee, we will tell you whether your budget supports your ambition — and where the money will actually go."
        primary={{ href: "/tools/estimator", label: "Estimate my budget" }}
        secondary={{ href: "/boq", label: "Request a BOQ" }}
      />
    </>
  );
}

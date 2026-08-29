import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, FaqBlock, PageHero, Prose, Section } from "@/components/blocks";
import { SectionHead } from "@/components/ui";
import { BreadcrumbSchema, FaqSchema, ServiceSchema } from "@/components/schema";
import { BoqForm, FormPanel } from "@/components/forms";

export const metadata: Metadata = {
  title: "BOQ Preparation Services in Pakistan — Measured, Rate-Analysed | CONSTREX",
  description:
    "Professional bill of quantities preparation in Pakistan: measured quantities, rate analysis, abstract of cost, exclusions schedule and tender documentation — whether or not we build your project.",
  alternates: { canonical: "/boq" },
};

const faqs = [
  { q: "What is a bill of quantities?", a: "A measured list of every item of work required to construct the project, each with a description, unit, quantity and unit rate, totalled to a contract sum. It is the only document that allows two contractors' prices to be compared meaningfully." },
  { q: "Can I use your BOQ with another contractor?", a: "Yes. The BOQ is a professional deliverable prepared for you. Many clients use it to tender the works competitively, or to have another quotation independently verified." },
  { q: "What does a BOQ cost?", a: "Fee depends on covered area, complexity and documentation completeness. It is quoted before commencement. If CONSTREX is subsequently appointed for construction, the BOQ fee is credited against the contract sum." },
  { q: "Do you need drawings?", a: "For a detailed BOQ, yes — architectural and structural drawings at minimum. Without drawings we can prepare a preliminary estimate, which we will clearly label as preliminary." },
  { q: "What is rate analysis?", a: "The build-up of a unit rate from material quantity and wastage, labour productivity, plant, overhead and profit. Without it, a rate is an assertion; with it, a rate can be challenged and defended." },
  { q: "How long does preparation take?", a: "A typical residence takes two to four weeks depending on drawing completeness and the number of clarification rounds. Tender documentation takes longer." },
];

export default function BoqPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "BOQ Preparation", path: "/boq" }]} />
      <ServiceSchema
        name="BOQ Preparation"
        description="Measured, rate-analysed bills of quantities, preliminary and detailed estimates, tender documentation and cost verification in Pakistan."
        path="/boq"
      />
      <FaqSchema items={faqs} />

      <PageHero
        eyebrow="Cost & Contracts"
        title={"A price you\ncan audit,\nline by line."}
        lead="A bill of quantities with visible quantities and visible unit rates. Prepared by our quantity surveyors whether or not we build your project."
        image="/media/material-detail.jpg"
        meta={[
          { label: "Deliverable", value: "Detailed BOQ with rate analysis" },
          { label: "Turnaround", value: "2 – 4 weeks (typical residence)" },
          { label: "Fee treatment", value: "Credited if we construct" },
          { label: "Independence", value: "Usable with any contractor" },
        ]}
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Services", href: "/services" }, { name: "BOQ Preparation" }]} />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="The problem" title="Why every square-foot rate is a guess." />
          <Prose
            paragraphs={[
              "A square-foot rate is a single number describing thousands of decisions that have not yet been made: basement or none, imported or local sanitaryware, stone cladding or paint, VRF or splits, lift, solar, boundary wall, landscape. Two houses with identical covered area can differ in cost by more than the entire fee you are negotiating.",
              "A bill of quantities resolves that. Every item of work is measured from the drawing, described unambiguously, and priced from an analysis of what the material, labour and plant actually cost. Two things follow: the price becomes defensible, and any change during construction can be measured against a baseline rather than argued about.",
              "We prepare BOQs as a standalone professional service. A significant proportion of our cost clients never appoint us to build — they use the document to tender the works, to obtain financing, or to verify a quotation they have already received. That is a legitimate use of it.",
            ]}
          />
        </div>
      </Section>

      <Section>
        <div className="mb-14">
          <SectionHead eyebrow="What is included" title="Document structure." />
        </div>
        <div className="grid gap-x-14 gap-y-0 md:grid-cols-2">
          {[
            { t: "Preliminaries", b: "Site establishment, scaffolding, safety, survey, setting out, temporary services, insurance and testing — the costs that are invisible in a square-foot rate." },
            { t: "Measured works", b: "Earthwork, concrete, reinforcement, formwork, masonry, plaster, waterproofing, flooring, painting, joinery, MEP and external works, each measured from drawing." },
            { t: "Rate analysis", b: "Build-up of unit rates for all significant items: material quantity with wastage, labour productivity, plant, overhead and profit." },
            { t: "Provisional sums", b: "Items that cannot be priced until selection — sanitaryware, lighting, kitchens, lifts, automation — stated openly with a stated allowance." },
            { t: "Abstract of cost", b: "Trade-by-trade summary with percentage weighting, so you can see where the money sits and where savings are possible." },
            { t: "Exclusions schedule", b: "What the price does not include. As important as the inclusions, and routinely omitted from quotations." },
            { t: "Tender documentation", b: "Instructions to tenderers, form of tender, conditions of contract, drawing schedule and comparison spreadsheet for competitive bids." },
            { t: "Cost verification", b: "Independent review of a BOQ or quotation prepared by another party, issued as an itemised schedule of observations." },
          ].map((x, i) => (
            <div key={x.t} className="border-t border-[rgb(var(--line)/0.12)] py-7">
              <div className="mb-2 flex items-baseline gap-4">
                <span className="font-mono text-[0.62rem] tracking-[0.2em] text-[rgb(var(--bronze))]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[1.12rem]">{x.t}</h3>
              </div>
              <p className="pretty pl-0 text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.62)] md:pl-10">{x.b}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <FormPanel
          title="Request a BOQ"
          lead="Send the details below and we will confirm scope, fee and turnaround in writing before commencing. Drawings can be shared after initial contact."
        >
          <BoqForm />
        </FormPanel>
      </Section>

      <FaqBlock items={faqs} title="BOQ questions" />
      <CtaBand
        title="Have a quotation you do not trust?"
        lead="Send it to us with the drawings. We will verify it line by line and tell you what is missing, what is overpriced, and what is genuinely good value."
        primary={{ href: "/contact", label: "Request verification" }}
        secondary={{ href: "/cost-estimation", label: "How we estimate" }}
      />
    </>
  );
}

import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, FaqBlock, PageHero, Section } from "@/components/blocks";
import { SectionHead } from "@/components/ui";
import { BreadcrumbSchema, FaqSchema } from "@/components/schema";
import { Estimator, EstimateTeaser } from "@/components/estimator";

export const metadata: Metadata = {
  title: "AI Cost Estimator — Construction Cost Calculator Pakistan | CONSTREX",
  description:
    "Estimate construction cost in Pakistan in ninety seconds. Covered area, city, specification band and scope produce an indicative budget range with a full cost breakdown. Not a quotation.",
  alternates: { canonical: "/tools/estimator" },
};

const faqs = [
  { q: "Is this a quotation?", a: "No. It is an indicative planning range derived from published market rates and the assumptions you enter. A binding price requires developed drawings and a measured, rate-analysed bill of quantities." },
  { q: "How accurate is it?", a: "For planning purposes, expect the model to sit within roughly ±10–15% of a properly measured estimate for a typical residence, provided the specification band and scope are chosen honestly. Unusual geometry, difficult access, high water tables and luxury FF&E can move the figure substantially." },
  { q: "What is excluded?", a: "Land cost, development authority fees and approval charges, utility connection charges, boundary walls and gates unless stated, and any item you have not entered as an add-on." },
  { q: "Why does the rate change between cities?", a: "Labour rates, material haulage, crusher distance and local availability differ across Pakistan. The model applies a city factor to the base rate, which is set against Islamabad." },
  { q: "What if I want a firm price?", a: "Send us your drawings through the BOQ request page. We will measure them and issue a rate-analysed bill of quantities with a firm price, credited against the construction contract if we are appointed." },
];

export default function EstimatorPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "AI Cost Estimator", path: "/tools/estimator" }]} />
      <FaqSchema items={faqs} />
      <PageHero
        eyebrow="Intelligent tool"
        title={"Ninety seconds\nto a real\nbudget."}
        lead="A cost model built on published market ranges and stated assumptions — fast enough to plan with, honest enough to trust, and clearly labelled as indicative."
        image="/media/material-detail.jpg"
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Tools" }, { name: "Cost Estimator" }]} />
        <div className="mb-12 max-w-3xl">
          <SectionHead
            eyebrow="AI Cost Estimator"
            title="Model your project before you commit."
            lead="Adjust area, city, specification and scope and watch the budget recalculate live in your browser. The result is verified server-side and can be saved so an engineer can review it with you."
          />
        </div>
        <Estimator />
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <SectionHead
            eyebrow="Reference"
            title="The bands behind the model."
            lead="Four specification bands, each describing what the money actually buys."
          />
          <EstimateTeaser />
        </div>
      </Section>

      <FaqBlock items={faqs} title="Estimator questions" />
      <CtaBand
        title="Turn this range into a firm price."
        lead="Send us drawings and we will measure them. A rate-analysed bill of quantities is the only honest way to price a building."
        primary={{ href: "/boq", label: "Request a BOQ" }}
        secondary={{ href: "/cost-estimation", label: "How we estimate" }}
      />
    </>
  );
}

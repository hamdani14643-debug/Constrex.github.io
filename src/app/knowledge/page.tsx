import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead, Tag, TextLink } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { BreadcrumbSchema } from "@/components/schema";
import { knowledgeTopics, journal, generalFaqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Knowledge Centre — Guides, Standards & Technical Notes | CONSTREX",
  description:
    "Construction knowledge for Pakistan: preliminary versus detailed estimates, how to read a BOQ, soil investigation, covered area definitions, critical path, defects liability and cost benchmarks.",
  alternates: { canonical: "/knowledge" },
};

const glossary = [
  { t: "BOQ", d: "Bill of Quantities. A measured list of work items with description, unit, quantity and rate. The only reliable basis for comparing two contractors' prices." },
  { t: "Covered area", d: "The floor area enclosed within the building at each level, measured to the external face of walls. Contracts must state whether the rate applies to covered area, built-up area or carpet area." },
  { t: "DPC", d: "Damp-proof course. A barrier installed at plinth and lintel level to prevent rising damp. Cheap to install correctly, expensive to retrofit." },
  { t: "Rate analysis", d: "The build-up of a unit rate from material, labour, plant, overhead and profit. A rate without analysis cannot be challenged." },
  { t: "Hold point", d: "A mandatory stop in the works until a defined inspection has been completed and recorded." },
  { t: "Cube test", d: "Compressive strength test of concrete sampled from a pour, cured and crushed at a stated age. Evidence that the mix delivered the specified grade." },
  { t: "ITP", d: "Inspection and Test Plan. The schedule of inspections, hold points and responsible parties for a project." },
  { t: "Defects liability", d: "The period after handover during which the contractor rectifies defects arising from workmanship at their own cost." },
  { t: "Variation", d: "A change to the contracted scope, priced and approved in writing before the varied work proceeds." },
  { t: "GMP", d: "Guaranteed Maximum Price. A contract ceiling beyond which the contractor cannot charge, often with a shared-savings mechanism." },
];

const benchmarks = [
  { t: "Soil investigation", d: "Recommended on every plot above 1 kanal and mandatory where a basement is proposed. Determines bearing capacity and foundation type." },
  { t: "Concrete cover", d: "As specified by the structural engineer, typically 25–50 mm depending on exposure. The single most important durability variable in RCC." },
  { t: "Cube sampling", d: "Every pour, every mix design. Samples cured correctly and tested at the specified age." },
  { t: "Slab level tolerance", d: "Checked bay by bay with a level instrument before striking props. Deviation recorded and corrected at the next pour." },
  { t: "Contingency", d: "5–8% on well-documented new build; 10–15% on renovation. Absence of contingency indicates an estimating problem, not low risk." },
  { t: "Programme float", d: "Deliberate buffer on the critical path for weather, approvals and labour availability. A programme with zero float is a wish." },
];

export default function KnowledgePage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Knowledge Centre", path: "/knowledge" }]} />
      <PageHero
        eyebrow="Knowledge Centre"
        title={"Build with\nbetter\ninformation."}
        lead="The concepts, standards and vocabulary you need in order to hold a contractor to account. Written plainly, with no marketing."
        image="/media/material-detail.jpg"
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Knowledge Centre" }]} />
        <div className="grid gap-px bg-[rgb(var(--line)/0.12)] md:grid-cols-2 lg:grid-cols-3">
          {knowledgeTopics.map((k, i) => (
            <Reveal key={k.title} delay={(i % 3) * 0.05}>
              <Link
                href={k.href}
                className="group flex h-full flex-col gap-4 bg-[rgb(var(--bone))] p-8 transition-colors duration-500 hover:bg-[rgb(var(--paper))]"
              >
                <span className="font-mono text-[0.62rem] tracking-[0.22em] text-[rgb(var(--bronze))]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[1.25rem] transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
                  {k.title}
                </h3>
                <p className="pretty text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{k.body}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="Glossary" title="The vocabulary that matters." />
          <dl className="grid gap-x-14 gap-y-0 md:grid-cols-2">
            {glossary.map((g, i) => (
              <Reveal key={g.t} delay={(i % 2) * 0.04}>
                <div className="border-t border-[rgb(var(--line)/0.12)] py-6">
                  <dt className="text-[1.1rem]">{g.t}</dt>
                  <dd className="pretty mt-2 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{g.d}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="Standards" title="Benchmarks we hold ourselves to." />
          <div className="grid gap-x-14 gap-y-0 md:grid-cols-2">
            {benchmarks.map((b, i) => (
              <Reveal key={b.t} delay={(i % 2) * 0.04}>
                <div className="border-t border-[rgb(var(--line)/0.12)] py-6">
                  <h3 className="text-[1.1rem]">{b.t}</h3>
                  <p className="pretty mt-2 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{b.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead eyebrow="Technical briefings" title="Long-form reading." />
          <TextLink href="/blog">All articles</TextLink>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {journal.slice(0, 3).map((j, i) => (
            <Reveal key={j.slug} delay={i * 0.06}>
              <Link href={`/blog/${j.slug}`} className="group flex h-full flex-col gap-4">
                <Tag>{j.category}</Tag>
                <h3 className="text-[1.15rem] leading-snug transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
                  {j.title}
                </h3>
                <p className="pretty text-[0.88rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">{j.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section border={false}>
        <div className="border border-[rgb(var(--line)/0.14)] p-8 md:p-12">
          <p className="eyebrow mb-6">Frequently asked</p>
          <dl className="grid gap-8 md:grid-cols-2">
            {generalFaqs.map((f) => (
              <div key={f.q}>
                <dt className="text-[1.02rem]">{f.q}</dt>
                <dd className="pretty mt-2 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <CtaBand
        title="Ask the advisor, or ask an engineer."
        lead="The CONSTREX advisor answers from our published standards. For anything specific to your plot, speak to an engineer."
        primary={{ href: "/contact", label: "Speak to an engineer" }}
        secondary={{ href: "/tools/estimator", label: "Estimate my budget" }}
      />
    </>
  );
}

import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead, Tag, TextLink } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { BreadcrumbSchema } from "@/components/schema";
import { company } from "@/lib/site";
import { disciplines, sectors, processStages } from "@/lib/content";

export const metadata: Metadata = {
  title: "Company Profile & Capability Statement — CONSTREX (Pvt.) Ltd",
  description:
    "Downloadable-grade capability statement for CONSTREX (Pvt.) Ltd: legal record, disciplines, sectors, delivery method, quality assurance regime, commercial terms and contact details.",
  alternates: { canonical: "/about/profile" },
};

const qa = [
  { title: "Inspection & Test Plan", body: "A project-specific ITP is issued at mobilisation, listing every hold point, witness point and the party responsible for each." },
  { title: "Hold points", body: "Reinforcement before pour, waterproofing before covering, pressure testing before closure, and pre-handover joint inspection. Clients are invited to every one." },
  { title: "Material approval", body: "Nothing is ordered in bulk before a physical sample is approved and logged. Batch variation is controlled by mock-up panels on facades and floors." },
  { title: "Test certificates", body: "Steel mill certificates, cement test certificates, concrete cube results and waterproofing flood tests are filed and issued." },
  { title: "Non-conformance", body: "Defects are logged with a reference, a responsible party and a closure date. Open NCRs are reported in the weekly progress report until closed." },
  { title: "Pre-concealment record", body: "Photographic proof of every element that will be buried, issued to the client before it is covered." },
];

const commercial = [
  { title: "Contract form", body: "Written contract stating scope and exclusions, contract sum, programme, payment milestones, variation procedure, insurance, defects liability and dispute resolution." },
  { title: "Pricing route", body: "Lump sum from a measured BOQ; guaranteed maximum price with shared savings; or management fee with open-book procurement." },
  { title: "Payment mechanism", body: "Milestone-linked, verified against measured and photographed progress. We do not require large advances." },
  { title: "Variations", body: "Written change order stating cost and time impact, signed before the varied work proceeds. Nothing varied verbally." },
  { title: "Retention & defects", body: "A stated defects liability period with retention security released on certified completion." },
  { title: "Insurance", body: "Contractor's all-risk and third-party liability. Limits confirmed per contract — placeholder pending policy confirmation." },
];

const docs = [
  "SECP certificate of incorporation",
  " NTN and STR registration certificate",
  "Company profile and organogram",
  "List of key personnel with qualifications",
  "Plant, equipment and survey instrument schedule",
  "Safety policy and method statement templates",
  "Insurance certificates",
  "Bank reference letter",
  "Sample bill of quantities with rate analysis",
  "Sample weekly progress report",
  "Standard contract form",
  "Non-disclosure agreement",
];

export default function ProfilePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "About", path: "/about" },
          { name: "Company Profile", path: "/about/profile" },
        ]}
      />
      <PageHero
        eyebrow="Capability statement"
        title={"Company\nprofile."}
        lead="The document set we issue to developers, institutions, lenders and procurement teams. Complete, verifiable and free of inflated claims."
        image="/media/commercial.jpg"
        meta={[
          { label: "Legal name", value: company.legalName },
          { label: "Head office", value: company.addressFull },
          { label: "Telephone", value: company.phone },
          { label: "Email", value: company.email },
        ]}
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "About", href: "/about" }, { name: "Company Profile" }]} />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="01" title="Legal & commercial record." />
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {[
              ["Legal name", company.legalName],
              ["Trading name", company.brand],
              ["Registered office", `${company.address.line1}, ${company.address.line2}, ${company.address.city}, ${company.address.country}`],
              ["Incorporation", "Year to be confirmed — placeholder"],
              ["Registration number", "SECP number — placeholder"],
              ["Tax registration", "NTN / STR — placeholder"],
              ["Telephone", company.phone],
              ["Email", `${company.email} (placeholder)`],
              ["Office hours", company.hours],
              ["Coverage", "Islamabad, Rawalpindi, Lahore; other cities by arrangement"],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-[rgb(var(--line)/0.12)] pt-4">
                <dt className="eyebrow mb-2">{k}</dt>
                <dd className="pretty text-[0.95rem] leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="02" title="Scope of capability." />
          <div>
            <p className="eyebrow mb-5">Disciplines</p>
            <div className="flex flex-wrap gap-2">
              {disciplines.map((d) => (
                <Tag key={d.slug}>{d.title}</Tag>
              ))}
              <Tag>Renovation</Tag>
              <Tag>BOQ Preparation</Tag>
              <Tag>Cost Estimation</Tag>
            </div>
            <p className="eyebrow mb-5 mt-12">Sectors</p>
            <div className="flex flex-wrap gap-2">
              {sectors.map((s) => (
                <Tag key={s.slug}>{s.title}</Tag>
              ))}
            </div>
            <p className="eyebrow mb-5 mt-12">Sectors of specialist competence</p>
            <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
              {[
                "Basement construction on high water table",
                "Long-span steel industrial structures",
                "Facade engineering and cladding systems",
                "Waterproofing and envelope durability",
                "Grid-tied solar and energy reduction",
                "Smart home automation and structured cabling",
                "Bespoke joinery fabrication management",
                "Landscape and irrigation systems",
              ].map((x) => (
                <li key={x} className="flex items-baseline gap-3 border-b border-[rgb(var(--line)/0.1)] pb-3 text-[0.9rem] text-[rgb(var(--ink)/0.66)]">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[rgb(var(--bronze))]" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="03" title="Delivery method." />
          <div>
            <p className="pretty max-w-2xl text-[0.98rem] leading-relaxed text-[rgb(var(--ink)/0.66)]">
              Projects are delivered through a documented nine-stage sequence. Each stage has defined inputs, outputs
              and a gate that must be closed before the next begins. Clients are invited to every hold point.
            </p>
            <ol className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {processStages.map((s) => (
                <li key={s.n} className="border-t border-[rgb(var(--line)/0.12)] pt-4">
                  <p className="font-mono text-[0.62rem] tracking-[0.2em] text-[rgb(var(--bronze))]">{s.n}</p>
                  <p className="mt-1.5 text-[0.98rem]">{s.title}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10">
              <TextLink href="/process">Read the full process</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="04" title="Quality assurance regime." />
          <div className="grid gap-x-14 gap-y-0 md:grid-cols-2">
            {qa.map((q, i) => (
              <Reveal key={q.title} delay={i * 0.04}>
                <div className="border-t border-[rgb(var(--line)/0.12)] py-6">
                  <h3 className="text-[1.08rem]">{q.title}</h3>
                  <p className="pretty mt-2 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{q.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="05" title="Commercial terms." />
          <div className="grid gap-x-14 gap-y-0 md:grid-cols-2">
            {commercial.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.04}>
                <div className="border-t border-[rgb(var(--line)/0.12)] py-6">
                  <h3 className="text-[1.08rem]">{c.title}</h3>
                  <p className="pretty mt-2 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead
            eyebrow="06"
            title="Prequalification documents."
            lead="Available on request for procurement teams, developers and lenders."
          />
          <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
            {docs.map((doc) => (
              <li key={doc} className="flex items-baseline gap-3 border-b border-[rgb(var(--line)/0.1)] pb-3 text-[0.9rem] text-[rgb(var(--ink)/0.66)]">
                <span className="mt-2 h-1 w-1 shrink-0 bg-[rgb(var(--bronze))]" />
                {doc}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section border={false}>
        <div className="border border-[rgb(var(--line)/0.14)] p-8 md:p-12">
          <p className="eyebrow mb-5">Statement on claims</p>
          <p className="pretty max-w-4xl text-[0.98rem] leading-relaxed text-[rgb(var(--ink)/0.7)]">
            This capability statement deliberately omits unverifiable assertions. Until official documentation is
            confirmed, fields relating to incorporation, registration numbers, insurance limits, staff counts and
            delivered project values are marked as placeholders rather than invented. Project profiles on this website
            are illustrative capability studies prepared by our design studio. Procurement teams are invited to verify
            every claim independently, and we will assist in that verification.
          </p>
        </div>
      </Section>

      <CtaBand
        title="Require a formal prequalification pack?"
        lead={`Write to ${company.email} with your procurement requirements and we will issue the complete document set, including sample BOQs, method statements and a sample weekly progress report.`}
        primary={{ href: "/contact", label: "Request the pack" }}
        secondary={{ href: "/tender", label: "Tender portal" }}
      />
    </>
  );
}

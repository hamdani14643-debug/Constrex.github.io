import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, FaqBlock, PageHero, Prose, Section } from "@/components/blocks";
import { SectionHead, Tag } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { BreadcrumbSchema, FaqSchema } from "@/components/schema";
import { openTenders } from "@/lib/content";
import { FormPanel, TenderForm } from "@/components/forms";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tender Portal — Open Enquiries & Prequalification | CONSTREX Pakistan",
  description:
    "Open procurement enquiries from CONSTREX (Pvt.) Ltd: elevators, stone cladding, ready-mix concrete, joinery and specialist subcontract packages. Prequalification required before formal tender issue.",
  alternates: { canonical: "/tender" },
};

const faqs = [
  { q: "How do I participate in a CONSTREX tender?", a: "Submit an expression of interest through this portal against a published enquiry reference. If your category is one in which you are prequalified, or you complete prequalification, formal tender documents are issued to you." },
  { q: "Is an expression of interest a bid?", a: "No. It records that you intend to price. Formal bids are submitted against issued tender documents, on the prescribed form, by the stated closing date." },
  { q: "What documents are required for prequalification?", a: "Company registration, tax registration, relevant certifications (ISO, mill certificates, mix designs), a capability statement, two project references with values, safety documentation and insurance evidence." },
  { q: "Do you accept public sector and authority tenders?", a: "Yes. CONSTREX participates in open tenders issued by government departments, development authorities and institutions. Registration and prequalification documents are provided on request through our Company Profile page." },
  { q: "How are tenders evaluated?", a: "On compliance with the specification, technical capability, programme, references, safety record and commercial value. The lowest price alone does not win, and we will say so in the instructions to tenderers." },
];

export default function TenderPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Tender Portal", path: "/tender" }]} />
      <FaqSchema items={faqs} />
      <PageHero
        eyebrow="Tender Portal"
        title={"Open\nenquiries."}
        lead="Procurement opportunities currently open to prequalified vendors. Expressions of interest are submitted through this portal."
        image="/media/commercial.jpg"
        meta={[
          { label: "Open enquiries", value: `${openTenders.length} listed` },
          { label: "Submission", value: "Expression of interest" },
          { label: "Evaluation", value: "Technical then commercial" },
          { label: "Procurement contact", value: company.email },
        ]}
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Portals" }, { name: "Tender" }]} />

        <div className="mb-14 max-w-3xl">
          <SectionHead
            eyebrow="Current enquiries"
            title="What is open now."
            lead="Enquiries are published here as they are released. Closing arrangements are confirmed in the issued documents."
          />
        </div>

        <div className="flex flex-col">
          {openTenders.map((t, i) => (
            <Reveal key={t.ref} delay={i * 0.04}>
              <div className="grid gap-4 border-t border-[rgb(var(--line)/0.12)] py-8 md:grid-cols-[8rem_2.4fr_1fr] md:gap-8">
                <div>
                  <p className="font-mono text-[0.66rem] tracking-[0.16em] text-[rgb(var(--bronze))]">{t.ref}</p>
                  <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[rgb(var(--ink)/0.4)]">
                    {t.region}
                  </p>
                </div>
                <div>
                  <h3 className="text-[1.2rem] leading-snug">{t.title}</h3>
                  <p className="pretty mt-2 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">{t.note}</p>
                </div>
                <div className="flex flex-col items-start gap-3 md:items-end">
                  <Tag>{t.closes}</Tag>
                  <a
                    href="#submit"
                    className="link-underline font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[rgb(var(--bronze))]"
                  >
                    Express interest
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="Process" title="How our tenders run." />
          <Prose
            paragraphs={[
              "Tendering at CONSTREX follows a documented sequence: publication, prequalification, issue of documents, a clarification window, site visit where relevant, submission, technical evaluation, commercial evaluation, award and debrief for unsuccessful tenderers.",
              "Instructions to tenderers state the evaluation criteria and their weighting before you price. Where the specification requires evidence — mix designs, mill certificates, mock-up panels, workshop visits — that requirement is stated in the enquiry and enforced at evaluation.",
              "We debrief every unsuccessful tenderer who asks. The reason is simple: a supply chain that understands why it lost becomes a supply chain that wins next time, and we benefit from that as much as the vendor does.",
            ]}
          />
        </div>
      </Section>

      <Section id="submit" className="scroll-mt-28">
        <div className="mb-12 max-w-3xl">
          <SectionHead
            eyebrow="Submission"
            title="Express interest."
            lead="Select the enquiry reference and tell us what you would deliver, with indicative lead times and any qualifications."
          />
        </div>
        <FormPanel
          title="Tender portal submission"
          lead="Expressions of interest are screened by procurement. Formal tender documents follow for prequalified vendors."
        >
          <TenderForm tenders={openTenders.map((t) => ({ ref: t.ref, title: t.title }))} />
        </FormPanel>
      </Section>

      <FaqBlock items={faqs} title="Tender questions" />
      <CtaBand
        title="Procurement enquiry?"
        lead={`Vendors and subcontractors can write to ${company.email} or telephone the office during working hours.`}
        primary={{ href: "/contact", label: "Contact procurement" }}
        secondary={{ href: "/vendors", label: "Vendor registration" }}
      />
    </>
  );
}

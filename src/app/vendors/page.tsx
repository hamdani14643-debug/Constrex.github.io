import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, FaqBlock, PageHero, Prose, Section } from "@/components/blocks";
import { SectionHead } from "@/components/ui";
import { BreadcrumbSchema, FaqSchema } from "@/components/schema";
import { vendorCategories } from "@/lib/content";
import { FormPanel, VendorForm } from "@/components/forms";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Vendor Registration & Supply Chain Onboarding | CONSTREX Pakistan",
  description:
    "Register as a supplier or subcontractor with CONSTREX (Pvt.) Ltd. Categories include cement, steel, ready-mix, stone, MEP, joinery, glass, plant hire and specialist subcontractors.",
  alternates: { canonical: "/vendors" },
};

const faqs = [
  { q: "Is registration the same as approval?", a: "No. Registration records your interest and capability. Prequalification follows and requires documentary evidence depending on category — mill test certificates for steel, mix designs and test results for ready-mix, workshop capability for joinery, method statements for specialist subcontractors." },
  { q: "How are vendors assessed?", a: "On documented capability, evidenced quality, price competitiveness, delivery reliability, commercial terms and safety record. Assessment is scored and reviewed periodically." },
  { q: "When are payments made?", a: "Against delivered and verified quantities, on agreed payment terms stated in the purchase order or subcontract. Retention is applied where relevant." },
  { q: "Do you require insurance?", a: "For subcontracted works on site, yes — appropriate liability cover with limits proportionate to the scope, evidenced before mobilisation." },
  { q: "How do I get invited to tender?", a: "Register, complete prequalification for your category, and monitor the Tender Portal. Enquiries are issued to prequalified vendors in the relevant category." },
];

export default function VendorsPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Vendors", path: "/vendors" }]} />
      <FaqSchema items={faqs} />
      <PageHero
        eyebrow="Vendor Portal"
        title={"Supply\nchain, held\nto standard."}
        lead="We work with suppliers and subcontractors who can evidence what they claim. Registration is open; prequalification is earned."
        image="/media/industrial.jpg"
        meta={[
          { label: "Categories", value: `${vendorCategories.length} listed` },
          { label: "Assessment", value: "Scored & reviewed" },
          { label: "Payment", value: "Against verified quantity" },
          { label: "Contact", value: company.email },
        ]}
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Portals" }, { name: "Vendors" }]} />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="Our approach" title="What we expect from a supplier." />
          <Prose
            paragraphs={[
              "A construction company is only as good as its supply chain. Every material that arrives on a CONSTREX site and every subcontracted trade is ultimately our responsibility to the client, so we choose partners carefully and hold them to the same standards we hold ourselves.",
              "We expect documentation: mill certificates, batch numbers, test results, mix designs, method statements and warranty terms. We expect consistency between the sample approved and the batch delivered. We expect delivery dates that are commitments rather than aspirations.",
              "In return we pay against verified quantities on stated terms, we do not renegotiate after the event, and we build long relationships with suppliers who perform. Vendors who work with us repeatedly are invited into early procurement on long-lead items, which is where the commercial advantage sits.",
            ]}
          />
        </div>
      </Section>

      <Section>
        <div className="mb-14">
          <SectionHead eyebrow="Categories" title="What we procure." />
        </div>
        <div className="flex flex-wrap gap-2">
          {vendorCategories.map((c) => (
            <span
              key={c}
              className="border border-[rgb(var(--line)/0.16)] px-4 py-2.5 text-[0.82rem] text-[rgb(var(--ink)/0.66)]"
            >
              {c}
            </span>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mb-12 max-w-3xl">
          <SectionHead
            eyebrow="Registration"
            title="Register your interest."
            lead="Registration takes a few minutes. Prequalification documents are requested after initial screening."
          />
        </div>
        <FormPanel
          title="Vendor registration"
          lead="All fields are used only for supply chain assessment. We do not share vendor information with third parties."
        >
          <VendorForm categories={vendorCategories} />
        </FormPanel>
      </Section>

      <FaqBlock items={faqs} title="Vendor questions" />
      <CtaBand
        title="Already prequalified?"
        lead="Monitor the Tender Portal for open enquiries, or contact procurement directly with your reference."
        primary={{ href: "/tender", label: "Tender portal" }}
        secondary={{ href: "/contact", label: "Contact procurement" }}
      />
    </>
  );
}

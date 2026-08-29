import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead } from "@/components/ui";
import { BreadcrumbSchema } from "@/components/schema";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Engagement | CONSTREX (Pvt.) Ltd",
  description:
    "The terms on which CONSTREX (Pvt.) Ltd provides construction, engineering, design and cost services: scope, pricing, variations, payment, quality, insurance, defects liability and dispute resolution.",
  alternates: { canonical: "/terms" },
};

const sections = [
  {
    h: "1. Scope of this document",
    b: [
      "These terms describe how CONSTREX (Pvt.) Ltd engages with clients. They are indicative of our standard position and are not themselves a contract. Every engagement is governed by a signed agreement specific to the project, which prevails over anything on this website.",
    ],
  },
  {
    h: "2. Services",
    b: [
      "We provide architecture, structural and MEP engineering, gray structure construction, turnkey construction, interior and exterior design, landscape design, smart home integration, furnishing, renovation, construction consultancy, project management, BOQ preparation and cost estimation.",
      "The scope included in any engagement is stated in the contract. Where a discipline is excluded, it is listed in the exclusions schedule. Anything not expressly included is excluded.",
    ],
  },
  {
    h: "3. Pricing",
    b: [
      "Indicative figures published on this website — including those produced by the AI Cost Estimator and the construction calculators — are planning tools and are expressly not offers or quotations.",
      "A binding price is issued only as a lump sum or guaranteed maximum price derived from a measured bill of quantities prepared against developed drawings, and only in writing.",
      "Where a client supplies drawings prepared by others, we will review them for constructability and coordination before pricing. We do not build from drawings we have not reviewed.",
    ],
  },
  {
    h: "4. Variations",
    b: [
      "Any change to the contracted scope is instructed through a written change order stating the cost and time impact, signed by both parties before the varied work proceeds.",
      "Verbal instructions are confirmed in writing on the day they are given. Work instructed verbally and not confirmed in writing is not a variation.",
    ],
  },
  {
    h: "5. Payment",
    b: [
      "Payments are milestone-linked and certified against measured, photographed progress. We do not require substantial advances.",
      "Where a client fails to make a certified payment, we may suspend the works after written notice. Extension of time consequences are assessed and recorded.",
    ],
  },
  {
    h: "6. Client obligations",
    b: [
      "Timely provision of a accessible site, proof of ownership or authority to build, approved drawings where the client appoints the designer, timely decisions on material samples, and timely payment.",
      "Delays in approvals or decisions are recorded and their effect on programme and cost is reported in the weekly progress report.",
    ],
  },
  {
    h: "7. Quality and inspection",
    b: [
      "Work is executed against an issued Inspection and Test Plan with defined hold points. Clients and their representatives are invited to attend every hold point.",
      "Elements that will be concealed are photographed and logged before covering. Test results and inspection records are issued to the client.",
    ],
  },
  {
    h: "8. Defects liability",
    b: [
      "A defects liability period is stated in the contract. Defects arising from our workmanship are rectified at our cost during that period, following a scheduled inspection.",
      "The engineer of record carries professional responsibility for structural design. Materials carry the manufacturer's warranty, which we pass through to the client.",
    ],
  },
  {
    h: "9. Insurance and safety",
    b: [
      "Contractor's all-risk and third-party liability cover are maintained. Limits applicable to a specific contract are confirmed at appointment — current policy values are pending confirmation.",
      "Site safety standards apply to every person on site without exception, including our own staff, subcontractors, suppliers and visitors.",
    ],
  },
  {
    h: "10. Illustrative content",
    b: [
      "Project profiles presented on this website are illustrative capability studies prepared by our design studio. They are not presented as delivered, client-named projects.",
      "Contact details and certain company information marked as placeholders are pending official confirmation and will be corrected on receipt of documentation.",
    ],
  },
  {
    h: "11. Intellectual property",
    b: [
      "Drawings, BOQs, specifications and reports prepared by us remain our intellectual property until paid for in full, after which a licence is granted for use on that project. They may not be reused on other projects without written consent.",
      "Website content, including text, layout and imagery, may not be reproduced without permission.",
    ],
  },
  {
    h: "12. Governing law and disputes",
    b: [
      "Engagements are governed by the laws of Pakistan. Disputes are resolved first by good-faith negotiation between named senior representatives, then by mediation, and finally by arbitration or the courts of competent jurisdiction in Pakistan as stated in the contract.",
      `Questions about these terms: ${company.email}. Telephone ${company.phone}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Terms of Engagement", path: "/terms" }]} />
      <PageHero
        eyebrow="Legal"
        title={"Terms of\nengagement."}
        lead="How we contract, and what you can hold us to. Written to be read, not to be agreed to blindly."
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Terms of Engagement" }]} />
        <SectionHead eyebrow="Standard position" title="Twelve clauses, in plain language." />

        <div className="mt-14 max-w-3xl">
          {sections.map((s) => (
            <div key={s.h} className="border-t border-[rgb(var(--line)/0.12)] py-8">
              <h2 className="text-[1.3rem]">{s.h}</h2>
              {s.b.map((p, i) => (
                <p key={i} className="pretty mt-4 text-[0.98rem] leading-[1.75] text-[rgb(var(--ink)/0.68)]">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-10 max-w-3xl border border-[rgb(var(--line)/0.14)] p-8">
          <p className="eyebrow mb-4">Important</p>
          <p className="pretty text-[0.95rem] leading-relaxed text-[rgb(var(--ink)/0.7)]">
            Nothing on this website constitutes an offer, a quotation, a warranty or professional advice for a specific
            project. Figures are indicative and clearly labelled as such. Always obtain a written, measured proposal
            before committing capital.
          </p>
        </div>
      </Section>

      <CtaBand
        title="Read the contract before you sign any contract."
        lead="Ask us for our standard form, a sample BOQ and a sample weekly progress report. Any contractor who resists that request has answered your question."
        primary={{ href: "/contact", label: "Request documents" }}
        secondary={{ href: "/privacy", label: "Privacy policy" }}
      />
    </>
  );
}

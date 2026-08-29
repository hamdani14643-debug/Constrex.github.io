import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, FaqBlock, ImageBand, NumberedList, PageHero, Prose, PullQuote, Section } from "@/components/blocks";
import { SectionHead } from "@/components/ui";
import { BreadcrumbSchema, FaqSchema } from "@/components/schema";
import { processStages, generalFaqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Construction Process — Nine Documented Stages | CONSTREX Pakistan",
  description:
    "The CONSTREX construction process: nine documented stages from enquiry and feasibility to handover and defects liability, with hold points, inspection and test plans and weekly written reporting.",
  alternates: { canonical: "/process" },
};

const faqs = [
  ...generalFaqs.filter((f) => /payment|escalation|contract terms|start/i.test(f.q)),
  {
    q: "What is a hold point?",
    a: "A stage at which work must stop until a defined inspection has been completed and recorded. Typical hold points: reinforcement before pour, waterproofing before covering, pressure testing before closure, and joint inspection before handover. You are invited to attend every one.",
  },
  {
    q: "How much involvement is required from me?",
    a: "Decisions at design stage, material sample approvals during procurement, and attendance at hold points. Roughly two to three hours a fortnight during construction. If you would prefer less, a turnkey contract with digital approvals reduces it further.",
  },
  {
    q: "What if I want to change something mid-build?",
    a: "You can. Changes are issued as a written change order stating the cost and time impact, signed before the varied work proceeds. Nothing is varied verbally, in either direction.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Construction Process", path: "/process" }]} />
      <FaqSchema items={faqs} />
      <PageHero
        eyebrow="Method"
        title={"Nine stages.\nEvery one\ndocumented."}
        lead="A construction project does not fail at the end. It fails quietly at a stage gate that was skipped. Our process exists so that no gate can be skipped."
        image="/media/gray-structure.jpg"
        meta={[
          { label: "Stages", value: "9, each gated" },
          { label: "Reporting", value: "Weekly written, monthly cost" },
          { label: "Hold points", value: "Client-invited" },
          { label: "Aftercare", value: "12-month defects liability" },
        ]}
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Construction Process" }]} />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="Principle" title="Why a process matters more than a promise." />
          <Prose
            paragraphs={[
              "Anyone can promise a completion date. A process is what makes the date credible, because it identifies the dependencies that actually control it — approvals, long-lead procurement, structural cycles, services coordination and finishing trades.",
              "Each of the nine stages below has defined inputs, defined outputs and a gate. A gate cannot be closed on assertion; it closes on a record — a drawing, a test result, a photograph, a signed inspection.",
              "The practical benefit to you is simple: at any point in the project you can ask which gate you are at, what evidence closed the last one, and what is required to close the next. That question should always have an answer.",
            ]}
          />
        </div>
      </Section>

      <ImageBand image="/media/hero-facade.jpg" caption="Stage 03 — Design and approvals" height="h-[60svh]" />

      <Section>
        <div className="mb-14">
          <SectionHead eyebrow="The sequence" title="From enquiry to aftercare." />
        </div>
        <NumberedList items={processStages} />
      </Section>

      <PullQuote attribution="CONSTREX — method statement">
        A gate closes on a record. Never on an assurance.
      </PullQuote>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="Reporting" title="What you receive, and when." />
          <div className="grid gap-x-14 gap-y-0 md:grid-cols-2">
            {[
              { t: "Weekly progress report", b: "Progress against programme, photographs of the week, materials received, labour strength, open non-conformances, and decisions required from you." },
              { t: "Monthly cost report", b: "Value certified to date, expenditure against budget, variations approved, forecast outturn cost and cash-flow projection." },
              { t: "Milestone quality record", b: "Pre-concealment photographs, cube test results, level and plumb surveys, and inspection sign-offs at each hold point." },
              { t: "Live dashboard", b: "Current stage, percentage complete, open snags, next decisions and documents — available any time in the Client Portal." },
              { t: "Change order log", b: "Every variation with description, cost and time impact, approval date and status. Nothing is varied informally." },
              { t: "Handover pack", b: "As-built drawings, O&M manuals, warranties, test certificates, keys, and a furnished inventory where applicable." },
            ].map((x, i) => (
              <div key={x.t} className="border-t border-[rgb(var(--line)/0.12)] py-7" style={{ transitionDelay: `${i * 40}ms` }}>
                <h3 className="text-[1.1rem]">{x.t}</h3>
                <p className="pretty mt-2 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{x.b}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="Safety" title="Site standards." />
          <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
            {[
              "Site induction for every person entering, without exception",
              "PPE issued and enforced: helmet, boots, hi-visibility, gloves",
              "Edge protection, scaffolding inspection and tagging",
              "Excavation support and safe access design",
              "Temporary electrical distribution with RCD protection",
              "Fire extinguishers, first aid and trained first aider on site",
              "Lifting operations planned and supervised",
              "Incident and near-miss reporting with corrective action",
              "Housekeeping standard enforced daily",
              "Public protection and hoarding where adjacent to occupied areas",
            ].map((x) => (
              <li key={x} className="flex items-baseline gap-3 border-b border-[rgb(var(--line)/0.1)] pb-3 text-[0.9rem] text-[rgb(var(--ink)/0.66)]">
                <span className="mt-2 h-1 w-1 shrink-0 bg-[rgb(var(--bronze))]" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FaqBlock items={faqs} title="Process questions" />
      <CtaBand
        title="Ask us to walk you through it."
        lead="We will sit with you, your drawings and your budget, and map your project against these nine stages before you commit to anything."
      />
    </>
  );
}

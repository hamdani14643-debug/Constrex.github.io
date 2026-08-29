import type { Metadata } from "next";
import { CtaBand, ImageBand, PageHero, Prose, PullQuote, Section, Stats } from "@/components/blocks";
import { SectionHead, TextLink } from "@/components/ui";
import { Reveal, TextReveal } from "@/components/motion";
import { BreadcrumbSchema } from "@/components/schema";
import { company } from "@/lib/site";
import { leadershipStructure } from "@/lib/content";

export const metadata: Metadata = {
  title: "About CONSTREX — Luxury Construction House in Islamabad, Pakistan",
  description:
    "CONSTREX (Pvt.) Ltd is a design-led construction house based in Gulberg Greens, Islamabad, delivering architecture, engineering, gray structure and turnkey construction across Pakistan.",
  alternates: { canonical: "/about" },
};

const beliefs = [
  { title: "Drawings before commitments", body: "A building that is fully resolved on paper costs less than one that is improvised on site. We do not start until the set is coherent." },
  { title: "The invisible matters most", body: "Foundations, reinforcement, cover, waterproofing and services routing decide whether a building lasts thirty years or a hundred." },
  { title: "Price is a document", body: "A number without a bill of quantities is a guess. We publish quantities and unit rates so that our price can be challenged line by line." },
  { title: "Report or it did not happen", body: "Weekly written reporting with photographs. Progress that cannot be evidenced is not progress." },
  { title: "Restraint ages better than fashion", body: "We invest in proportion, light and material honesty rather than trend finishes that date in five years." },
  { title: "Say no early", body: "If a plot, a budget or a programme will not support the ambition, we say so before signature. That is worth more than a contract." },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "About", path: "/about" }]} />
      <PageHero
        eyebrow="The firm"
        title={"A construction\nhouse built on\ndocumentation."}
        lead={company.proposition}
        image="/media/engineers.jpg"
        meta={[
          { label: "Head office", value: `${company.address.city}, ${company.address.country}` },
          { label: "Established", value: `${company.established} (placeholder — to be confirmed)` },
          { label: "Registration", value: "SECP registered company" },
          { label: "Disciplines", value: "22 in-house" },
        ]}
      />

      <Section border={false} className="pt-4">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <div className="flex flex-col gap-6">
            <p className="eyebrow">Our position</p>
            <TextReveal as="h2" text={"Why CONSTREX\nexists."} className="display text-[clamp(1.9rem,4vw,3rem)]" />
            <TextLink href="/about/profile">Capability statement</TextLink>
          </div>
          <Prose
            paragraphs={[
              "Pakistani construction is not short of talent. It is short of accountability. Excellent architects, skilled masons and capable engineers all exist here — but they are rarely held together by one document set, one programme and one party who cannot blame anybody else.",
              "CONSTREX was organised to solve that specific problem. We hold design, engineering, procurement, construction and finishing under one contract so that the person who drew the cantilever is answerable for the shuttering that builds it, and the person who priced the job is answerable for the quantity survey that underpinned it.",
              "The result is not a cheaper building. It is a building that finishes the way it was rendered, at roughly the price it was quoted, in roughly the time it was programmed — and that can be audited at any point by the person paying for it.",
              "We are deliberately selective about the work we take. A project we cannot resource properly, supervise properly or report on properly is a project we will decline. That is not a loss to us; it is the reason the rest of our clients trust us.",
            ]}
          />
        </div>
      </Section>

      <ImageBand image="/media/hero-facade.jpg" caption="Resolved before a single brick is laid" />

      <Section>
        <div className="mb-16 max-w-3xl">
          <SectionHead eyebrow="What we believe" title="Six positions we hold, publicly." />
        </div>
        <div className="grid gap-x-14 md:grid-cols-2 lg:grid-cols-3">
          {beliefs.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.05}>
              <div className="border-t border-[rgb(var(--line)/0.12)] py-8">
                <h3 className="text-[1.25rem]">{b.title}</h3>
                <p className="pretty mt-3 text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <PullQuote attribution="CONSTREX — founding position">
        Accountability is not a promise. It is a document, a photograph and a signature.
      </PullQuote>

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <div className="flex flex-col gap-6">
            <p className="eyebrow">Governance</p>
            <SectionHead title="How the firm is structured." />
            <p className="pretty text-[0.95rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">
              Seven accountable roles, each independent where independence matters. Quality and compliance reports
              outside the delivery line, so that a programme pressure can never suppress a defect.
            </p>
            <TextLink href="/about/team">Leadership & team</TextLink>
          </div>
          <ol className="flex flex-col">
            {leadershipStructure.map((l, i) => (
              <Reveal key={l.role} delay={i * 0.04}>
                <li className="grid gap-2 border-t border-[rgb(var(--line)/0.12)] py-6 md:grid-cols-[1fr_1.6fr] md:gap-8">
                  <div>
                    <p className="text-[1.08rem]">{l.role}</p>
                    <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[rgb(var(--ink)/0.4)]">
                      {l.report}
                    </p>
                  </div>
                  <p className="pretty text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{l.remit}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Operating facts" title="How we work, in numbers." />
        <div className="mt-14">
          <Stats
            items={[
              { value: 22, label: "Disciplines in-house", note: "Design, structure, MEP, interiors, landscape, cost." },
              { value: 9, label: "Documented stages", note: "Enquiry to defects liability, with hold points." },
              { value: 4, label: "Sectors served", note: "Residential, commercial, industrial, infrastructure." },
              { value: 1, suffix: " party", label: "Accountable", note: "One contract. One number to call." },
            ]}
          />
        </div>
      </Section>

      <Section border={false}>
        <div className="border border-[rgb(var(--line)/0.14)] p-8 md:p-12">
          <p className="eyebrow mb-6">Verified company record</p>
          <dl className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { k: "Legal name", v: company.legalName },
              { k: "Telephone", v: company.phone },
              { k: "Email", v: `${company.email} (placeholder)` },
              { k: "Registered office", v: company.addressFull },
              { k: "Office hours", v: company.hours },
              { k: "Incorporation", v: "Year to be confirmed — placeholder" },
              { k: "Registration number", v: "SECP number — placeholder" },
              { k: "Insurance", v: "CAR & third-party liability — limits on request (placeholder)" },
            ].map((row) => (
              <div key={row.k} className="flex flex-col gap-2">
                <dt className="eyebrow">{row.k}</dt>
                <dd className="pretty text-[0.95rem] leading-relaxed">{row.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-3xl text-[0.78rem] leading-relaxed text-[rgb(var(--ink)/0.45)]">
            We publish only information that can be verified. Fields marked as placeholders are pending confirmation and
            will be updated on receipt of official documentation. We do not publish invented statistics, client lists,
            awards or project histories.
          </p>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}

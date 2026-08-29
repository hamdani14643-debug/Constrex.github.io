import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead, Tag, TextLink } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { BreadcrumbSchema } from "@/components/schema";
import { openRoles } from "@/lib/content";
import { CareerForm, FormPanel } from "@/components/forms";

export const metadata: Metadata = {
  title: "Careers — Construction Jobs in Islamabad & Lahore | CONSTREX",
  description:
    "Join CONSTREX: project managers, site and structural engineers, architects, MEP engineers, quantity surveyors, interior designers, finishing supervisors and a two-year graduate engineer programme.",
  alternates: { canonical: "/careers" },
};

const benefits = [
  { t: "Drawings, always current", b: "You will never be asked to build from memory. Revision control is enforced across design and site." },
  { t: "Authority to stop work", b: "Any engineer, at any grade, may stop a pour or a closure if a hold point has not been cleared. That authority is written into our method." },
  { t: "Fortnightly technical sessions", b: "Detailing, standards, materials and failure modes — taught internally by the people who have seen the consequences." },
  { t: "Mentoring and rotation", b: "Graduates rotate through structure, MEP, cost and site delivery over twenty-four months with a named mentor." },
  { t: "Proper equipment", b: "Survey instruments, PPE, testing apparatus and software. We do not expect professional work without professional tools." },
  { t: "Written record culture", b: "Instructions, variations and decisions are documented. You will not be held responsible for something nobody wrote down." },
];

export default function CareersPage() {
  const roles = openRoles.map((r) => r.title);
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Careers", path: "/careers" }]} />
      <PageHero
        eyebrow="Careers"
        title={"Build work\nyou would\nsign."}
        lead="We hire engineers who want to work from drawings, record what they do, and be judged on the quality of what gets buried."
        image="/media/engineers.jpg"
        meta={[
          { label: "Open roles", value: `${openRoles.length} listed` },
          { label: "Locations", value: "Islamabad · Lahore" },
          { label: "Graduate programme", value: "24 months, mentored" },
          { label: "Departments", value: "Design · Engineering · Delivery · Cost" },
        ]}
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Careers" }]} />
        <div className="mb-14 max-w-3xl">
          <SectionHead
            eyebrow="Open roles"
            title="What we are hiring for."
            lead="If your discipline is not listed, write to us anyway. We keep strong applications on file and contact them first when a role opens."
          />
        </div>
        <div className="flex flex-col">
          {openRoles.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.03}>
              <div className="grid gap-4 border-t border-[rgb(var(--line)/0.12)] py-8 md:grid-cols-[2fr_1fr_1fr_1fr] md:gap-8">
                <div>
                  <h3 className="text-[1.25rem]">{r.title}</h3>
                  <p className="pretty mt-2 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">{r.remit}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="eyebrow">Department</p>
                  <p className="text-[0.88rem]">{r.dept}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="eyebrow">Location & type</p>
                  <p className="text-[0.88rem]">{r.location}</p>
                  <p className="text-[0.78rem] text-[rgb(var(--ink)/0.5)]">{r.type}</p>
                </div>
                <div className="flex flex-col gap-3">
                  <Tag>{r.exp}</Tag>
                  <a
                    href="#apply"
                    className="link-underline w-fit font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[rgb(var(--bronze))]"
                  >
                    Apply
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="Working here" title="What you can expect." />
          <div className="grid gap-x-14 gap-y-0 md:grid-cols-2">
            {benefits.map((b, i) => (
              <Reveal key={b.t} delay={(i % 2) * 0.04}>
                <div className="border-t border-[rgb(var(--line)/0.12)] py-7">
                  <h3 className="text-[1.1rem]">{b.t}</h3>
                  <p className="pretty mt-2 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{b.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section id="apply" className="scroll-mt-28">
        <div className="mb-12 max-w-3xl">
          <SectionHead
            eyebrow="Application"
            title="Apply."
            lead="No cover letter theatre. Tell us about a project you delivered, a problem you solved on site, and the standard you hold yourself to."
          />
        </div>
        <FormPanel
          title="Careers portal"
          lead="Applications receive a written reference number on submission. Shortlisted candidates are contacted within ten working days."
        >
          <CareerForm roles={roles} />
        </FormPanel>
        <div className="mt-10">
          <TextLink href="/about/team">Read about our structure</TextLink>
        </div>
      </Section>

      <CtaBand
        title="Not the right time? Stay in touch."
        lead="Register for the monthly technical briefing and we will write to you when a relevant role opens."
        primary={{ href: "/contact", label: "Contact us" }}
        secondary={{ href: "/knowledge", label: "Knowledge Centre" }}
      />
    </>
  );
}

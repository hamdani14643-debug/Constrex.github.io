import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs, CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead, TextLink } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { BreadcrumbSchema } from "@/components/schema";
import { leadershipStructure } from "@/lib/content";

export const metadata: Metadata = {
  title: "Leadership & Team — CONSTREX (Pvt.) Ltd",
  description:
    "The accountable structure behind every CONSTREX project: design direction, engineering, construction delivery, cost and contracts, quality and compliance, and client relations.",
  alternates: { canonical: "/about/team" },
};

const culture = [
  { title: "Drawing discipline", body: "Every engineer carries the current revision on site. We do not build from memory or from a sketch on shuttering ply." },
  { title: "Written communication", body: "Instructions, variations and decisions are recorded. Verbal agreements are confirmed in writing the same day." },
  { title: "Right to stop work", body: "Any team member, regardless of seniority, may stop a pour or a closure if a hold point has not been cleared. That authority is explicit." },
  { title: "Continuous technical training", body: "Fortnightly internal sessions on detailing, standards, materials and failure modes — because most site errors are knowledge gaps, not negligence." },
  { title: "Mentoring", body: "Graduate engineers are assigned a mentor and rotate through structure, MEP, cost and site delivery over twenty-four months." },
  { title: "No blame, full record", body: "When something goes wrong we record it, analyse it and correct the system. Concealing a defect is a dismissible offence." },
];

export default function TeamPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "About", path: "/about" },
          { name: "Leadership & Team", path: "/about/team" },
        ]}
      />
      <PageHero
        eyebrow="People"
        title={"Seven roles.\nNo hiding\nplaces."}
        lead="We publish our structure rather than a gallery of portraits, because accountability is a role and a signature — not a photograph."
        image="/media/engineers.jpg"
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "About", href: "/about" }, { name: "Leadership & Team" }]} />
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <SectionHead
              eyebrow="Accountability map"
              title="Who is answerable for what."
              lead="Every project has one named holder of each role. You are told who they are at mobilisation, and you have their direct line."
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/media/engineers.jpg"
              alt="CONSTREX engineers reviewing structural drawings on site"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-px bg-[rgb(var(--line)/0.12)] md:grid-cols-2 lg:grid-cols-3">
          {leadershipStructure.map((l, i) => (
            <Reveal key={l.role} delay={i * 0.05}>
              <div className="flex h-full flex-col gap-4 bg-[rgb(var(--bone))] p-8">
                <span className="font-mono text-[0.62rem] tracking-[0.24em] text-[rgb(var(--bronze))]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[1.3rem]">{l.role}</h3>
                <p className="pretty text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.64)]">{l.remit}</p>
                <p className="mt-auto font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[rgb(var(--ink)/0.4)]">
                  {l.report}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <div className="flex flex-col gap-6">
            <p className="eyebrow">Working culture</p>
            <SectionHead title="How our engineers behave." />
            <TextLink href="/careers">Join the team</TextLink>
          </div>
          <div className="grid gap-x-14 gap-y-0 md:grid-cols-2">
            {culture.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.04}>
                <div className="border-t border-[rgb(var(--line)/0.12)] py-7">
                  <h3 className="text-[1.1rem]">{c.title}</h3>
                  <p className="pretty mt-2 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section border={false}>
        <div className="border border-[rgb(var(--line)/0.14)] p-8 md:p-12">
          <p className="eyebrow mb-5">A note on naming</p>
          <p className="pretty max-w-4xl text-[0.95rem] leading-relaxed text-[rgb(var(--ink)/0.68)]">
            Named individual biographies, qualifications and photographs are published only with the written consent of
            the individuals concerned and are pending confirmation. In the interim we publish the accountable structure
            of the firm, which is what a client actually needs in order to know who is responsible for their building.
          </p>
        </div>
      </Section>

      <CtaBand
        title="Build your career with a firm that documents."
        lead="We hire engineers who want to work from drawings, record what they do, and be judged on the quality of what gets buried."
        primary={{ href: "/careers", label: "See open roles" }}
        secondary={{ href: "/contact", label: "Contact us" }}
      />
    </>
  );
}

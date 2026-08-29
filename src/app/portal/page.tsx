import type { Metadata } from "next";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { projectRecords } from "@/db/schema";
import { Breadcrumbs, CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead } from "@/components/ui";
import { BreadcrumbSchema } from "@/components/schema";
import { PortalDashboard, type PortalProject } from "@/components/portal";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client Portal — Live Project Dashboard | CONSTREX",
  description:
    "The CONSTREX Client Portal: live project progress, programme milestones, budget utilisation, inspection records and document library for resident and overseas clients.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/portal" },
};

export const dynamic = "force-dynamic";

async function loadProjects(): Promise<PortalProject[]> {
  try {
    const rows = await db.select().from(projectRecords).orderBy(desc(projectRecords.updatedAt)).limit(12);
    return rows.map((r) => ({
      code: r.code,
      name: r.name,
      client: r.client,
      segment: r.segment,
      city: r.city,
      progress: r.progress,
      stage: r.stage,
      status: r.status,
      budgetUtilised: r.budgetUtilised,
      budgetTotal: r.budgetTotal,
      milestones: r.milestones ?? null,
    }));
  } catch {
    return [];
  }
}

const access = [
  { t: "Weekly written report", b: "Progress against programme, photographs of the week, materials received, labour strength, open non-conformances and decisions required from you." },
  { t: "Programme milestones", b: "The full milestone schedule with completion status, so you can see exactly where the project sits without asking." },
  { t: "Budget utilisation", b: "Value certified to date against contract sum, with variance and forecast outturn cost." },
  { t: "Inspection records", b: "Hold point inspections, pre-concealment photographs, cube test results and safety observations." },
  { t: "Digital approvals", b: "Material samples, shop drawings and finishes approved with a timestamped record." },
  { t: "Document library", b: "Drawings, BOQ, change order log, contract, correspondence and the final handover pack." },
];

export default async function PortalPage() {
  const projects = await loadProjects();

  return (
    <>
      <BreadcrumbSchema items={[{ name: "Client Portal", path: "/portal" }]} />
      <PageHero
        eyebrow="Client Portal"
        title={"Your project,\nvisible."}
        lead="Progress, programme, cost and inspection records — available any time, in any time zone. Reporting you can verify rather than reporting you must trust."
        image="/media/villa-night.jpg"
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Portals" }, { name: "Client Portal" }]} />

        <div className="mb-12 max-w-3xl">
          <SectionHead
            eyebrow="Live dashboard"
            title="Everything a client should be able to see."
            lead="The dashboard below demonstrates the reporting every CONSTREX client receives. Where live project records exist they are shown; otherwise a representative demonstration set is displayed."
          />
        </div>

        <PortalDashboard projects={projects} />
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="Access" title="What the portal includes." />
          <div className="grid gap-x-14 gap-y-0 md:grid-cols-2">
            {access.map((a, i) => (
              <div key={a.t} className="border-t border-[rgb(var(--line)/0.12)] py-7">
                <div className="mb-2 flex items-baseline gap-4">
                  <span className="font-mono text-[0.62rem] tracking-[0.2em] text-[rgb(var(--bronze))]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[1.1rem]">{a.t}</h3>
                </div>
                <p className="pretty pl-0 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.62)] md:pl-10">{a.b}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section border={false}>
        <div className="border border-[rgb(var(--line)/0.14)] p-8 md:p-10">
          <p className="eyebrow mb-5">Access & security</p>
          <p className="pretty max-w-4xl text-[0.95rem] leading-relaxed text-[rgb(var(--ink)/0.68)]">
            Live project dashboards are issued to clients at mobilisation with individual credentials. This public page
            shows the structure and content of that reporting using representative data, so prospective clients can see
            exactly what they will receive. For access to a live dashboard, contact your client manager or{" "}
            <a href={`mailto:${company.email}`} className="link-underline">
              {company.email}
            </a>
            .
          </p>
        </div>
      </Section>

      <CtaBand
        title="Reporting you can verify."
        lead="Every claim evidenced, every decision recorded, every rupee traceable to work in the ground. That is the standard."
        primary={{ href: "/contact", label: "Start a project" }}
        secondary={{ href: "/process", label: "See the process" }}
      />
    </>
  );
}

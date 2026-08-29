import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead, Tag } from "@/components/ui";
import { BreadcrumbSchema } from "@/components/schema";
import { AdminConsole } from "@/components/admin";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admin & CRM — Lead and Pipeline Management | CONSTREX",
  description: "Internal lead management, quotation pipeline, BOQ requests, applications and vendor screening console.",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Admin", path: "/admin" }]} />
      <PageHero
        eyebrow="Internal"
        title={"Admin\n& CRM."}
        lead="Lead capture, scoring and pipeline management across enquiries, quotations, BOQ requests, applications and vendor registrations. Internal use only."
        image="/material-detail.jpg"
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Portals" }, { name: "Admin" }]} />
        <div className="mb-10 max-w-3xl">
          <SectionHead
            eyebrow="Operations"
            title="Pipeline, at a glance."
            lead="Every website form writes to this console with a reference number, a lead score and a status. Figures below are read live from the database."
          />
        </div>
        <AdminConsole />
      </Section>

      <Section border={false}>
        <div className="border border-[rgb(var(--line)/0.14)] p-8 md:p-10">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <Tag>Internal</Tag>
            <Tag>Noindex</Tag>
            <Tag>Read-only demo</Tag>
          </div>
          <p className="pretty max-w-4xl text-[0.95rem] leading-relaxed text-[rgb(var(--ink)/0.68)]">
            This console demonstrates the lead management capability delivered with the website. In production it is
            protected by authenticated access, role-based permissions and an audit trail. Enquiries submitted from the
            public website appear here in real time. Escalations route to{" "}
            <a href={`mailto:${company.email}`} className="link-underline">
              {company.email}
            </a>{" "}
            and to the duty telephone line {company.phone}.
          </p>
        </div>
      </Section>

      <CtaBand
        title="Need this connected to your CRM?"
        lead="Lead records are structured for export to any CRM or ERP through a documented API. Integration is quoted separately."
        primary={{ href: "/contact", label: "Discuss integration" }}
        secondary={{ href: "/portal", label: "Client Portal" }}
      />
    </>
  );
}

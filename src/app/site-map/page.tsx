import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, PageHero, Section } from "@/components/blocks";
import { SectionHead, Tag } from "@/components/ui";
import { BreadcrumbSchema } from "@/components/schema";
import { nav, footerNav, legalNav, company } from "@/lib/site";
import { disciplines, sectors, projectProfiles, journal } from "@/lib/content";

export const metadata: Metadata = {
  title: "Site Map — Complete Index | CONSTREX (Pvt.) Ltd",
  description: "Complete index of every page on the CONSTREX website: company, capabilities, sectors, tools, projects, journal, portals and legal.",
  alternates: { canonical: "/site-map" },
};

export default function SiteMapPage() {
  const groups = [
    { title: "Company", links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Company Profile", href: "/about/profile" },
      { label: "Leadership & Team", href: "/about/team" },
      { label: "Construction Process", href: "/process" },
      { label: "Contact", href: "/contact" },
    ]},
    { title: "Capabilities", links: [...disciplines.map((d) => ({ label: d.title, href: `/services/${d.slug}` })), { label: "All capabilities", href: "/services" }] },
    { title: "Sectors", links: [...sectors.map((s) => ({ label: s.title, href: `/sectors/${s.slug}` }))] },
    { title: "Tools", links: [
      { label: "AI Cost Estimator", href: "/tools/estimator" },
      { label: "Construction Calculators", href: "/tools/calculators" },
      { label: "BOQ Preparation", href: "/boq" },
      { label: "Cost Estimation", href: "/cost-estimation" },
    ]},
    { title: "Work", links: [
      { label: "Selected Projects", href: "/projects" },
      ...projectProfiles.map((p) => ({ label: p.title, href: `/projects/${p.slug}` })),
      { label: "Gallery", href: "/gallery" },
    ]},
    { title: "Resources", links: [
      { label: "Knowledge Centre", href: "/knowledge" },
      { label: "Journal", href: "/blog" },
      ...journal.map((j) => ({ label: j.title, href: `/blog/${j.slug}` })),
    ]},
    { title: "Portals", links: [
      { label: "Client Portal", href: "/portal" },
      { label: "Careers", href: "/careers" },
      { label: "Vendor Registration", href: "/vendors" },
      { label: "Tender Portal", href: "/tender" },
      { label: "Admin & CRM", href: "/admin" },
    ]},
    { title: "Utility & legal", links: [
      { label: "Search", href: "/search" },
      ...legalNav.map((l) => ({ label: l.label, href: l.href })),
    ]},
  ];

  return (
    <>
      <BreadcrumbSchema items={[{ name: "Site Map", path: "/site-map" }]} />
      <PageHero
        eyebrow="Index"
        title={"Everything,\nlisted."}
        lead={`A complete index of the CONSTREX website — ${groups.reduce((s, g) => s + g.links.length, 0)} pages, all of them written and none of them placeholders.`}
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Site Map" }]} />
        <SectionHead eyebrow="Navigation" title="Full index." />

        <div className="mt-14 grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-4">
          {groups.map((g) => (
            <nav key={g.title} aria-label={g.title} className="flex flex-col gap-4">
              <p className="eyebrow">{g.title}</p>
              <ul className="flex flex-col gap-2.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="link-underline w-fit text-[0.9rem] text-[rgb(var(--ink)/0.66)] transition-colors hover:text-[rgb(var(--ink))]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap gap-2">
          {nav.map((n) => (
            <Tag key={n.label}>{n.label}</Tag>
          ))}
          {footerNav.map((f) => (
            <Tag key={f.title}>{f.title}</Tag>
          ))}
        </div>

        <div className="mt-16 border-t border-[rgb(var(--line)/0.14)] pt-8">
          <p className="eyebrow mb-3">Machine-readable</p>
          <p className="text-[0.9rem] text-[rgb(var(--ink)/0.6)]">
            An XML sitemap and robots directives are published at{" "}
            <a href="/sitemap.xml" className="link-underline">/sitemap.xml</a> and{" "}
            <a href="/robots.txt" className="link-underline">/robots.txt</a>. Structured data (Organization,
            LocalBusiness, Service, FAQPage, Article, BreadcrumbList) is embedded throughout.
          </p>
          <p className="mt-6 text-[0.82rem] text-[rgb(var(--ink)/0.45)]">
            Primary navigation groups: {nav.map((n) => n.label).join(" · ")}. Registered office: {company.addressFull}.
          </p>
        </div>
      </Section>
    </>
  );
}

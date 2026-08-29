import type { Metadata } from "next";
import { disciplines, sectors, renovationService, generalFaqs } from "@/lib/content";
import { Breadcrumbs, CtaBand, FaqBlock, FeatureCard, PageHero, Section } from "@/components/blocks";
import { SectionHead, Tag, TextLink } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { BreadcrumbSchema, FaqSchema } from "@/components/schema";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Construction Services in Pakistan — Architecture, Gray Structure, Turnkey, Interiors",
  description:
    "Full index of CONSTREX capabilities: architecture, gray structure, turnkey construction, interior and exterior design, MEP engineering, landscape, smart homes, furnishing, consultancy and project management across Pakistan.",
  alternates: { canonical: "/services" },
};

const groups = ["Design", "Build", "Engineering", "Interiors", "Advisory"] as const;

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Services", path: "/services" }]} />
      <FaqSchema items={generalFaqs.slice(0, 4)} />
      <PageHero
        eyebrow="Capabilities"
        title={"Twenty-two\ndisciplines.\nOne contract."}
        lead="Architecture, structural engineering, gray structure, turnkey delivery, interiors, MEP, landscape, automation, furnishing, cost and contract management — held by one team and one document set."
        image="/media/material-detail.jpg"
        meta={[
          { label: "Disciplines", value: "22 in-house" },
          { label: "Sectors", value: "Residential · Commercial · Industrial · Infrastructure" },
          { label: "Contract forms", value: "Lump sum · GMP · Management" },
          { label: "Coverage", value: "Islamabad · Rawalpindi · Lahore · By arrangement" },
        ]}
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Capabilities" }]} />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
          <SectionHead eyebrow="Index" title="Everything we do, in one place." />
          <div className="flex flex-col gap-10">
            {groups.map((g) => {
              const items = disciplines.filter((d) => d.group === g);
              if (!items.length) return null;
              return (
                <Reveal key={g}>
                  <div className="border-t border-[rgb(var(--line)/0.14)] pt-6">
                    <p className="eyebrow mb-5">{g}</p>
                    <ul className="grid gap-x-10 sm:grid-cols-2">
                      {items.map((d) => (
                        <li key={d.slug}>
                          <Link
                            href={`/services/${d.slug}`}
                            className="group flex items-baseline justify-between gap-4 border-b border-[rgb(var(--line)/0.1)] py-3.5"
                          >
                            <span className="text-[1.02rem] transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
                              {d.title}
                            </span>
                            <span className="font-mono text-[0.6rem] text-[rgb(var(--ink)/0.35)]">
                              {d.eyebrow.split(" — ")[0]}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      <Section>
        <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHead eyebrow="Principal disciplines" title="Where most projects begin" />
          <TextLink href="/tools/estimator">Price your scope</TextLink>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {disciplines.slice(0, 9).map((d, i) => (
            <FeatureCard
              key={d.slug}
              href={`/services/${d.slug}`}
              title={d.title}
              body={d.summary}
              image={d.image}
              tag={d.group}
              index={i % 3}
            />
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="Sectors" title="Buildings we understand." />
          <div className="grid gap-px bg-[rgb(var(--line)/0.12)] sm:grid-cols-2">
            {[...sectors, renovationService].map((s) => (
              <Link
                key={s.slug}
                href={sectors.some((x) => x.slug === s.slug) ? `/sectors/${s.slug}` : "/services/gray-structure"}
                className="group flex h-full flex-col gap-4 bg-[rgb(var(--bone))] p-8 transition-colors duration-500 hover:bg-[rgb(var(--paper))]"
              >
                <Tag>{s.eyebrow}</Tag>
                <h3 className="text-[1.4rem] transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
                  {s.title}
                </h3>
                <p className="pretty text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">{s.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <FaqBlock items={generalFaqs.slice(0, 5)} title="Service questions" />
      <CtaBand />
    </>
  );
}

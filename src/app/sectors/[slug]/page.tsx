import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sectors, disciplines } from "@/lib/content";
import {
  Breadcrumbs,
  CtaBand,
  Deliverables,
  FaqBlock,
  ImageBand,
  PageHero,
  Prose,
  ScopeGrid,
  Section,
} from "@/components/blocks";
import { SectionHead, Tag, TextLink } from "@/components/ui";
import { BreadcrumbSchema, FaqSchema, ServiceSchema } from "@/components/schema";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const s = sectors.find((x) => x.slug === slug);
  if (!s) return { title: "Sector not found" };
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/sectors/${s.slug}` },
    openGraph: { title: s.metaTitle, description: s.metaDescription, images: [{ url: s.image }] },
  };
}

const deliverablesBySector: Record<string, string[]> = {
  residential: ["Feasibility and permissible envelope study", "Architecture and municipal approval package", "Structural design and gray structure delivery", "MEP design, installation and commissioning", "Interior design, joinery and FF&E", "Landscape and external works", "As-built drawings, O&M manuals and warranties"],
  commercial: ["Lease depth and floor-plate efficiency study", "Design development and authority approvals", "Structure, envelope and core delivery", "MEP, BMS and life-safety systems", "Interior fit-out to brand standards", "Commissioning and occupancy certification support", "Operating cost and maintenance documentation"],
  industrial: ["Process-driven layout and clear-span study", "Foundations, floor flatness and point-load design", "Long-span steel or RCC structure", "Utilities: power, water, effluent, compressed air", "Fire detection and suppression", "Dock, level and racking infrastructure", "Safety compliance and O&M documentation"],
  infrastructure: ["Topographic survey and level strategy", "Road network and pavement design", "Storm-water and drainage design", "Water supply and sewerage networks", "Electrification and street lighting", "Public realm and landscape works", "Layer compaction and material test records"],
};

export default async function SectorPage({ params }: Params) {
  const { slug } = await params;
  const s = sectors.find((x) => x.slug === slug);
  if (!s) notFound();

  const faqs: readonly { q: string; a: string }[] = "faqs" in s ? s.faqs : [];
  const deliverables = deliverablesBySector[s.slug] ?? [];
  const relevant = disciplines.filter((d) =>
    s.slug === "residential"
      ? ["turnkey", "gray-structure", "interior-design", "landscape", "smart-homes"].includes(d.slug)
      : s.slug === "commercial"
        ? ["architecture", "mep", "exterior-design", "project-management"].includes(d.slug)
        : s.slug === "industrial"
          ? ["mep", "project-management", "construction-consultancy"].includes(d.slug)
          : ["project-management", "construction-consultancy", "architecture"].includes(d.slug),
  );

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Sectors", path: "/services" },
          { name: s.title, path: `/sectors/${s.slug}` },
        ]}
      />
      <ServiceSchema name={s.title} description={s.metaDescription} path={`/sectors/${s.slug}`} />
      {faqs.length > 0 && <FaqSchema items={faqs} />}

      <PageHero
        eyebrow={`${s.eyebrow} sector`}
        title={s.title}
        lead={s.summary}
        image={s.image}
        meta={[
          { label: "Sector", value: s.title },
          { label: "Typical scope", value: s.scope.map((x) => x.title).slice(0, 2).join(" · ") },
          { label: "Contract forms", value: "Lump sum · GMP · Management" },
          { label: "Delivery", value: "Design-bid-build or design-build" },
        ]}
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Sectors", href: "/services" }, { name: s.title }]} />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Sector practice</p>
            <h2 className="display text-[clamp(1.7rem,3.4vw,2.6rem)]">{s.title}</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <TextLink href="/contact">Discuss a project</TextLink>
              <TextLink href="/tools/estimator">Estimate cost</TextLink>
            </div>
          </div>
          <Prose paragraphs={s.intro} />
        </div>
      </Section>

      <ImageBand image={s.image} caption={`${s.title} — delivered to programme and to budget`} />

      <Section>
        <div className="mb-14">
          <SectionHead eyebrow="Scope" title="What this sector requires." />
        </div>
        <ScopeGrid items={s.scope} />
      </Section>

      {deliverables.length > 0 && (
        <Section>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
            <div className="flex flex-col gap-6">
              <p className="eyebrow">Issued to you</p>
              <SectionHead title="Deliverables." />
            </div>
            <Deliverables items={deliverables} />
          </div>
        </Section>
      )}

      <Section>
        <div className="mb-12">
          <SectionHead eyebrow="Capabilities" title={`Disciplines most used in ${s.title.toLowerCase()} work`} />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {relevant.map((d) => (
            <Link
              key={d.slug}
              href={`/services/${d.slug}`}
              className="group flex h-full flex-col gap-4 border border-[rgb(var(--line)/0.14)] p-8 transition-all duration-500 hover:border-[rgb(var(--bronze)/0.6)] hover:bg-[rgb(var(--paper))]"
            >
              <Tag>{d.group}</Tag>
              <h3 className="text-[1.3rem] transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
                {d.title}
              </h3>
              <p className="pretty text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">{d.summary}</p>
            </Link>
          ))}
        </div>
      </Section>

      {faqs.length > 0 && <FaqBlock items={faqs} title={`${s.title} questions`} />}

      <CtaBand
        title={`Building in ${s.title.toLowerCase()}?`}
        lead="Tell us the plot, the programme and the ambition. We will tell you what it should cost and how long it should take."
      />
    </>
  );
}

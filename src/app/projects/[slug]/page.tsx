import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand, Deliverables, ImageBand, PageHero, Prose, Section } from "@/components/blocks";
import { SectionHead } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { BreadcrumbSchema } from "@/components/schema";
import { projectProfiles } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectProfiles.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projectProfiles.find((x) => x.slug === slug);
  if (!p) return { title: "Project not found" };
  return {
    title: `${p.title} — ${p.location} | Illustrative Project Profile`,
    description: p.narrative.slice(0, 155),
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: p.title, description: p.narrative.slice(0, 155), images: [{ url: p.image }] },
  };
}

const technical: Record<string, string[]> = {
  "margalla-ridge-residence": ["Raft foundation on assessed bearing stratum", "Transferred structural frame supporting the cantilevered bar", "Continuous envelope insulation with thermal-break detailing", "Zoned VRF comfort conditioning with heat recovery ventilation", "Rainwater harvesting and greywater reuse for irrigation", "Grid-tied solar array with net-metering provision"],
  "gulberg-commercial-plaza": ["RCC frame with designed post-tensioned plates", "Unitised facade with integrated west shading", "Fire compartmentation per floor with dual egress", "Standby generation with automatic transfer", "Building management system across HVAC, lighting and security", "Rainwater and condensate recovery for cooling make-up"],
  "chora-farmhouse-estate": ["Bore water treatment and pressure-boosted supply", "On-site sewerage with subsurface disposal", "Indigenous planting with zoned drip irrigation", "Pool filtration and water balance automation", "Remote monitoring of pumps, tanks and perimeter", "Pergola and majlis shading oriented to sun path"],
  "logistics-hub-sundar": ["42 m clear span steel portal frame", "FM2 floor flatness with joint-free large-bay pours", "Dock levellers and dock seals on two elevations", "ESFR suppression provision and smoke ventilation", "High-bay LED lighting with occupancy control", "Rooftop solar pre-engineering for phased installation"],
  "dha-basement-villa": ["Raft foundation designed for uplift condition", "Positive-side tanking with cavity drainage", "Construction-stage dewatering programme", "Mechanical ventilation with dehumidification", "Acoustic separation between levels", "Sump and alarm provision for water ingress"],
  "clifton-penthouse-interior": ["Marine-grade specification for coastal corrosion resistance", "Fully renewed electrical and plumbing systems", "Bespoke joinery fabricated to workshop drawings", "Layered lighting with scene programming", "Acoustic treatment to partitions and floors", "Imported FF&E installed under one schedule"],
};

export default async function ProjectDetail({ params }: Params) {
  const { slug } = await params;
  const p = projectProfiles.find((x) => x.slug === slug);
  if (!p) notFound();
  const idx = projectProfiles.findIndex((x) => x.slug === slug);
  const next = projectProfiles[(idx + 1) % projectProfiles.length];
  const tech = technical[p.slug] ?? [];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Projects", path: "/projects" },
          { name: p.title, path: `/projects/${p.slug}` },
        ]}
      />
      <PageHero
        eyebrow={`${p.segment} — ${p.location}`}
        title={p.title}
        lead={p.narrative}
        image={p.image}
        tall
        meta={[
          { label: "Location", value: p.location },
          { label: "Scale", value: p.area },
          { label: "Scope", value: p.scope },
          { label: "Status", value: "Illustrative capability study" },
        ]}
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Projects", href: "/projects" }, { name: p.title }]} />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <div className="flex flex-col gap-6">
            <p className="eyebrow">Narrative</p>
            <h2 className="display text-[clamp(1.7rem,3.4vw,2.6rem)]">Design intent.</h2>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] leading-relaxed text-[rgb(var(--ink)/0.42)]">
              This profile is an illustrative capability study prepared by the CONSTREX design studio. It is not
              presented as a delivered, client-named project.
            </p>
          </div>
          <Prose
            paragraphs={[
              p.narrative,
              "The architectural position is deliberately quiet: a small palette of durable materials, expressed structure, deep reveals for solar control, and openings composed around a specific view rather than for symmetry.",
              "Engineering decisions follow the architecture rather than resisting it. Where a cantilever is wanted, the transfer is designed early and priced honestly. Where a basement meets a high water table, the waterproofing strategy is positive-side, drained and testable rather than dependent on a single membrane.",
              "Services are coordinated before finishes are fixed, so that no duct, conduit or drain chases a beam that has already been cast. It is unglamorous discipline, and it is the difference between a building that photographs well and one that works in year ten.",
            ]}
          />
        </div>
      </Section>

      <ImageBand image={p.image} caption={`${p.title} — ${p.area}`} />

      <Section>
        <div className="mb-14">
          <SectionHead eyebrow="Key features" title="What defines the project." />
        </div>
        <div className="grid gap-x-14 gap-y-0 md:grid-cols-2">
          {p.highlights.map((h, i) => (
            <RevealWrap key={h} i={i}>
              <div className="flex items-baseline gap-4 border-t border-[rgb(var(--line)/0.12)] py-6">
                <span className="font-mono text-[0.62rem] tracking-[0.2em] text-[rgb(var(--bronze))]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="pretty text-[0.98rem] leading-relaxed text-[rgb(var(--ink)/0.7)]">{h}</p>
              </div>
            </RevealWrap>
          ))}
        </div>
      </Section>

      {tech.length > 0 && (
        <Section>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
            <SectionHead eyebrow="Engineering" title="Technical approach." />
            <Deliverables items={tech} />
          </div>
        </Section>
      )}

      <Section border={false} className="pb-0">
        <Link
          href={`/projects/${next.slug}`}
          className="group flex flex-col gap-4 border-t border-[rgb(var(--line)/0.14)] pt-10 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="eyebrow mb-3">Next profile</p>
            <p className="display text-[clamp(1.8rem,5vw,3.2rem)] transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
              {next.title}
            </p>
          </div>
          <p className="pretty max-w-md text-[0.92rem] text-[rgb(var(--ink)/0.55)]">{next.narrative}</p>
        </Link>
      </Section>

      <div className="mt-24 grid grid-cols-2 gap-4 md:grid-cols-4">
        {projectProfiles.slice(0, 4).map((x) => (
          <Link
            key={x.slug}
            href={`/projects/${x.slug}`}
            className="group relative aspect-square overflow-hidden"
            data-cursor="View"
          >
            <Image
              src={x.image}
              alt={x.title}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
            />
          </Link>
        ))}
      </div>

      <CtaBand
        title="Something similar? Let's talk."
        lead="Bring the plot and the brief. We will tell you what the structure wants to be, and what it will cost."
      />
    </>
  );
}

function RevealWrap({ children, i }: { children: React.ReactNode; i: number }) {
  return (
    <Reveal delay={i * 0.04} y={18}>
      {children}
    </Reveal>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { disciplines, generalFaqs } from "@/lib/content";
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
  return disciplines.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const d = disciplines.find((x) => x.slug === slug);
  if (!d) return { title: "Capability not found" };
  return {
    title: d.metaTitle,
    description: d.metaDescription,
    alternates: { canonical: `/services/${d.slug}` },
    openGraph: {
      title: d.metaTitle,
      description: d.metaDescription,
      url: `/services/${d.slug}`,
      images: [{ url: d.image, width: 1200, height: 800, alt: d.title }],
    },
  };
}

export default async function DisciplinePage({ params }: Params) {
  const { slug } = await params;
  const d = disciplines.find((x) => x.slug === slug);
  if (!d) notFound();

  const idx = disciplines.findIndex((x) => x.slug === d.slug);
  const next = disciplines[(idx + 1) % disciplines.length];
  const related = disciplines.filter((x) => x.slug !== d.slug && x.group === d.group).slice(0, 3);
  const siblings = related.length ? related : disciplines.filter((x) => x.slug !== d.slug).slice(0, 3);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Capabilities", path: "/services" },
          { name: d.title, path: `/services/${d.slug}` },
        ]}
      />
      <ServiceSchema name={d.title} description={d.metaDescription} path={`/services/${d.slug}`} />
      <FaqSchema items={d.faqs} />

      <PageHero
        eyebrow={d.eyebrow}
        title={d.title}
        lead={d.summary}
        image={d.image}
        meta={[
          { label: "Discipline group", value: d.group },
          { label: "Scope modules", value: `${d.scope.length} defined` },
          { label: "Deliverables", value: `${d.deliverables.length} issued` },
          { label: "Coverage", value: "Nationwide, by arrangement" },
        ]}
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Capabilities", href: "/services" }, { name: d.title }]} />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">The discipline</p>
            <h2 className="display text-[clamp(1.7rem,3.4vw,2.6rem)]">{d.title}</h2>
            {d.indicative?.map((i) => (
              <div key={i.label} className="border-t border-[rgb(var(--line)/0.14)] pt-4">
                <p className="eyebrow">{i.label}</p>
                <p className="mt-1 text-[0.92rem]">{i.value}</p>
              </div>
            ))}
            <div className="mt-4 flex flex-wrap gap-3">
              <TextLink href="/contact">Discuss this scope</TextLink>
              <TextLink href="/tools/estimator">Estimate cost</TextLink>
            </div>
          </div>
          <Prose paragraphs={d.intro} />
        </div>
      </Section>

      <ImageBand image={d.image} caption={`${d.title} — delivered against issued documentation`} />

      <Section>
        <div className="mb-14">
          <SectionHead eyebrow="Scope of service" title="Exactly what is included." />
        </div>
        <ScopeGrid items={d.scope} />
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <div className="flex flex-col gap-6">
            <p className="eyebrow">Issued to you</p>
            <SectionHead title="Deliverables." />
            <p className="pretty text-[0.95rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">
              Every engagement concludes with a documented handover. Nothing is delivered verbally.
            </p>
          </div>
          <Deliverables items={d.deliverables} />
        </div>
      </Section>

      <Section>
        <div className="mb-12">
          <SectionHead eyebrow="Related" title="Often commissioned together." />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {siblings.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex h-full flex-col gap-4 border border-[rgb(var(--line)/0.14)] p-8 transition-all duration-500 hover:border-[rgb(var(--bronze)/0.6)] hover:bg-[rgb(var(--paper))]"
            >
              <Tag>{s.group}</Tag>
              <h3 className="text-[1.3rem] transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
                {s.title}
              </h3>
              <p className="pretty text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">{s.summary}</p>
            </Link>
          ))}
        </div>
      </Section>

      <FaqBlock items={d.faqs} title={`${d.title} — questions`} />

      <Section border={false} className="pb-0">
        <Link
          href={`/services/${next.slug}`}
          className="group flex flex-col gap-4 border-t border-[rgb(var(--line)/0.14)] pt-10 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="eyebrow mb-3">Next capability</p>
            <p className="display text-[clamp(1.8rem,5vw,3.4rem)] transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
              {next.title}
            </p>
          </div>
          <p className="pretty max-w-md text-[0.92rem] text-[rgb(var(--ink)/0.55)]">{next.summary}</p>
        </Link>
      </Section>

      <CtaBand
        title={`Commission ${d.title.toLowerCase()} with confidence.`}
        lead="Send drawings or a description of the scope. We will review it, tell you what is missing, and price what we can measure."
        primary={{ href: "/contact", label: "Request a proposal" }}
        secondary={{ href: "/boq", label: "Request a BOQ" }}
      />
      <div className="sr-only">
        <h2>General questions</h2>
        {generalFaqs.map((f) => (
          <p key={f.q}>{f.q}</p>
        ))}
      </div>
    </>
  );
}

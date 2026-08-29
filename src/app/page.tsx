import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { disciplines, sectors, projectProfiles, journal, generalFaqs, knowledgeTopics } from "@/lib/content";
import { company } from "@/lib/site";
import { CtaBand, FaqBlock, FeatureCard, ImageBand, PullQuote, Section, Stats } from "@/components/blocks";
import {
  DisciplineMarquee,
  FeaturedProject,
  HomeHero,
  ScrollStatement,
  StickyProcess,
} from "@/components/home-sections";
import { Reveal, TextReveal } from "@/components/motion";
import { SectionHead, Tag, TextLink } from "@/components/ui";
import { StructureLab } from "@/components/webgl/lab";
import { FaqSchema } from "@/components/schema";

export const metadata: Metadata = {
  title: "Luxury Construction, Architecture & Engineering Company in Pakistan",
  description:
    "CONSTREX (Pvt.) Ltd — a design-led construction house in Islamabad. Architecture, gray structure, turnkey construction, interiors, MEP and landscape, delivered against measured bills of quantities with weekly written reporting.",
  alternates: { canonical: "/" },
};

const principles = [
  { n: "01", title: "Drawing-led", body: "Nothing is built that is not drawn. Every element on site traces to a signed document, so nothing is left to interpretation." },
  { n: "02", title: "Measured, not guessed", body: "Prices come from a rate-analysed bill of quantities. You see the quantities and the unit rates, line by line." },
  { n: "03", title: "Evidence over assurance", body: "Reinforcement photographed before every pour. Cube tests per mix. Level surveys per slab. Progress reported weekly, in writing." },
  { n: "04", title: "One accountable party", body: "Design, engineering, procurement and construction under one contract. One number to call when something needs a decision." },
  { n: "05", title: "Restraint by design", body: "We would rather deliver one excellent travertine wall than five competing statements. Quiet, precise, durable." },
  { n: "06", title: "Built for twenty years", body: "Materials chosen for Pakistani sun, monsoon and dust. Services routed so they can be maintained. Details that shed water." },
];

export default function HomePage() {
  const featured = projectProfiles[0];
  const engineeringDisciplines = disciplines.slice(0, 6);

  return (
    <>
      <FaqSchema items={generalFaqs} />
      <HomeHero />
      <DisciplineMarquee />

      <ScrollStatement
        eyebrow="Our position"
        text="Most buildings do not fail at the finishes. They fail in the reinforcement, the level, the waterproofing and the junctions — the things nobody photographs. We built CONSTREX to be accountable for exactly those things."
      />

      {/* Stats */}
      <Section border={false} className="pt-0">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <div className="flex flex-col gap-6">
            <p className="eyebrow">By the record</p>
            <TextReveal as="h2" text={"Standards you\ncan audit."} className="display text-[clamp(2rem,4.4vw,3.4rem)]" />
            <p className="pretty max-w-md text-[0.98rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">
              We publish our method because we would rather be measured against a hard standard than selected on a
              brochure. These figures describe how we work — not vanity metrics.
            </p>
            <TextLink href="/about/profile">Read the capability statement</TextLink>
          </div>
          <Stats
            items={[
              { value: 9, label: "Documented stages", note: "Enquiry through defects liability, each with a hold point." },
              { value: 22, label: "Disciplines in-house", note: "Architecture, structure, MEP, interiors, landscape, cost." },
              { value: 100, suffix: "%", label: "Pours cube-tested", note: "Every concrete pour, every mix design, results issued to client." },
              { value: 7, suffix: " days", label: "Reporting cadence", note: "Weekly written report with photographs. Never verbal-only." },
            ]}
          />
        </div>
      </Section>

      <ImageBand image="/media/gray-structure.jpg" caption="Reinforcement inspected, photographed and logged before every pour" />

      {/* Capabilities */}
      <Section id="capabilities">
        <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHead
            eyebrow="Capabilities"
            title="Twenty-two disciplines, one line of accountability."
            lead="Design, structure, services, interiors and ground — held by the same team, under the same contract, in the same document set."
          />
          <TextLink href="/services">Full capability index</TextLink>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {engineeringDisciplines.map((d, i) => (
            <FeatureCard
              key={d.slug}
              href={`/services/${d.slug}`}
              title={d.title}
              body={d.summary}
              image={d.image}
              tag={d.eyebrow}
              index={i}
            />
          ))}
        </div>
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap gap-2">
            {disciplines.slice(6).map((d) => (
              <Link
                key={d.slug}
                href={`/services/${d.slug}`}
                className="group inline-flex items-center gap-2 border border-[rgb(var(--line)/0.16)] px-4 py-2.5 text-[0.8rem] text-[rgb(var(--ink)/0.65)] transition-all duration-500 hover:border-[rgb(var(--bronze))] hover:text-[rgb(var(--ink))]"
              >
                {d.title}
                <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100" strokeWidth={1.5} />
              </Link>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* Featured project */}
      <FeaturedProject
        title={featured.title}
        narrative={featured.narrative}
        image={featured.image}
        highlights={featured.highlights}
        slug={featured.slug}
        meta={[
          { label: "Location", value: featured.location },
          { label: "Covered area", value: featured.area },
          { label: "Scope", value: featured.scope },
          { label: "Segment", value: featured.segment },
        ]}
      />

      {/* Sectors */}
      <Section>
        <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHead eyebrow="Sectors" title="Where we deliver" />
          <TextLink href="/projects">Selected work</TextLink>
        </div>
        <div className="grid gap-px bg-[rgb(var(--line)/0.12)] md:grid-cols-2 lg:grid-cols-4">
          {sectors.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.06}>
              <Link
                href={`/sectors/${s.slug}`}
                className="group relative flex h-full flex-col justify-between gap-10 bg-[rgb(var(--bone))] p-8 transition-colors duration-700 hover:bg-[rgb(var(--paper))]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover opacity-90 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
                  />
                </div>
                <div>
                  <h3 className="text-[1.5rem] transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
                    {s.title}
                  </h3>
                  <p className="pretty mt-3 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">{s.summary}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Interactive 3D structure lab */}
      <Section>
        <div className="mb-14 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <div className="flex flex-col gap-6">
            <p className="eyebrow">Structure, in three dimensions</p>
            <TextReveal
              as="h2"
              text={"Explore the\nbuilding before\nit exists."}
              className="display text-[clamp(2rem,5vw,3.8rem)]"
            />
          </div>
          <div className="flex flex-col gap-5">
            <p className="pretty text-[1rem] leading-relaxed text-[rgb(var(--ink)/0.64)]">
              A live parametric model of a mid-rise CONSTREX building. Scrub the construction sequence to raise the
              substructure, frame, slabs, envelope and crown — then explode the assembly to see how the systems stack.
              Drag to orbit. This is the same sequencing logic we programme on site.
            </p>
            <div className="flex flex-wrap gap-2">
              <Tag>WebGL · custom GLSL</Tag>
              <Tag>Real-time orbit</Tag>
              <Tag>Exploded assembly</Tag>
            </div>
          </div>
        </div>
        <StructureLab />
      </Section>

      {/* Process */}
      <StickyProcess />

      {/* Principles */}
      <Section>
        <div className="mb-16 max-w-3xl">
          <SectionHead
            eyebrow="How we are different"
            title="Six commitments we will put in the contract."
            lead="Not values on a wall. Operating rules, each of which is verifiable by you at any point during the build."
          />
        </div>
        <div className="grid gap-x-14 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.05}>
              <div className="border-t border-[rgb(var(--line)/0.12)] py-8">
                <span className="font-mono text-[0.65rem] tracking-[0.24em] text-[rgb(var(--bronze))]">{p.n}</span>
                <h3 className="mt-4 text-[1.3rem]">{p.title}</h3>
                <p className="pretty mt-3 text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <PullQuote attribution="CONSTREX — site standard, every project">
        If it is worth burying in concrete, it is worth photographing first.
      </PullQuote>

      {/* Tools */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div className="flex flex-col gap-8">
            <p className="eyebrow">Intelligent tools</p>
            <TextReveal as="h2" text={"Answers before\nyou commit capital."} className="display text-[clamp(2rem,4.4vw,3.4rem)]" />
            <p className="pretty max-w-lg text-[1rem] leading-relaxed text-[rgb(var(--ink)/0.64)]">
              Budget modelling, material take-off and timeline estimation — built on published market ranges and
              clearly labelled as indicative. Useful enough to plan with, honest enough to trust.
            </p>
            <div className="mt-2 flex flex-wrap gap-4">
              <TextLink href="/tools/estimator">AI cost estimator</TextLink>
              <TextLink href="/tools/calculators">Construction calculators</TextLink>
              <TextLink href="/boq">Request a BOQ</TextLink>
            </div>
          </div>
          <div className="grid gap-px bg-[rgb(var(--line)/0.12)]">
            {knowledgeTopics.slice(0, 4).map((k, i) => (
              <Reveal key={k.title} delay={i * 0.05}>
                <Link
                  href={k.href}
                  className="group flex h-full flex-col gap-3 bg-[rgb(var(--bone))] p-7 transition-colors duration-500 hover:bg-[rgb(var(--paper))]"
                >
                  <h3 className="text-[1.1rem] transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
                    {k.title}
                  </h3>
                  <p className="pretty text-[0.88rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">{k.body}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Journal */}
      <Section>
        <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHead eyebrow="Journal" title="Writing on building in Pakistan" />
          <TextLink href="/blog">All articles</TextLink>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {journal.slice(0, 3).map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.06}>
              <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col gap-5">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.cover}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <Tag>{post.category}</Tag>
                  <span className="font-mono text-[0.6rem] tracking-[0.16em] text-[rgb(var(--ink)/0.4)]">
                    {post.readMinutes} min
                  </span>
                </div>
                <h3 className="text-[1.2rem] leading-snug transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
                  {post.title}
                </h3>
                <p className="pretty text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">{post.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <FaqBlock items={[...generalFaqs].slice(0, 6)} title="What clients ask first" />
      <CtaBand
        title="Bring us the plot. We will bring the numbers."
        lead={`Call ${company.phone} or write to ${company.email}. We will tell you what your project should cost, how long it should take, and whether we are the right firm to build it.`}
      />
    </>
  );
}

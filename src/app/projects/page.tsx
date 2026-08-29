import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead, Tag, TextLink } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { Surface3D } from "@/components/surface";
import { BreadcrumbSchema } from "@/components/schema";
import { projectProfiles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Selected Projects — Illustrative Project Profiles | CONSTREX Pakistan",
  description:
    "Illustrative project profiles from the CONSTREX design studio: residences, commercial buildings, industrial facilities and interiors across Islamabad, Rawalpindi and Lahore.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Projects", path: "/projects" }]} />
      <PageHero
        eyebrow="Selected work"
        title={"Illustrative\nproject\nprofiles."}
        lead="Capability studies prepared by our design studio. We present them as illustrative rather than as a delivered portfolio, because we will not claim credit for work we cannot evidence."
        image="/media/villa-night.jpg"
        meta={[
          { label: "Residential", value: "Villas, estates, farmhouses" },
          { label: "Commercial", value: "Plazas, offices, mixed-use" },
          { label: "Industrial", value: "Warehousing, logistics" },
          { label: "Interiors", value: "Residences, penthouses" },
        ]}
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Projects" }]} />
        <div className="border border-[rgb(var(--line)/0.14)] p-8 md:p-10">
          <p className="eyebrow mb-4">Important — please read</p>
          <p className="pretty max-w-4xl text-[0.95rem] leading-relaxed text-[rgb(var(--ink)/0.7)]">
            The profiles below are <strong>illustrative capability studies</strong>. They demonstrate how we approach
            site, structure, envelope and detail, and they are representative of the scale and typology we resource. A
            verified, client-named delivered portfolio — with references — is provided during consultation, subject to
            client consent. We do not publish invented project histories, fabricated client lists or false awards.
          </p>
        </div>
      </Section>

      <Section border={false} className="pt-0">
        <div className="grid gap-10 md:grid-cols-2">
          {projectProfiles.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08}>
              <Link href={`/projects/${p.slug}`} className="group block h-full">
                <Surface3D intensity={5} className="h-full overflow-hidden border border-[rgb(var(--line)/0.12)] bg-[rgb(var(--paper))]">
                  <div className="relative aspect-[16/11] overflow-hidden" style={{ transform: "translateZ(16px)" }}>
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgb(var(--paper)/0.8)] to-transparent" />
                    <div className="absolute bottom-5 left-5 flex flex-wrap gap-2">
                      <Tag>{p.segment}</Tag>
                      <Tag>{p.location}</Tag>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 p-8">
                    <h2 className="text-[1.6rem] leading-tight transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
                      {p.title}
                    </h2>
                    <p className="pretty text-[0.94rem] leading-relaxed text-[rgb(var(--ink)/0.64)]">{p.narrative}</p>
                    <dl className="mt-2 grid grid-cols-2 gap-4 border-t border-[rgb(var(--line)/0.12)] pt-6">
                      <div>
                        <dt className="eyebrow">Scope</dt>
                        <dd className="mt-1 text-[0.88rem]">{p.scope}</dd>
                      </div>
                      <div>
                        <dt className="eyebrow">Scale</dt>
                        <dd className="mt-1 text-[0.88rem]">{p.area}</dd>
                      </div>
                    </dl>
                  </div>
                </Surface3D>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="Verification" title="How to verify what we have built." />
          <div className="flex flex-col gap-6">
            <p className="pretty text-[1rem] leading-relaxed text-[rgb(var(--ink)/0.68)]">
              During consultation we will walk you through delivered projects appropriate to your typology, arrange
              reference conversations with former clients where consent has been given, and issue a sample bill of
              quantities, a sample weekly progress report and a sample contract.
            </p>
            <div className="flex flex-wrap gap-4">
              <TextLink href="/contact">Request a verified portfolio</TextLink>
              <TextLink href="/about/profile">Capability statement</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Your project should be on this page next."
        lead="Bring us a plot and an ambition. We will bring the drawings, the numbers and the programme."
      />
    </>
  );
}

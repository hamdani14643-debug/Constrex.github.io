import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs, CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { DepthStack } from "@/components/surface";
import { BreadcrumbSchema } from "@/components/schema";
import { gallerySets } from "@/lib/content";

const depthLayers = [
  { image: "/media/material-detail.jpg", label: "Material", z: 3, x: "4%", y: "8%", w: "44%" },
  { image: "/media/gray-structure.jpg", label: "Structure", z: 2, x: "40%", y: "30%", w: "42%" },
  { image: "/media/interior.jpg", label: "Interior", z: 1, x: "12%", y: "52%", w: "40%" },
  { image: "/media/landscape.jpg", label: "Landscape", z: 0, x: "50%", y: "6%", w: "36%" },
];

export const metadata: Metadata = {
  title: "Gallery — Materials, Detail & Craft | CONSTREX Pakistan",
  description:
    "A study of material, structure and finishing detail: reinforcement inspection, facade coursing, travertine and brass interiors, landscape, night lighting and approved sample boards.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Gallery", path: "/gallery" }]} />
      <PageHero
        eyebrow="Media library"
        title={"Detail,\nclose up."}
        lead="Architecture is judged at the junction, not at the elevation. This is a study of the details that decide whether a building lasts."
        image="/media/material-detail.jpg"
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Gallery" }]} />
        <SectionHead eyebrow="Curated sets" title="Material, structure, light." />

        <div className="mt-14">
          <DepthStack layers={depthLayers} />
        </div>

        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {gallerySets.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 0.06}>
              <figure className="group relative break-inside-avoid overflow-hidden">
                <Image
                  src={g.image}
                  alt={g.caption}
                  width={1200}
                  height={i % 3 === 1 ? 1500 : 820}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgb(0_0_0/0.78)] via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-6 opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-[rgb(var(--bronze-soft))]">
                    {g.title}
                  </p>
                  <p className="mt-2 text-[0.9rem] leading-snug text-white">{g.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <SectionHead eyebrow="Specification" title="Nothing is ordered before it is approved." />
          <div className="grid gap-x-14 gap-y-0 md:grid-cols-2">
            {[
              { t: "Physical sample approval", b: "Stone, tile, timber, veneer, paint, hardware and sanitaryware are approved as physical samples — never from a photograph — before bulk orders are placed." },
              { t: "Mock-up panels", b: "Facades, feature stone walls and large tiled areas are built as site mock-up panels to confirm coursing, joint, fixings and sealant tone." },
              { t: "Batch control", b: "Natural materials vary between batches. We hold reserve stock from the same batch for future repairs and record batch references." },
              { t: "Rejection criteria", b: "Written rejection criteria for each material are agreed before delivery, so that disputes are settled against a standard rather than an opinion." },
            ].map((x, i) => (
              <Reveal key={x.t} delay={i * 0.04}>
                <div className="border-t border-[rgb(var(--line)/0.12)] py-7">
                  <h3 className="text-[1.1rem]">{x.t}</h3>
                  <p className="pretty mt-2 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{x.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        title="See the samples in person."
        lead="Visit our Islamabad office to handle the material library — stone, timber, veneer, hardware, sanitaryware and finishes — before you decide."
        primary={{ href: "/contact", label: "Arrange a visit" }}
      />
    </>
  );
}

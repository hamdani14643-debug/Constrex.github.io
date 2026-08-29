import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead, Tag, TextLink } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { BreadcrumbSchema } from "@/components/schema";
import { journal } from "@/lib/content";

export const metadata: Metadata = {
  title: "Journal — Writing on Building in Pakistan | CONSTREX",
  description:
    "Technical writing on construction in Pakistan: gray structure quality, real construction costs, building from abroad, waterproofing failures, contractor selection and materials that age well.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const [lead, ...rest] = journal;
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Journal", path: "/blog" }]} />
      <PageHero
        eyebrow="Journal"
        title={"Writing on\nbuilding in\nPakistan."}
        lead="Technical briefings rather than marketing. Written by the people who do the work, about the failures we see repeated and how to prevent them."
        image="/media/gray-structure.jpg"
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Journal" }]} />

        <Link href={`/blog/${lead.slug}`} className="group grid gap-10 border-t border-[rgb(var(--line)/0.14)] pt-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={lead.cover}
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
            />
          </div>
          <div className="flex flex-col justify-center gap-6">
            <div className="flex items-center gap-3">
              <Tag>{lead.category}</Tag>
              <span className="font-mono text-[0.6rem] tracking-[0.16em] text-[rgb(var(--ink)/0.4)]">
                {lead.readMinutes} min read
              </span>
            </div>
            <h2 className="display text-[clamp(1.7rem,3.6vw,2.8rem)] leading-[1.05] transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
              {lead.title}
            </h2>
            <p className="pretty max-w-xl text-[1rem] leading-relaxed text-[rgb(var(--ink)/0.64)]">{lead.excerpt}</p>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[rgb(var(--ink)/0.42)]">
              {lead.author}
            </p>
          </div>
        </Link>
      </Section>

      <Section border={false} className="pt-0">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead eyebrow="All articles" title="The archive." />
          <TextLink href="/knowledge">Knowledge Centre</TextLink>
        </div>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 0.06}>
              <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col gap-5">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.cover}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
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
                <p className="mt-auto font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[rgb(var(--ink)/0.4)]">
                  {post.author}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Get the monthly briefing."
        lead="Cost intelligence, standards and building science for Pakistan — one technical email a month, no promotions."
        primary={{ href: "/contact", label: "Talk to us" }}
        secondary={{ href: "/knowledge", label: "Knowledge Centre" }}
      />
    </>
  );
}

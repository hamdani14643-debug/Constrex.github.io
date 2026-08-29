import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead, Tag } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { ArticleSchema, BreadcrumbSchema } from "@/components/schema";
import { journal } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return journal.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = journal.find((x) => x.slug === slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.cover }],
    },
  };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const post = journal.find((x) => x.slug === slug);
  if (!post) notFound();
  const idx = journal.findIndex((x) => x.slug === slug);
  const next = journal[(idx + 1) % journal.length];
  const others = journal.filter((x) => x.slug !== slug).slice(0, 2);
  const published = new Date();
  published.setDate(published.getDate() - idx * 21);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Journal", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <ArticleSchema
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        author={post.author}
        date={published.toISOString()}
      />

      <PageHero
        eyebrow={`${post.category} · ${post.readMinutes} min read`}
        title={post.title}
        lead={post.excerpt}
        image={post.cover}
        tall
        meta={[
          { label: "Author", value: post.author },
          { label: "Category", value: post.category },
          { label: "Reading time", value: `${post.readMinutes} minutes` },
          { label: "Published", value: published.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) },
        ]}
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Journal", href: "/blog" }, { name: post.category }]} />
        <article className="mx-auto max-w-3xl">
          {post.body.map((paragraph, i) => {
            const isHeading = paragraph.startsWith("**") && paragraph.endsWith("**");
            if (isHeading) {
              return (
                <Reveal key={i}>
                  <h2 className="display mt-14 mb-5 text-[clamp(1.5rem,3vw,2.1rem)]">{paragraph.slice(2, -2)}</h2>
                </Reveal>
              );
            }
            const numbered = /^(\d{1,2})\.\s/.test(paragraph);
            return (
              <Reveal key={i} delay={0.02}>
                <p
                  className={
                    numbered
                      ? "pretty mt-6 font-mono text-[0.88rem] leading-[1.9] text-[rgb(var(--ink)/0.66)]"
                      : "pretty mt-6 text-[1.05rem] leading-[1.85] text-[rgb(var(--ink)/0.72)]"
                  }
                >
                  {paragraph.split(/(\*\*[^*]+\*\*)/g).map((chunk, j) =>
                    chunk.startsWith("**") && chunk.endsWith("**") ? (
                      <strong key={j} className="font-medium text-[rgb(var(--ink))]">
                        {chunk.slice(2, -2)}
                      </strong>
                    ) : (
                      <span key={j}>{chunk}</span>
                    ),
                  )}
                </p>
              </Reveal>
            );
          })}

          <div className="mt-16 border-t border-[rgb(var(--line)/0.14)] pt-8">
            <p className="eyebrow mb-4">Written by</p>
            <p className="text-[1.05rem]">{post.author}</p>
            <p className="pretty mt-3 max-w-xl text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">
              CONSTREX technical briefings are written by the practitioners responsible for the work — engineering,
              cost and contracts, client relations and design. They are published to raise the standard of
              conversation around construction in Pakistan, not to sell a service.
            </p>
          </div>
        </article>
      </Section>

      <Section>
        <div className="mb-12">
          <SectionHead eyebrow="Continue" title="More from the journal." />
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {[next, ...others.filter((o) => o.slug !== next.slug)].slice(0, 2).map((o) => (
            <Link
              key={o.slug}
              href={`/blog/${o.slug}`}
              className="group flex h-full flex-col gap-5 border border-[rgb(var(--line)/0.14)] p-8 transition-all duration-500 hover:border-[rgb(var(--bronze)/0.6)] hover:bg-[rgb(var(--paper))]"
            >
              <Tag>{o.category}</Tag>
              <h3 className="text-[1.3rem] leading-snug transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
                {o.title}
              </h3>
              <p className="pretty text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">{o.excerpt}</p>
              <div className="relative mt-auto aspect-[16/9] overflow-hidden">
                <Image src={o.cover} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Questions about your own project?"
        lead="Everything in this article is applied on our sites daily. Bring us your drawings and we will apply it to yours."
      />
    </>
  );
}

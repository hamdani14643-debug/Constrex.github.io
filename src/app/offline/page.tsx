import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead } from "@/components/ui";

export const metadata: Metadata = {
  title: "Offline",
  description: "You are currently offline. Cached pages remain available.",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <>
      <PageHero
        eyebrow="Offline"
        title={"You are\noffline."}
        lead="This device has no connection. Pages you have already visited remain available from cache; everything else will load when you reconnect."
      />
      <Section border={false} className="pt-4">
        <SectionHead eyebrow="Available offline" title="What you can still read." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { title: "Construction Process", href: "/process", body: "The nine documented stages from enquiry to aftercare." },
            { title: "Knowledge Centre", href: "/knowledge", body: "Glossary, standards and benchmarks for holding a contractor to account." },
            { title: "Contact", href: "/contact", body: "Telephone and office details, available once you reconnect." },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group flex flex-col gap-4 border border-[rgb(var(--line)/0.14)] p-8 transition-all duration-500 hover:border-[rgb(var(--bronze)/0.6)]"
            >
              <h2 className="text-[1.25rem] transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
                {c.title}
              </h2>
              <p className="pretty text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">{c.body}</p>
            </Link>
          ))}
        </div>
        <div className="mt-16">
          <Link href="/" className="link-underline font-mono text-[0.68rem] uppercase tracking-[0.22em]">
            Return home
          </Link>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

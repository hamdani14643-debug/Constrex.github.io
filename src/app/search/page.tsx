"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search as SearchIcon } from "lucide-react";
import { PageHero, Section } from "@/components/blocks";
import { Tag } from "@/components/ui";

type Hit = { title: string; href: string; type: string; excerpt: string };

const popular = [
  "Gray structure",
  "Cost estimator",
  "Turnkey",
  "BOQ",
  "Interior design",
  "Overseas",
  "Waterproofing",
  "Careers",
];

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (q.trim().length < 2) {
      setHits([]);
      return;
    }
    const id = setTimeout(async () => {
      setBusy(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
        const json = await res.json();
        setHits(json.hits ?? []);
      } finally {
        setBusy(false);
      }
    }, 240);
    return () => clearTimeout(id);
  }, [q]);

  return (
    <>
      <PageHero
        eyebrow="Search"
        title={"Find what\nyou need."}
        lead="Search every capability, sector, project profile and technical article on this website."
      />

      <Section border={false} className="pt-4">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-end gap-4 border-b border-[rgb(var(--line)/0.22)] pb-3 focus-within:border-[rgb(var(--bronze))]">
            <label htmlFor="site-search" className="sr-only">
              Search the site
            </label>
            <SearchIcon className="mb-3 h-5 w-5 text-[rgb(var(--ink)/0.4)]" strokeWidth={1.4} />
            <input
              id="site-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try 'gray structure', 'BOQ', 'turnkey'…"
              autoFocus
              className="w-full bg-transparent py-2 text-[1.15rem] outline-none placeholder:text-[rgb(var(--ink)/0.3)]"
            />
            {busy && <span className="mb-3 font-mono text-[0.62rem] text-[rgb(var(--ink)/0.4)]">…</span>}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {popular.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setQ(p)}
                className="border border-[rgb(var(--line)/0.16)] px-3.5 py-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[rgb(var(--ink)/0.55)] transition-colors duration-400 hover:border-[rgb(var(--bronze))] hover:text-[rgb(var(--ink))]"
              >
                {p}
              </button>
            ))}
          </div>

          <div className="mt-12">
            {q.trim().length >= 2 && (
              <p className="eyebrow mb-6">
                {hits.length} result{hits.length === 1 ? "" : "s"} for “{q}”
              </p>
            )}
            <ul className="flex flex-col divide-y divide-[rgb(var(--line)/0.1)]">
              {hits.map((h, i) => (
                <motion.li
                  key={h.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.03 }}
                >
                  <Link href={h.href} className="group flex flex-col gap-3 py-6">
                    <div className="flex items-center gap-3">
                      <Tag>{h.type}</Tag>
                      <span className="font-mono text-[0.6rem] text-[rgb(var(--ink)/0.35)]">{h.href}</span>
                    </div>
                    <h2 className="text-[1.25rem] transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
                      {h.title}
                    </h2>
                    <p className="pretty max-w-2xl text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">
                      {h.excerpt}
                    </p>
                  </Link>
                </motion.li>
              ))}
            </ul>
            {q.trim().length >= 2 && hits.length === 0 && !busy && (
              <div className="border border-dashed border-[rgb(var(--line)/0.24)] p-8">
                <p className="text-[1.02rem]">No results. Try a broader term, or ask the CONSTREX advisor.</p>
                <p className="mt-3 text-[0.88rem] text-[rgb(var(--ink)/0.55)]">
                  Alternatively browse the <Link href="/site-map" className="link-underline">full site map</Link> or{" "}
                  <Link href="/contact" className="link-underline">contact us</Link> directly.
                </p>
              </div>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}

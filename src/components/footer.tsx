"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { company, footerNav, legalNav } from "@/lib/site";
import { FormStatus, SubmitButton } from "@/components/ui";
import { Magnetic, useSmoothScrollTo } from "@/components/motion";

function Newsletter() {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong");
      setState("done");
      setMsg("Subscribed. You will receive our next technical briefing.");
      form.reset();
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-4">
      <div className="flex items-end gap-3 border-b border-[rgb(var(--line)/0.22)] pb-2 focus-within:border-[rgb(var(--bronze))]">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="your@email.com"
          className="w-full bg-transparent py-2 text-[0.95rem] outline-none placeholder:text-[rgb(var(--ink)/0.35)]"
        />
        <SubmitButton state={state} label="Join" />
      </div>
      <p className="text-[0.78rem] leading-relaxed text-[rgb(var(--ink)/0.45)]">
        One technical briefing a month: cost intelligence, standards, and building science for Pakistan. No promotions.
      </p>
      <FormStatus state={state} message={msg} />
    </form>
  );
}

export function Footer() {
  const scrollTo = useSmoothScrollTo();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[rgb(var(--line)/0.12)] bg-[rgb(var(--paper))]">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />

      {/* Newsletter band */}
      <div className="relative border-b border-[rgb(var(--line)/0.12)]">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-20 md:grid-cols-2 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5">
            <p className="eyebrow">Knowledge, monthly</p>
            <h2 className="display balance text-[clamp(1.9rem,4vw,3rem)] max-w-md">
              Build with better information.
            </h2>
          </div>
          <div className="flex items-end">
            <Newsletter />
          </div>
        </div>
      </div>

      {/* Nav */}
      <div className="relative mx-auto max-w-[1600px] px-5 py-16 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2.6fr]">
          <div className="flex flex-col gap-6">
            <Link href="/" className="display text-3xl tracking-[0.14em]">
              CONSTREX
            </Link>
            <p className="pretty max-w-xs text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.55)]">
              {company.proposition}
            </p>
            <div className="mt-2 flex flex-col gap-2 text-[0.9rem]">
              <a href={`tel:${company.phoneDial}`} className="link-underline w-fit">
                {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className="link-underline w-fit text-[rgb(var(--ink)/0.65)]">
                {company.email}
              </a>
              <address className="not-italic text-[rgb(var(--ink)/0.55)]">
                {company.address.line1}, {company.address.line2},
                <br />
                {company.address.city}, {company.address.country}
              </address>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerNav.map((col) => (
              <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
                <p className="eyebrow mb-1">{col.title}</p>
                {col.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="link-underline w-fit text-[0.86rem] text-[rgb(var(--ink)/0.62)] transition-colors duration-400 hover:text-[rgb(var(--ink))]"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>
        </div>

        {/* Oversized wordmark */}
        <div className="mt-20 overflow-hidden">
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="display select-none whitespace-nowrap text-center text-[clamp(3.5rem,17vw,15rem)] leading-[0.8] tracking-[0.06em] text-[rgb(var(--ink)/0.09)]"
          >
            CONSTREX
          </motion.p>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-[rgb(var(--line)/0.12)] pt-8 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[rgb(var(--ink)/0.45)]">
            © {year} {company.legalName} — All rights reserved
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalNav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="link-underline font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[rgb(var(--ink)/0.5)]"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="link-underline font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[rgb(var(--ink)/0.5)]"
            >
              WhatsApp
            </a>
            <a
              href={company.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="link-underline font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[rgb(var(--ink)/0.5)]"
            >
              LinkedIn
            </a>
          </div>
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={() => scrollTo(0, 0)}
              data-cursor="Top"
              className="flex items-center gap-2 border border-[rgb(var(--line)/0.18)] px-4 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.2em] transition-colors duration-400 hover:border-[rgb(var(--bronze))]"
            >
              Back to top <ArrowUpRight className="h-3 w-3 -rotate-45" strokeWidth={1.5} />
            </button>
          </Magnetic>
        </div>

        <p className="mt-8 max-w-4xl text-[0.68rem] leading-relaxed text-[rgb(var(--ink)/0.35)]">
          Disclaimer: project profiles presented on this website are illustrative capability studies prepared by our
          design studio. Cost figures are indicative only and are not an offer or a quotation. A binding price is
          issued exclusively through a measured bill of quantities and a signed contract. Contact details marked as
          placeholders are pending official confirmation.
        </p>
      </div>
    </footer>
  );
}

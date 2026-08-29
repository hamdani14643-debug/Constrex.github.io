"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { Accordion, Cta, SectionHead, Tag, TextLink } from "@/components/ui";
import { Counter, Parallax, Reveal, TextReveal } from "@/components/motion";
import { LazyShaderField, useDarkMode } from "@/components/webgl/lazy";
import { Surface3D } from "@/components/surface";
import { cn } from "@/lib/utils";

/* ---------- Page hero ---------- */

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  align = "left",
  meta,
  tall,
  shader = true,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  image?: string;
  align?: "left" | "center";
  meta?: { label: string; value: string }[];
  tall?: boolean;
  shader?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "18%"]), { stiffness: 80, damping: 22 });
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.15]);
  const shaderFade = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  const tiltX = useSpring(useTransform(scrollYProgress, [0, 1], [0, -2]), { stiffness: 60, damping: 20 });
  const tiltY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1.4]), { stiffness: 60, damping: 20 });
  const dark = useDarkMode();

  return (
    <section ref={ref} className={cn("relative isolate overflow-hidden", tall ? "min-h-[92svh]" : "min-h-[72svh]")}>
      {image && (
        <>
          <motion.div
            style={{ y, rotateX: tiltX, rotateY: tiltY, perspective: 1400 }}
            className="absolute inset-0 -z-10 scale-110 will-change-transform"
          >
            <Image
              src={image}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </>
      )}
      {shader && (
        <motion.div style={{ opacity: shaderFade }} className="absolute inset-0 -z-10">
          <LazyShaderField dark={dark} intensity={0.62} grid={0.5} />
        </motion.div>
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[rgb(var(--bone))] via-[rgb(var(--bone)/0.72)] to-[rgb(var(--bone)/0.42)] dark:from-[rgb(var(--paper))] dark:via-[rgb(var(--paper)/0.78)] dark:to-[rgb(var(--paper)/0.5)]" />
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-70" />

      <motion.div
        style={{ opacity }}
        className={cn(
          "mx-auto flex min-h-[inherit] max-w-[1600px] flex-col justify-end px-5 pb-16 pt-40 md:px-8 md:pb-24",
          align === "center" && "items-center text-center",
        )}
      >
        <Reveal>
          <p className="eyebrow mb-6">{eyebrow}</p>
        </Reveal>
        <TextReveal
          as="h1"
          text={title}
          className="display balance max-w-5xl text-[clamp(2.6rem,7.6vw,6.4rem)]"
        />
        {lead && (
          <Reveal delay={0.25}>
            <p
              className={cn(
                "pretty mt-8 max-w-2xl text-[1.05rem] leading-relaxed text-[rgb(var(--ink)/0.66)] md:text-[1.15rem]",
                align === "center" && "mx-auto",
              )}
            >
              {lead}
            </p>
          </Reveal>
        )}
        {meta && (
          <Reveal delay={0.35}>
            <dl className="mt-12 grid max-w-4xl grid-cols-2 gap-x-8 gap-y-6 border-t border-[rgb(var(--line)/0.14)] pt-8 md:grid-cols-4">
              {meta.map((m) => (
                <div key={m.label} className="flex flex-col gap-1">
                  <dt className="eyebrow">{m.label}</dt>
                  <dd className="text-[0.95rem]">{m.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </motion.div>
    </section>
  );
}

/* ---------- Breadcrumbs ---------- */

export function Breadcrumbs({ trail }: { trail: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[rgb(var(--ink)/0.45)]">
      <Link href="/" className="transition-colors hover:text-[rgb(var(--bronze))]">
        Home
      </Link>
      {trail.map((t) => (
        <span key={t.name} className="flex items-center gap-2">
          <ChevronRight className="h-3 w-3" strokeWidth={1.5} />
          {t.href ? (
            <Link href={t.href} className="transition-colors hover:text-[rgb(var(--bronze))]">
              {t.name}
            </Link>
          ) : (
            <span className="text-[rgb(var(--ink)/0.75)]">{t.name}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

/* ---------- Section shell ---------- */

export function Section({
  children,
  className,
  id,
  border = true,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  border?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative mx-auto max-w-[1600px] px-5 py-24 md:px-8 md:py-32",
        border && "border-t border-[rgb(var(--line)/0.1)]",
        className,
      )}
    >
      {children}
    </section>
  );
}

/* ---------- Prose (supports **bold**) ---------- */

export function Prose({ paragraphs, className }: { paragraphs: readonly string[]; className?: string }) {
  return (
    <div className={cn("space-y-6", className)}>
      {paragraphs.map((p, i) => (
        <Reveal key={i} delay={i * 0.04}>
          <p className="pretty text-[1.02rem] leading-[1.75] text-[rgb(var(--ink)/0.7)]">
            {p.split(/(\*\*[^*]+\*\*)/g).map((chunk, j) =>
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
      ))}
    </div>
  );
}

/* ---------- Stats ---------- */

export function Stats({ items }: { items: { value: number; suffix?: string; prefix?: string; label: string; note?: string }[] }) {
  return (
    <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08}>
          <div className="flex flex-col gap-3">
            <p className="display text-[clamp(2.4rem,4.6vw,3.6rem)] leading-none">
              <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
            </p>
            <p className="eyebrow">{s.label}</p>
            {s.note && <p className="text-[0.82rem] leading-relaxed text-[rgb(var(--ink)/0.5)]">{s.note}</p>}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Card grid (capabilities / sectors) ---------- */

export function FeatureCard({
  href,
  title,
  body,
  image,
  tag,
  index,
}: {
  href: string;
  title: string;
  body: string;
  image?: string;
  tag?: string;
  index?: number;
}) {
  return (
    <Link href={href} className="group block">
      <Reveal delay={typeof index === "number" ? index * 0.05 : 0}>
        <Surface3D intensity={6} className="h-full overflow-hidden border border-[rgb(var(--line)/0.12)] bg-[rgb(var(--paper))]">
          {image && (
            <div className="relative aspect-[16/10] overflow-hidden" style={{ transform: "translateZ(18px)" }}>
              <Image
                src={image}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgb(var(--paper)/0.85)] to-transparent" />
            </div>
          )}
          <div
            className="flex flex-col gap-4 p-7"
            style={{ transform: "translateZ(34px)", transformStyle: "preserve-3d" }}
          >
            <div className="flex items-start justify-between gap-4">
              {tag && <Tag>{tag}</Tag>}
              <ArrowUpRight
                className="h-4 w-4 -translate-x-1 translate-y-1 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                strokeWidth={1.4}
              />
            </div>
            <h3 className="text-[1.35rem] leading-tight transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
              {title}
            </h3>
            <p className="pretty text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">{body}</p>
          </div>
        </Surface3D>
      </Reveal>
    </Link>
  );
}

/* ---------- Numbered list ---------- */

export function NumberedList({
  items,
}: {
  items: ReadonlyArray<{ n: string; title: string; body: string; duration?: string }>;
}) {
  return (
    <ol className="flex flex-col">
      {items.map((item, i) => (
        <li key={item.n}>
          <Reveal delay={i * 0.04}>
            <div className="group grid gap-4 border-t border-[rgb(var(--line)/0.12)] py-8 transition-colors duration-500 hover:bg-[rgb(var(--line)/0.03)] md:grid-cols-[6rem_1fr_2.4fr_9rem] md:gap-8 md:px-4">
              <span className="font-mono text-[0.7rem] tracking-[0.2em] text-[rgb(var(--bronze))]">{item.n}</span>
              <h3 className="text-[1.25rem] leading-tight">{item.title}</h3>
              <p className="pretty text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">{item.body}</p>
              {item.duration && (
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[rgb(var(--ink)/0.45)] md:text-right">
                  {item.duration}
                </span>
              )}
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

/* ---------- Deliverables two-col ---------- */

export function Deliverables({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
      {items.map((d, i) => (
        <Reveal key={d} delay={i * 0.03}>
          <li className="flex items-baseline gap-4 border-b border-[rgb(var(--line)/0.1)] pb-4 text-[0.92rem] text-[rgb(var(--ink)/0.72)]">
            <span className="font-mono text-[0.6rem] text-[rgb(var(--bronze))]">{String(i + 1).padStart(2, "0")}</span>
            {d}
          </li>
        </Reveal>
      ))}
    </ul>
  );
}

/* ---------- Scope accordion-ish grid ---------- */

export function ScopeGrid({
  items,
}: {
  items: ReadonlyArray<{ title: string; body: string }>;
}) {
  return (
    <div className="grid gap-x-14 gap-y-0 md:grid-cols-2">
      {items.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.05}>
          <div className="border-t border-[rgb(var(--line)/0.12)] py-8">
            <div className="mb-3 flex items-baseline gap-4">
              <span className="font-mono text-[0.6rem] tracking-[0.2em] text-[rgb(var(--bronze))]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[1.15rem]">{s.title}</h3>
            </div>
            <p className="pretty pl-0 text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.62)] md:pl-10">{s.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- FAQ block ---------- */

export function FaqBlock({
  items,
  title = "Questions, answered",
}: {
  items: ReadonlyArray<{ q: string; a: string }>;
  title?: string;
}) {
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="flex flex-col gap-6">
          <p className="eyebrow">Clarify</p>
          <SectionHead title={title} />
          <TextLink href="/contact">Ask us something else</TextLink>
        </div>
        <Accordion items={items} />
      </div>
    </Section>
  );
}

/* ---------- CTA band ---------- */

export function CtaBand({
  title = "Let's discuss your project",
  lead = "Tell us about the plot, the programme and the ambition. We will tell you honestly whether we are the right firm — and what it will take.",
  primary = { href: "/contact", label: "Start a conversation" },
  secondary = { href: "/tools/estimator", label: "Estimate my budget" },
}: {
  title?: string;
  lead?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="relative overflow-hidden border-t border-[rgb(var(--line)/0.12)] bg-[rgb(var(--ink))] text-[rgb(var(--bone))]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.5]">
        <LazyShaderField dark intensity={0.9} grid={0.45} />
      </div>
      <div className="relative mx-auto flex max-w-[1600px] flex-col gap-12 px-5 py-24 md:px-8 md:py-32">
        <TextReveal
          as="h2"
          text={title}
          className="display balance max-w-3xl text-[clamp(2.2rem,5.6vw,4.4rem)]"
        />
        <Reveal delay={0.2}>
          <p className="pretty max-w-xl text-[1.05rem] leading-relaxed opacity-70">{lead}</p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <Link
              href={primary.href}
              className="btn-fill group inline-flex items-center gap-3 border border-[rgb(var(--bone)/0.35)] px-7 py-4 text-[0.72rem] font-medium uppercase tracking-[0.22em] transition-colors duration-500"
            >
              <span className="flex items-center gap-3">
                {primary.label}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1.5} />
              </span>
            </Link>
            <Link
              href={secondary.href}
              className="link-underline font-mono text-[0.68rem] uppercase tracking-[0.22em] opacity-70 transition-opacity hover:opacity-100"
            >
              {secondary.label}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Full-bleed image band ---------- */

export function ImageBand({
  image,
  caption,
  height = "h-[70svh]",
}: {
  image: string;
  caption?: string;
  height?: string;
}) {
  return (
    <div className="relative isolate overflow-hidden border-y border-[rgb(var(--line)/0.12)]">
      <Parallax distance={80} className={`${height} w-full`}>
        <div className="relative h-[125%] w-full">
          <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
        </div>
      </Parallax>
      {caption && (
        <p className="absolute bottom-6 left-5 max-w-md font-mono text-[0.62rem] uppercase tracking-[0.2em] text-[rgb(var(--bone))] md:left-8">
          {caption}
        </p>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(0_0_0/0.5)] to-transparent" />
    </div>
  );
}

/* ---------- Pull quote ---------- */

export function PullQuote({ children, attribution }: { children: ReactNode; attribution?: string }) {
  return (
    <Reveal>
      <figure className="mx-auto max-w-4xl border-l-2 border-[rgb(var(--bronze))] pl-8">
        <blockquote className="display text-[clamp(1.5rem,3.2vw,2.4rem)] leading-[1.18]">{children}</blockquote>
        {attribution && <figcaption className="eyebrow mt-6">{attribution}</figcaption>}
      </figure>
    </Reveal>
  );
}

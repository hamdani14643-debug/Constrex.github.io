"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { Marquee, Parallax, Reveal, TextReveal } from "@/components/motion";
import { Tag } from "@/components/ui";
import { LazyShaderField, useDarkMode } from "@/components/webgl/lazy";
import { processStages, disciplines } from "@/lib/content";
import { cn } from "@/lib/utils";

/* ============================================================
   HERO
   ============================================================ */

export function HomeHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "22%"]), { stiffness: 70, damping: 22 });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const shaderFade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const tiltX = useSpring(useTransform(scrollYProgress, [0, 1], [0, -2.5]), { stiffness: 60, damping: 20 });
  const tiltY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1.8]), { stiffness: 60, damping: 20 });
  const dark = useDarkMode();

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden"
      aria-label="CONSTREX introduction"
    >
      <motion.div
        style={{ y: imgY, scale: imgScale, rotateX: tiltX, rotateY: tiltY, perspective: 1400 }}
        className="absolute inset-0 -z-20 will-change-transform"
      >
        <Image
          src="/media/hero-facade.jpg"
          alt="Luxury villa facade at dusk in Islamabad, built by CONSTREX"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* WebGL shader field — interactive light over the facade */}
      <motion.div style={{ opacity: shaderFade }} className="absolute inset-0 -z-10">
        <LazyShaderField dark={dark} intensity={0.85} grid={0.6} />
      </motion.div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[rgb(var(--bone))] via-[rgb(var(--bone)/0.55)] to-[rgb(var(--bone)/0.3)] dark:from-[rgb(var(--paper))] dark:via-[rgb(var(--paper)/0.62)] dark:to-[rgb(var(--paper)/0.38)]" />
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-60" />

      <motion.div style={{ y: textY, opacity: fade }} className="mx-auto w-full max-w-[1600px] px-5 pb-14 md:px-8 md:pb-20">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.75, duration: 1 }}
          className="eyebrow mb-8"
        >
          Islamabad · Architecture · Engineering · Construction
        </motion.p>

        <h1 className="display max-w-[15ch] text-[clamp(2.9rem,9.2vw,8.2rem)]">
          {["We build", "what the", "drawing", "promised."].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.04em]">
              <motion.span
                className="block"
                initial={{ y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.35, delay: 1.7 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
              >
                {i === 2 ? <em className="italic text-[rgb(var(--bronze))]">{line}</em> : line}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.25, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="pretty max-w-xl text-[1.06rem] leading-relaxed text-[rgb(var(--ink)/0.7)] md:text-[1.14rem]"
          >
            CONSTREX is a design-led construction house. We draw it, engineer it, build it and finish it under one
            accountable contract — with a measured bill of quantities, weekly written reporting and photographic proof
            of everything that gets buried.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/contact"
              data-cursor="Enquire"
              className="btn-fill group inline-flex items-center gap-3 border border-transparent bg-[rgb(var(--ink))] px-7 py-4 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-[rgb(var(--bone))]"
            >
              <span className="flex items-center gap-3">
                Start a project
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1.5} />
              </span>
            </Link>
            <Link
              href="/tools/estimator"
              data-cursor="Estimate"
              className="link-underline font-mono text-[0.68rem] uppercase tracking-[0.22em] text-[rgb(var(--ink)/0.7)]"
            >
              Estimate my budget
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 1 }}
          className="mt-14 flex items-center justify-between border-t border-[rgb(var(--line)/0.16)] pt-6"
        >
          <div className="flex flex-wrap gap-x-10 gap-y-3">
            <Tag>Gray Structure</Tag>
            <Tag>Turnkey</Tag>
            <Tag>Interiors</Tag>
            <Tag>MEP</Tag>
            <Tag>Landscape</Tag>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-[rgb(var(--ink)/0.45)]">
              Scroll
            </span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-[rgb(var(--bronze))]" strokeWidth={1.5} />
            </motion.span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ============================================================
   SCROLL-LINKED STATEMENT
   ============================================================ */

export function ScrollStatement({
  text,
  eyebrow,
}: {
  text: string;
  eyebrow: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const words = text.split(" ");
  const reduce = useReducedMotion();

  return (
    <section className="relative border-t border-[rgb(var(--line)/0.1)]">
      <div ref={ref} className="mx-auto max-w-[1600px] px-5 py-28 md:px-8 md:py-40">
        <p className="eyebrow mb-10">{eyebrow}</p>
        <p className="display max-w-[24ch] text-[clamp(1.8rem,4.6vw,3.9rem)] leading-[1.08]">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            if (reduce) return <span key={i}>{word} </span>;
            return (
              <ScrollWord key={`${word}-${i}`} progress={scrollYProgress} range={[start, end]}>
                {word}
              </ScrollWord>
            );
          })}
        </p>
      </div>
    </section>
  );
}

function ScrollWord({
  children,
  progress,
  range,
}: {
  children: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <span className="relative mr-[0.28em] inline-block">
      <span className="absolute inset-0 opacity-[0.14]">{children}</span>
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

/* ============================================================
   STICKY PROCESS
   ============================================================ */

export function StickyProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const total = processStages.length;
  const activeIndex = useSpring(useTransform(scrollYProgress, [0, 1], [0, total - 1]), {
    stiffness: 80,
    damping: 22,
  });

  return (
    <section ref={ref} className="relative border-t border-[rgb(var(--line)/0.1)]">
      <div className="mx-auto grid max-w-[1600px] gap-0 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Sticky rail */}
        <div className="sticky top-0 hidden h-svh flex-col justify-center border-r border-[rgb(var(--line)/0.1)] py-20 pr-14 lg:flex">
          <p className="eyebrow mb-8">The Process</p>
          <h2 className="display mb-10 text-[clamp(2rem,4.2vw,3.4rem)]">
            Nine stages.
            <br />
            No ambiguity.
          </h2>
          <p className="pretty max-w-sm text-[0.95rem] leading-relaxed text-[rgb(var(--ink)/0.6)]">
            Every CONSTREX project follows the same documented sequence, with hold points you are invited to inspect
            and decisions recorded in writing.
          </p>
          <div className="mt-12 flex items-center gap-5">
            <span className="font-mono text-[3.4rem] leading-none text-[rgb(var(--bronze))] tabular-nums">
              <AnimatedIndex value={activeIndex} total={total} />
            </span>
            <div className="h-px flex-1 bg-[rgb(var(--line)/0.18)]">
              <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-[rgb(var(--bronze))]" />
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="flex flex-col">
          {processStages.map((stage, i) => (
            <ProcessStep key={stage.n} index={i} stage={stage} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AnimatedIndex({ value, total }: { value: MotionValue<number>; total: number }) {
  const [i, setI] = useState(1);
  useMotionValueEvent(value, "change", (v) => setI(Math.min(total, Math.floor(v) + 1)));
  return (
    <span>
      {String(i).padStart(2, "0")}
      <span className="text-[rgb(var(--ink)/0.3)]">/{String(total).padStart(2, "0")}</span>
    </span>
  );
}

function ProcessStep({
  index,
  stage,
}: {
  index: number;
  stage: (typeof processStages)[number];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "start 0.25"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.35, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity }}
      className="flex min-h-[70svh] flex-col justify-center border-b border-[rgb(var(--line)/0.1)] py-16 lg:pl-14"
    >
      <span className="font-mono text-[0.7rem] tracking-[0.24em] text-[rgb(var(--bronze))]">{stage.n}</span>
      <h3 className="display mt-5 text-[clamp(1.7rem,3.6vw,2.9rem)]">{stage.title}</h3>
      <p className="pretty mt-6 max-w-md text-[1rem] leading-relaxed text-[rgb(var(--ink)/0.64)]">{stage.body}</p>
      <p className="mt-8 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-[rgb(var(--ink)/0.42)]">
        Indicative duration — {stage.duration}
      </p>
      {index === processStages.length - 1 && (
        <Link
          href="/process"
          className="link-underline mt-10 w-fit font-mono text-[0.68rem] uppercase tracking-[0.22em] text-[rgb(var(--bronze))]"
        >
          Read the full process
        </Link>
      )}
    </motion.div>
  );
}

/* ============================================================
   FEATURED PROJECT — split parallax
   ============================================================ */

export function FeaturedProject({
  title,
  narrative,
  image,
  highlights,
  slug,
  meta,
}: {
  title: string;
  narrative: string;
  image: string;
  highlights: readonly string[];
  slug: string;
  meta: { label: string; value: string }[];
}) {
  return (
    <section className="relative border-t border-[rgb(var(--line)/0.1)]">
      <div className="mx-auto grid max-w-[1600px] gap-0 lg:grid-cols-2">
        <div className="relative order-2 min-h-[60svh] overflow-hidden lg:order-1 lg:min-h-[86svh]">
          <Parallax distance={70} className="h-full w-full">
            <div className="relative h-[118%] w-full">
              <Image src={image} alt={title} fill sizes="50vw" className="object-cover" />
            </div>
          </Parallax>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-[rgb(var(--bone)/0.25)]" />
        </div>
        <div className="order-1 flex flex-col justify-center gap-8 px-5 py-24 md:px-14 lg:order-2 lg:py-32">
          <p className="eyebrow">Selected Work</p>
          <TextReveal as="h2" text={title} className="display text-[clamp(2rem,4.4vw,3.4rem)]" />
          <Reveal delay={0.15}>
            <p className="pretty max-w-lg text-[1.02rem] leading-relaxed text-[rgb(var(--ink)/0.66)]">{narrative}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="grid grid-cols-2 gap-6 border-t border-[rgb(var(--line)/0.14)] pt-8">
              {meta.map((m) => (
                <div key={m.label} className="flex flex-col gap-1">
                  <dt className="eyebrow">{m.label}</dt>
                  <dd className="text-[0.92rem]">{m.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.25}>
            <ul className="space-y-3">
              {highlights.map((h) => (
                <li key={h} className="flex items-baseline gap-3 text-[0.92rem] text-[rgb(var(--ink)/0.66)]">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[rgb(var(--bronze))]" />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.3}>
            <Link
              href={`/projects/${slug}`}
              className="link-underline w-fit font-mono text-[0.68rem] uppercase tracking-[0.22em]"
            >
              View project profile
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   DISCIPLINE MARQUEE BAND
   ============================================================ */

export function DisciplineMarquee() {
  const items = disciplines.map((d) => d.title);
  return (
    <div className="relative border-y border-[rgb(var(--line)/0.12)] bg-[rgb(var(--paper))] py-5">
      <Marquee items={items} />
    </div>
  );
}

export function ScrollHint({ className }: { className?: string }) {
  return (
    <motion.div
      animate={{ opacity: [0.3, 1, 0.3] }}
      transition={{ duration: 2.4, repeat: Infinity }}
      className={cn("font-mono text-[0.6rem] uppercase tracking-[0.3em] text-[rgb(var(--bronze))]", className)}
    >
      ●
    </motion.div>
  );
}

"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { Magnetic } from "@/components/motion";
import { cn } from "@/lib/utils";

/* ---------- CTA ---------- */

type CtaProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
  magnetic?: boolean;
};

export function Cta({ href, children, variant = "solid", className, magnetic = true }: CtaProps) {
  const base =
    "btn-fill group inline-flex items-center gap-3 border px-7 py-4 text-[0.72rem] font-medium uppercase tracking-[0.22em] transition-colors duration-500";
  const variants = {
    solid:
      "border-transparent bg-[rgb(var(--ink))] text-[rgb(var(--bone))] hover:text-[rgb(var(--bone))]",
    outline:
      "border-[rgb(var(--line)/0.25)] text-[rgb(var(--ink))] hover:text-[rgb(var(--bone))]",
    ghost: "border-transparent text-[rgb(var(--ink))] hover:text-[rgb(var(--ink))]",
  };

  const inner = (
    <Link href={href} className={cn(base, variants[variant], className)}>
      <span className="flex items-center gap-3">
        {children}
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
          strokeWidth={1.5}
        />
      </span>
    </Link>
  );

  return magnetic ? <Magnetic strength={0.18}>{inner}</Magnetic> : inner;
}

export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "link-underline inline-flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.22em]",
        className,
      )}
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
    </Link>
  );
}

/* ---------- Accordion ---------- */

export function Accordion({
  items,
  className,
}: {
  items: ReadonlyArray<{ q: string; a: string }>;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <div className={cn("divide-y divide-[rgb(var(--line)/0.12)] border-y", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={`${uid}-${i}`}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`${uid}-panel-${i}`}
                className="group flex w-full items-start justify-between gap-8 py-7 text-left"
              >
                <span
                  className={cn(
                    "text-lg transition-colors duration-500 md:text-xl",
                    isOpen ? "text-[rgb(var(--ink))]" : "text-[rgb(var(--ink)/0.8)]",
                  )}
                >
                  {item.q}
                </span>
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center border border-[rgb(var(--line)/0.18)] transition-colors duration-500 group-hover:border-[rgb(var(--bronze))]">
                  {isOpen ? (
                    <Minus className="h-3 w-3" strokeWidth={1.5} />
                  ) : (
                    <Plus className="h-3 w-3" strokeWidth={1.5} />
                  )}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${uid}-panel-${i}`}
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pretty max-w-3xl pb-8 text-[0.98rem] leading-relaxed text-[rgb(var(--ink)/0.66)]">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Form field ---------- */

export function Field({
  label,
  name,
  type = "text",
  required,
  options,
  placeholder,
  textarea,
  rows = 4,
  defaultValue,
  half,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  options?: readonly string[];
  placeholder?: string;
  textarea?: boolean;
  rows?: number;
  defaultValue?: string | number;
  half?: boolean;
}) {
  const cls =
    "w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-3 text-[0.95rem] text-[rgb(var(--ink))] outline-none transition-colors duration-400 placeholder:text-[rgb(var(--ink)/0.32)] focus:border-[rgb(var(--bronze))]";
  return (
    <div className={cn("flex flex-col gap-2", half && "md:col-span-1")}>
      <label htmlFor={name} className="eyebrow">
        {label}
        {required && <span className="ml-1 text-[rgb(var(--bronze))]">*</span>}
      </label>
      {options ? (
        <select id={name} name={name} required={required} defaultValue={defaultValue ?? ""} className={cls}>
          <option value="" disabled>
            {placeholder ?? "Select"}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : textarea ? (
        <textarea
          id={name}
          name={name}
          required={required}
          rows={rows}
          placeholder={placeholder}
          defaultValue={defaultValue}
          className={cn(cls, "resize-none")}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          defaultValue={defaultValue}
          className={cls}
        />
      )}
    </div>
  );
}

export function SubmitButton({
  state,
  label = "Submit enquiry",
}: {
  state: "idle" | "loading" | "done" | "error";
  label?: string;
}) {
  return (
    <Magnetic strength={0.15}>
      <button
        type="submit"
        disabled={state === "loading"}
        className="btn-fill group inline-flex items-center gap-3 border border-transparent bg-[rgb(var(--ink))] px-8 py-4 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-[rgb(var(--bone))] disabled:opacity-60"
      >
        <span className="flex items-center gap-3">
          {state === "loading" ? "Sending" : state === "done" ? "Received" : label}
          <span className="relative h-3.5 w-3.5 overflow-hidden">
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={1.5}
            />
          </span>
        </span>
      </button>
    </Magnetic>
  );
}

export function FormStatus({ state, message }: { state: string; message: string }) {
  if (state === "idle") return null;
  const tone =
    state === "error"
      ? "border-[rgb(var(--line)/0.2)] text-[rgb(var(--ink)/0.8)]"
      : "border-[rgb(var(--bronze)/0.5)] text-[rgb(var(--ink))]";
  return (
    <motion.p
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      role="status"
      aria-live="polite"
      className={cn("border-l-2 pl-4 text-sm leading-relaxed", tone)}
    >
      {message}
    </motion.p>
  );
}

/* ---------- Section header ---------- */

export function SectionHead({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "center" && "mx-auto max-w-3xl items-center text-center",
        className,
      )}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="display balance text-[clamp(2.1rem,5.2vw,4.1rem)]">{title}</h2>
      {lead && (
        <p className="pretty max-w-2xl text-[1.02rem] leading-relaxed text-[rgb(var(--ink)/0.64)]">
          {lead}
        </p>
      )}
    </div>
  );
}

/* ---------- Tag ---------- */

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center border border-[rgb(var(--line)/0.18)] px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-[rgb(var(--ink)/0.6)]",
        className,
      )}
    >
      {children}
    </span>
  );
}

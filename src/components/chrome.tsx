"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav, company } from "@/lib/site";
import { Cta } from "@/components/ui";
import { Magnetic } from "@/components/motion";
import { cn } from "@/lib/utils";

/* ============================================================
   THEME
   ============================================================ */

export function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("constrex-theme");
    const prefers = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = stored ? stored === "dark" : prefers;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("constrex-theme", next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative flex h-10 w-10 items-center justify-center border border-[rgb(var(--line)/0.18)] transition-colors duration-500 hover:border-[rgb(var(--bronze))]",
        className,
      )}
    >
      {mounted ? (
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={{ opacity: 0, rotate: -45, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-[rgb(var(--ink)/0.8)]"
        >
          {dark ? <Moon className="h-4 w-4" strokeWidth={1.4} /> : <Sun className="h-4 w-4" strokeWidth={1.4} />}
        </motion.span>
      ) : (
        <span className="h-4 w-4" />
      )}
    </button>
  );
}

/* ============================================================
   PRELOADER — architectural reveal sequence
   ============================================================ */

export function Preloader() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("constrex-intro")) {
      setDone(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    let raf = 0;
    const start = performance.now();
    const total = 1500;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / total);
      setProgress(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setTimeout(() => {
          setDone(true);
          sessionStorage.setItem("constrex-intro", "1");
          document.documentElement.style.overflow = "";
        }, 320);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.85, ease: [0.7, 0, 0.2, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[rgb(var(--paper))]"
        >
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative flex flex-col items-center gap-8">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="display text-[clamp(2.6rem,9vw,6rem)] tracking-[0.16em]"
              >
                CONSTREX
              </motion.h1>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col items-center gap-4"
            >
              <p className="eyebrow">Architecture · Engineering · Construction</p>
              <div className="h-px w-56 overflow-hidden bg-[rgb(var(--line)/0.15)]">
                <motion.div
                  className="h-full bg-[rgb(var(--bronze))]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="font-mono text-[0.6rem] tracking-[0.3em] text-[rgb(var(--ink)/0.45)]">
                {String(progress).padStart(3, "0")} — ISLAMABAD
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.documentElement.classList.add("cursor-none-desktop");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const el = (e.target as HTMLElement)?.closest<HTMLElement>("[data-cursor]");
      if (el) {
        setLabel(el.dataset.cursor || "");
        setActive(true);
      } else {
        const interactive = (e.target as HTMLElement)?.closest("a,button,input,select,textarea,[role=button]");
        setActive(Boolean(interactive));
        setLabel(null);
      }
    };

    const loop = () => {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      if (dot.current) dot.current.style.transform = `translate3d(${mx - 2.5}px, ${my - 2.5}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("cursor-none-desktop");
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[95] hidden md:block">
      <div ref={dot} className="absolute h-[5px] w-[5px] rounded-full bg-[rgb(var(--bronze))]" />
      <div
        ref={ring}
        className={cn(
          "absolute flex items-center justify-center rounded-full border transition-all duration-400 ease-out",
          label
            ? "h-24 w-24 border-transparent bg-[rgb(var(--bronze))] text-[rgb(var(--bone))]"
            : active
              ? "h-12 w-12 border-[rgb(var(--bronze))]"
              : "h-7 w-7 border-[rgb(var(--ink)/0.28)]",
        )}
      >
        {label && (
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em]">{label}</span>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   HEADER + MEGA NAV
   ============================================================ */

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  useEffect(() => {
    setMobile(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const allTop = nav.map((n) => ({ label: n.label, href: "href" in n ? n.href : undefined }));

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-[rgb(var(--ink))] focus:px-4 focus:py-2 focus:text-[rgb(var(--bone))]"
      >
        Skip to content
      </a>

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
        onMouseLeave={() => setOpenMenu(null)}
        className={cn(
          "fixed inset-x-0 top-0 z-[80] transition-all duration-700",
          scrolled ? "py-2" : "py-4",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-5 transition-all duration-700 md:px-8",
            scrolled && "glass mx-3 py-2 md:mx-6",
          )}
        >
          <Link href="/" className="group flex shrink-0 items-baseline gap-2" aria-label="CONSTREX home">
            <span className="display text-xl tracking-[0.18em] md:text-2xl">CONSTREX</span>
            <span className="hidden font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[rgb(var(--ink)/0.45)] transition-colors duration-500 group-hover:text-[rgb(var(--bronze))] sm:block">
              (Pvt.) Ltd
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
            {nav.map((item) => {
              const href = "href" in item ? item.href : undefined;
              const active = href
                ? pathname.startsWith(href)
                : item.children?.some((c) => pathname.startsWith(c.href));
              return (
                <div key={item.label} onMouseEnter={() => setOpenMenu(item.label)}>
                  <Link
                    href={href ?? item.children?.[0].href ?? "/"}
                    className={cn(
                      "relative px-3.5 py-3 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors duration-400",
                      active ? "text-[rgb(var(--ink))]" : "text-[rgb(var(--ink)/0.6)] hover:text-[rgb(var(--ink))]",
                    )}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute inset-x-3.5 bottom-1.5 h-px bg-[rgb(var(--bronze))]" />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${company.phoneDial}`}
              className="hidden font-mono text-[0.68rem] tracking-[0.14em] text-[rgb(var(--ink)/0.7)] transition-colors hover:text-[rgb(var(--bronze))] lg:block"
            >
              {company.phone}
            </a>
            <ThemeToggle />
            <div className="hidden sm:block">
              <Cta href="/contact" variant="outline" magnetic={false} className="!px-5 !py-3 !text-[0.65rem]">
                Start a project
              </Cta>
            </div>
            <button
              type="button"
              onClick={() => setMobile((v) => !v)}
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-[rgb(var(--line)/0.18)] xl:hidden"
            >
              <span
                className={cn(
                  "h-px w-4 bg-[rgb(var(--ink))] transition-all duration-400",
                  mobile && "translate-y-[3.5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "h-px w-4 bg-[rgb(var(--ink))] transition-all duration-400",
                  mobile && "-translate-y-[3.5px] -rotate-45",
                )}
              />
            </button>
          </div>
        </div>

        {/* Mega panel */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              key={openMenu}
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-full hidden justify-center px-6 pt-3 xl:flex"
            >
              <div className="glass w-full max-w-[1180px] p-8 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.4)]">
                <div className="mb-6 flex items-center justify-between border-b border-[rgb(var(--line)/0.12)] pb-4">
                  <p className="eyebrow">{openMenu}</p>
                  <Link
                    href="/site-map"
                    className="link-underline font-mono text-[0.6rem] uppercase tracking-[0.2em] text-[rgb(var(--ink)/0.5)]"
                  >
                    Full index
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-x-10 gap-y-1">
                  {nav
                    .find((n) => n.label === openMenu)
                    ?.children?.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="group flex items-start justify-between gap-6 border-b border-[rgb(var(--line)/0.07)] py-3.5 transition-colors duration-400 hover:bg-[rgb(var(--line)/0.04)]"
                      >
                        <span>
                          <span className="block text-[0.95rem] transition-colors duration-400 group-hover:text-[rgb(var(--bronze))]">
                            {c.label}
                          </span>
                          <span className="mt-0.5 block text-[0.78rem] text-[rgb(var(--ink)/0.48)]">
                            {c.desc}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="mt-1 h-3.5 w-3.5 shrink-0 -translate-x-1 opacity-0 transition-all duration-400 group-hover:translate-x-0 group-hover:opacity-100"
                          strokeWidth={1.4}
                        />
                      </Link>
                    ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[75] overflow-y-auto bg-[rgb(var(--paper))] px-5 pb-20 pt-28 xl:hidden"
          >
            <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
            <div className="relative flex flex-col gap-9">
              {nav.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="eyebrow mb-3">{String(i + 1).padStart(2, "0")}</p>
                  {"href" in item && item.href ? (
                    <Link href={item.href} className="display text-3xl">
                      {item.label}
                    </Link>
                  ) : (
                    <ul className="flex flex-col divide-y divide-[rgb(var(--line)/0.1)]">
                      {item.children?.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="flex items-center justify-between gap-4 py-3 text-[1.05rem]"
                          >
                            {c.label}
                            <ArrowUpRight className="h-4 w-4 text-[rgb(var(--ink)/0.35)]" strokeWidth={1.4} />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
              <div className="mt-4 flex flex-col gap-3 border-t border-[rgb(var(--line)/0.12)] pt-8">
                <a href={`tel:${company.phoneDial}`} className="display text-2xl">{company.phone}</a>
                <a href={`mailto:${company.email}`} className="text-sm text-[rgb(var(--ink)/0.6)]">
                  {company.email}
                </a>
                <p className="text-sm text-[rgb(var(--ink)/0.5)]">{company.addressFull}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp + mobile call */}
      <Magnetic strength={0.2} className="fixed bottom-6 right-5 z-[70] no-print">
        <a
          href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
            "Hello CONSTREX, I would like to discuss a project.",
          )}`}
          target="_blank"
          rel="noreferrer"
          data-cursor="Chat"
          aria-label="Chat on WhatsApp"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[rgb(var(--ink))] text-[rgb(var(--bone))] shadow-[0_18px_44px_-14px_rgba(0,0,0,0.55)] transition-colors duration-500 hover:bg-[rgb(var(--bronze))]"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.19-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.25 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.72 2.63 4.18 3.69.58.25 1.04.4 1.4.51.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z" />
          </svg>
        </a>
      </Magnetic>

      <nav aria-label="Section index" className="sr-only">
        {allTop.map((t) => (
          <span key={t.label}>{t.label}</span>
        ))}
      </nav>
    </>
  );
}

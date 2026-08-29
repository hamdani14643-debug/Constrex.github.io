"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, Minimize2, Send, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; content: string; links?: { label: string; href: string }[] };

const SUGGESTIONS = [
  "What does construction cost in Islamabad?",
  "I have a 1-kanal plot — where do I start?",
  "What is included in gray structure?",
  "Can you build while I'm abroad?",
  "Prepare a BOQ for my drawings",
];

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "I am the CONSTREX advisor. Ask me about cost, gray structure scope, timelines, BOQ preparation or how we deliver for overseas clients. I answer from our published technical standards — and I will tell you when something needs an engineer.",
      links: [
        { label: "AI Cost Estimator", href: "/tools/estimator" },
        { label: "Construction Process", href: "/process" },
      ],
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  const sessionRef = useRef<string>("");

  useEffect(() => {
    if (!sessionRef.current) {
      sessionRef.current =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `s-${Date.now()}`;
    }
  }, []);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, open]);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    setMsgs((m) => [...m, { role: "user", content: q }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, sessionId: sessionRef.current }),
      });
      const json = await res.json();
      setMsgs((m) => [
        ...m,
        {
          role: "assistant",
          content: json.answer ?? "Let me route that to an engineer — please send it to info@constrex.com.pk.",
          links: json.links ?? [],
        },
      ]);
    } catch {
      setMsgs((m) => [
        ...m,
        { role: "assistant", content: "Connection interrupted. Please call +92 315 5577838 or email info@constrex.com.pk." },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close advisor" : "Open the CONSTREX advisor"}
        data-cursor="Ask"
        className="no-print fixed bottom-6 left-5 z-[72] flex h-14 items-center gap-3 rounded-full bg-[rgb(var(--ink))] px-5 text-[rgb(var(--bone))] shadow-[0_18px_44px_-14px_rgba(0,0,0,0.55)] transition-colors duration-500 hover:bg-[rgb(var(--bronze))] md:left-6"
      >
        {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Sparkles className="h-5 w-5" strokeWidth={1.5} />}
        <span className="hidden font-mono text-[0.62rem] uppercase tracking-[0.2em] sm:block">
          {open ? "Close" : "Ask CONSTREX"}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "no-print fixed z-[71] flex flex-col overflow-hidden border border-[rgb(var(--line)/0.14)] bg-[rgb(var(--paper))] shadow-[0_50px_120px_-30px_rgba(0,0,0,0.6)]",
              expanded
                ? "inset-x-3 bottom-3 top-16 md:inset-x-auto md:right-6 md:top-20 md:h-[calc(100vh-7rem)] md:w-[30rem]"
                : "bottom-24 left-3 right-3 h-[27rem] md:left-6 md:right-auto md:w-[24rem]",
            )}
            role="dialog"
            aria-label="CONSTREX advisor"
          >
            <div className="flex items-center justify-between border-b border-[rgb(var(--line)/0.12)] px-5 py-3.5">
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-[rgb(var(--bronze))]">
                  CONSTREX Advisor
                </p>
                <p className="mt-0.5 text-[0.7rem] text-[rgb(var(--ink)/0.5)]">
                  Answers from our published standards
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-label={expanded ? "Collapse" : "Expand"}
                className="flex h-8 w-8 items-center justify-center border border-[rgb(var(--line)/0.16)] transition-colors hover:border-[rgb(var(--bronze))]"
              >
                {expanded ? <Minimize2 className="h-3.5 w-3.5" strokeWidth={1.5} /> : <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />}
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
              {msgs.map((m, i) => (
                <div key={i} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
                  <div
                    className={cn(
                      "max-w-[85%] space-y-3 px-4 py-3 text-[0.86rem] leading-relaxed",
                      m.role === "user"
                        ? "bg-[rgb(var(--ink))] text-[rgb(var(--bone))]"
                        : "border border-[rgb(var(--line)/0.12)] bg-[rgb(var(--line)/0.03)] text-[rgb(var(--ink)/0.82)]",
                    )}
                  >
                    <p className="pretty whitespace-pre-line">{m.content}</p>
                    {m.links && m.links.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {m.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            className="border border-[rgb(var(--bronze)/0.45)] px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-[rgb(var(--bronze))] transition-colors hover:bg-[rgb(var(--bronze))] hover:text-[rgb(var(--bone))]"
                          >
                            {l.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {busy && (
                <div className="flex gap-1.5 px-1">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--bronze))]"
                      animate={{ opacity: [0.25, 1, 0.25] }}
                      transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18 }}
                    />
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="border-t border-[rgb(var(--line)/0.12)] px-5 py-3">
              <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => ask(s)}
                    className="shrink-0 border border-[rgb(var(--line)/0.16)] px-3 py-1.5 text-[0.66rem] text-[rgb(var(--ink)/0.6)] transition-colors hover:border-[rgb(var(--bronze))] hover:text-[rgb(var(--ink))]"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  ask(input);
                }}
                className="flex items-center gap-2"
              >
                <label htmlFor="advisor-input" className="sr-only">
                  Ask a question
                </label>
                <input
                  id="advisor-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about cost, scope, timeline…"
                  className="w-full border-b border-[rgb(var(--line)/0.2)] bg-transparent py-2 text-[0.86rem] outline-none focus:border-[rgb(var(--bronze))]"
                />
                <button
                  type="submit"
                  disabled={busy}
                  aria-label="Send"
                  className="flex h-9 w-9 shrink-0 items-center justify-center bg-[rgb(var(--ink))] text-[rgb(var(--bone))] transition-colors hover:bg-[rgb(var(--bronze))] disabled:opacity-50"
                >
                  <Send className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

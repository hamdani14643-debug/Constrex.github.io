"use client";

import { useState } from "react";
import { Field, FormStatus, SubmitButton } from "@/components/ui";
import { Reveal } from "@/components/motion";

type State = "idle" | "loading" | "done" | "error";

function useIntake(kind: string) {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState("loading");
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...raw, kind }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Submission failed");
      setState("done");
      setMessage(json.message ?? "Received.");
      setReference(json.reference ?? "");
      form.reset();
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Please try again or call +92 315 5577838.");
    }
  }

  return { state, message, reference, submit };
}

const gridClass = "grid gap-x-10 gap-y-8 md:grid-cols-2";

/* ============================================================
   GENERAL PROJECT ENQUIRY
   ============================================================ */

export function LeadForm({ defaultService }: { defaultService?: string }) {
  const { state, message, reference, submit } = useIntake("lead");

  return (
    <form onSubmit={submit} className="flex flex-col gap-8" noValidate={false}>
      <div className={gridClass}>
        <Field label="Full name" name="name" required placeholder="Your name" half />
        <Field label="Email" name="email" type="email" required placeholder="you@email.com" half />
        <Field label="Phone / WhatsApp" name="phone" type="tel" required placeholder="+92 3xx xxxxxxx" half />
        <Field label="City" name="city" placeholder="Islamabad" half />
        <Field label="Company / organisation" name="company" placeholder="Optional" half />
        <Field
          label="Service required"
          name="service"
          options={[
            "Turnkey Construction",
            "Gray Structure",
            "Architecture",
            "Interior Design",
            "Exterior & Facade",
            "MEP Engineering",
            "Landscape Design",
            "Smart Homes",
            "Luxury Furnishing",
            "Renovation & Remodelling",
            "Construction Consultancy",
            "Project Management",
            "BOQ Preparation",
            "Cost Estimation",
          ]}
          defaultValue={defaultService}
          half
        />
        <Field
          label="Project segment"
          name="segment"
          options={["Residential", "Commercial", "Industrial", "Infrastructure", "Institutional", "Not yet decided"]}
          half
        />
        <Field
          label="Plot size"
          name="plotSize"
          options={["Under 5 marla", "5 – 10 marla", "1 – 2 kanal", "4 – 8 kanal", "1 acre or more", "Commercial / industrial plot"]}
          half
        />
        <Field
          label="Indicative budget"
          name="budget"
          options={["Under PKR 50 lakh", "PKR 50 lakh – 1 crore", "PKR 1 – 3 crore", "PKR 3 – 10 crore", "Above PKR 10 crore", "Not yet established"]}
          half
        />
      </div>
      <Field
        label="Tell us about the project"
        name="message"
        textarea
        rows={5}
        placeholder="Plot location and size, intended covered area, whether drawings exist, your target timeline, and anything specific to the brief."
      />
      <div className="flex flex-wrap items-center gap-6">
        <SubmitButton state={state} label="Send enquiry" />
        <p className="max-w-sm text-[0.74rem] leading-relaxed text-[rgb(var(--ink)/0.45)]">
          We respond to written enquiries within one business day. Your information is used only to respond to this
          enquiry — see our Privacy Policy.
        </p>
      </div>
      <FormStatus state={state} message={message} />
      {reference && (
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[rgb(var(--bronze))]">
          Reference {reference}
        </p>
      )}
    </form>
  );
}

/* ============================================================
   BOQ REQUEST
   ============================================================ */

export function BoqForm() {
  const { state, message, reference, submit } = useIntake("boq");
  return (
    <form onSubmit={submit} className="flex flex-col gap-8" id="request">
      <div className={gridClass}>
        <Field label="Full name" name="name" required placeholder="Your name" half />
        <Field label="Email" name="email" type="email" required placeholder="you@email.com" half />
        <Field label="Phone / WhatsApp" name="phone" type="tel" required placeholder="+92 3xx xxxxxxx" half />
        <Field label="City" name="city" placeholder="Islamabad" half />
        <Field label="Project name / reference" name="projectName" placeholder="e.g. DHA Phase 6 villa" half />
        <Field
          label="Document required"
          name="documentType"
          options={[
            "Detailed BOQ with rate analysis",
            "Preliminary estimate",
            "Tender documentation package",
            "Cost verification of another quotation",
            "Variation / additional works valuation",
            "Final account preparation",
          ]}
          half
        />
      </div>
      <fieldset className="flex items-center gap-3 border-t border-[rgb(var(--line)/0.12)] pt-6">
        <input id="hasDrawings" name="hasDrawings" type="checkbox" value="true" className="h-4 w-4 accent-[rgb(var(--bronze))]" />
        <label htmlFor="hasDrawings" className="text-[0.9rem] text-[rgb(var(--ink)/0.7)]">
          Drawings are available (architectural and/or structural)
        </label>
      </fieldset>
      <Field
        label="Scope details"
        name="details"
        textarea
        rows={5}
        placeholder="Covered area by level, specification standard, scope inclusions and exclusions, and the purpose of the document (tender, financing, verification)."
      />
      <div className="flex flex-wrap items-center gap-6">
        <SubmitButton state={state} label="Request BOQ" />
        <p className="max-w-sm text-[0.74rem] leading-relaxed text-[rgb(var(--ink)/0.45)]">
          A preliminary budget opinion is free. A measured, rate-analysed BOQ is a professional deliverable and is
          charged as a fee, credited against the construction contract if we are appointed.
        </p>
      </div>
      <FormStatus state={state} message={message} />
      {reference && (
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[rgb(var(--bronze))]">
          Reference {reference}
        </p>
      )}
    </form>
  );
}

/* ============================================================
   CAREERS
   ============================================================ */

export function CareerForm({ roles, defaultRole }: { roles: readonly string[]; defaultRole?: string }) {
  const { state, message, reference, submit } = useIntake("career");
  return (
    <form onSubmit={submit} className="flex flex-col gap-8">
      <div className={gridClass}>
        <Field label="Full name" name="name" required placeholder="Your name" half />
        <Field label="Email" name="email" type="email" required placeholder="you@email.com" half />
        <Field label="Phone / WhatsApp" name="phone" type="tel" required placeholder="+92 3xx xxxxxxx" half />
        <Field label="Role applied for" name="role" options={roles} defaultValue={defaultRole} required half />
        <Field label="Years of experience" name="experienceYears" type="number" placeholder="5" half />
        <Field label="Current location" name="location" placeholder="Islamabad" half />
        <Field label="Portfolio / LinkedIn URL" name="portfolioUrl" placeholder="https://" half />
      </div>
      <Field
        label="Why CONSTREX"
        name="note"
        textarea
        rows={5}
        placeholder="Tell us about a project you delivered, a problem you solved on site, and the standard you hold yourself to."
      />
      <div className="flex flex-wrap items-center gap-6">
        <SubmitButton state={state} label="Submit application" />
        <p className="max-w-sm text-[0.74rem] leading-relaxed text-[rgb(var(--ink)/0.45)]">
          Every application receives a written reference number. Shortlisted candidates are contacted within ten
          working days.
        </p>
      </div>
      <FormStatus state={state} message={message} />
      {reference && (
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[rgb(var(--bronze))]">
          Application reference {reference}
        </p>
      )}
    </form>
  );
}

/* ============================================================
   VENDOR REGISTRATION
   ============================================================ */

export function VendorForm({ categories }: { categories: readonly string[] }) {
  const { state, message, reference, submit } = useIntake("vendor");
  return (
    <form onSubmit={submit} className="flex flex-col gap-8">
      <div className={gridClass}>
        <Field label="Company name" name="company" required placeholder="Registered company name" half />
        <Field label="Contact person" name="contactName" required placeholder="Full name" half />
        <Field label="Email" name="email" type="email" required placeholder="you@company.com" half />
        <Field label="Phone / WhatsApp" name="phone" type="tel" required placeholder="+92 3xx xxxxxxx" half />
        <Field label="Supply category" name="category" options={categories} required half />
        <Field label="City / region" name="city" placeholder="Islamabad" half />
        <Field label="NTN / STR" name="ntn" placeholder="Optional at registration" half />
      </div>
      <Field
        label="Capability statement"
        name="capacity"
        textarea
        rows={5}
        placeholder="Monthly supply or fabrication capacity, brands or grades supplied, certifications held (ISO, mill test certificates), and two references with project scale."
      />
      <div className="flex flex-wrap items-center gap-6">
        <SubmitButton state={state} label="Register interest" />
        <p className="max-w-sm text-[0.74rem] leading-relaxed text-[rgb(var(--ink)/0.45)]">
          Registration is not approval. Prequalification requires documentary evidence — test certificates, mix
          designs or workshop capability — depending on category.
        </p>
      </div>
      <FormStatus state={state} message={message} />
      {reference && (
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[rgb(var(--bronze))]">
          Vendor reference {reference}
        </p>
      )}
    </form>
  );
}

/* ============================================================
   TENDER SUBMISSION
   ============================================================ */

export function TenderForm({ tenders }: { tenders: readonly { ref: string; title: string }[] }) {
  const { state, message, reference, submit } = useIntake("tender");
  return (
    <form onSubmit={submit} className="flex flex-col gap-8">
      <div className={gridClass}>
        <Field label="Company name" name="company" required placeholder="Registered company name" half />
        <Field label="Contact person" name="contactName" required placeholder="Full name" half />
        <Field label="Email" name="email" type="email" required placeholder="you@company.com" half />
        <Field label="Phone / WhatsApp" name="phone" type="tel" required placeholder="+92 3xx xxxxxxx" half />
        <Field
          label="Enquiry reference"
          name="tenderRef"
          options={tenders.map((t) => `${t.ref} — ${t.title.slice(0, 46)}`)}
          required
          half
        />
        <Field label="Indicative bid value (PKR)" name="bidValue" type="number" placeholder="0" half />
      </div>
      <Field
        label="Submission summary"
        name="message"
        textarea
        rows={5}
        placeholder="Scope you will undertake, lead times, relevant experience, certifications and any exclusions or qualifications."
      />
      <div className="flex flex-wrap items-center gap-6">
        <SubmitButton state={state} label="Submit interest" />
        <p className="max-w-sm text-[0.74rem] leading-relaxed text-[rgb(var(--ink)/0.45)]">
          Interest submitted through this portal is an expression of interest, not a bid. Formal tender documents are
          issued to prequalified vendors.
        </p>
      </div>
      <FormStatus state={state} message={message} />
      {reference && (
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[rgb(var(--bronze))]">
          Submission reference {reference}
        </p>
      )}
    </form>
  );
}

export function FormPanel({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <div className="border border-[rgb(var(--line)/0.14)] bg-[rgb(var(--paper))] p-8 md:p-12">
        <p className="eyebrow mb-4">{title}</p>
        <p className="pretty mb-10 max-w-2xl text-[0.98rem] leading-relaxed text-[rgb(var(--ink)/0.64)]">{lead}</p>
        {children}
      </div>
    </Reveal>
  );
}

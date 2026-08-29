import { z } from "zod";
import { db } from "@/db";
import {
  leads,
  quotations,
  boqRequests,
  jobApplications,
  vendorApplications,
  tenderSubmissions,
} from "@/db/schema";
import { reference } from "@/lib/utils";
import { specBands, cityFactors, scopeMultipliers } from "@/lib/content";

const phoneRule = /^[+0-9\s()-]{7,25}$/;

const base = {
  name: z.string().min(2, "Please enter your full name").max(180),
  email: z.string().email("Please enter a valid email address").max(200),
  phone: z.string().regex(phoneRule, "Please enter a valid phone number"),
};

export const schemas = {
  lead: z.object({
    ...base,
    city: z.string().max(120).optional(),
    company: z.string().max(180).optional(),
    service: z.string().max(160).optional(),
    segment: z.string().max(80).optional(),
    plotSize: z.string().max(80).optional(),
    budget: z.string().max(80).optional(),
    message: z.string().max(4000).optional(),
    source: z.string().max(80).optional(),
  }),
  quotation: z.object({
    ...base,
    scope: z.string().min(2).max(160),
    coveredArea: z.coerce.number().min(100).max(1000000),
    specification: z.string().min(2).max(60),
    city: z.string().max(120).optional(),
    estimateLow: z.coerce.number().optional(),
    estimateHigh: z.coerce.number().optional(),
    estimateRate: z.coerce.number().optional(),
    notes: z.string().max(4000).optional(),
  }),
  boq: z.object({
    ...base,
    projectName: z.string().max(200).optional(),
    city: z.string().max(120).optional(),
    documentType: z.string().max(120).optional(),
    hasDrawings: z.coerce.boolean().optional(),
    details: z.string().max(4000).optional(),
  }),
  career: z.object({
    ...base,
    role: z.string().min(2).max(180),
    experienceYears: z.coerce.number().min(0).max(60).optional(),
    location: z.string().max(140).optional(),
    portfolioUrl: z.string().max(300).optional(),
    note: z.string().max(4000).optional(),
  }),
  vendor: z.object({
    company: z.string().min(2, "Company name is required").max(200),
    contactName: base.name,
    email: base.email,
    phone: z.string().regex(phoneRule, "Please enter a valid phone number"),
    category: z.string().min(2).max(160),
    city: z.string().max(120).optional(),
    ntn: z.string().max(80).optional(),
    capacity: z.string().max(4000).optional(),
  }),
  tender: z.object({
    company: z.string().min(2).max(200),
    contactName: base.name,
    email: base.email,
    phone: z.string().regex(phoneRule, "Please enter a valid phone number"),
    tenderRef: z.string().min(2).max(120),
    bidValue: z.coerce.number().min(0).optional(),
    message: z.string().max(4000).optional(),
  }),
} as const;

export type FormKind = keyof typeof schemas;

export function isFormKind(value: unknown): value is FormKind {
  return typeof value === "string" && value in schemas;
}

/** Lead scoring — priority for larger, well-specified, local enquiries. */
export function scoreLead(input: {
  segment?: string;
  plotSize?: string;
  budget?: string;
  city?: string;
  service?: string;
}) {
  let score = 30;
  const budgetBands: Record<string, number> = {
    "Under PKR 50 lakh": 5,
    "PKR 50 lakh – 1 crore": 12,
    "PKR 1 – 3 crore": 22,
    "PKR 3 – 10 crore": 34,
    "Above PKR 10 crore": 40,
  };
  const sizeBands: Record<string, number> = {
    "Under 5 marla": 4,
    "5 – 10 marla": 10,
    "1 – 2 kanal": 22,
    "4 – 8 kanal": 30,
    "1 acre or more": 36,
    "Commercial / industrial plot": 32,
  };
  score += budgetBands[input.budget ?? ""] ?? 0;
  score += sizeBands[input.plotSize ?? ""] ?? 0;
  if (["Turnkey Construction", "Gray Structure", "Construction Consultancy"].includes(input.service ?? "")) score += 8;
  if (["Islamabad", "Rawalpindi", "Lahore"].includes(input.city ?? "")) score += 6;
  return Math.max(1, Math.min(100, score));
}

export async function persist(kind: FormKind, payload: unknown) {
  const ref = reference("CX");
  switch (kind) {
    case "lead": {
      const d = schemas.lead.parse(payload);
      const score = scoreLead(d);
      const [row] = await db
        .insert(leads)
        .values({
          reference: ref,
          name: d.name,
          email: d.email,
          phone: d.phone,
          city: d.city,
          company: d.company,
          service: d.service,
          segment: d.segment,
          plotSize: d.plotSize,
          budget: d.budget,
          message: d.message,
          source: d.source ?? "website",
          score,
          status: score >= 70 ? "priority" : "new",
        })
        .returning({ id: leads.id, reference: leads.reference, score: leads.score });
      return row;
    }
    case "quotation": {
      const d = schemas.quotation.parse(payload);
      const [row] = await db
        .insert(quotations)
        .values({
          reference: ref,
          name: d.name,
          email: d.email,
          phone: d.phone,
          scope: d.scope,
          coveredArea: String(d.coveredArea),
          specification: d.specification,
          city: d.city,
          estimateLow: d.estimateLow,
          estimateHigh: d.estimateHigh,
          estimateRate: d.estimateRate,
          notes: d.notes,
          status: "issued-indicative",
        })
        .returning({ id: quotations.id, reference: quotations.reference });
      return row;
    }
    case "boq": {
      const d = schemas.boq.parse(payload);
      const [row] = await db
        .insert(boqRequests)
        .values({
          reference: ref,
          name: d.name,
          email: d.email,
          phone: d.phone,
          projectName: d.projectName,
          city: d.city,
          documentType: d.documentType,
          hasDrawings: Boolean(d.hasDrawings),
          details: d.details,
        })
        .returning({ id: boqRequests.id, reference: boqRequests.reference });
      return row;
    }
    case "career": {
      const d = schemas.career.parse(payload);
      const [row] = await db
        .insert(jobApplications)
        .values({
          reference: ref,
          name: d.name,
          email: d.email,
          phone: d.phone,
          role: d.role,
          experienceYears: d.experienceYears,
          location: d.location,
          portfolioUrl: d.portfolioUrl,
          note: d.note,
        })
        .returning({ id: jobApplications.id, reference: jobApplications.reference });
      return row;
    }
    case "vendor": {
      const d = schemas.vendor.parse(payload);
      const [row] = await db
        .insert(vendorApplications)
        .values({
          reference: ref,
          company: d.company,
          contactName: d.contactName,
          email: d.email,
          phone: d.phone,
          category: d.category,
          city: d.city,
          ntn: d.ntn,
          capacity: d.capacity,
        })
        .returning({ id: vendorApplications.id, reference: vendorApplications.reference });
      return row;
    }
    case "tender": {
      const d = schemas.tender.parse(payload);
      const [row] = await db
        .insert(tenderSubmissions)
        .values({
          reference: ref,
          company: d.company,
          contactName: d.contactName,
          email: d.email,
          phone: d.phone,
          tenderRef: d.tenderRef,
          bidValue: d.bidValue != null ? String(d.bidValue) : null,
          message: d.message,
        })
        .returning({ id: tenderSubmissions.id, reference: tenderSubmissions.reference });
      return row;
    }
    default:
      throw new Error("Unsupported form");
  }
}

/* ============================================================
   COST MODEL — shared by estimator API and UI
   ============================================================ */

export type EstimateInput = {
  coveredArea: number;
  basementArea?: number;
  city: string;
  specification: string;
  scope: string;
  pool?: boolean;
  lift?: boolean;
  smart?: boolean;
  solar?: number;
  landscapeArea?: number;
};

export function computeEstimate(input: EstimateInput) {
  const band = specBands.find((b) => b.label === input.specification) ?? specBands[1];
  const cityFactor = cityFactors[input.city] ?? 1;
  const scopeFactor = scopeMultipliers[input.scope] ?? 1;

  const basementFactor = input.basementArea ? 1.55 : 1;
  const basementArea = input.basementArea ?? 0;

  const baseRate = band.rate * cityFactor * scopeFactor;
  const areaRate = baseRate * basementFactor;

  const structure = (input.coveredArea * baseRate + basementArea * band.rate * cityFactor * 1.55 * scopeFactor) || 0;

  const addOns: { label: string; amount: number }[] = [];
  if (input.pool) addOns.push({ label: "Swimming pool & water treatment", amount: 4200000 });
  if (input.lift) addOns.push({ label: "Lift / elevator supply & install", amount: 4800000 });
  if (input.smart) addOns.push({ label: "Smart home automation & cabling", amount: 2600000 });
  if (input.solar && input.solar > 0) addOns.push({ label: `Solar PV ${input.solar} kWp grid-tied`, amount: input.solar * 320000 });
  if (input.landscapeArea && input.landscapeArea > 0)
    addOns.push({ label: `Landscape works, ${input.landscapeArea} sq yd`, amount: input.landscapeArea * 5200 });

  const addOnTotal = addOns.reduce((s, a) => s + a.amount, 0);
  const subtotal = structure + addOnTotal;
  const design = input.scope.startsWith("Turnkey") ? subtotal * 0.06 : subtotal * 0.04;
  const contingency = subtotal * 0.07;

  const total = subtotal + design + contingency;
  const perSqft = input.coveredArea + basementArea > 0 ? total / (input.coveredArea + basementArea) : 0;

  // Duration model
  const areaMonths = Math.max(6, Math.round((input.coveredArea + basementArea) / 1400));
  const specMonths = band.key === "signature" ? 7 : band.key === "luxury" ? 5 : band.key === "premium" ? 3 : 1;
  const scopeMonths = input.scope.startsWith("Turnkey") ? 5 : 1;
  const basementMonths = basementArea ? 3 : 0;
  const designMonths = input.scope.startsWith("Turnkey") ? 4 : 1;
  const months = Math.min(48, areaMonths + specMonths + scopeMonths + basementMonths + designMonths);

  return {
    band: band.label,
    rate: Math.round(areaRate),
    structure: Math.round(structure),
    addOns: addOns.map((a) => ({ ...a, amount: Math.round(a.amount) })),
    design: Math.round(design),
    contingency: Math.round(contingency),
    low: Math.round(total * 0.93),
    high: Math.round(total * 1.09),
    total: Math.round(total),
    perSqft: Math.round(perSqft),
    months,
    disclaimer:
      "Indicative only. Derived from published market ranges and stated assumptions. Not a quotation. A binding price requires drawings and a measured bill of quantities.",
  };
}

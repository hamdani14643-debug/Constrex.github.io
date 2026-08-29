import { NextResponse } from "next/server";
import { db } from "@/db";
import { assistantThreads } from "@/db/schema";
import { company } from "@/lib/site";
import { specBands } from "@/lib/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Intent = {
  id: string;
  match: RegExp;
  answer: string;
  links?: { label: string; href: string }[];
};

const intents: Intent[] = [
  {
    id: "cost",
    match: /cost|price|rate|per square|per sq|budget|how much|estimate|expensive|quote/i,
    answer: `Construction cost in Pakistan is driven by specification, not just area. Our published indicative ranges for turnkey delivery are: ${specBands
      .map((b) => `${b.label} PKR ${b.rate.toLocaleString("en-US")}/sq ft`)
      .join(" · ")}. These are city-adjusted and exclude land, boundary walls, pools, lifts and solar unless stated.\n\nA square-foot rate is a guide, never a commitment. We issue a firm price only after drawings can be measured, through a rate-analysed bill of quantities.`,
    links: [
      { label: "AI Cost Estimator", href: "/tools/estimator" },
      { label: "Cost Estimation", href: "/cost-estimation" },
    ],
  },
  {
    id: "gray",
    match: /gray|grey structure|rcc|slab|foundation|structure only|frame|concrete|rebar|reinforce/i,
    answer:
      "Gray structure covers excavation, foundations, the RCC frame, slabs, staircases, blockwork, lintels, DPC and roof waterproofing, plus scaffolding, site safety and milestone quality documentation. Finishes, MEP fittings and joinery are excluded and priced separately.\n\nBefore every pour we verify bar diameter, spacing, cover, laps and formwork against the signed structural drawing, take cube samples, and issue a photographic pre-concealment record to you.",
    links: [
      { label: "Gray Structure", href: "/services/gray-structure" },
      { label: "Quality Checklist", href: "/blog/gray-structure-quality-checklist" },
    ],
  },
  {
    id: "turnkey",
    match: /turnkey|design.?build|complete|end to end|full package|one contract/i,
    answer:
      "A turnkey contract puts design, approvals, structure, MEP, finishes, joinery, furnishing and commissioning under one accountable contract with a single price and programme. Typical duration for a villa is fourteen to twenty-four months, with weekly written reporting and a live dashboard.",
    links: [
      { label: "Turnkey Construction", href: "/services/turnkey" },
      { label: "Client Portal", href: "/portal" },
    ],
  },
  {
    id: "overseas",
    match: /abroad|overseas|expat|outside pakistan|remote|from another country|dubai|uk|usa|canada|australia/i,
    answer:
      "Yes — a significant share of our clients live abroad. You get a named client manager, weekly written reports with photographs, a live project dashboard, scheduled video site walks in your time zone, timestamped digital approvals, and milestone-linked payments verified against measured progress. We welcome your independent engineer at any stage.",
    links: [
      { label: "Overseas Build Protocol", href: "/blog/overseas-pakistani-build-guide" },
      { label: "Client Portal", href: "/portal" },
    ],
  },
  {
    id: "boq",
    match: /boq|bill of quantit|rate analysis|taking off|measured|tender document/i,
    answer:
      "We prepare measured bills of quantities with description, unit, quantity and rate on every line, plus rate analysis for significant items, abstract of cost and a stated exclusions schedule. If we are subsequently appointed for construction, the BOQ fee is credited to the contract.\n\nA preliminary budget opinion is free. A measured BOQ is a professional deliverable and is charged.",
    links: [
      { label: "BOQ Preparation", href: "/boq" },
      { label: "Request a BOQ", href: "/boq#request" },
    ],
  },
  {
    id: "time",
    match: /how long|timeline|duration|months|when will|schedule|programme|deadline/i,
    answer:
      "As a guide: design and approvals three to six months; gray structure six to twelve months; services and finishes four to eight months; commissioning and snagging two to four weeks. A typical 1-kanal villa runs fourteen to twenty-four months design-to-handover depending on specification and basement. We issue a baseline programme with critical path, not a promise.",
    links: [
      { label: "Construction Process", href: "/process" },
      { label: "Timeline Calculator", href: "/tools/calculators#timeline" },
    ],
  },
  {
    id: "start",
    match: /start|begin|where do i|first step|kanal|marla|new house|build a house|plot/i,
    answer:
      "Start with a conversation, not a contract. Tell us the plot size and location, your intended covered area, your specification ambition and your budget band. We then carry out a site visit and feasibility review and give you an indicative cost opinion before you commit to any design fee.\n\nIf you would rather self-serve first, the AI Cost Estimator produces an indicative budget in about ninety seconds.",
    links: [
      { label: "AI Cost Estimator", href: "/tools/estimator" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    id: "approval",
    match: /cda|lda|approval|permit|by.?law|municipal|authority|noc/i,
    answer:
      "We prepare and submit approval drawings to the relevant development authority — CDA, LDA, RDA, GDA or the society concerned — and manage the process to approval. Statutory fees and timelines are set by the authority and are billed at actual. Building by-laws, coverage and setback limits shape the design before form is drawn.",
    links: [{ label: "Architecture", href: "/services/architecture" }],
  },
  {
    id: "interior",
    match: /interior|furniture|joinery|furnish|kitchen|wardrobe|design a room/i,
    answer:
      "Our interior studio delivers space planning, joinery construction drawings, lighting design with lux calculations, stone book-matching and tile layouts, FF&E procurement and final styling. Work is approved against a physical sample board before any fabrication begins.",
    links: [
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Luxury Furnishing", href: "/services/luxury-furnishing" },
    ],
  },
  {
    id: "insurance",
    match: /insur|warrant|liabilit|defect|retention|contract terms|payment terms/i,
    answer:
      "Every contract states scope and exclusions, contract sum, programme, milestone payments linked to verified progress, variation procedure, insurance, defects liability and dispute resolution. Contractor's all-risk and third-party liability cover are carried — clients should confirm limits applicable to their contract at appointment. Specific policy values are pending confirmation and marked as placeholders.",
    links: [{ label: "Terms of Engagement", href: "/terms" }],
  },
  {
    id: "sectors",
    match: /commercial|office|industrial|warehouse|factory|hospital|school|hotel|society|infrastructure/i,
    answer:
      "We deliver residential, commercial (offices, retail, hospitality, healthcare, education), industrial (warehousing, manufacturing, cold storage) and infrastructure (society roads, water, sewerage, electrification, public realm). Commercial and industrial work is underwritten by lease depth, floor-plate efficiency, clear span and operating cost.",
    links: [
      { label: "Commercial", href: "/sectors/commercial" },
      { label: "Industrial", href: "/sectors/industrial" },
      { label: "Infrastructure", href: "/sectors/infrastructure" },
    ],
  },
  {
    id: "renovation",
    match: /renovat|remodel|extension|existing house|rebuild|old house|repair|leak/i,
    answer:
      "Renovation is more demanding than new build. We begin with a structural condition assessment and a survey of existing services, then re-plan and rebuild with the same documentation and quality control as a new project. Nothing is demolished before we know what it is carrying.",
    links: [{ label: "Why Buildings Leak", href: "/blog/why-buildings-leak" }],
  },
  {
    id: "contact",
    match: /contact|call|phone|email|visit|office|address|where are you|location|whatsapp/i,
    answer: `You can reach us at ${company.phone}, by email at ${company.email}, on WhatsApp, or at ${company.addressFull}. Office hours are ${company.hours}. We respond to written enquiries within one business day.`,
    links: [{ label: "Contact", href: "/contact" }],
  },
  {
    id: "careers",
    match: /job|career|hiring|vacancy|apply|internship|work for you/i,
    answer:
      "We hire project managers, site and design engineers, quantity surveyors, interior designers and finishing supervisors, plus a two-year graduate engineer programme with rotations and a mentor. Applications are made through the Careers Portal with a written reference number issued on submission.",
    links: [{ label: "Careers Portal", href: "/careers" }],
  },
  {
    id: "vendor",
    match: /vendor|supplier|subcontract|supply to|partner with|tender|bid|prequalif/i,
    answer:
      "Suppliers and subcontractors register through the Vendor Portal with company details, category, NTN, capacity and references. Open enquiries are published on the Tender Portal. Prequalification requires test certificates, mix designs or workshop capability evidence depending on category.",
    links: [
      { label: "Vendor Registration", href: "/vendors" },
      { label: "Tender Portal", href: "/tender" },
    ],
  },
];

function recommend(text: string) {
  const t = text.toLowerCase();
  const picks: { label: string; href: string; why: string }[] = [];
  if (/house|villa|home|resid|kanal|marla|farmhouse/.test(t))
    picks.push({ label: "Residential", href: "/sectors/residential", why: "private residence delivery" });
  if (/office|plaza|shop|retail|hotel|hospital|school/.test(t))
    picks.push({ label: "Commercial", href: "/sectors/commercial", why: "income-producing property" });
  if (/warehouse|factory|industrial|storage/.test(t))
    picks.push({ label: "Industrial", href: "/sectors/industrial", why: "long-span engineering" });
  if (/garden|pool|landscap|outdoor|terrace/.test(t))
    picks.push({ label: "Landscape Design", href: "/services/landscape", why: "external works scope" });
  if (/smart|automat|security|camera|lighting scene/.test(t))
    picks.push({ label: "Smart Homes", href: "/services/smart-homes", why: "automation scope" });
  if (/interior|furnish|kitchen|wardrobe|joinery/.test(t))
    picks.push({ label: "Interior Design", href: "/services/interior-design", why: "interiors scope" });
  if (/cost|budget|price|estimate|boq/.test(t))
    picks.push({ label: "AI Cost Estimator", href: "/tools/estimator", why: "indicative budget model" });
  return picks.slice(0, 3);
}

export async function POST(request: Request) {
  let question = "";
  let sessionId = "anon";
  try {
    const body = (await request.json()) as { question?: string; sessionId?: string };
    question = (body.question ?? "").slice(0, 800);
    sessionId = (body.sessionId ?? "anon").slice(0, 80);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (!question.trim()) {
    return NextResponse.json({ error: "Please ask a question" }, { status: 400 });
  }

  const intent = intents.find((i) => i.match.test(question));
  const recs = recommend(question);

  let answer: string;
  if (intent) {
    answer = intent.answer;
  } else {
    answer =
      "That question needs a person rather than a rule. Here is what I can tell you generally: we deliver architecture, gray structure, turnkey construction, MEP, interiors and landscape across Pakistan, priced through a measured bill of quantities, and we report weekly in writing.\n\nFor anything specific to your plot, structure or existing drawings, send details to " +
      company.email +
      " or call " +
      company.phone +
      " and an engineer will respond within one business day.";
  }

  const links = [
    ...(intent?.links ?? []),
    ...recs.filter((r) => !(intent?.links ?? []).some((l) => l.href === r.href)).map((r) => ({ label: r.label, href: r.href })),
  ].slice(0, 4);

  try {
    await db.insert(assistantThreads).values({
      sessionId,
      question,
      answer,
      intent: intent?.id ?? "fallback",
    });
  } catch {
    // Advisory logging must never break the conversation.
  }

  return NextResponse.json({ answer, links, intent: intent?.id ?? "fallback" });
}

import { NextResponse } from "next/server";
import { disciplines, sectors, journal, projectProfiles } from "@/lib/content";

export const runtime = "nodejs";

type Hit = { title: string; href: string; type: string; excerpt: string };

const index: Hit[] = [
  ...disciplines.map((d) => ({
    title: d.title,
    href: `/services/${d.slug}`,
    type: "Capability",
    excerpt: d.summary,
  })),
  ...sectors.map((s) => ({
    title: s.title,
    href: `/sectors/${s.slug}`,
    type: "Sector",
    excerpt: s.summary,
  })),
  ...projectProfiles.map((p) => ({
    title: p.title,
    href: `/projects/${p.slug}`,
    type: "Project",
    excerpt: p.narrative,
  })),
  ...journal.map((j) => ({
    title: j.title,
    href: `/blog/${j.slug}`,
    type: "Journal",
    excerpt: j.excerpt,
  })),
  { title: "About CONSTREX", href: "/about", type: "Company", excerpt: "Who we are and how the firm is built." },
  { title: "Company Profile", href: "/about/profile", type: "Company", excerpt: "Credentials, governance and capability statement." },
  { title: "Leadership & Team", href: "/about/team", type: "Company", excerpt: "The people accountable for your project." },
  { title: "Construction Process", href: "/process", type: "Process", excerpt: "Nine stages from enquiry to aftercare." },
  { title: "AI Cost Estimator", href: "/tools/estimator", type: "Tool", excerpt: "Indicative construction budget in ninety seconds." },
  { title: "Construction Calculators", href: "/tools/calculators", type: "Tool", excerpt: "Materials, timeline and covered area calculators." },
  { title: "BOQ Preparation", href: "/boq", type: "Service", excerpt: "Measured, rate-analysed, auditable bills of quantities." },
  { title: "Cost Estimation", href: "/cost-estimation", type: "Service", excerpt: "Preliminary and detailed estimating methodology." },
  { title: "Gallery", href: "/gallery", type: "Media", excerpt: "Materials, detail and craft." },
  { title: "Knowledge Centre", href: "/knowledge", type: "Resource", excerpt: "Guides, standards and technical notes." },
  { title: "Journal", href: "/blog", type: "Resource", excerpt: "Writing on building in Pakistan." },
  { title: "Careers Portal", href: "/careers", type: "Portal", excerpt: "Open roles and the graduate engineer programme." },
  { title: "Vendor Registration", href: "/vendors", type: "Portal", excerpt: "Supply chain onboarding and prequalification." },
  { title: "Tender Portal", href: "/tender", type: "Portal", excerpt: "Open enquiries and prequalification." },
  { title: "Client Portal", href: "/portal", type: "Portal", excerpt: "Live project dashboard, progress and cost reports." },
  { title: "Admin & CRM", href: "/admin", type: "Portal", excerpt: "Lead and pipeline management." },
  { title: "Contact", href: "/contact", type: "Company", excerpt: "Start a conversation with our team." },
  { title: "Privacy Policy", href: "/privacy", type: "Legal", excerpt: "How we handle your information." },
  { title: "Terms of Engagement", href: "/terms", type: "Legal", excerpt: "How we contract, and what you can expect." },
  { title: "Site Map", href: "/site-map", type: "Legal", excerpt: "Complete index of this website." },
];

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q")?.toLowerCase().trim() ?? "";
  if (q.length < 2) return NextResponse.json({ hits: [] });
  const tokens = q.split(/\s+/).filter(Boolean);
  const hits = index
    .map((hit) => {
      const haystack = `${hit.title} ${hit.excerpt} ${hit.type}`.toLowerCase();
      let score = 0;
      for (const t of tokens) {
        if (hit.title.toLowerCase().includes(t)) score += 6;
        if (haystack.includes(t)) score += 2;
      }
      return { hit, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((r) => r.hit);
  return NextResponse.json({ hits });
}

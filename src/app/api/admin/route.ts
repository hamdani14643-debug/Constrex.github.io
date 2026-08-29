import { NextResponse } from "next/server";
import { desc, sql } from "drizzle-orm";
import { db } from "@/db";
import { leads, quotations, boqRequests, newsletterSubscribers, jobApplications, vendorApplications } from "@/db/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

export async function GET() {
  const [
    leadRows,
    quoteRows,
    boqRows,
    subs,
    jobs,
    vendors,
  ] = await Promise.all([
    safe(() => db.select().from(leads).orderBy(desc(leads.createdAt)).limit(50), []),
    safe(() => db.select().from(quotations).orderBy(desc(quotations.createdAt)).limit(20), []),
    safe(() => db.select().from(boqRequests).orderBy(desc(boqRequests.createdAt)).limit(20), []),
    safe(() => db.select({ count: sql<number>`count(*)::int` }).from(newsletterSubscribers), [{ count: 0 }]),
    safe(() => db.select().from(jobApplications).orderBy(desc(jobApplications.createdAt)).limit(20), []),
    safe(() => db.select().from(vendorApplications).orderBy(desc(vendorApplications.createdAt)).limit(20), []),
  ]);

  const pipeline = leadRows.reduce((sum, l) => sum + (l.score ?? 0), 0);

  return NextResponse.json({
    ok: true,
    totals: {
      leads: leadRows.length,
      quotations: quoteRows.length,
      boqRequests: boqRows.length,
      subscribers: subs[0]?.count ?? 0,
      applications: jobs.length,
      vendors: vendors.length,
      pipelineScore: pipeline,
    },
    leads: leadRows,
    quotations: quoteRows,
    boqRequests: boqRows,
    applications: jobs,
    vendors,
  });
}

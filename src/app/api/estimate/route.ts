import { NextResponse } from "next/server";
import { computeEstimate, type EstimateInput } from "@/lib/forms";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EstimateInput> & { persist?: boolean };
    const covered = Number(body.coveredArea);
    if (!Number.isFinite(covered) || covered < 200 || covered > 500000) {
      return NextResponse.json({ error: "Covered area must be between 200 and 500,000 sq ft." }, { status: 422 });
    }
    const result = computeEstimate({
      coveredArea: covered,
      basementArea: body.basementArea ? Number(body.basementArea) : 0,
      city: String(body.city ?? "Islamabad"),
      specification: String(body.specification ?? "Premium"),
      scope: String(body.scope ?? "Turnkey (design to handover)"),
      pool: Boolean(body.pool),
      lift: Boolean(body.lift),
      smart: Boolean(body.smart),
      solar: body.solar ? Number(body.solar) : 0,
      landscapeArea: body.landscapeArea ? Number(body.landscapeArea) : 0,
    });
    return NextResponse.json({ ok: true, ...result });
  } catch {
    return NextResponse.json({ error: "Could not compute estimate." }, { status: 500 });
  }
}

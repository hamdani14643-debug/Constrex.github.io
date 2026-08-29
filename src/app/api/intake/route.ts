import { NextResponse } from "next/server";
import { isFormKind, persist } from "@/lib/forms";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  const kind = body.kind;
  if (!isFormKind(kind)) {
    return NextResponse.json({ ok: false, error: "Unknown form type" }, { status: 400 });
  }

  try {
    const { kind: _drop, ...payload } = body;
    const row = await persist(kind, payload);
    return NextResponse.json({
      ok: true,
      reference: row.reference,
      message: `Received. Your reference is ${row.reference}. A member of our team will respond within one business day.`,
    });
  } catch (error) {
    const err = error as { issues?: { message: string; path: (string | number)[] }[]; message?: string };
    if (err.issues?.length) {
      return NextResponse.json(
        { ok: false, error: err.issues.map((i) => i.message).join(" · ") },
        { status: 422 },
      );
    }
    console.error("intake error", error);
    return NextResponse.json(
      { ok: false, error: "We could not record that. Please call +92 315 5577838." },
      { status: 500 },
    );
  }
}

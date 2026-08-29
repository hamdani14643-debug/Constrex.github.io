import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  email: z.string().email("Please enter a valid email address").max(200),
  interest: z.string().max(120).optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const data = schema.parse(json);
    await db
      .insert(newsletterSubscribers)
      .values({ email: data.email.toLowerCase(), interest: data.interest })
      .onConflictDoNothing({ target: newsletterSubscribers.email });
    return NextResponse.json({ ok: true, message: "Subscribed." });
  } catch (error) {
    const err = error as { issues?: { message: string }[] };
    return NextResponse.json(
      { ok: false, error: err.issues?.[0]?.message ?? "Subscription failed." },
      { status: 422 },
    );
  }
}

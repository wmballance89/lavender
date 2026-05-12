import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const name = (body?.name ?? "").toString().trim();
  const score = Number(body?.score);
  const linkedin = (body?.linkedin ?? "").toString().trim();

  if (!name || Number.isNaN(score)) {
    return NextResponse.json({ ok: false, error: "Missing name or score" }, { status: 400 });
  }

  console.log("[wizard-score]", { name, score, linkedin });
  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { kodePasser, saetAdgangCookie, sletAdgangCookie } from "@/lib/adgang";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: { kode?: unknown };
  try {
    body = (await request.json()) as { kode?: unknown };
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const kode = typeof body.kode === "string" ? body.kode : "";
  if (!kodePasser(kode)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  await saetAdgangCookie();
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  await sletAdgangCookie();
  return NextResponse.json({ ok: true });
}

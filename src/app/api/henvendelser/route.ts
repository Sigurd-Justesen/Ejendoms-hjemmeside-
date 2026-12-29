import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export const runtime = "nodejs";

const GRAENSER = {
  navn: 120,
  firma: 160,
  telefon: 40,
  email: 160,
  ejendom: 200,
  besked: 4000,
} as const;

function tekst(vaerdi: unknown, max: number): string {
  if (typeof vaerdi !== "string") return "";
  return vaerdi.trim().slice(0, max);
}

function gyldigEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Skjult felt: udfyldes det, er det sandsynligvis spam. Vi svarer som om det gik godt.
  if (tekst(body.firma_web, 80) !== "") {
    return NextResponse.json({ ok: true });
  }

  const navn = tekst(body.navn, GRAENSER.navn);
  const firma = tekst(body.firma, GRAENSER.firma);
  const telefon = tekst(body.telefon, GRAENSER.telefon);
  const email = tekst(body.email, GRAENSER.email).toLowerCase();
  const ejendom = tekst(body.ejendom, GRAENSER.ejendom);
  const besked = tekst(body.besked, GRAENSER.besked);
  const samtykke = body.samtykke === true;

  if (!navn || !telefon || !email || !ejendom || !besked || !gyldigEmail(email) || !samtykke) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const seneste = await sql<{ antal: string }>(
    "select count(*)::text as antal from henvendelser where email = $1 and oprettet > now() - interval '1 hour'",
    [email],
  );
  if (Number(seneste[0]?.antal ?? 0) >= 5) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  await sql(
    `insert into henvendelser (navn, firma, telefon, email, ejendom, besked, samtykke, samtykke_tidspunkt)
     values ($1, $2, $3, $4, $5, $6, true, now())`,
    [navn, firma, telefon, email, ejendom, besked],
  );

  return NextResponse.json({ ok: true });
}

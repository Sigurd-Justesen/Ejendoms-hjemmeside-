import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { hentMaskiner } from "@/lib/indhold";
import { maskineSpoergerOmTimer } from "@/lib/maskinpris";

export const runtime = "nodejs";

function tekst(vaerdi: unknown, max: number): string {
  if (typeof vaerdi !== "string") return "";
  return vaerdi.trim().slice(0, max);
}

function gyldigEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function gyldigDato(vaerdi: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(vaerdi);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (tekst(body.firma_web, 80) !== "") {
    return NextResponse.json({ ok: true });
  }

  const maskineId = tekst(body.maskine, 80);
  const fra = tekst(body.fra, 10);
  const til = tekst(body.til, 10);
  const levering = tekst(body.levering, 20);
  const navn = tekst(body.navn, 120);
  const telefon = tekst(body.telefon, 40);
  const email = tekst(body.email, 160).toLowerCase();
  const besked = tekst(body.besked, 4000);
  const samtykke = body.samtykke === true;
  const timerRaat = typeof body.timer === "string" ? body.timer.trim() : typeof body.timer === "number" ? String(body.timer) : "";

  const maskine = hentMaskiner().maskiner.find((m) => m.id === maskineId);
  const kraeverTimer = maskine ? maskineSpoergerOmTimer(maskine) : false;
  const timer = kraeverTimer ? Number(timerRaat.replace(",", ".")) : null;
  if (
    !maskine ||
    !gyldigDato(fra) ||
    !gyldigDato(til) ||
    til < fra ||
    (levering !== "afhentning" && levering !== "levering") ||
    !navn ||
    !telefon ||
    !email ||
    !gyldigEmail(email) ||
    !samtykke ||
    (kraeverTimer &&
      (!Number.isFinite(timer) ||
        timer === null ||
        timer <= 0 ||
        timer > 999 ||
        (typeof maskine.minimumTimer === "number" && maskine.minimumTimer > 0 && timer < maskine.minimumTimer)))
  ) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const seneste = await sql<{ antal: string }>(
    "select count(*)::text as antal from leje_forespoergsler where email = $1 and oprettet > now() - interval '1 hour'",
    [email],
  );
  if (Number(seneste[0]?.antal ?? 0) >= 5) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  await sql(
    `insert into leje_forespoergsler
      (maskine_id, maskine_navn, fra_dato, til_dato, levering, navn, telefon, email, besked, forventet_timer, samtykke, samtykke_tidspunkt)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, true, now())`,
    [maskine.id, maskine.navn, fra, til, levering, navn, telefon, email, besked, timer],
  );

  return NextResponse.json({ ok: true });
}

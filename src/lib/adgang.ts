import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { sql } from "./db";

const COOKIE = "henvendelser_adgang";
const LOKAL_KODE = "lokal-udvikling";

function udgivet(): boolean {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
}

/** Koden ejeren bruger. På den udgivne side kommer den fra miljøvariablen. Lokalt bruges en fast udviklingskode. */
export function forventetKode(): string | null {
  const fraMiljoe = process.env.HENVENDELSER_TOKEN?.trim() ?? "";
  if (fraMiljoe !== "") return fraMiljoe;
  if (udgivet()) return null;
  return LOKAL_KODE;
}

export function kodePasser(indtastet: string): boolean {
  const forventet = forventetKode();
  if (!forventet) return false;
  const a = Buffer.from(indtastet);
  const b = Buffer.from(forventet);
  if (a.length !== b.length) {
    timingSafeEqual(b, b);
    return false;
  }
  return timingSafeEqual(a, b);
}

async function signeringsnoegle(): Promise<string> {
  const rows = await sql<{ vaerdi: string }>("select vaerdi from app_hemmeligheder where navn = $1", [
    "henvendelser_cookie",
  ]);
  if (rows[0]?.vaerdi) return rows[0].vaerdi;
  const ny = randomBytes(32).toString("hex");
  await sql(
    "insert into app_hemmeligheder (navn, vaerdi) values ($1, $2) on conflict (navn) do nothing",
    ["henvendelser_cookie", ny],
  );
  const igen = await sql<{ vaerdi: string }>("select vaerdi from app_hemmeligheder where navn = $1", [
    "henvendelser_cookie",
  ]);
  return igen[0]?.vaerdi ?? ny;
}

function signatur(noegle: string, udloeber: string): string {
  return createHmac("sha256", noegle).update(udloeber).digest("hex");
}

export async function saetAdgangCookie(): Promise<void> {
  const noegle = await signeringsnoegle();
  const udloeber = String(Date.now() + 1000 * 60 * 60 * 12);
  const vaerdi = `${udloeber}.${signatur(noegle, udloeber)}`;
  const jar = await cookies();
  jar.set(COOKIE, vaerdi, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
}

export async function sletAdgangCookie(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export async function harAdgang(): Promise<boolean> {
  if (!forventetKode()) return false;
  const jar = await cookies();
  const vaerdi = jar.get(COOKIE)?.value ?? "";
  const [udloeber, mac] = vaerdi.split(".");
  if (!udloeber || !mac) return false;
  if (Number(udloeber) < Date.now()) return false;
  const noegle = await signeringsnoegle();
  const forventet = signatur(noegle, udloeber);
  const a = Buffer.from(mac);
  const b = Buffer.from(forventet);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

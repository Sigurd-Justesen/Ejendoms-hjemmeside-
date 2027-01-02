import type { Metadata } from "next";
import { hentFirma } from "@/lib/indhold";

export function hjemmesideRod(): string {
  return hentFirma().hjemmesideAdresse.replace(/\/$/, "");
}

export function absolutUrl(sti: string): string {
  const rod = hjemmesideRod();
  if (!sti || sti === "/") return rod;
  return `${rod}${sti.startsWith("/") ? sti : `/${sti}`}`;
}

export function sideMetadata({
  titel,
  beskrivelse,
  sti,
  billede,
}: {
  titel: string;
  beskrivelse: string;
  sti: string;
  billede: string;
}): Metadata {
  const firma = hentFirma();
  const url = absolutUrl(sti);
  const billedeUrl = absolutUrl(billede);

  return {
    metadataBase: new URL(hjemmesideRod()),
    title: titel,
    description: beskrivelse,
    alternates: { canonical: url },
    openGraph: {
      title: titel,
      description: beskrivelse,
      url,
      locale: "da_DK",
      type: "website",
      siteName: firma.navn,
      images: [{ url: billedeUrl, alt: titel }],
    },
    twitter: {
      card: "summary_large_image",
      title: titel,
      description: beskrivelse,
      images: [billedeUrl],
    },
  };
}

export function telefonInternational(telefon: string): string {
  const cifre = telefon.replace(/\D/g, "");
  if (cifre.startsWith("45") && cifre.length === 10) return `+${cifre}`;
  if (cifre.length === 8) return `+45${cifre}`;
  return telefon;
}

export function deltAdresse(adresse: string): {
  streetAddress: string;
  postalCode: string;
  addressLocality: string;
} {
  const [gade, resten = ""] = adresse.split(",").map((del) => del.trim());
  const match = resten.match(/^(\d{4})\s+(.+)$/);
  return {
    streetAddress: gade,
    postalCode: match?.[1] ?? "",
    addressLocality: match?.[2] ?? resten,
  };
}

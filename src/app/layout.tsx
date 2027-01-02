import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { erUdfyldt, hentFirma, hentMaskiner, hentTekster, hentYdelser } from "@/lib/indhold";
import { absolutUrl, deltAdresse, hjemmesideRod, telefonInternational } from "@/lib/seo";
import "./globals.css";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  const firma = hentFirma();
  const rod = hjemmesideRod();
  return {
    metadataBase: new URL(rod),
    title: tekster.seo.forsideTitel,
    description: tekster.seo.forsideBeskrivelse,
    icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
    openGraph: {
      title: tekster.seo.forsideTitel,
      description: tekster.seo.forsideBeskrivelse,
      locale: "da_DK",
      type: "website",
      siteName: firma.navn,
      url: rod,
      images: [{ url: absolutUrl("/billeder/forside-have.jpg"), alt: tekster.seo.forsideTitel }],
    },
    twitter: {
      card: "summary_large_image",
      title: tekster.seo.forsideTitel,
      description: tekster.seo.forsideBeskrivelse,
      images: [absolutUrl("/billeder/forside-have.jpg")],
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const firma = hentFirma();
  const tekster = hentTekster();
  const adresse = deltAdresse(firma.adresse);
  const ydelser = [
    ...hentYdelser().ejendomsservice.filter((ydelse) => ydelse.visPaaSiden),
    ...hentYdelser().tomrerarbejde.filter((ydelse) => ydelse.visPaaSiden),
  ];
  const maskiner = hentMaskiner().maskiner.filter((maskine) => maskine.visPaaSiden);
  const tilbud = [
    ...ydelser.map((ydelse) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: ydelse.titel,
        description: ydelse.tekst,
        areaServed: firma.omraade,
      },
    })),
    ...maskiner.map((maskine) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: maskine.navn,
        description: maskine.beskrivelse,
        areaServed: firma.omraade,
      },
    })),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: firma.navn,
    description: tekster.seo.forsideBeskrivelse,
    url: hjemmesideRod(),
    logo: absolutUrl(firma.logo),
    image: absolutUrl("/billeder/forside-have.jpg"),
    areaServed: firma.omraade,
    founder: {
      "@type": "Person",
      name: firma.ejer,
    },
    telephone: telefonInternational(firma.telefon),
    email: erUdfyldt(firma.email) ? firma.email : undefined,
    vatID: firma.cvr,
    address: {
      "@type": "PostalAddress",
      streetAddress: adresse.streetAddress,
      postalCode: adresse.postalCode,
      addressLocality: adresse.addressLocality,
      addressCountry: "DK",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Ydelser og maskinudlejning",
      itemListElement: tilbud,
    },
    makesOffer: tilbud,
  };

  return (
    <html lang="da">
      <body>
        <a className="spring" href="#indhold">
          Spring til indhold
        </a>
        <Header firma={firma} />
        <main id="indhold">{children}</main>
        <Footer firma={firma} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}

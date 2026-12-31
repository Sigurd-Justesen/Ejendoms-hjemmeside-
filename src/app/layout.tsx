import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RingNu } from "@/components/RingNu";
import { hentFirma, hentTekster } from "@/lib/indhold";
import "./globals.css";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  const firma = hentFirma();
  return {
    title: tekster.seo.forsideTitel,
    description: tekster.seo.forsideBeskrivelse,
    icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
    openGraph: {
      title: tekster.seo.forsideTitel,
      description: tekster.seo.forsideBeskrivelse,
      locale: "da_DK",
      type: "website",
      siteName: firma.navn,
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const firma = hentFirma();
  const tekster = hentTekster();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: firma.navn,
    description: tekster.seo.forsideBeskrivelse,
    areaServed: firma.omraade,
    founder: firma.ejer,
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
        <RingNu firma={firma} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}

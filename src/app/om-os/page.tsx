import type { Metadata } from "next";
import { Afslutning } from "@/components/Afslutning";
import { hentFirma, hentTekster } from "@/lib/indhold";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  return {
    title: tekster.seo.omTitel,
    description: tekster.seo.omBeskrivelse,
  };
}

export default function OmSide() {
  const t = hentTekster().om;
  const firma = hentFirma();

  return (
    <>
      <section className="side-top">
        <div className="sektion" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <p className="maerke">{t.maerke}</p>
          <h1>{t.titel}</h1>
          <p className="lead">{t.intro}</p>
        </div>
      </section>

      <section className="sektion split">
        <div>
          {t.afsnit.map((afsnit) => (
            <article key={afsnit.titel} style={{ marginBottom: 22 }}>
              <h2>{afsnit.titel}</h2>
              <p>{afsnit.tekst}</p>
            </article>
          ))}
          <p className="muted">
            {firma.navn} · {firma.omraade}
          </p>
        </div>
        <div className="billede-ramme">
          <img src={t.billede} alt={t.billedtekst} />
        </div>
      </section>

      <Afslutning overskrift={t.afslutOverskrift} knap={t.afslutKnap} />
    </>
  );
}

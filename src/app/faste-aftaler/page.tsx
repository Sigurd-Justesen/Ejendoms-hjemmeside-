import type { Metadata } from "next";
import { Afslutning } from "@/components/Afslutning";
import { hentTekster } from "@/lib/indhold";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  return {
    title: tekster.seo.aftalerTitel,
    description: tekster.seo.aftalerBeskrivelse,
  };
}

export default function AftalerSide() {
  const t = hentTekster().aftaler;

  return (
    <>
      <section className="side-top">
        <div className="sektion" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <p className="maerke">{t.maerke}</p>
          <h1>{t.titel}</h1>
          <p className="lead">{t.intro}</p>
        </div>
      </section>

      <section className="sektion">
        <h2>{t.hovedfokusOverskrift}</h2>
        <div className="hovedfokus">
          {t.hovedfokus.map((punkt) => (
            <article key={punkt.titel}>
              <h3>{punkt.titel}</h3>
              <p>{punkt.tekst}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sektion">
        <div className="trin">
          {t.trin.map((trin) => (
            <article key={trin.nummer}>
              <p className="nummer">{trin.nummer}</p>
              <h2>{trin.titel}</h2>
              <p>{trin.tekst}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="baand">
        <div className="sektion">
          <h2>{t.fordeleOverskrift}</h2>
          <ul className="liste">
            {t.fordele.map((fordel) => (
              <li key={fordel}>{fordel}</li>
            ))}
          </ul>
        </div>
      </section>

      <Afslutning overskrift={t.afslutOverskrift} tekst={t.afslutTekst} knap={t.afslutKnap} />
    </>
  );
}

import type { Metadata } from "next";
import { Afslutning } from "@/components/Afslutning";
import { hentTekster, hentYdelser } from "@/lib/indhold";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  return {
    title: tekster.seo.tomrerTitel,
    description: tekster.seo.tomrerBeskrivelse,
  };
}

export default function TomrerSide() {
  const t = hentTekster().tomrer;
  const forside = hentTekster().forside;
  const ydelser = hentYdelser().tomrerarbejde;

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
          <h2>{t.pointeOverskrift}</h2>
          <p className="lead">{t.pointeTekst}</p>
          <p className="lead">{forside.tomrerTekst}</p>
        </div>
        <div className="billede-ramme">
          <img src={t.billede} alt={t.billedtekst} />
        </div>
      </section>

      <section className="baand">
        <div className="sektion">
          <div className="gitter">
            {ydelser.map((ydelse) => (
              <article className="kort" key={ydelse.id}>
                <div className="kort-tekst">
                  <h2>{ydelse.titel}</h2>
                  <p>{ydelse.tekst}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Afslutning overskrift={t.afslutOverskrift} tekst={t.afslutTekst} knap={t.afslutKnap} />
    </>
  );
}

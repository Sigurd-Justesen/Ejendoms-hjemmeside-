import type { Metadata } from "next";
import { Afslutning } from "@/components/Afslutning";
import { hentTekster, hentYdelser } from "@/lib/indhold";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  return {
    title: tekster.seo.ejendomsserviceTitel,
    description: tekster.seo.ejendomsserviceBeskrivelse,
  };
}

export default function EjendomsserviceSide() {
  const t = hentTekster().ejendomsservice;
  const ydelser = hentYdelser().ejendomsservice;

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
        <div className="gitter">
          {ydelser.map((ydelse) => (
            <article className="kort" key={ydelse.id}>
              {ydelse.billede ? <img src={ydelse.billede} alt={ydelse.billedtekst ?? ""} /> : null}
              <div className="kort-tekst">
                <h2>{ydelse.titel}</h2>
                <p>{ydelse.tekst}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Afslutning overskrift={t.afslutOverskrift} tekst={t.afslutTekst} knap={t.afslutKnap} />
    </>
  );
}

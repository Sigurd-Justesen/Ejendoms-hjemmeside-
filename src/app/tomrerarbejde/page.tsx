import type { Metadata } from "next";
import { Afslutning } from "@/components/Afslutning";
import { hentTekster, hentYdelser } from "@/lib/indhold";
import { sideMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  return sideMetadata({
    titel: tekster.seo.tomrerTitel,
    beskrivelse: tekster.seo.tomrerBeskrivelse,
    sti: "/tomrerarbejde",
    billede: "/billeder/terrasse.jpg",
  });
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
          <img src={t.billede} alt={t.billedtekst} loading="lazy" decoding="async" />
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

      <section className="sektion">
        <h2>{t.foerEfterOverskrift}</h2>
        <p className="lead">{t.foerEfterIntro}</p>
        <div className="foer-efter-liste">
          {t.foerEfter.map((par) => (
            <figure className="foer-efter-sag" key={par.tekst}>
              <div className={par.efter.length > 1 ? "foer-efter-par foer-efter-par-flere" : "foer-efter-par"}>
                <div className="foer-efter-billede">
                  <img src={par.foer} alt={par.foerTekst} loading="lazy" decoding="async" />
                  <span>{t.foerLabel}</span>
                </div>
                {par.efter.map((billede) => (
                  <div className="foer-efter-billede" key={billede.billede}>
                    <img src={billede.billede} alt={billede.billedtekst} loading="lazy" decoding="async" />
                    <span>{t.efterLabel}</span>
                  </div>
                ))}
              </div>
              <figcaption>{par.tekst}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Afslutning overskrift={t.afslutOverskrift} tekst={t.afslutTekst} knap={t.afslutKnap} />
    </>
  );
}

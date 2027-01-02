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
  const forside = hentTekster().forside;
  const ydelser = hentYdelser().ejendomsservice;
  const fremhaevede = ydelser.filter((ydelse) => ydelse.fremhaevet);
  const ovrige = ydelser.filter((ydelse) => !ydelse.fremhaevet);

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
        <h2>{forside.ovrigeYdelserOverskrift}</h2>
        <div className="gitter">
          {ovrige.map((ydelse) => (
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

      <section className="sektion baand" id="saadan-foregaar">
        <h2>{t.trinOverskrift}</h2>
        <p className="lead">{forside.aftaleTekst}</p>
        <div className="trin">
          {t.trin.map((trin) => (
            <article key={trin.nummer}>
              <p className="nummer">{trin.nummer}</p>
              <h3>{trin.titel}</h3>
              <p>{trin.tekst}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sektion">
        <h2>{forside.ydelserOverskrift}</h2>
        <p className="lead">{forside.ydelserTekst}</p>
        <div className="ydelser-fremhaevet">
          {fremhaevede.map((ydelse) => (
            <article className="kort kort-fremhaevet" key={ydelse.id}>
              {ydelse.billede ? <img src={ydelse.billede} alt={ydelse.billedtekst ?? ""} /> : null}
              <div className="kort-tekst">
                <h2>{ydelse.titel}</h2>
                <p>{ydelse.tekst}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sektion baand">
        <h2>{forside.maalgruppeOverskrift}</h2>
        <p className="lead">{forside.maalgruppeTekst}</p>
        <div className="maalgruppe-gitter">
          {forside.maalgrupper.map((gruppe) => (
            <article key={gruppe.titel}>
              <h3>{gruppe.titel}</h3>
              <p>{gruppe.tekst}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sektion" id="hvor-ofte">
        <h2>{t.frekvensOverskrift}</h2>
        <div className="hovedfokus">
          {t.frekvens.map((punkt) => (
            <article key={punkt.titel}>
              <h3>{punkt.titel}</h3>
              <p>{punkt.tekst}</p>
            </article>
          ))}
        </div>
        <p className="lead frekvens-note">{t.frekvensNote}</p>
      </section>

      <section className="sektion">
        <h2>{t.fordeleOverskrift}</h2>
        <ul className="liste">
          {t.fordele.map((fordel) => (
            <li key={fordel}>{fordel}</li>
          ))}
        </ul>
      </section>

      <section className="sektion baand">
        <h2>{forside.hvorforOverskrift}</h2>
        <div className="hvorfor">
          {forside.hvorfor.map((punkt) => (
            <article key={punkt.titel}>
              <h3>{punkt.titel}</h3>
              <p>{punkt.tekst}</p>
            </article>
          ))}
        </div>
      </section>

      <Afslutning overskrift={t.afslutOverskrift} tekst={t.afslutTekst} knap={t.afslutKnap} />
    </>
  );
}

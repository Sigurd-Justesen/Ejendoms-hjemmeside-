import type { Metadata } from "next";
import { Afslutning } from "@/components/Afslutning";
import { MobilFold } from "@/components/MobilFold";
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
        <div className="ydelser-fremhaevet kun-desktop">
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
        <div className="kun-mobil mobil-liste">
          {fremhaevede.map((ydelse) => (
            <MobilFold key={ydelse.id} titel={ydelse.titel}>
              <p>{ydelse.tekst}</p>
            </MobilFold>
          ))}
        </div>
        <h2 className="ovrige-overskrift">{forside.ovrigeYdelserOverskrift}</h2>
        <div className="gitter kun-desktop">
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
        <div className="kun-mobil mobil-liste">
          {ovrige.map((ydelse) => (
            <MobilFold key={ydelse.id} titel={ydelse.titel}>
              <p>{ydelse.tekst}</p>
            </MobilFold>
          ))}
        </div>
      </section>

      <section className="sektion baand" id="hvor-ofte">
        <h2>{t.frekvensOverskrift}</h2>
        <div className="hovedfokus kun-desktop">
          {t.frekvens.map((punkt) => (
            <article key={punkt.titel}>
              <h3>{punkt.titel}</h3>
              <p>{punkt.tekst}</p>
            </article>
          ))}
        </div>
        <div className="kun-mobil mobil-liste">
          {t.frekvens.map((punkt) => (
            <MobilFold key={punkt.titel} titel={punkt.titel}>
              <p>{punkt.tekst}</p>
            </MobilFold>
          ))}
        </div>
        <p className="lead frekvens-note">{t.frekvensNote}</p>
      </section>

      <section className="sektion" id="saadan-foregaar">
        <h2>{t.trinOverskrift}</h2>
        <div className="trin kun-desktop">
          {t.trin.map((trin) => (
            <article key={trin.nummer}>
              <p className="nummer">{trin.nummer}</p>
              <h3>{trin.titel}</h3>
              <p>{trin.tekst}</p>
            </article>
          ))}
        </div>
        <div className="kun-mobil mobil-liste">
          {t.trin.map((trin) => (
            <MobilFold key={trin.nummer} titel={`${trin.nummer}. ${trin.titel}`}>
              <p>{trin.tekst}</p>
            </MobilFold>
          ))}
        </div>
      </section>

      <section className="sektion baand">
        <h2>{t.fordeleOverskrift}</h2>
        <ul className="liste">
          {t.fordele.map((fordel) => (
            <li key={fordel}>{fordel}</li>
          ))}
        </ul>
      </section>

      <Afslutning overskrift={t.afslutOverskrift} tekst={t.afslutTekst} knap={t.afslutKnap} />
    </>
  );
}

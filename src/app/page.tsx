import type { Metadata } from "next";
import Link from "next/link";
import { Afslutning } from "@/components/Afslutning";
import { MobilFold } from "@/components/MobilFold";
import { hentCases, hentFirma, hentMaskiner, hentTekster, hentYdelser } from "@/lib/indhold";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  return {
    title: tekster.seo.forsideTitel,
    description: tekster.seo.forsideBeskrivelse,
  };
}

export default function Forside() {
  const t = hentTekster().forside;
  const firma = hentFirma();
  const ydelser = hentYdelser().ejendomsservice;
  const fremhaevede = ydelser.filter((ydelse) => ydelse.fremhaevet);
  const ovrige = ydelser.filter((ydelse) => !ydelse.fremhaevet);
  const cases = hentCases();
  const maskiner = hentMaskiner();

  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: `url(${t.heroBillede})` }}
        aria-label={t.heroBilledtekst}
      >
        <div className="hero-indre">
          <img className="hero-logo" src={firma.logoHvid} alt={firma.navn} />
          <p className="maerke">{t.heroMaerke}</p>
          <h1>{t.heroTitel}</h1>
          <p className="kun-desktop">{t.heroTekst}</p>
          <p className="kun-mobil">{t.heroTekstMobil}</p>
          <div className="hero-knapper">
            <Link className="knap knap-lys" href="/kontakt">
              {t.heroKnap}
            </Link>
          </div>
        </div>
      </section>

      <section className="sektion">
        <h2>{t.maalgruppeOverskrift}</h2>
        <p className="lead">{t.maalgruppeTekst}</p>
        <div className="maalgruppe-gitter kun-desktop">
          {t.maalgrupper.map((gruppe) => (
            <article key={gruppe.titel}>
              <h3>{gruppe.titel}</h3>
              <p>{gruppe.tekst}</p>
            </article>
          ))}
        </div>
        <div className="kun-mobil mobil-liste">
          {t.maalgrupper.map((gruppe) => (
            <MobilFold key={gruppe.titel} titel={gruppe.titel}>
              <p>{gruppe.tekst}</p>
            </MobilFold>
          ))}
        </div>
      </section>

      <section className="baand">
        <div className="sektion">
          <h2>{t.ydelserOverskrift}</h2>
          <p className="lead">{t.ydelserTekst}</p>
          <div className="ydelser-fremhaevet kun-desktop">
            {fremhaevede.map((ydelse) => (
              <article className="kort kort-fremhaevet" key={ydelse.id}>
                {ydelse.billede ? <img src={ydelse.billede} alt={ydelse.billedtekst ?? ""} /> : null}
                <div className="kort-tekst">
                  <h3>{ydelse.titel}</h3>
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
          <h3 className="ovrige-overskrift">{t.ovrigeYdelserOverskrift}</h3>
          <div className="gitter kun-desktop">
            {ovrige.map((ydelse) => (
              <article className="kort" key={ydelse.id}>
                {ydelse.billede ? <img src={ydelse.billede} alt={ydelse.billedtekst ?? ""} /> : null}
                <div className="kort-tekst">
                  <h3>{ydelse.titel}</h3>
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
          <div className="knap-raekke">
            <Link className="knap" href="/ejendomsservice">
              {t.ydelserLink}
            </Link>
          </div>
        </div>
      </section>

      <section className="sektion">
        <h2>{t.aftaleOverskrift}</h2>
        <p className="lead">{t.aftaleTekst}</p>
        <div className="knap-raekke">
          <Link className="knap" href="/ejendomsservice#saadan-foregaar">
            {t.aftaleLink}
          </Link>
        </div>
      </section>

      <section className="baand">
        <div className="sektion split">
          <div>
            <h2>{t.tomrerOverskrift}</h2>
            <p className="lead">{t.tomrerTekst}</p>
            <div className="knap-raekke">
              <Link className="knap knap-sekundaer" href="/tomrerarbejde">
                {t.tomrerLink}
              </Link>
            </div>
          </div>
          <img className="kun-desktop" src={t.tomrerBillede} alt={t.tomrerBilledtekst} />
        </div>
      </section>

      <section className="sektion">
        <h2>{t.hvorforOverskrift}</h2>
        <div className="hvorfor kun-desktop">
          {t.hvorfor.map((punkt) => (
            <article key={punkt.titel}>
              <h3>{punkt.titel}</h3>
              <p>{punkt.tekst}</p>
            </article>
          ))}
        </div>
        <div className="kun-mobil mobil-liste">
          {t.hvorfor.map((punkt) => (
            <MobilFold key={punkt.titel} titel={punkt.titel}>
              <p>{punkt.tekst}</p>
            </MobilFold>
          ))}
        </div>
      </section>

      {cases.cases.length > 0 ? (
        <section className="sektion">
          <h2>{cases.casesOverskrift}</h2>
          <div className="gitter">
            {cases.cases.map((sag) => (
              <article className="kort" key={sag.titel}>
                <div className="foer-efter">
                  {sag.foerBillede ? <img src={sag.foerBillede} alt={sag.foerTekst} /> : null}
                  {sag.efterBillede ? <img src={sag.efterBillede} alt={sag.efterTekst} /> : null}
                </div>
                <div className="kort-tekst">
                  <h3>{sag.titel}</h3>
                  <p>{sag.tekst}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {cases.anmeldelser.length > 0 ? (
        <section className="sektion baand">
          <h2>{cases.anmeldelserOverskrift}</h2>
          <div className="gitter">
            {cases.anmeldelser.map((anmeldelse) => (
              <blockquote className="kort anmeldelse" key={`${anmeldelse.navn}-${anmeldelse.citat}`}>
                <p>{anmeldelse.citat}</p>
                <footer>
                  {anmeldelse.navn}
                  {anmeldelse.rolle ? ` · ${anmeldelse.rolle}` : ""}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      ) : null}

      <section className="sektion">
        <h2>{maskiner.side.maerke}</h2>
        <p className="lead">{maskiner.side.intro}</p>
        <div className="knap-raekke">
          <Link className="knap knap-sekundaer" href="/maskinudlejning">
            Se maskinerne
          </Link>
        </div>
      </section>

      <Afslutning overskrift={t.afslutOverskrift} tekst={t.afslutTekst} knap={t.afslutKnap} />
    </>
  );
}

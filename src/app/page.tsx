import type { Metadata } from "next";
import Link from "next/link";
import { Afslutning } from "@/components/Afslutning";
import { hentCases, hentTekster } from "@/lib/indhold";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  return {
    title: tekster.seo.forsideTitel,
    description: tekster.seo.forsideBeskrivelse,
  };
}

export default function Forside() {
  const t = hentTekster().forside;
  const cases = hentCases();

  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: `url(${t.heroBillede})` }}
        aria-label={t.heroBilledtekst}
      >
        <div className="hero-indre">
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
        <div className="kategori">
          <div>
            <h2>{t.bannerOverskrift}</h2>
            <p className="lead">{t.bannerTekst}</p>
            <div className="knap-raekke">
              <Link className="knap" href="/ejendomsservice">
                {t.bannerKnap}
              </Link>
            </div>
          </div>
          <div className="billede-ramme">
            <img src={t.bannerBillede} alt={t.bannerBilledtekst} />
          </div>
        </div>
      </section>

      <section className="sektion baand">
        <div className="kategori kategori-omvendt">
          <div>
            <h2>{t.tomrerBannerOverskrift}</h2>
            <p className="lead">{t.tomrerBannerTekst}</p>
            <div className="knap-raekke">
              <Link className="knap" href="/tomrerarbejde">
                {t.tomrerBannerKnap}
              </Link>
            </div>
          </div>
          <div className="billede-ramme">
            <img src={t.tomrerBannerBillede} alt={t.tomrerBannerBilledtekst} />
          </div>
        </div>
      </section>

      <section className="sektion">
        <div className="kategori">
          <div>
            <h2>{t.maskinBannerOverskrift}</h2>
            <p className="kategori-note">{t.maskinBannerTekst}</p>
            <div className="knap-raekke">
              <Link className="knap" href="/maskinudlejning">
                {t.maskinBannerKnap}
              </Link>
            </div>
          </div>
          <div className="billede-ramme">
            <img src={t.maskinBannerBillede} alt={t.maskinBannerBilledtekst} />
          </div>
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

      <section className="sektion baand">
        <div className="hvem">
          <div className="billede-ramme">
            <img src={t.hvemBillede} alt={t.hvemBilledtekst} />
          </div>
          <div>
            <h2>{t.hvemOverskrift}</h2>
            <p>{t.hvemTekst}</p>
          </div>
        </div>
      </section>

      <Afslutning overskrift={t.afslutOverskrift} tekst={t.afslutTekst} knap={t.afslutKnap} />
    </>
  );
}

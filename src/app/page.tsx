import type { Metadata } from "next";
import Link from "next/link";
import { Afslutning } from "@/components/Afslutning";
import { hentTekster } from "@/lib/indhold";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  return {
    title: tekster.seo.forsideTitel,
    description: tekster.seo.forsideBeskrivelse,
  };
}

export default function Forside() {
  const t = hentTekster().forside;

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
        <h2>{t.tilbudOverskrift}</h2>
        <div className="tilbud-gitter">
          {t.tilbud.map((kort) => (
            <article className={kort.fremhaevet ? "tilbud-kort tilbud-kort-hoved" : "tilbud-kort"} key={kort.sti}>
              <h3>{kort.titel}</h3>
              <p>{kort.tekst}</p>
              <Link className={kort.fremhaevet ? "knap knap-lys" : "knap"} href={kort.sti}>
                {kort.link}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="sektion baand">
        <h2>{t.maalgruppeOverskrift}</h2>
        <p className="lead">{t.maalgruppeTekst}</p>
        <ul className="maalgruppe-tags">
          {t.maalgrupper.map((gruppe) => (
            <li key={gruppe.titel}>{gruppe.titel}</li>
          ))}
        </ul>
      </section>

      <Afslutning overskrift={t.afslutOverskrift} tekst={t.afslutTekst} knap={t.afslutKnap} />
    </>
  );
}

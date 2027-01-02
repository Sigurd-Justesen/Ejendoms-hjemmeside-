import type { Metadata } from "next";
import Link from "next/link";
import { Afslutning } from "@/components/Afslutning";
import { YdelsesGitter } from "@/components/YdelsesGitter";
import { hentTekster, hentYdelser } from "@/lib/indhold";
import { sideMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  return sideMetadata({
    titel: tekster.seo.ejendomsserviceTitel,
    beskrivelse: tekster.seo.ejendomsserviceBeskrivelse,
    sti: "/ejendomsservice",
    billede: "/billeder/ejendomsservice-top.jpg",
  });
}

export default function EjendomsserviceSide() {
  const t = hentTekster().ejendomsservice;
  const forside = hentTekster().forside;
  const ydelser = hentYdelser().ejendomsservice;

  return (
    <>
      <section className="side-top side-top-foto">
        <img
          src="/billeder/ejendomsservice-top.jpg"
          alt="Villa med stor flisebelagt indkørsel og velholdte udearealer"
          decoding="async"
        />
        <div className="sektion side-top-foto-tekst">
          <p className="maerke">{t.maerke}</p>
          <h1>{t.titel}</h1>
          <p className="lead">{t.intro}</p>
        </div>
      </section>

      <section className="sektion">
        <h2>{forside.ovrigeYdelserOverskrift}</h2>
        <p className="lead muted">{t.ydelserUndertekst}</p>
        <YdelsesGitter>
          {ydelser.map((ydelse) => (
            <article className="kort" key={ydelse.id}>
              {ydelse.billede ? (
                <img src={ydelse.billede} alt={ydelse.billedtekst ?? ""} loading="lazy" decoding="async" />
              ) : null}
              <div className="kort-tekst">
                <h3>{ydelse.titel}</h3>
                <p>{ydelse.tekst}</p>
              </div>
            </article>
          ))}
        </YdelsesGitter>
      </section>

      <section className="sektion baand" id="saadan-foregaar">
        <h2>{t.trinOverskrift}</h2>
        <div className="trin">
          {t.trin.map((trin) => (
            <article key={trin.nummer}>
              <p className="nummer">{trin.nummer}</p>
              <h3>{trin.titel}</h3>
              <p>{trin.tekst}</p>
            </article>
          ))}
        </div>
        <p className="trin-tilbud">
          <Link className="knap knap-lys" href="/kontakt#kontaktformular">
            {t.tilbudKnap}
          </Link>
        </p>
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

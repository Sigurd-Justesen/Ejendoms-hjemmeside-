import type { Metadata } from "next";
import Link from "next/link";
import { HeroSlider } from "@/components/HeroSlider";
import { hentCases, hentTekster } from "@/lib/indhold";
import { sideMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  return sideMetadata({
    titel: tekster.seo.forsideTitel,
    beskrivelse: tekster.seo.forsideBeskrivelse,
    sti: "/",
    billede: "/billeder/forside-have.jpg",
  });
}

export default function Forside() {
  const tekster = hentTekster();
  const t = tekster.forside;
  const cases = hentCases();

  return (
    <>
      <link rel="preload" as="image" href={t.heroSlides[0]?.billede ?? "/billeder/forside-have.jpg"} />
      <HeroSlider
        slides={t.heroSlides}
        karruselLabel={t.heroKarruselLabel}
        slideKnapLabel={t.heroSlideKnapLabel}
      />

      <section className="sektion">
        <div className="kategori">
          <div>
            <h2>{t.bannerOverskrift}</h2>
            <p className="kategori-note">{t.bannerTekst}</p>
            <div className="knap-raekke">
              <Link className="knap kategori-link" href="/ejendomsservice">
                {t.bannerKnap}
              </Link>
            </div>
          </div>
          <div className="billede-ramme">
            <img src={t.bannerBillede} alt={t.bannerBilledtekst} loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      <section className="sektion baand">
        <div className="kategori kategori-omvendt">
          <div>
            <h2>{t.tomrerBannerOverskrift}</h2>
            <p className="kategori-note">{t.tomrerBannerTekst}</p>
            <div className="knap-raekke">
              <Link className="knap kategori-link" href="/tomrerarbejde">
                {t.tomrerBannerKnap}
              </Link>
            </div>
          </div>
          <div className="billede-ramme">
            <img src={t.tomrerBannerBillede} alt={t.tomrerBannerBilledtekst} loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      <section className="sektion">
        <div className="kategori">
          <div>
            <h2>{t.maskinBannerOverskrift}</h2>
            <p className="kategori-note">{t.maskinBannerTekst}</p>
            <div className="knap-raekke">
              <Link className="knap kategori-link" href="/maskinudlejning">
                {t.maskinBannerKnap}
              </Link>
            </div>
          </div>
          <div className="billede-ramme">
            <img src={t.maskinBannerBillede} alt={t.maskinBannerBilledtekst} loading="lazy" decoding="async" />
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
                  {sag.foerBillede ? <img src={sag.foerBillede} alt={sag.foerTekst} loading="lazy" decoding="async" /> : null}
                  {sag.efterBillede ? <img src={sag.efterBillede} alt={sag.efterTekst} loading="lazy" decoding="async" /> : null}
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
            <img src={t.hvemBillede} alt={t.hvemBilledtekst} loading="lazy" decoding="async" />
          </div>
          <div>
            <h2>{t.hvemOverskrift}</h2>
            <p>{t.hvemTekst}</p>
          </div>
        </div>
      </section>
    </>
  );
}

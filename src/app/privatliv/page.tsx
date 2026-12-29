import type { Metadata } from "next";
import { hentTekster } from "@/lib/indhold";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  return {
    title: tekster.seo.privatlivTitel,
    description: tekster.seo.privatlivBeskrivelse,
  };
}

export default function PrivatlivSide() {
  const t = hentTekster().privatliv;

  return (
    <>
      <section className="side-top">
        <div className="sektion" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <p className="maerke">{t.maerke}</p>
          <h1>{t.titel}</h1>
          <p className="lead">{t.intro}</p>
        </div>
      </section>

      <section className="sektion sektion-smal">
        {t.afsnit.map((afsnit) => (
          <article key={afsnit.titel} className="privatliv-afsnit">
            <h2>{afsnit.titel}</h2>
            <p>{afsnit.tekst}</p>
          </article>
        ))}
      </section>
    </>
  );
}

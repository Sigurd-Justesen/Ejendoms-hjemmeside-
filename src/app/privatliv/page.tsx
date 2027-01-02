import type { Metadata } from "next";
import { erUdfyldt, hentFirma, hentTekster } from "@/lib/indhold";
import { sideMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  return sideMetadata({
    titel: tekster.seo.privatlivTitel,
    beskrivelse: tekster.seo.privatlivBeskrivelse,
    sti: "/privatliv",
    billede: "/billeder/forside-have.jpg",
  });
}

export default function PrivatlivSide() {
  const t = hentTekster().privatliv;
  const firma = hentFirma();
  const afsnit = t.afsnit.map((punkt) =>
    erUdfyldt(firma.email) ? punkt : { ...punkt, tekst: punkt.tekst.replace(/\s*E-mail:\s*\S+\.?/, "") },
  );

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
        {afsnit.map((punkt) => (
          <article key={punkt.titel} className="privatliv-afsnit">
            <h2>{punkt.titel}</h2>
            <p>{punkt.tekst}</p>
          </article>
        ))}
      </section>
    </>
  );
}

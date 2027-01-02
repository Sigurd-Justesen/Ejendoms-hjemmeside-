import type { Metadata } from "next";
import { KontaktFormular } from "@/components/KontaktFormular";
import { SkrivMail } from "@/components/SkrivMail";
import { emailLink, erUdfyldt, hentFirma, hentTekster, telefonLink } from "@/lib/indhold";
import { sideMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  return sideMetadata({
    titel: tekster.seo.kontaktTitel,
    beskrivelse: tekster.seo.kontaktBeskrivelse,
    sti: "/kontakt",
    billede: "/billeder/forside-have.jpg",
  });
}

export default function KontaktSide() {
  const t = hentTekster().kontakt;
  const firma = hentFirma();
  const tel = telefonLink(firma.telefon);
  const mail = emailLink(firma.email);
  const visEmail = erUdfyldt(firma.email);

  return (
    <>
      <section className="side-top">
        <div className="sektion" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <p className="maerke">{t.maerke}</p>
          <h1>{t.titel}</h1>
          <p className="lead">{t.intro}</p>
        </div>
      </section>

      <section className="sektion kontakt-gitter">
        <KontaktFormular tekster={t} />
        <aside className="kontakt-kort">
          <h2>{t.kontaktOverskrift}</h2>
          <p>
            <strong>{t.telefonLabel}:</strong> {tel ? <a href={tel}>{firma.telefon}</a> : firma.telefon}
          </p>
          {visEmail ? (
            <p>
              <strong>{t.emailLabel}:</strong> {mail ? <a href={mail}>{firma.email}</a> : firma.email}
            </p>
          ) : null}
          {visEmail ? (
            <p className="kontakt-mail-knap">
              <SkrivMail
                email={firma.email}
                tekst={t.skrivMailKnap}
                emne={t.skrivMailEmne}
                skabelon={t.skrivMailTekst}
                className="knap knap-sekundaer"
              />
            </p>
          ) : null}
          <p>
            <strong>{t.cvrLabel}:</strong> {firma.cvr}
          </p>
          <p>
            <strong>{t.adresseLabel}:</strong> {firma.adresse}
          </p>
          <p>
            <strong>{t.omraadeLabel}:</strong> {firma.omraade}
          </p>
        </aside>
      </section>
    </>
  );
}

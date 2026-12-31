import Link from "next/link";
import { emailLink, erUdfyldt, telefonLink, type Firma } from "@/lib/indhold";

export function Footer({ firma }: { firma: Firma }) {
  const tel = telefonLink(firma.telefon);
  const mail = emailLink(firma.email);
  const visEmail = erUdfyldt(firma.email);

  return (
    <footer className="fod">
      <div className="fod-indre">
        <div>
          <img className="fod-logo" src={firma.logoHvid} alt={firma.navn} />
          <p>{firma.slogan}</p>
          <p>{firma.footerTekst}</p>
          <p>{firma.omraade}</p>
        </div>
        <div>
          <p className="fod-overskrift">{firma.footerKontaktOverskrift}</p>
          <ul className="fod-liste">
            <li>{firma.navn}</li>
            <li>Adresse: {firma.adresse}</li>
            <li>CVR: {firma.cvr}</li>
            {visEmail ? <li>E-mail: {mail ? <a href={mail}>{firma.email}</a> : firma.email}</li> : null}
            <li>Telefon: {tel ? <a href={tel}>{firma.telefon}</a> : firma.telefon}</li>
          </ul>
        </div>
        <div>
          <p className="fod-overskrift">{firma.footerSiderOverskrift}</p>
          <ul className="fod-liste">
            {firma.menu.map((punkt) => (
              <li key={punkt.sti}>
                <Link href={punkt.sti}>{punkt.tekst}</Link>
              </li>
            ))}
            <li>
              <Link href="/privatliv">{firma.privatlivLink}</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

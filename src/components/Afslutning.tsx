import Link from "next/link";
import { SkrivMail } from "@/components/SkrivMail";

export function Afslutning({
  overskrift,
  tekst,
  knap,
  href = "/kontakt",
  mail,
}: {
  overskrift: string;
  tekst?: string;
  knap: string;
  href?: string;
  mail?: {
    email: string;
    knap: string;
    emne: string;
    skabelon: string;
  };
}) {
  return (
    <section className="sektion">
      <div className="afslut">
        <h2>{overskrift}</h2>
        {tekst ? <p>{tekst}</p> : null}
        <div className="knap-raekke">
          <Link className="knap knap-lys" href={href}>
            {knap}
          </Link>
          {mail ? (
            <SkrivMail
              email={mail.email}
              tekst={mail.knap}
              emne={mail.emne}
              skabelon={mail.skabelon}
              className="knap knap-paa-groen"
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}

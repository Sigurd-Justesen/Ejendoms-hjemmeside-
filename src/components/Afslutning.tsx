import Link from "next/link";

export function Afslutning({
  overskrift,
  tekst,
  knap,
  href = "/kontakt",
}: {
  overskrift: string;
  tekst?: string;
  knap: string;
  href?: string;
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
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

export default function IkkeFundet() {
  return (
    <section className="sektion sektion-smal">
      <h1>Siden blev ikke fundet</h1>
      <p className="lead">Adressen findes ikke. Gå tilbage til forsiden eller kontakt os.</p>
      <p>
        <Link className="knap" href="/">
          Til forsiden
        </Link>
      </p>
    </section>
  );
}

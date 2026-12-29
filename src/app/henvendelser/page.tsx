import type { Metadata } from "next";
import { HenvendelserAdgang, LukHenvendelser } from "@/components/HenvendelserAdgang";
import { forventetKode, harAdgang } from "@/lib/adgang";
import { sql } from "@/lib/db";
import { hentTekster } from "@/lib/indhold";

export const metadata: Metadata = {
  title: "Henvendelser",
  robots: { index: false, follow: false },
};

type KontaktRaekke = {
  id: string;
  oprettet: string;
  navn: string;
  firma: string;
  telefon: string;
  email: string;
  ejendom: string;
  besked: string;
};

type LejeRaekke = {
  id: string;
  oprettet: string;
  maskine_navn: string;
  fra_dato: string;
  til_dato: string;
  levering: string;
  navn: string;
  telefon: string;
  email: string;
  besked: string;
  forventet_timer: string | null;
};

export default async function HenvendelserSide() {
  const t = hentTekster().henvendelser;
  const kode = forventetKode();

  if (!kode) {
    return (
      <section className="sektion sektion-smal">
        <h1>{t.titel}</h1>
        <p>{t.ikkeSatOp}</p>
      </section>
    );
  }

  if (!(await harAdgang())) {
    return (
      <section className="sektion sektion-smal">
        <h1>{t.titel}</h1>
        <p>{t.intro}</p>
        <HenvendelserAdgang kodeLabel={t.kodeLabel} kodeKnap={t.kodeKnap} forkertKode={t.forkertKode} />
      </section>
    );
  }

  const kontakter = await sql<KontaktRaekke>(
    `select id::text, oprettet::text, navn, firma, telefon, email, ejendom, besked
     from henvendelser
     order by oprettet desc
     limit 200`,
  );
  const leje = await sql<LejeRaekke>(
    `select id::text, oprettet::text, maskine_navn, fra_dato::text, til_dato::text, levering, navn, telefon, email, besked, forventet_timer::text
     from leje_forespoergsler
     order by oprettet desc
     limit 200`,
  );

  return (
    <section className="sektion sektion-smal">
      <h1>{t.titel}</h1>
      <p>{t.intro}</p>
      <LukHenvendelser tekst={t.logUd} />

      <h2>{t.kontaktOverskrift}</h2>
      {kontakter.length === 0 ? <p>{t.tom}</p> : null}
      {kontakter.map((r) => (
        <article className="henvendelse" key={`k-${r.id}`}>
          <p>
            <strong>{r.navn}</strong>
            {r.firma ? ` · ${r.firma}` : ""}
          </p>
          <p>{new Date(r.oprettet).toLocaleString("da-DK")}</p>
          <p>
            {r.telefon} · {r.email}
          </p>
          <p>{r.ejendom}</p>
          <p>{r.besked}</p>
        </article>
      ))}

      <h2>{t.lejeOverskrift}</h2>
      {leje.length === 0 ? <p>{t.lejeTom}</p> : null}
      {leje.map((r) => (
        <article className="henvendelse" key={`l-${r.id}`}>
          <p>
            <strong>{r.navn}</strong> · {r.maskine_navn}
          </p>
          <p>{new Date(r.oprettet).toLocaleString("da-DK")}</p>
          <p>
            {r.fra_dato} – {r.til_dato} · {r.levering === "levering" ? "Levering" : "Afhentning"}
            {r.forventet_timer ? ` · ${r.forventet_timer} timer` : ""}
          </p>
          <p>
            {r.telefon} · {r.email}
          </p>
          {r.besked ? <p>{r.besked}</p> : null}
        </article>
      ))}
    </section>
  );
}

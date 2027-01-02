"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { formularEndpoint } from "@/lib/formular-endpoint";
import type { Tekster } from "@/lib/indhold";

export function KontaktFormular({ tekster }: { tekster: Tekster["kontakt"] }) {
  const [status, setStatus] = useState<"klar" | "sender" | "tak" | "fejl" | "samtykke">("klar");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("samtykke") !== "ja") {
      setStatus("samtykke");
      return;
    }
    setStatus("sender");
    try {
      const svar = await fetch(formularEndpoint("kontakt"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          navn: data.get("navn"),
          firma: data.get("firma"),
          telefon: data.get("telefon"),
          email: data.get("email"),
          ejendom: data.get("ejendom"),
          besked: data.get("besked"),
          samtykke: true,
          firma_web: data.get("firma_web"),
        }),
      });
      if (!svar.ok) {
        setStatus("fejl");
        return;
      }
      form.reset();
      setStatus("tak");
    } catch {
      setStatus("fejl");
    }
  }

  if (status === "tak") {
    return (
      <div className="tak" id="kontaktformular" role="status">
        <h2>{tekster.takTitel}</h2>
        <p>{tekster.takTekst}</p>
      </div>
    );
  }

  const felter = tekster.felter;

  return (
    <form className="formular" id="kontaktformular" onSubmit={send}>
      <label>
        {felter.navn}
        <input name="navn" type="text" autoComplete="name" required maxLength={120} />
      </label>
      <label>
        {felter.firma}
        <input name="firma" type="text" autoComplete="organization" maxLength={160} />
      </label>
      <label>
        {felter.telefon}
        <input name="telefon" type="tel" autoComplete="tel" required maxLength={40} />
      </label>
      <label>
        {felter.email}
        <input name="email" type="email" autoComplete="email" required maxLength={160} />
      </label>
      <label className="fuld">
        {felter.ejendom}
        <input name="ejendom" type="text" required maxLength={200} />
      </label>
      <label className="fuld">
        {felter.besked}
        <textarea name="besked" required maxLength={4000} rows={6} />
      </label>
      <div className="skjult" aria-hidden="true">
        <label>
          Firma web
          <input name="firma_web" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="fuld privatliv">
        {tekster.privatliv}{" "}
        <Link href="/privatliv">{tekster.samtykkeLink}</Link>
      </p>
      <label className="fuld samtykke">
        <input name="samtykke" type="checkbox" value="ja" />
        <span>{tekster.samtykke}</span>
      </label>
      {status === "samtykke" ? (
        <p className="fuld fejl" role="alert">
          {tekster.samtykkeMangler}
        </p>
      ) : null}
      {status === "fejl" ? (
        <p className="fuld fejl" role="alert">
          {tekster.fejlTekst}
        </p>
      ) : null}
      <div className="fuld">
        <button className="knap" type="submit" disabled={status === "sender"}>
          {status === "sender" ? felter.sender : felter.send}
        </button>
      </div>
    </form>
  );
}

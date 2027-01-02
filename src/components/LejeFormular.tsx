"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { formularEndpoint } from "@/lib/formular-endpoint";
import type { Maskine, Maskinudlejning } from "@/lib/indhold";
import { maskineSpoergerOmTimer } from "@/lib/maskinpris";

export function LejeFormular({
  tekster,
  maskiner,
  valgtMaskine,
}: {
  tekster: Maskinudlejning["formular"];
  maskiner: Maskine[];
  valgtMaskine?: string;
}) {
  const start = useMemo(() => {
    if (valgtMaskine && maskiner.some((m) => m.id === valgtMaskine)) return valgtMaskine;
    return maskiner[0]?.id ?? "";
  }, [maskiner, valgtMaskine]);
  const [status, setStatus] = useState<"klar" | "sender" | "tak" | "fejl" | "samtykke" | "timer">("klar");
  const [valgt, setValgt] = useState(start);

  useEffect(() => {
    const fraAdresse = new URLSearchParams(window.location.search).get("maskine");
    if (fraAdresse && maskiner.some((maskine) => maskine.id === fraAdresse)) {
      setValgt(fraAdresse);
    }
  }, [maskiner]);
  const valgtMaskineData = maskiner.find((maskine) => maskine.id === valgt);
  const visTimer = valgtMaskineData ? maskineSpoergerOmTimer(valgtMaskineData) : false;
  const minimumTimer = valgtMaskineData?.minimumTimer && valgtMaskineData.minimumTimer > 0 ? valgtMaskineData.minimumTimer : 0;

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("samtykke") !== "ja") {
      setStatus("samtykke");
      return;
    }
    if (visTimer && minimumTimer > 0) {
      const timer = Number(String(data.get("timer") ?? "").replace(",", "."));
      if (!Number.isFinite(timer) || timer < minimumTimer) {
        setStatus("timer");
        return;
      }
    }
    setStatus("sender");
    try {
      const svar = await fetch(formularEndpoint("leje"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          maskine: data.get("maskine"),
          fra: data.get("fra"),
          til: data.get("til"),
          levering: data.get("levering"),
          timer: data.get("timer"),
          navn: data.get("navn"),
          telefon: data.get("telefon"),
          email: data.get("email"),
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
      <div className="tak" role="status">
        <h2>{tekster.takTitel}</h2>
        <p>{tekster.takTekst}</p>
      </div>
    );
  }

  return (
    <form className="formular" id="forespoergsel" onSubmit={send}>
      <h2 className="fuld">{tekster.overskrift}</h2>
      <p className="fuld privatliv">{tekster.intro}</p>
      <label className="fuld">
        {tekster.maskine}
        <select name="maskine" required value={valgt} onChange={(event) => setValgt(event.target.value)}>
          {maskiner.map((maskine) => (
            <option key={maskine.id} value={maskine.id}>
              {maskine.navn}
            </option>
          ))}
        </select>
      </label>
      <label>
        {tekster.fra}
        <input name="fra" type="date" required />
      </label>
      <label>
        {tekster.til}
        <input name="til" type="date" required />
      </label>
      {visTimer ? (
        <label className="fuld">
          {tekster.timer}
          <input
            name="timer"
            type="number"
            max="999"
            step="0.5"
            inputMode="decimal"
          />
          {minimumTimer > 0 ? (
            <span className="pris-note">{tekster.timerMinimum.replace("{timer}", String(minimumTimer))}</span>
          ) : null}
        </label>
      ) : null}
      <fieldset className="fuld valg">
        <legend>{tekster.levering}</legend>
        <label className="samtykke">
          <input name="levering" type="radio" value="afhentning" required defaultChecked />
          <span>{tekster.afhentning}</span>
        </label>
        <label className="samtykke">
          <input name="levering" type="radio" value="levering" required />
          <span>{tekster.leveringValg}</span>
        </label>
      </fieldset>
      <label>
        {tekster.navn}
        <input name="navn" type="text" autoComplete="name" required maxLength={120} />
      </label>
      <label>
        {tekster.telefon}
        <input name="telefon" type="tel" autoComplete="tel" required maxLength={40} />
      </label>
      <label className="fuld">
        {tekster.email}
        <input name="email" type="email" autoComplete="email" required maxLength={160} />
      </label>
      <label className="fuld">
        {tekster.besked}
        <textarea name="besked" maxLength={4000} rows={4} />
      </label>
      <div className="skjult" aria-hidden="true">
        <label>
          Firma web
          <input name="firma_web" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="fuld privatliv">
        {tekster.privatliv} <Link href="/privatliv">{tekster.samtykkeLink}</Link>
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
      {status === "timer" ? (
        <p className="fuld fejl" role="alert">
          {tekster.timerForLav.replace("{timer}", String(minimumTimer))}
        </p>
      ) : null}
      {status === "fejl" ? (
        <p className="fuld fejl" role="alert">
          {tekster.fejlTekst}
        </p>
      ) : null}
      <div className="fuld">
        <button className="knap" type="submit" disabled={status === "sender" || maskiner.length === 0}>
          {status === "sender" ? tekster.sender : tekster.send}
        </button>
      </div>
    </form>
  );
}

"use client";

import { FormEvent, useState } from "react";

export function HenvendelserAdgang({
  kodeLabel,
  kodeKnap,
  forkertKode,
}: {
  kodeLabel: string;
  kodeKnap: string;
  forkertKode: string;
}) {
  const [fejl, setFejl] = useState(false);
  const [sender, setSender] = useState(false);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSender(true);
    setFejl(false);
    const svar = await fetch("/api/henvendelser/adgang", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kode: data.get("kode") }),
    });
    setSender(false);
    if (!svar.ok) {
      setFejl(true);
      return;
    }
    window.location.reload();
  }

  return (
    <form className="formular smal" onSubmit={send}>
      <label className="fuld">
        {kodeLabel}
        <input name="kode" type="password" autoComplete="current-password" required />
      </label>
      {fejl ? (
        <p className="fuld fejl" role="alert">
          {forkertKode}
        </p>
      ) : null}
      <div className="fuld">
        <button className="knap" type="submit" disabled={sender}>
          {kodeKnap}
        </button>
      </div>
    </form>
  );
}

export function LukHenvendelser({ tekst }: { tekst: string }) {
  return (
    <button
      className="knap knap-sekundaer"
      type="button"
      onClick={async () => {
        await fetch("/api/henvendelser/adgang", { method: "DELETE" });
        window.location.reload();
      }}
    >
      {tekst}
    </button>
  );
}

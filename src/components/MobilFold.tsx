"use client";

import { useId, useState, type ReactNode } from "react";

export function MobilFold({ titel, children }: { titel: string; children: ReactNode }) {
  const [aaben, setAaben] = useState(false);
  const panelId = useId();

  return (
    <div className={aaben ? "mobil-fold aaben" : "mobil-fold"}>
      <button
        type="button"
        className="mobil-fold-knap"
        aria-expanded={aaben}
        aria-controls={panelId}
        onClick={() => setAaben((v) => !v)}
      >
        <span>{titel}</span>
        <span aria-hidden="true">{aaben ? "−" : "+"}</span>
      </button>
      <div id={panelId} className="mobil-fold-krop" hidden={!aaben}>
        {children}
      </div>
    </div>
  );
}

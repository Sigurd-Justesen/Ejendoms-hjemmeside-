"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Firma } from "@/lib/indhold";

export function Header({ firma }: { firma: Firma }) {
  const sti = usePathname();
  const [aaben, setAaben] = useState(false);

  return (
    <header className="top">
      <div className="top-indre">
        <Link href="/" className="logo" onClick={() => setAaben(false)}>
          <span className="logo-maerke" aria-hidden="true">
            {firma.logoMaerke}
          </span>
          <span className="logo-tekst">
            <strong>{firma.kortNavn}</strong>
            <small>{firma.logoUndertekst}</small>
          </span>
        </Link>

        <button
          className="menu-knap"
          type="button"
          aria-expanded={aaben}
          aria-controls="hovedmenu"
          onClick={() => setAaben((v) => !v)}
        >
          {aaben ? "Luk" : "Menu"}
        </button>

        <nav id="hovedmenu" className={aaben ? "menu aaben" : "menu"} aria-label="Hovedmenu">
          {firma.menu.map((punkt) => (
            <Link
              key={punkt.sti}
              href={punkt.sti}
              className={sti === punkt.sti ? "aktiv" : undefined}
              onClick={() => setAaben(false)}
            >
              {punkt.tekst}
            </Link>
          ))}
          <Link href="/kontakt" className="knap knap-lille" onClick={() => setAaben(false)}>
            {firma.menuKnap}
          </Link>
        </nav>
      </div>
    </header>
  );
}

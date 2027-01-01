"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Firma } from "@/lib/indhold";
import { telefonLink } from "@/lib/kontaktlink";

export function Header({ firma }: { firma: Firma }) {
  const sti = usePathname();
  const [aaben, setAaben] = useState(false);
  const tel = telefonLink(firma.telefon);

  return (
    <header className="top">
      <div className="top-indre">
        <Link href="/" className="logo" onClick={() => setAaben(false)}>
          <img className="logo-billede" src={firma.logo} alt={firma.navn} />
        </Link>

        {tel ? (
          <a className="top-telefon" href={tel}>
            {firma.telefon}
          </a>
        ) : null}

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
          {tel ? (
            <a className="menu-telefon" href={tel} onClick={() => setAaben(false)}>
              {firma.telefon}
            </a>
          ) : null}
          <Link href="/kontakt" className="knap knap-lille" onClick={() => setAaben(false)}>
            {firma.menuKnap}
          </Link>
        </nav>
      </div>
    </header>
  );
}

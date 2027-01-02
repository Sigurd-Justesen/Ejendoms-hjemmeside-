"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type HeroSlide = {
  maerke: string;
  titel: string;
  tekst: string;
  tekstMobil: string;
  knap: string;
  knapStil: string;
  link: string;
  billede: string;
  billedtekst: string;
  billedePosition: string;
};

const SKIFT_MS = 8000;

export function HeroSlider({
  slides,
  karruselLabel,
  slideKnapLabel,
}: {
  slides: HeroSlide[];
  karruselLabel: string;
  slideKnapLabel: string;
}) {
  const [aktiv, setAktiv] = useState(0);
  const [pause, setPause] = useState(false);
  const [rundeFaerdig, setRundeFaerdig] = useState(false);
  const autoSkift = useRef(0);
  const startX = useRef<number | null>(null);
  const startY = useRef<number | null>(null);

  useEffect(() => {
    if (rundeFaerdig || slides.length < 2 || pause) return;
    const medie = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (medie.matches) return;

    const id = window.setInterval(() => {
      if (document.hidden) return;
      setAktiv((nu) => (nu + 1) % slides.length);
      autoSkift.current += 1;
      if (autoSkift.current >= slides.length) setRundeFaerdig(true);
    }, SKIFT_MS);

    return () => window.clearInterval(id);
  }, [pause, rundeFaerdig, slides.length, aktiv]);

  function gaaTil(index: number) {
    setAktiv((index + slides.length) % slides.length);
  }

  function prikLabel(slide: HeroSlide, index: number) {
    return slideKnapLabel
      .replaceAll("{nummer}", String(index + 1))
      .replaceAll("{antal}", String(slides.length))
      .replaceAll("{titel}", slide.titel);
  }

  return (
    <section
      className="hero"
      aria-roledescription="karrusel"
      aria-label={karruselLabel}
      onMouseEnter={() => setPause(true)}
      onMouseLeave={() => setPause(false)}
      onFocusCapture={() => setPause(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPause(false);
      }}
      onTouchStart={(event) => {
        const punkt = event.changedTouches[0];
        startX.current = punkt.clientX;
        startY.current = punkt.clientY;
      }}
      onTouchEnd={(event) => {
        if (startX.current == null || startY.current == null) return;
        const punkt = event.changedTouches[0];
        const dx = punkt.clientX - startX.current;
        const dy = punkt.clientY - startY.current;
        startX.current = null;
        startY.current = null;
        if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
        gaaTil(aktiv + (dx < 0 ? 1 : -1));
      }}
    >
      {slides.map((slide, index) => {
        const erAktiv = index === aktiv;
        const Overskrift = index === 0 ? "h1" : "h2";
        return (
          <div
            key={slide.titel}
            className={erAktiv ? "hero-slide aktiv" : "hero-slide"}
            style={{
              backgroundImage: `url(${slide.billede})`,
              backgroundPosition: slide.billedePosition || "center",
            }}
            aria-hidden={!erAktiv}
            aria-label={slide.billedtekst}
          >
            <div className="hero-indre">
              <p className="maerke">{slide.maerke}</p>
              <Overskrift className={index === 0 ? undefined : "hero-titel"}>{slide.titel}</Overskrift>
              <p className="kun-desktop">{slide.tekst}</p>
              <p className="kun-mobil">{slide.tekstMobil}</p>
              <div className="hero-knapper">
                <Link
                  className={slide.knapStil === "tilbud" ? "knap knap-lys" : "knap"}
                  href={slide.link}
                  tabIndex={erAktiv ? 0 : -1}
                >
                  {slide.knap}
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      {slides.length > 1 ? (
        <div className="hero-prikker">
          {slides.map((slide, index) => (
            <button
              key={slide.titel}
              type="button"
              className={index === aktiv ? "hero-prik aktiv" : "hero-prik"}
              aria-label={prikLabel(slide, index)}
              aria-current={index === aktiv ? "true" : undefined}
              onClick={() => gaaTil(index)}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

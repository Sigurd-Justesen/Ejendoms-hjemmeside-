"use client";

import { useLayoutEffect, useRef } from "react";

export function YdelsesGitter({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const rod = ref.current;
    if (!rod) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const kort = [...rod.querySelectorAll<HTMLElement>(":scope > .kort")].slice(3);
    const raekker = new Map<number, HTMLElement[]>();
    for (const el of kort) {
      const top = Math.round(el.getBoundingClientRect().top);
      const raekke = raekker.get(top) ?? [];
      raekke.push(el);
      raekker.set(top, raekke);
    }
    for (const raekke of raekker.values()) {
      raekke.forEach((el, index) => {
        el.style.setProperty("--ydelse-delay", `${index * 80}ms`);
        el.classList.add("ydelse-klar");
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("ydelse-vist");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
    );
    kort.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="gitter" ref={ref}>
      {children}
    </div>
  );
}

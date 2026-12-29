export type Pris = { beloeb: string; enhed: string; moms?: string };

export function maskineSpoergerOmTimer(maskine: { priser: Pris[] }): boolean {
  return maskine.priser.some((pris) => pris.enhed === "time");
}

export function prisMedEnhed(
  pris: Pris,
  side: { enhedTime: string; enhedDag: string; enhedWeekend: string },
): string {
  const enhed =
    pris.enhed === "time" ? side.enhedTime : pris.enhed === "weekend" ? side.enhedWeekend : side.enhedDag;
  const moms = pris.moms?.trim() ? ` ${pris.moms.trim()}` : "";
  // Når moms er angivet, vises prisen som fx "95 kr./time inkl. moms".
  if (moms) return `${pris.beloeb}/${enhed}${moms}`;
  return `${pris.beloeb} pr. ${enhed}`;
}

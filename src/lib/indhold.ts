import { readFileSync } from "node:fs";
import path from "node:path";
import { parseJsonc } from "./jsonc";

export type MenuPunkt = { tekst: string; sti: string };

export type Firma = {
  navn: string;
  kortNavn: string;
  logo: string;
  logoHvid: string;
  logoMaerke: string;
  logoUndertekst: string;
  slogan: string;
  ejer: string;
  omraade: string;
  telefon: string;
  email: string;
  cvr: string;
  adresse: string;
  hjemmesideAdresse: string;
  menu: MenuPunkt[];
  menuKnap: string;
  ringNuTekst: string;
  footerTekst: string;
  footerKontaktOverskrift: string;
  footerSiderOverskrift: string;
  privatlivLink: string;
  henvendelserLink: string;
};

export type Case = {
  titel: string;
  tekst: string;
  foerBillede: string;
  foerTekst: string;
  efterBillede: string;
  efterTekst: string;
};

export type Anmeldelse = {
  citat: string;
  navn: string;
  rolle: string;
};

export type CasesIndhold = {
  visCases: boolean;
  visAnmeldelser: boolean;
  casesOverskrift: string;
  anmeldelserOverskrift: string;
  cases: Case[];
  anmeldelser: Anmeldelse[];
};

export type Ydelse = {
  id: string;
  titel: string;
  tekst: string;
  billede?: string;
  billedtekst?: string;
  fremhaevet?: boolean;
  visPaaSiden: boolean;
};

export type Ydelser = {
  ejendomsservice: Ydelse[];
  tomrerarbejde: Ydelse[];
};

export type Tekster = {
  seo: Record<string, string>;
  forside: {
    heroKarruselLabel: string;
    heroSlideKnapLabel: string;
    heroSlides: {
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
    }[];
    bannerOverskrift: string;
    bannerTekst: string;
    bannerKnap: string;
    bannerBillede: string;
    bannerBilledtekst: string;
    tomrerBannerOverskrift: string;
    tomrerBannerTekst: string;
    tomrerBannerKnap: string;
    tomrerBannerBillede: string;
    tomrerBannerBilledtekst: string;
    maskinBannerOverskrift: string;
    maskinBannerTekst: string;
    maskinBannerKnap: string;
    maskinBannerBillede: string;
    maskinBannerBilledtekst: string;
    hvemOverskrift: string;
    hvemTekst: string;
    hvemBillede: string;
    hvemBilledtekst: string;
    maalgruppeOverskrift: string;
    maalgruppeTekst: string;
    maalgrupper: { titel: string; tekst: string }[];
    ydelserOverskrift: string;
    ydelserTekst: string;
    ydelserLink: string;
    ovrigeYdelserOverskrift: string;
    aftaleOverskrift: string;
    aftaleTekst: string;
    aftaleLink: string;
    tomrerOverskrift: string;
    tomrerTekst: string;
    tomrerLink: string;
    tomrerBillede: string;
    tomrerBilledtekst: string;
    hvorforOverskrift: string;
    hvorfor: { titel: string; tekst: string }[];
    afslutOverskrift: string;
    afslutTekst: string;
    afslutKnap: string;
    afslutMailKnap: string;
  };
  ejendomsservice: {
    maerke: string;
    titel: string;
    intro: string;
    ydelserUndertekst: string;
    bekraeftNote: string;
    frekvensOverskrift: string;
    frekvens: { titel: string; tekst: string }[];
    frekvensNote: string;
    trinOverskrift: string;
    trin: { nummer: string; titel: string; tekst: string }[];
    tilbudKnap: string;
    fordeleOverskrift: string;
    fordele: string[];
    afslutOverskrift: string;
    afslutTekst: string;
    afslutKnap: string;
  };
  aftaler: {
    maerke: string;
    titel: string;
    intro: string;
    hovedfokusOverskrift: string;
    hovedfokus: { titel: string; tekst: string }[];
    trin: { nummer: string; titel: string; tekst: string }[];
    fordeleOverskrift: string;
    fordele: string[];
    afslutOverskrift: string;
    afslutTekst: string;
    afslutKnap: string;
  };
  tomrer: {
    maerke: string;
    titel: string;
    intro: string;
    pointeOverskrift: string;
    pointeTekst: string;
    billede: string;
    billedtekst: string;
    foerEfterOverskrift: string;
    foerEfterIntro: string;
    foerLabel: string;
    efterLabel: string;
    foerEfter: {
      tekst: string;
      foer: string;
      foerTekst: string;
      efter: { billede: string; billedtekst: string }[];
    }[];
    afslutOverskrift: string;
    afslutTekst: string;
    afslutKnap: string;
  };
  om: {
    maerke: string;
    titel: string;
    intro: string;
    afsnit: { titel: string; tekst: string }[];
    billede: string;
    billedtekst: string;
    afslutOverskrift: string;
    afslutKnap: string;
  };
  kontakt: {
    maerke: string;
    titel: string;
    intro: string;
    felter: {
      navn: string;
      firma: string;
      telefon: string;
      email: string;
      ejendom: string;
      besked: string;
      send: string;
      sender: string;
    };
    paakraevet: string;
    privatliv: string;
    samtykke: string;
    samtykkeLink: string;
    samtykkeMangler: string;
    takTitel: string;
    takTekst: string;
    fejlTekst: string;
    kontaktOverskrift: string;
    telefonLabel: string;
    emailLabel: string;
    cvrLabel: string;
    adresseLabel: string;
    omraadeLabel: string;
    skrivMailKnap: string;
    skrivMailEmne: string;
    skrivMailTekst: string;
  };
  henvendelser: {
    titel: string;
    intro: string;
    kodeLabel: string;
    kodeKnap: string;
    tom: string;
    ikkeSatOp: string;
    forkertKode: string;
    logUd: string;
    kontaktOverskrift: string;
    lejeOverskrift: string;
    lejeTom: string;
  };
  privatliv: {
    maerke: string;
    titel: string;
    intro: string;
    afsnit: { titel: string; tekst: string }[];
  };
};

function laesFil<T>(navn: string): T {
  const fil = path.join(process.cwd(), "indhold", navn);
  try {
    return parseJsonc(readFileSync(fil, "utf8")) as T;
  } catch (error) {
    const besked = error instanceof Error ? error.message : "ukendt fejl";
    throw new Error(`Kunne ikke læse indhold/${navn}. Tjek kommaer og anførselstegn. (${besked})`);
  }
}

function medFelter<T>(vaerdi: T, felter: Record<string, string>): T {
  if (typeof vaerdi === "string") {
    let tekst: string = vaerdi;
    for (const [noegle, indhold] of Object.entries(felter)) {
      tekst = tekst.replaceAll(`{${noegle}}`, indhold);
    }
    return tekst as T;
  }
  if (Array.isArray(vaerdi)) {
    return vaerdi.map((item) => medFelter(item, felter)) as T;
  }
  if (vaerdi && typeof vaerdi === "object") {
    const ud: Record<string, unknown> = {};
    for (const [noegle, felt] of Object.entries(vaerdi)) {
      ud[noegle] = medFelter(felt, felter);
    }
    return ud as T;
  }
  return vaerdi;
}

function firmaFelter(firma: Firma): Record<string, string> {
  return {
    navn: firma.navn,
    kortNavn: firma.kortNavn,
    slogan: firma.slogan,
    ejer: firma.ejer,
    omraade: firma.omraade,
    telefon: firma.telefon,
    email: firma.email,
    cvr: firma.cvr,
    adresse: firma.adresse,
  };
}

export function hentFirma(): Firma {
  return laesFil<Firma>("firma.jsonc");
}

export function hentTekster(): Tekster {
  const firma = hentFirma();
  return medFelter(laesFil<Tekster>("tekster.jsonc"), firmaFelter(firma));
}

/** Cases og anmeldelser vises kun, når de er slået til og har rigtigt indhold. */
export function hentCases(): CasesIndhold {
  const indhold = laesFil<CasesIndhold>("cases.jsonc");
  const cases = indhold.visCases ? indhold.cases.filter((c) => c.titel.trim() && c.tekst.trim()) : [];
  const anmeldelser = indhold.visAnmeldelser
    ? indhold.anmeldelser.filter((a) => a.citat.trim() && a.navn.trim())
    : [];
  return { ...indhold, cases, anmeldelser };
}

export type Maskine = {
  id: string;
  navn: string;
  modelSkalBekraeftes?: boolean;
  beskrivelse: string;
  billede: string;
  billedtekst: string;
  noegledata: { label: string; vaerdi: string }[];
  priser: { beloeb: string; enhed: string; moms?: string }[];
  momsNote: string;
  minimumsleje: string;
  minimumTimer?: number;
  depositum: string;
  visPaaSiden: boolean;
};

export type Maskinudlejning = {
  side: {
    maerke: string;
    titel: string;
    intro: string;
    prisLabel: string;
    enhedTime: string;
    enhedDag: string;
    enhedWeekend: string;
    depositumLabel: string;
    momsLabel: string;
    minimumslejeLabel: string;
    forespoergKnap: string;
    bekraeftMaerke: string;
    betingelserOverskrift: string;
    betingelserTekst: string;
    betingelserNote: string;
  };
  formular: {
    overskrift: string;
    intro: string;
    maskine: string;
    fra: string;
    til: string;
    timer: string;
    timerMinimum: string;
    timerForLav: string;
    levering: string;
    afhentning: string;
    leveringValg: string;
    navn: string;
    telefon: string;
    email: string;
    besked: string;
    send: string;
    sender: string;
    privatliv: string;
    samtykke: string;
    samtykkeLink: string;
    samtykkeMangler: string;
    takTitel: string;
    takTekst: string;
    fejlTekst: string;
  };
  maskiner: Maskine[];
};

export function hentMaskiner(): Maskinudlejning {
  const indhold = laesFil<Maskinudlejning>("maskiner.jsonc");
  return {
    ...indhold,
    maskiner: indhold.maskiner.filter((maskine) => maskine.visPaaSiden),
  };
}

export function hentYdelser(): Ydelser {
  const ydelser = laesFil<Ydelser>("ydelser.jsonc");
  return {
    ejendomsservice: ydelser.ejendomsservice.filter((y) => y.visPaaSiden),
    tomrerarbejde: ydelser.tomrerarbejde.filter((y) => y.visPaaSiden),
  };
}

export { emailLink, erUdfyldt, telefonLink } from "./kontaktlink";

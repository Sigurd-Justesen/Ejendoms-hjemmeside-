import { telefonLink, type Firma } from "@/lib/indhold";

export function RingNu({ firma }: { firma: Firma }) {
  const tel = telefonLink(firma.telefon);
  // Uden et rigtigt nummer fører knappen til kontaktsiden, så den ikke ringer til en pladsholder.
  const href = tel ?? "/kontakt";

  return (
    <a className="ring-nu" href={href}>
      {firma.ringNuTekst}
    </a>
  );
}

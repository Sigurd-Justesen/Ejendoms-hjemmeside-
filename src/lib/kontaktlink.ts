/** Pladsholdere som [Telefon] skal ikke blive til klikbare links. */
export function erUdfyldt(vaerdi: string): boolean {
  const trimmet = vaerdi.trim();
  return trimmet.length > 0 && !trimmet.startsWith("[");
}

export function telefonLink(telefon: string): string | null {
  if (!erUdfyldt(telefon)) return null;
  const cifre = telefon.replace(/[^\d+]/g, "");
  if (!cifre) return null;
  // Danske 8-cifrede numre ringes op med landekode.
  if (/^\d{8}$/.test(cifre)) return `tel:+45${cifre}`;
  return `tel:${cifre}`;
}

export function emailLink(email: string): string | null {
  if (!erUdfyldt(email) || !email.includes("@")) return null;
  return `mailto:${email.trim()}`;
}

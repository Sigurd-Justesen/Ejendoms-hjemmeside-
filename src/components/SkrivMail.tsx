import { emailLink } from "@/lib/kontaktlink";

export function SkrivMail({
  email,
  tekst,
  emne,
  skabelon,
  className = "knap",
}: {
  email: string;
  tekst: string;
  emne: string;
  skabelon: string;
  className?: string;
}) {
  const href = emailLink(email, { emne, tekst: skabelon });
  if (!href) return null;

  return (
    <a className={className} href={href}>
      {tekst}
    </a>
  );
}

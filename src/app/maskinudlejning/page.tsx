import type { Metadata } from "next";
import { LejeFormular } from "@/components/LejeFormular";
import { hentMaskiner, hentTekster } from "@/lib/indhold";
import { prisMedEnhed } from "@/lib/maskinpris";

export function generateMetadata(): Metadata {
  const tekster = hentTekster();
  return {
    title: tekster.seo.maskinTitel,
    description: tekster.seo.maskinBeskrivelse,
  };
}

export default async function MaskinudlejningSide({
  searchParams,
}: {
  searchParams: Promise<{ maskine?: string }>;
}) {
  const { maskine } = await searchParams;
  const indhold = hentMaskiner();
  const side = indhold.side;

  return (
    <>
      <section className="side-top">
        <div className="sektion" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <p className="maerke">{side.maerke}</p>
          <h1>{side.titel}</h1>
          <p className="lead">{side.intro}</p>
        </div>
      </section>

      <section className="sektion">
        <div className="maskin-gitter">
          {indhold.maskiner.map((maskineKort) => (
            <article className="kort maskin-kort" key={maskineKort.id}>
              <img src={maskineKort.billede} alt={maskineKort.billedtekst} />
              <div className="kort-tekst">
                <h2>{maskineKort.navn}</h2>
                {maskineKort.modelSkalBekraeftes ? <p className="bekraeft">{side.bekraeftMaerke}</p> : null}
                <p>{maskineKort.beskrivelse}</p>
                <ul className="noegledata">
                  {maskineKort.noegledata.map((data) => (
                    <li key={data.label}>
                      <strong>{data.label}:</strong> {data.vaerdi}
                    </li>
                  ))}
                </ul>
                <p>
                  <strong>{side.prisLabel}:</strong>{" "}
                  {[
                    ...maskineKort.priser.map((pris) => prisMedEnhed(pris, side)),
                    maskineKort.minimumsleje && !maskineKort.minimumsleje.startsWith("[")
                      ? maskineKort.minimumsleje
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                {maskineKort.momsNote ? (
                  <p className="pris-note">
                    {side.momsLabel}: {maskineKort.momsNote}
                  </p>
                ) : null}
                {maskineKort.minimumsleje?.startsWith("[") ? (
                  <p>
                    <strong>{side.minimumslejeLabel}:</strong> {maskineKort.minimumsleje}
                  </p>
                ) : null}
                <p>
                  <strong>{side.depositumLabel}:</strong> {maskineKort.depositum}
                </p>
                <a className="knap" href={`/maskinudlejning?maskine=${maskineKort.id}#forespoergsel`}>
                  {side.forespoergKnap}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sektion sektion-smal">
        <LejeFormular tekster={indhold.formular} maskiner={indhold.maskiner} valgtMaskine={maskine} />
      </section>

      <section className="sektion sektion-smal">
        <h2>{side.betingelserOverskrift}</h2>
        <p className="pladsholder-note">{side.betingelserNote}</p>
        <p>{side.betingelserTekst}</p>
      </section>
    </>
  );
}

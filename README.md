# Sådan ændrer du tekst, ydelser, billeder og kontaktinfo

Siden læser næsten alt indhold fra filerne i mappen `indhold`. Du behøver ikke rette i koden for at ændre tekst, ydelser, billeder eller kontaktoplysninger.

Åbn filerne i en almindelig teksteditor. Ret kun teksten mellem anførselstegnene `"..."`. Lad kommaer, krøllede parenteser `{ }` og firkantede parenteser `[ ]` stå. Linjer, der starter med `//`, er kommentarer og vises ikke på siden.

Når du har gemt, skal siden genindlæses. Hvis siden allerede er udgivet, skal den udgives igen, før ændringen kan ses på den offentlige adresse.

## Firmanavn, logo, slogan og kontaktinfo

Åbn `indhold/firma.jsonc`.

Firmanavn, logo og slogan står kun i den fil. Hvis navnet skifter, fx til `SEJ Ejendomsservice`, retter du:

- `navn` — det fulde firmanavn. Det bruges også som alt-tekst på logoet.
- `logo` — stien til logoet på lys baggrund, fx `"/logo.svg"`
- `logoHvid` — stien til den hvide logo-fil til mørk baggrund, fx `"/logo-hvid.svg"`
- `slogan` — hovedsætningen på forsiden

Logo-filerne ligger i `public/`. Når logoet skiftes, så erstat `public/logo.svg` og `public/logo-hvid.svg`. Favicon er rundsav-delen og ligger som `public/favicon.svg`.

Andre tekster bruger `{navn}`, `{slogan}` og lignende. Lad de krøllede parenteser stå, så det nye navn kommer med automatisk.

I samme fil står også:

- ejer
- området, fx `Aarhus og omegn`
- telefon, e-mail, CVR og adresse
- teksterne i menuen

Telefon, e-mail, CVR og adresse er udfyldt. E-mailen står kun i feltet `email` i `indhold/firma.jsonc`. Når den er udfyldt, vises den som klikbart link i footeren og på kontaktsiden, og knappen "Skriv en mail" åbner en ny mail med emnet og den korte skabelon fra `tekster.jsonc`. Hvis e-mail igen sættes til en pladsholder i `[firkantede parenteser]`, skjules den.

Området rettes ét sted, i feltet `omraade`. Det bliver brugt i overskrifter, footer og søgetekster.

Når telefonnummeret er udfyldt, kan man ringe ved at trykke på nummeret i menuen, i footeren og på kontaktsiden. Knappen "Skriv en mail" står på kontaktsiden og nederst på forsiden. Teksten på knappen står under `skrivMailKnap` og `afslutMailKnap`. Emnet og mail-skabelonen står under `skrivMailEmne` og `skrivMailTekst`.

## Tekster på siderne

Åbn `indhold/tekster.jsonc`.

Filen er delt op efter side: forside, ejendomsservice, tømrerarbejde, om os og kontakt. Indholdet om den faste aftale, herunder hvor ofte vi kommer, de fire trin og fordelene, står under `ejendomsservice`. Den gamle adresse `/faste-aftaler` sender videre til `/ejendomsservice`. Ret den sætning, du vil ændre.

På forsiden skifter hero-sektionen mellem slides i `heroSlides`. Hvert slide har overskrift, tekst, knap, link og billede. `tekst` vises på desktop. `tekstMobil` er den kortere sætning på mobil. `billedePosition` styrer beskæringen, fx `"center 42%"`. `knapStil` er `"tilbud"` for den træfarvede knap og `"almindelig"` for den skovgrønne.

`{omraade}`, `{navn}`, `{slogan}` og `{ejer}` bliver automatisk erstattet med oplysningerne fra `firma.jsonc`. Lad dem stå.

Privatlivspolitikken står også i `tekster.jsonc`, under `privatliv`. Ret teksten der, hvis jeres behandling af henvendelser ændrer sig. Kontaktformularen kræver et kryds i samtykke, før den kan sendes.

## Cases og anmeldelser

Åbn `indhold/cases.jsonc`.

Sektionerne er skjult, indtil der er rigtigt indhold. Tilføj kun rigtige opgaver og anmeldelser, I har fået lov at vise. Sæt `visCases` eller `visAnmeldelser` til `true`, når listen er udfyldt. Filen har eksempler i kommentarerne.

## Ydelser

Åbn `indhold/ydelser.jsonc`.

- Ret `titel` og `tekst` for at ændre en ydelse.
- Sæt `visPaaSiden` til `false` for at skjule en ydelse uden at slette den.
- Sæt `fremhaevet` til `true` for at vise en ydelse øverst og større.
- Slet hele blokken fra `{` til `}` for at fjerne en ydelse. Der skal stå komma mellem blokkene, men ikke efter den sidste.
- Kopiér en blok for at tilføje en ny ydelse. Giv den et nyt `id`.

Hovedfokus er udearealer og trappevask. Trappevask er bekræftet. Øvrige ydelser som tilsyn, småreparationer og viceværtsservice står som sekundære.

Tømrerydelserne står nederst i samme fil under `tomrerarbejde`.

Før og efter-billederne på Tømrerarbejde står i `indhold/tekster.jsonc` under `tomrer.foerEfter`. Overskriften og den korte intro står under `foerEfterOverskrift` og `foerEfterIntro`. Hvert par har et før-billede og et eller flere efter-billeder. Billederne ligger i `public/billeder/foer-efter`. Skriv ingen kundenavne i teksterne.

## Farve og udtryk

Accentfarven står i `src/app/globals.css` som `--accent`. Den bruges på knapper, links og små detaljer. Nu er den dyb skovgrøn, `#2f5d46`. Hvis farven skiftes, så ret også `--accent-hover` til en lidt mørkere tone, og tjek at hvid tekst på knapperne stadig kan læses.

Tilbudsknapperne, altså "Få et uforpligtende tilbud …", bruger den tidligere træfarve. Den står som `--wood`, `#c4a574`, med mørk tekst `--wood-ink` og hover `--wood-hover`. Øvrige knapper bliver ved med at være skovgrønne.

Sidens baggrund er den varme off-white `--paper`, `#faf8f4`.

## Billeder

Billederne ligger i `public/billeder`. De nuværende billeder er neutrale pladsholdere.

Sådan skifter du et billede:

1. Læg den nye billedfil i `public/billeder`.
2. Skriv filnavnet i den indholdsfil, hvor billedet bruges, fx `"/billeder/mit-foto.jpg"`.

Billedet ved Tømrer på forsiden er ejerens eget foto `public/billeder/terrasse.jpg`. Hero-slide 2 bruger stadig `public/billeder/foer-efter/par4-efter.jpg`.

Minigraverens billede er ejerens eget foto og ligger som `public/billeder/minigraver.jpg`. Det bruges både på Maskinudlejning og ved Maskinudlejning-sektionen på forsiden.

Tagrenderenserens billede er ejerens eget foto og ligger som `public/billeder/tagrenderens.jpg`. Det bruges både på Maskinudlejning i `indhold/maskiner.jsonc` og ved ydelsen Tagrenderens i `indhold/ydelser.jsonc`. Beskæringen er sat, så stængerne og bygningens højde ses.

Ukrudtskogerens billede er også ejerens eget foto. Den gennemsigtige fil ligger som `public/billeder/ukrudtskoger.png` og bruges på Maskinudlejning. Samme maskine på den varme baggrund `#faf8f4` ligger som `public/billeder/ukrudtskoger-lys.jpg`. På maskinkortet vises den gennemsigtige fil uden beskæring, centreret på den lyse baggrund, så hele maskinen ses.

Hero-slide 1 på forsiden bruger ejerens lysere gårdfoto `public/billeder/forside-have.jpg`. Overlayet er en blød gradient bag teksten, så resten af billedet står lyst og skarpt. `udeareal.jpg` bliver liggende, fordi det stadig bruges ved ydelsen Udearealer.

Snerydning bruger ejerens eget foto `public/billeder/snerydning.jpg` i `indhold/ydelser.jsonc`. Beskæringen er sat, så det ryddede fortov og etageejendommen ses.

Gårdmandsservice bruger ejerens eget foto `public/billeder/gaardmand.jpg` i `indhold/ydelser.jsonc`. Beskæringen er sat, så belægningssten, støttemur, krukker og grønt ses. `have.jpg` bliver liggende i mappen.

På forsiden står hero-billederne i `indhold/tekster.jsonc` under `heroSlides`, feltet `billede`. De tre kategorier har samme opbygning: overskrift, lille tekst og knap. Overskrifterne står under `bannerOverskrift`, `tomrerBannerOverskrift` og `maskinBannerOverskrift`. De små tekster står under `bannerTekst`, `tomrerBannerTekst` og `maskinBannerTekst`. Knapperne står under `bannerKnap`, `tomrerBannerKnap` og `maskinBannerKnap`. Billederne står under `bannerBillede`, `tomrerBannerBillede` og `maskinBannerBillede`. Skift dem ved at lægge et nyt billede i `public/billeder` og rette stien.

Portrættet i rubrikken "Hvem er vi" står i `indhold/tekster.jsonc` under `hvemBillede`. Indtil ejerens eget billede er klar, vises en neutral pladsholder med initialerne SJ. Læg portrættet i `public/billeder`, fx `ejer.jpg`, og ret `hvemBillede` til `"/billeder/ejer.jpg"`. Overskriften og den korte tekst står under `hvemOverskrift` og `hvemTekst`.

På ydelserne står billedstien i `indhold/ydelser.jsonc` under `billede`. Skriv også en kort `billedtekst`.

Målgruppekasserne, ydelseslisten og "Hvorfor vælge os" står på Ejendomsservice-siden. Den længere tømrertekst fra forsiden står på Tømrerarbejde. Teksterne ligger stadig i `tekster.jsonc`.

Brug gerne liggende billeder. Hold filerne små, så siden loader hurtigt på mobil.

## Maskinudlejning

Åbn `indhold/maskiner.jsonc`.

Her står maskinerne, priserne, depositum og lejebetingelserne.

- Ret pris og depositum, når tallene er kendt. Opfind dem ikke. Lad pladsholderne stå indtil da.
- Hver pris har et beløb og en enhed: `time`, `dag` eller `weekend`. Minigraveren står til `95 kr.` pr. time inkl. moms, ukrudtskogeren står til `1.000 kr.` pr. dag inkl. moms, og tagrenderenseren står til `800 kr.` pr. dag inkl. moms. Skriv `"moms": "inkl. moms"` på prisen, så den vises som fx `1.000 kr./dag inkl. moms`.
- Hvis moms ikke er afklaret, så lad `momsNote` stå som pladsholder. Sæt `momsNote` til `""`, når moms er skrevet på prisen.
- Minigraverens minimumsleje står som `Minimum 1 dag (8 timer) = 760 kr.` og `minimumTimer` er `8`. Formularen accepterer ikke færre end 8 timer for den maskine.
- For andre maskiner kan `minimumsleje` være en pladsholder. Sæt `minimumTimer` til `0`, hvis der ikke er et minimum.
- Sæt `visPaaSiden` til `false` for at skjule en maskine, eller slet blokken.
- Kopiér en maskinblok for at tilføje en ny. Giv den et nyt `id`.
- Skift billede ved at lægge filen i `public/billeder` og rette `billede`.

Ukrudtskogeren hedder `Purewash xWeed`. Prisen er `1.000 kr.` pr. dag inkl. moms.

**Skal udfyldes:** Lejebetingelserne er en pladsholder. Erstat teksten i `betingelserTekst`, før udlejningen bruges over for kunder.

En forespørgsel er ikke en booking. Der er ingen onlinebetaling. Ejeren bekræfter selv.

## Henvendelser fra kontaktformularen

Beskeder fra kontaktformularen og forespørgsler om maskinleje bliver gemt. De vises ikke offentligt.

Ejeren kan se dem på siden `/henvendelser`. Adressen står ikke i den offentlige menu. Åbn den direkte, fx `https://jeres-side.dk/henvendelser`.

- Mens siden kører lokalt til gennemsyn, er koden `lokal-udvikling`.
- Når siden er udgivet, bruges den adgangskode, der ligger under appens hemmeligheder som `HENVENDELSER_TOKEN`.

## Hvis en side ikke kan vises

Så er der ofte en tastefejl i en af indholdsfilerne: et manglende komma, et anførselstegn der ikke er lukket, eller en parentes der er slettet. Ret filen tilbage, eller sammenlign med den seneste version der virkede.

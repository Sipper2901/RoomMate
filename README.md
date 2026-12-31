<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/logo-wide-dark.svg"><img src="docs/logo-wide.svg" alt="RoomMate" width="460"></picture></p>

<p align="center"><b>Dit hjem som et levende dukkehus i Home Assistant.</b><br>Tryk på en lampe for at tænde den, se hvilken dør der står åben, og byg huset om på mobilen.</p>

<p align="center">
<a href="https://github.com/Sipper2901/RoomMate/releases/latest"><img alt="Version" src="https://img.shields.io/github/v/release/Sipper2901/RoomMate?label=version&color=2a55c8"></a>
<a href="https://github.com/Sipper2901/RoomMate/actions/workflows/tests.yml"><img alt="Tests" src="https://img.shields.io/github/actions/workflow/status/Sipper2901/RoomMate/tests.yml?branch=main&label=tests"></a>
<img alt="Home Assistant 2026.2+" src="https://img.shields.io/badge/Home%20Assistant-2026.2%2B-18bcf2">
<a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/MIT-ff7a1a"></a>
</p>

*[English version](README.en.md)*

<img src="docs/hero.webp" width="100%" alt="Huset fra dag til nat: solen går ned, lamperne tændes ét rum ad gangen, og terrassedøren åbnes">

<p align="center">

[Installation](#installation) · [Kom i gang](#kom-i-gang) · [Dashboard](#på-dit-eget-dashboard) · [Begrænsninger](#begrænsninger)

</p>

<table align="center"><tr><td align="center"><img src="docs/rum.webp" width="200" alt="Styr et rum"><br><sub><b>Styr et rum</b></sub></td><td align="center"><img src="docs/tegn.webp" width="200" alt="Tegn på mobilen"><br><sub><b>Tegn på mobilen</b></sub></td><td align="center"><img src="docs/katalog.webp" width="200" alt="119 møbler og ting"><br><sub><b>119 møbler og ting</b></sub></td><td align="center"><img src="docs/kamera.webp" width="200" alt="Hvad ser kameraerne?"><br><sub><b>Hvad ser kameraerne?</b></sub></td></tr><tr><td align="center"><img src="docs/varme.webp" width="200" alt="Se varmen"><br><sub><b>Se varmen</b></sub></td><td align="center"><img src="docs/strom.webp" width="200" alt="Se strømmen"><br><sub><b>Se strømmen</b></sub></td><td align="center"><img src="docs/afspil.webp" width="200" alt="Afspil dagen"><br><sub><b>Afspil dagen</b></sub></td><td align="center"><img src="docs/jul.webp" width="200" alt="Pynt til jul"><br><sub><b>Pynt til jul</b></sub></td></tr></table>

> **Status: første version.** Afprøvet i få hjem indtil nu. Fejl og ønsker er velkomne under [Issues](https://github.com/Sipper2901/RoomMate/issues).

## Det kan den

🏠 **Bygger huset for dig.** Vælg dine områder, så laver RoomMate rum, døre, vinduer, møbler og lamper. Sensorer på døre og vinduer, TV, højttalere og robotstøvsuger sættes ind, hvis de ligger i et område.

💡 **Lys, der ligner jeres.** Hver lampe lyser op i sit eget rum med den farve og styrke, den har i virkeligheden.

👆 **Styring med ét tryk.** Tryk på en lampe for at tænde eller slukke. Hold på et rum for at tage alt lyset i det. Tryk på et rum for at zoome ind og se alle dets enheder.

❄️ **Noget er anderledes.** Få besked, når køleskabet eller fryseren står åben, når fryseren er for varm, eller når varmen er tændt med åbent vindue.

💧 **For fugtigt.** Er luften i et rum over 70 % fugtig i tre timer, får du besked, så du kan lufte ud, før der kommer skimmel. Et bad tæller ikke, for det er væk igen inden. Kræver en fugtføler i rummet. Du vælger selv grænsen. Du får også besked, hvis et rum er over 65 % i snit tre dage i træk, for det er dér, skimmel begynder.

🪟 **Luft ud.** Er der for meget CO₂ i et rum i 20 minutter, får du besked. Kræver en CO₂-måler i rummet. Du vælger selv grænsen.

🚰 **Luk hurtigt for vand, gas og strøm.** Sæt stophane, gashane og eltavle ind på tegningen, og skriv, hvor de sidder. Så finder alle dem med ét tryk under *Find min ting*. Er der vand på gulvet eller gas i luften, står stedet også i beskeden.

🔧 **Lukker selv for vandet.** Har du en smart ventil, så vælg den på stophanen. Er der vand på gulvet, kan du lukke med ét tryk i beskeden, eller lade RoomMate gøre det selv (slå det til under *Beskeder*). Den ser efter, om ventilen også lukkede, og åbner aldrig selv igen. Er ventilen en kontakt, skal *slukket* betyde lukket.

🪴 **Planterne.** Sæt dine planter ind på tegningen, tryk på dem, og skriv, hvor tit de skal have vand. Så får du én besked om dagen, når nogen trænger, og kan trykke *Vandet* direkte i den. Under *Planter* i menuen ser alle i huset, hvem der står for tur. Har du en fugtmåler i potten, så vælg den på planten, og få besked, når jorden er for tør. Skriv også, hvor tit de skal have gødning og ny potte. Gødning bliver kun husket om foråret og sommeren.

🥶 **Frostfare.** Er der under 3 °C i et rum i en halv time, får du besked, før rørene fryser. Kræver en termostat eller temperaturføler i rummet. Du vælger selv grænsen.

🚪 **Når den sidste går.** Er noget åbent, ulåst eller tændt fem minutter efter, får du besked og kan lukke ned med ét tryk.

📄 **Forsikringsliste.** Alt af værdi rum for rum med pris, serienummer og billeder fra [FixMate](https://github.com/Sipper2901/FixMate). Print listen, eller hent den til et regneark.

🪟 **Døre og vinduer, der åbner.** Har en dør eller et vindue en sensor, svinger det op i huset, når det er åbent. Mangler sensoren, så tryk på *Rediger* og derefter på døren, og vælg den.

🌡️ **Overblik.** Åbne døre og vinduer vises på huset, og termometeret farver rummene efter temperatur.

⏪ **Afspil dagen.** Træk i tidslinjen, og se lys, døre og hvem der var hjemme det seneste døgn.

🚨 **Advarsler.** Rummet blinker rødt ved røg, vand eller gas, og du får besked på huset, når en dør har stået åben længe.

🌙 **Godnat-tjek.** Ét tryk viser åbne døre og vinduer, ulåste låse og lys og TV, der er tændt. *Sluk og lås* klarer resten.

🔔 **Beskeder på telefonen.** Få besked om røg, vand og gas, om døre, der har stået åbne længe, og et godnat-tjek ved sengetid. Det virker, også når RoomMate er lukket.

🔎 **Find min ting.** Skriv, hvor boremaskinen ligger, så viser huset skabet. Eller spørg Assist: *Hvor ligger boremaskinen?*

🔋 **Ting, der skal tjekkes.** Lavt batteri og enheder uden forbindelse vises på huset, hvor de sidder. Tryk på øjet i listen for at skjule en advarsel.

⚡ **Strøm.** Se, hvad der bruger strøm lige nu. Jo mere, jo kraftigere gløder det.

🧍 **Hvem er hjemme.** Små figurer står ved døren, når I er hjemme. Kan slås fra.

🏖️ **Feriehjem.** Lyset tændes og slukkes som i en normal uge, når ingen er hjemme. Det kører i Home Assistant, også når ingen skærm er åben.

🖥️ **Vægskærm.** Skærmen bliver mørk om natten og viser selv det rum, hvor en dør åbnes, eller lyset tændes.

🎛️ **Knapper.** Sæt dine scener og scripts over huset. Med *Godnat* slukker lyset som en bølge gennem rummene.

✏️ **Tegn på mobilen.** Træk rum på plads, træk i en væg, og møblér et rum med ét tryk. Rum kan være firkantede, L-formede eller have en skrå væg. Alle dine enheder står på en liste, og *Sæt alle ind* placerer dem i de rigtige rum.

📍 **Gå rundt med telefonen.** Sigt på gulvet under en lampe, og tryk *Sæt her*. *Blink* viser, hvilken lampe det er.

🤖 **Robotstøvsugerens rute.** Deler robotten sit kort, tegnes ruten på gulvet. Ellers kører den rundt i det rum, den melder.

🛋️ **119 møbler og ting.** Sofaer, køkken, bad, værksted, have, biler og cykler med træ, stof, læder og metal, der ligner. Vælg farve, og se resultatet med det samme. Små ting stiller sig selv oven på bordet.

<p align="center"><img src="docs/ting.webp" width="640" alt="Et udvalg af møblerne"></p>

🔎 **Hent 3D-modeller, også af kendte mærker.** Søg på dansk direkte i RoomMate, for eksempel *IKEA reol*, og sæt modellen ind med ét tryk. *Skift udseende* på en lampe eller højttaler søger selv efter enhedens mærke, og den kan stadig styres. Du kan også indlæse din egen GLB-fil.

📷 **Se, hvad kameraerne dækker.** Vælg vinkel og rækkevidde, og træk i prikken for at dreje. Synsfeltet stopper ved væggene, og hvert rum viser, hvor meget der er dækket. Sæt planlagte kameraer ind, før du køber dem.

📐 **Brug din plantegning.** Indlæs et billede, og tryk *Find rummene*. Vælg selv, hvad der kommer med fra en fil, visk ting ud af billedet, og ret mål, navne og møbler bagefter. Du kan hente huset igen som plantegning med mål og møbler.

🤖 **Lad en AI læse plantegningen.** Claude, ChatGPT, Gemini eller en lokal AI kan finde rum, navne, mål, døre, vinduer og møbler for dig. Den bruger den AI, du allerede har i Home Assistant.

📸 **Plantegning ud fra fotos.** Tag fotos af rummene, og få et udkast til huset med rum og møbler.

🧹 **Plantegning med robotstøvsugeren.** Brug robottens eget kort, eller start den, og få huset i rigtige mål.

📱 **Passer til skærmen.** Mobil, iPad på begge leder, computer og vægskærm får hver sin opstilling. Knapper og tekst kan gøres større eller mindre på hver skærm under **⋯**.

🧭 **Husets mål og retning.** Skriv en dansk adresse, eller brug Home Assistants egen placering, så får huset de rigtige ydre mål, og solen kommer fra den rigtige side. Med din egen gratis BBR-nøgle kommer byggeår og areal også med.

🏘️ **Flere huse.** Lav et hus mere til sommerhuset eller til at prøve ting af, og giv det sit eget punkt i sidemenuen.

🎄 **Årstid og vejr.** Dag og nat følger solen, og sne og regn følger din vejrtjeneste. Huset pyntes til jul, nytår, påske og halloween. Pynten kan slås fra.

🛡️ **FixMate.** Har du [FixMate](https://github.com/Sipper2901/FixMate) 0.3.0 eller nyere, kan du trykke på en enhed og se, hvornår den er købt, og hvornår reklamation og garanti udløber. Et tryk mere åbner kvitteringen.

🍽️ **MenuMate.** Har du [MenuMate](https://github.com/Sipper2901/MenuMate), vises aftenens ret øverst. Det er to selvstændige projekter, og RoomMate virker fint uden.

🎨 **Dit eget udseende.** Vælg farve, stil og lys eller mørk under **⋯**.

🇩🇰 🇬🇧 **Dansk og engelsk.** RoomMate følger sproget i din Home Assistant.

Ved en utilgængelig enhed kan du se, hvornår Home Assistant registrerede tilstanden, hvis tidspunktet kendes. Tryk på navnet for detaljer.

## ✨ Alle Mate-apps under ét

Åbn **✨ → Tilpas forsiden**. Vælg favoritter, stor tekst, enkel visning, dagens plan og månedens besparelse. Valgene gælder alle opdaterede Mate-apps for din bruger i denne browser. Enkel visning gemmer de øvrige genveje under **Alle funktioner**. Brug **Nulstil visning** for at vende tilbage.

Tryk på ✨ øverst. Menuen er den samme i alle syv apps og viser kun det, dine apps kan bruge.

- ☀️ **I dag.** Det vigtigste fra alle apps ét sted. Om aftenen viser den også, hvad der er åbent eller tændt, før I går i seng.
- 📷 **Scan hvad som helst.** Tag et billede af en kvittering, en flaske, en rulle filament, en pakkebesked eller et typeskilt, så åbner den rigtige app med felterne udfyldt. Det kræver en AI, der kan se billeder. Billedet sendes kun til den, du har valgt i Home Assistant.
- 🎉 **Gæster** og 🧳 **Vi rejser.** Ét tryk gør alle apps klar til gæsterne eller sætter hjemmet på pause, til I er hjemme igen.
- 💰 **Sparet.** Hvad apps'ene har sparet dig for denne måned og i år. Skøn er markeret.
- 🔔 **Beskeder.** Ro om natten, vent til jeg er hjemme, og flere beskeder samlet til én. Røg, vand, ure og andet, der haster, kommer altid igennem.
- 🔎 **Søg i det hele.** Skriv fx *boremaskine*, så leder den i alle dine Mate-apps på én gang.
- 📅 **Ugens overblik.** Affald, aftaler, opgaver, aftensmad, fødselsdage og garanti de næste syv dage. Vælg en telefon, så kommer det også som én besked om ugen.
- ↩️ **Fortryd.** Når du sletter noget, er der en knap til at lægge det tilbage lige bagefter.
- 🚀 **Kom i gang.** Se, hvad appen selv har fundet i dit Home Assistant, og sæt det op med ét tryk.
- 🌙 **Godnat.** Det sidste, før I går i seng: hvad der er åbent eller tændt, hvad der sker i morgen, og hvad der skal op af fryseren.
- 🩺 **Sundhedstjek.** Ét tryk viser, om alle apps har det godt, og hvad du kan gøre, hvis noget driller. Kan en app ikke gemme eller hente data i et døgn, får du besked på den telefon, du vælger.
- 💾 **Backup af alle apps.** Ét tryk giver én fil med det hele fra alle dine Mate-apps, også fotos, kvitteringer og 3D-modeller. Når du henter den ind igen, ser du først, hvad der er i den, og vælger, hvilke apps den skal bruges til. Adgangskoder og nøgler er ikke med. Gem filen et sted, hvor kun du kan komme til den.
- 🗓️ **Backup af sig selv.** Slå det til, så bliver der gemt en backup hver uge i mappen `mates_backup` ved siden af din opsætning, og de fire nyeste bliver gemt. Tryk *Prøv*, så ser du, om den kan bruges, uden at noget bliver ændret. Tag en kopi ned på din computer en gang imellem, for mappen ligger på den samme disk.

Går noget galt i længere tid, fx fordi en valgt telefon ikke findes mere, står det under **Indstillinger → Reparationer** i Home Assistant. Det forsvinder af sig selv, når det er i orden igen.

### Spørg Mate og privatliv

Åbn ✨ → Spørg Mate. Prøv fx *Hvad sker der i morgen?* eller *Hvad haster?* Du kan også vælge en af de seks knapper. Svarene bruger det overblik, som allerede er hentet. Spørgsmålet bliver i browseren. Sammenfald betyder samme starttid i ugeoversigten. Assistenten ændrer ingen indstillinger.

Under ✨ → Privatliv kan du se den valgte billedtjeneste. Tjek den før du scanner. Den kan sende billeder uden for hjemmet. Mate holder op til fire midlertidige scanninger i hukommelsen. Hver scanning kan kun bruges af samme bruger og i højst fem minutter. En bon, der er sendt videre til en app, følger den apps opbevaring.

Til en fælles skærm kan du skjule detaljer i kortet. Det er en visningsindstilling. Brug en konto med passende rettigheder på delte enheder.

```yaml
type: custom:mates-card
private: true
```

Opdatér alle installerede Mate-apps sammen, genstart Home Assistant og genindlæs browseren. Gendannelse kræver, at du bekræfter dit valg. Hvis en anden fil er blevet åbnet, eller der er gået en time, skal du vælge filen igen. Opbevar backupfiler privat. Brug kun opdigtede oplysninger i fejlrapporter.

### Planlæg på tværs af apps

Åbn **✨ → Fælles planer**, vælg Gæster, Inden ferien eller Vedligeholdelse, og vælg en dato inden for de næste syv dage. Listen tilpasser sig de tilsluttede apps og viser dagens punkter fra ugeoversigten. Pilen åbner en app, hvis den har sit eget panel.

Et flueben ændrer kun listen. Som standard gemmes flueben for din bruger i denne browser. Uden lokal lagring gælder de kun i det åbne vindue.

**På flere enheder** kan du vælge **Synkronisering på denne enhed → Slå synkronisering til** i Fælles planer på hver enhed med samme Home Assistant-konto. Lokale flueben føjes til kontoens eksisterende trin. Home Assistant gemmer kun de afkrydsede trin med dato og liste pr. konto, uden aftaletekster. Vinduet viser i dag og de næste seks dage.

Når synkronisering er slået til, vises nye flueben og fjernede markeringer automatisk i åbne lister på samme konto. Vælg **Vis kun det, der mangler** for at skjule de færdige trin. Slå filteret fra for at rette et flueben.

Du kan også vælge **Hent seneste flueben**. Ved forbindelsesfejl skal du hente de seneste flueben og tjekke ændringen. **Brug kun denne browser** starter en tom lokal liste og bevarer kontoens trin. Opdatér alle installerede Mate-apps og genstart Home Assistant, hvis valget mangler.

I **✨ → Ugen** kan du filtrere efter app og se samtidige starttider. Markeringen kræver samme dato og klokkeslæt i mindst to apps. Den tager ikke højde for varighed.

### Adgang til fællesmenuen

Som Home Assistant-administrator kan du åbne ✨ → Privatliv → Adgang til fællesmenuen. Vælg en konto og gem ét af disse valg.

- **Almindelig adgang** er standard for eksisterende og nye konti.
- **Kun antal** viser hvor mange punkter der er vigtige i dag. Serveren udelader detaljer og afviser handlinger, søgning og scanning i fællesmenuen.
- **Kun antal i 1, 8 eller 24 timer** lukker automatisk adgangen bagefter.
- **Ingen adgang** lukker også for antallet.

Valget gælder ✨ og mates-card på tværs af de opdaterede apps. Administratorer har altid adgang. Indstillingerne begrænser ikke adgangen direkte til hver app, til notifikationer eller til resten af Home Assistant. Luk åbne visninger efter en ændring, da allerede hentede oplysninger kan være synlige indtil næste indlæsning. Opdatér alle installerede Mate-apps sammen før brug.

Vælg ✨ → Prøv med eksempler for at finde sammenfald i en fiktiv kalender uden at ændre noget i hjemmet.

I **Sundhedstjek** kan du kopiere en rapport med faste kategorier og antal. Den udelader navne, enheds-id’er og logtekst. Læs den før deling.

## Sammen med de andre Mate-apps

- ⚡ **[WattMate](https://github.com/Sipper2901/WattMate) nederst.** Se forbrug og pris lige nu på en bjælke. Tryk på den for priser og maskiner, eller på opvaskemaskinen i huset for at starte den.
- 📍 **Se det på tingen.** Vaskemaskinen, der kører, fra [WattMate](https://github.com/Sipper2901/WattMate), printeren fra [PrintMate](https://github.com/Sipper2901/PrintMate), opgaver fra [FixMate](https://github.com/Sipper2901/FixMate) og skraldespanden, der skal ud, fra [PostMate](https://github.com/Sipper2901/PostMate) får et mærke i huset. Enheden på tingen skal være den samme i begge apps.
- 📋 **I dag.** Knappen øverst samler det hele, også aftensmaden fra [MenuMate](https://github.com/Sipper2901/MenuMate) og bestillinger fra [BarMate](https://github.com/Sipper2901/BarMate). Et tryk åbner den rigtige app.

Du behøver ikke de andre apps. Er en af dem ikke installeret, vises det, der hører til den, slet ikke.

## Installation

<p align="center"><a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=Sipper2901&repository=RoomMate&category=integration"><img src="docs/add-to-home-assistant.svg" alt="Tilføj RoomMate til Home Assistant" width="340"></a></p>

Knappen kræver Home Assistant 2026.11 eller nyere, som har **Marketplace** indbygget.

1. Tryk på knappen, hent RoomMate, og genstart Home Assistant.
2. Gå til **Indstillinger → Enheder og tjenester → Tilføj integration**, og vælg **RoomMate**.

<details><summary>Ældre Home Assistant (2026.2 til 2026.10)</summary>

Åbn HACS → ⋮ → *Custom repositories*, indsæt `https://github.com/Sipper2901/RoomMate`, og vælg typen *Integration*. Fortsæt derefter som ovenfor.

</details>

## Kom i gang

1. Åbn **RoomMate** i sidemenuen.
2. Tryk **Byg fra mine områder**, og vælg de områder, der er rum i huset.
3. Tryk på blyanten, og træk rummene på plads. Tryk **Gem**.

Det går nemmest, når dine enheder ligger i områder, og områderne ligger på etager i Home Assistant.

## På dit eget dashboard

```yaml
type: custom:roommate-card
floor: Stueplan   # valgfri: start på denne etage
height: 500       # valgfri: højde i pixels
home: Sommerhus   # valgfri: vis altid dette hus
wall: true        # valgfri: brug kortet som vægskærm
```

I en visning af typen *Panel* fylder kortet hele skærmen.

## 3D-modeller

Modellerne findes under **blyanten → Ting → Hent 3D**. De hentes af din Home Assistant og gemmes i mappen `roommate/models`.

| Bibliotek | Indhold | Nøgle |
|---|---|---|
| [Poly Haven](https://polyhaven.com) | Realistiske møbler og ting, frie at bruge | Ingen |
| [Sketchfab](https://sketchfab.com) | Et stort udvalg fra brugere, også af kendte mærker | Gratis |
| [Poly Pizza](https://poly.pizza) | Enkle, lette modeller | Gratis |

Nøglerne sættes ind under **Indstillinger → Enheder og tjenester → RoomMate → Konfigurer**. Til Sketchfab hedder den *API token* og står under *Settings → Password & API* på sketchfab.com.

RoomMate indeholder ingen mærkevarer. Modellerne er lavet af brugere på siderne, og hver model har sin egen licens. Den og navnet på ophavsmanden kan ses på tingen og under **⋯ → 3D-modeller**. Nogle er kun til privat brug, så tjek licensen, før du deler billeder af huset.

## Filtyper

| | Kan læses | Kan hentes |
|---|---|---|
| **Hele huset** | JSON fra RoomMate | JSON |
| **Plantegning** | JPG, PNG, WebP, GIF, BMP, SVG og HEIC på iPhone og iPad | PNG, PDF (A4) og SVG |
| **Egen 3D-model** | GLB, højst 40 MB | – |

PDF, Word og filer fra tegneprogrammer kan ikke læses. Tag et skærmbillede af tegningen i stedet.

## Lad en AI læse plantegningen

1. Tilføj Anthropic (Claude), OpenAI (ChatGPT), Google Gemini, Ollama eller en anden AI under **Indstillinger → Enheder og tjenester**, og opret en *AI Task* i den.
2. Indlæs billedet i RoomMate, og tryk **Lad en AI læse tegningen**.
3. Tjek mål og navne, og tryk **Gem**.

Brug et tydeligt billede med én etage. En lokal AI skal kunne se billeder og rammer tit mindre præcist end de store. Hos Claude, ChatGPT og Google kan hver læsning koste lidt på din egen konto.

## Plantegning ud fra fotos

Har du ingen tegning, så vælg **⋯ → Lav plantegning ud fra fotos**. Tag et eller to fotos af hvert rum på etagen, højst 8 i alt, og skriv gerne navn og mål på dem. AI'en laver et udkast med rum, døre og møbler, som du retter til. Uden mål er størrelserne et skøn.

## Plantegning med robotstøvsugeren

Vælg **⋯ → Lav plantegning med robotstøvsugeren**. Har robotten allerede et kort, så tryk **Brug kortet**. Ellers tryk **Start robotten, og lav et nyt kort**, åbn dørene, og lad siden være åben, til den er færdig.

Det virker med Roborock og med robotter, hvis kort ligger i Home Assistant som billede eller kamera. Med Roborock og kort, der har `calibration_points`, kommer målene af sig selv. Ellers skriver du, hvor mange meter billedet er i bredden. Robotten ser kun det gulv, den kan køre på, så rummene bliver lidt mindre dér, hvor der står skabe og sofaer. Kortet ligger under tegningen, så du kan trække væggene på plads.

## Feriehjem

Slå **Feriehjem** til under **⋯**, eller brug kontakten *RoomMate Feriehjem* i en automatisering. RoomMate husker, hvornår lamperne har været tændt den seneste uge, og gentager det med få minutters forskel. Der sker først noget, når alle personer i Home Assistant er taget afsted, og det stopper, når den første kommer hjem. Er der mindre end en uges historik, gentages de dage, der er. Er der slet ingen, laver RoomMate en almindelig aften: stuen tændes, når det bliver mørkt, og soveværelset slukkes sidst. Lamper på en stikkontakt er også med, når de er sat ind på tegningen som en lampe.

## Beskeder på telefonen

Vælg **⋯ → Beskeder på telefonen**, og sæt kryds ved de telefoner, der skal have besked. Tryk **Send en prøve** for at se, at det virker. Hvor længe noget må stå åbent, sættes under **blyanten → Mere**. Godnat-tjekket sendes kun, når nogen er hjemme, og der er noget at gøre. *Noget er anderledes* og *Når den sidste går* er slået til fra starten og kan slås fra samme sted. Knappen *Sluk og lås* i beskeden slukker lys og TV og låser dørene.

## Handlinger

| Handling | Hvad den gør |
|---|---|
| `roommate.good_night` | Slukker lys og TV og låser. Svarer, hvad der står åbent. Med `shut_down: false` svarer den kun |
| `roommate.cosy_lights` | Varmt, dæmpet lys i stue, køkken og entré |
| `roommate.find_thing` | Svarer, hvor en ting ligger |

## Gå rundt med telefonen

Åbn blyanten på telefonen, og vælg **Ting → Dine enheder → Gå rundt med telefonen**. Tryk først på kortet, hvor du står, og sigt så på det røde mærke. Derefter kan du sigte på gulvet under hver ting. Kameraet kræver, at Home Assistant åbnes på en https-adresse. Uden den kan du trykke på kortet i stedet. Billedet fra kameraet bliver på telefonen og gemmes ikke.

## Robotstøvsugerens rute

Ruten vises for Roborock og for robotter, hvis kort ligger i Home Assistant med oplysningen `vacuum_position` eller `robot_position`. RoomMate bruger ladestationens plads på tegningen, så sæt robotten, hvor den lader op. Ligger ruten skævt, så vælg robotten i tegneværktøjet, og drej kortet.

## Ret og slet

Alt på tegningen kan rettes, også efter import. Under **Ting → På tegningen** står alle ting på etagen, og de kan slettes én ad gangen eller på én gang. Tryk på et rum for at skrive dets bredde og dybde, så flytter resten af huset med. Under **Mere** kan du skrive husets ydre mål. Pilen øverst fortryder.

## Byggeår og areal fra BBR (valgfrit)

1. Opret en bruger på [administration.datafordeler.dk](https://administration.datafordeler.dk), og lav et IT-system med en API-nøgle. Det er gratis.
2. Sæt nøglen ind under **Indstillinger → Enheder og tjenester → RoomMate → Konfigurer**.
3. Søg din adresse under **⋯ → Hent husets mål og retning**. En ny nøgle virker først efter cirka et kvarter.

## Start forfra, gem og slet

Tryk på **⋯** øverst til højre. Her kan du skifte hus, bygge forfra, indlæse en plan eller plantegning, hente huset som fil og slette det igen. Det seneste hus kan gendannes, hvis du fortryder.

## Godt at vide

- **Fejlrapport:** driller noget, så åbn *Indstillinger → Enheder & tjenester → RoomMate → ⋮ → Download diagnostik*. Filen viser, hvordan appen er sat op, men ingen navne, adresser, noter eller koder.
- Kun administratorer kan ændre huset. Alle i hjemmet kan se det og styre enhederne.
- Planen ligger i din Home Assistant og kommer med i sikkerhedskopien. RoomMate sender intet ud af huset, medmindre du selv søger eller bruger en AI på nettet. Søger du efter 3D-modeller, sendes søgeordet til bibliotekerne ovenfor, og telefonen henter små billeder derfra. Søger du under *Hent husets mål og retning*, sendes adressen til Klimadatastyrelsens [Adressevælger](https://adressevaelger.dk), koordinaterne til en Overpass-server (overpass.private.coffee) med data fra [OpenStreetMap](https://www.openstreetmap.org/copyright), og med egen nøgle adressens id til [Datafordeleren](https://datafordeler.dk). Adressen gemmes ikke.
- Advarslerne og beskederne erstatter ikke en rigtig røgalarm. De kræver, at Home Assistant, nettet og telefonen virker.
- Beder du en AI om at læse en plantegning eller fotos af rummene, sendes billederne til den AI, du vælger. Med Ollama bliver de i hjemmet, hvis den kører der. De ligger kort i din mediemappe og slettes igen, når AI'en har svaret.
- Alle, der kan logge ind i din Home Assistant, kan se huset. Et foto af plantegningen sendes kun til administratorer.
- Slet husene i RoomMates menu, før du fjerner RoomMate, hvis de skal helt væk. Ellers bliver de liggende.
- En RoomMate-fil indeholder rumnavne, enheder og eventuelt fotoet af plantegningen. Tænk over, hvem du deler den med.
- Kameraernes synsfelt er regnet ud fra de tal, du selv sætter. Møbler, højde og mørke er ikke med, så brug det som et overslag.
- En RoomMate-fil indeholder ikke selve 3D-modellerne. Indlæser du den i en anden Home Assistant, kan de hentes igen under **⋯ → 3D-modeller**.
- Feriehjem får huset til at se beboet ud, men er ikke en alarm. Prøv det, før I rejser.
- Låse og porte åbner Home Assistants eget vindue, så et fejltryk ikke låser op. En stikkontakt spørger, før den slukkes.

## Begrænsninger

- Et rum er et rektangel, hvor ét hjørne kan være skåret af, som et L eller med en skrå væg. Døre og vinduer kan ikke sidde på den skrå væg.
- Døre, vinduer og porte bliver aldrig lukket af godnat-tjekket. Det skal gøres i hånden.
- *Find rummene* virker bedst på en tydelig plantegning med tykke vægge og én etage pr. billede. Åbne rum skal ofte rettes til.
- Væggene er skåret over, så man kan se ind. Der er intet tag.
- Store 3D-modeller kan gøre huset tungt på en ældre telefon. Modeller over 40 MB afvises, og Draco-komprimerede filer kan ikke læses.
- Kan robottens kort ikke læses, kører den bare rundt i rummet. Det er så ikke dens rigtige rute.
- *Gå rundt med telefonen* rammer typisk inden for en halv meter. Flyt tingen bagefter, hvis den skal stå helt præcist.

## Udvikling

```sh
npm ci && npm run build && npm test
pip install -r requirements_test.txt && pytest tests
```

Kortets kode ligger i `src/`, og den byggede fil i `custom_components/roommate/frontend/`.

## Licens

[MIT](LICENSE). Licenser for indbyggede biblioteker står i [THIRD_PARTY_LICENSES](custom_components/roommate/frontend/THIRD_PARTY_LICENSES.txt).

## Kom i gang med ✨

Vælg **Kom i gang** for at prøve en fiktiv dag og vælge begynder- eller ekspertvisning i fællesmenuen. Brug **Tilpas** for at ændre valget.

**Samspil** samler dagens aftaler, vigtige beskeder og dine forfaldne PostMate-opgaver. Tilknyt din bruger til en person for at få egne opgaver med. Se drikke til madplanen, eller vælg gæstemenuen. Indtast varighed, kWh og frist for at få et prisforslag fra WattMate til madlavning eller print. Intet starter automatisk. Navnematch mellem reservedele og printmodeller skal kontrolleres manuelt. FixMate-opgaver kan ses i RoomMate, når rummet har det tilknyttede område. Opdatér de tilsluttede apps for at få alle forslag.

**Mine data** kan kopiere visning, portionsmålinger, modeller, arbejdsliste, lager og projekter mellem enheder. Sammenlign kopierne, gem den valgte liste på din konto, og hent den på en anden enhed i samme installation. Åbn listen igen. Overførslen er manuel og erstatter hele den valgte kopi.

## Sikrere ændringer

I de fem lister kan du slå automatisk synkronisering til pr. enhed og liste. Det gælder hele listen på din konto, mens den er åben. Der tjekkes ved ændringer, ved genforbindelse og hvert 30. sekund i en synlig fane. Ved konflikt bevares begge kopier. Vælg den rigtige via **✨ → Mine data** og genåbn listen. Visningsvalg overføres manuelt.

**Fortryd** henter den seneste lokale kopi. Reparation af en ulæselig liste beholder den beskadigede kopi lokalt og bruger den forrige liste eller en tom liste. Synkronisering slås fra ved reparation.

Før gendannelse via fællesmenuen gemmes en særskilt, kontrolleret sikkerhedskopi af de aktuelle appdata i installationen. Den erstattes ved næste gendannelse og påvirker ikke de ugentlige kopier. Lokale browserlister er ikke med i appbackuppen.

## Forslag til dig

Rumplan bruger temperatur, luftfugtighed, CO₂ og åbne vinduer til konkrete råd. Scoren afhænger af tilgængelige målinger.

Vælg **Vis først** eller **Skjul typen** i planlæggeren. Valg huskes lokalt pr. bruger og kan nulstilles. Forslag beregnes uden ekstern AI og sender ingen notifikationer.

## Tilpas planlæggeren

Åbn **Kom i gang → Prøv demo** for at øve dig med fiktive data. Luk demoen for at vende tilbage. **Begynder** samler de fleste afsnit, og **Ekspert** åbner alle. Tryk på ☆ ved et afsnit for at få en genvej. Stor tekst, høj kontrast og genveje huskes for din bruger i denne browser.

### Flyt din visning

Under **Kom i gang → Flyt eller nulstil visning** kan du hente genveje, tilstand, tekststørrelse og kontrast til en JSON-fil. Indlæs den i samme app på en anden enhed. Filen indeholder ingen lister eller bruger-id'er. Et skift eller en nulstilling kan fortrydes, mens planlæggeren er åben.

## Planlægger og personlige data

Du kan vælge at synkronisere visning og familieprofiler på tværs af enheder på din egen konto. Listen med kaldenavne, interesser og smag er fælles for Mate-appene for samme bruger. Kladder til listefelter gemmes i browseren. Under **Lokal sikkerhedskopi** kan du eksportere og gendanne en enkelt liste. Filen indeholder privat tekst. Gendannelse slår listesynkronisering fra.

Gem op til seks skitser i browseren under **Sammenlign indretninger**. Flyt møbler i editoren mellem skitser. Omridset er forenklet, og skitserne kan ikke erstatte en sikkerhedskopi af 3D-planen.

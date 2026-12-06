# Spelplan · Getallenpret

Een Nederlandstalig luisterspel voor kinderen vanaf ongeveer vijf jaar. Open [index.html](index.html), tik op **Spelen** en kies het getal dat je hoort uit zes panelen. De schuifregelaar heeft twee standen:

| Stand | Opdrachten |
|---|---|
| **Simpel** | 1 t/m 10 |
| **Moeilijk** | 1 t/m 20, met extra oefening voor 11 t/m 20 |

Bij een fout wordt het gekozen getal doorgestreept en klinkt “Probeer nog eens”. De andere panelen blijven staan. Bij een goed antwoord volgen confetti en “Gefeliciteerd!”. Daarna begint een nieuwe ronde en wisselt de dierenachtergrond. Het spel bewaart de gekozen stand en de voortgang per getal in de browser.

## Gebruikte tools en onderhoud

| Tool | Waarvoor gebruikt |
|---|---|
| HTML, CSS en JavaScript | Eén zelfstandige pagina. `levels` bepaalt de opdrachtgroepen en `makeOptions` kiest de zes antwoordopties. Canvas tekent confetti en `localStorage` gebruikt de sleutel `getallenpret.progress.v1`. |
| FFmpeg en FFprobe | De bronopnames inspecteren, knippen en combineren. De uiteindelijke clips zijn MP3, mono, 32 kHz en 64 kbit/s. De tekeningen zijn met FFmpeg verkleind en als WebP opgeslagen. |
| Whisper via faster-whisper | De getallen en feedbackregels lokaal aan de juiste tijdvakken koppelen. |
| Python 3 | Media naar Base64 omzetten en in de JSON-blokken `audio-clips` en `animal-scenes` van `index.html` zetten. |
| ImageGen | Drie vierkante achtergronden maken met verspreide, vriendelijke dierentekeningen in kleurpotlood- en papierknipstijl. De thema’s zijn bos, boerderij en zee. |
| Chromium en Node.js | De pagina rechtstreeks via `file://` testen, met internet uitgeschakeld. |

### Audio aanpassen

Gebruik de vier oorspronkelijke MP3-bestanden in deze map. Voeg met FFmpeg voor iedere opdracht “Kies nummer” en het ingesproken getal samen, met ongeveer 0,12 seconde stilte ertussen. Zet daarna het resultaat als Base64 bij sleutel `1` t/m `20` in `audio-clips`.

| Bron | Gebruikt fragment in seconden | Sleutel |
|---|---|---|
| `kies nummer.mp3` | 3,15–4,10, “Kies nummer” | Begin van elke opdracht |
| `getallen.mp3` | De twintig getallen staan in volgorde. Laat bij het knippen ruimte voor de eerste en laatste klank. | `1` t/m `20` |
| `goed.mp3` | 0,43–1,47, “Gefeliciteerd!” | `celebration` |
| `fout.mp3` | 2,55–3,80, “Probeer nog eens” | `wrong` |

### Achtergrond aanpassen

Maak een vierkante, herhalende dierentekening zonder tekst of cijfers. Zet de afbeelding om naar WebP op circa 720 pixels breed en voeg de Base64-string toe aan `animal-scenes`. Het spel schudt bij het openen de volgorde van de tekeningen en kiest bij iedere nieuwe ronde de volgende.

### Offline testen

Open `index.html` met internet uit. Controleer of **Simpel** alleen 1 t/m 10 toont en of **Moeilijk** tot en met 20 kan vragen. Test een fout en een goed antwoord, de achtergrondwissel en een snelle niveauwissel tijdens audio. Sluit de browser en open hetzelfde bestand opnieuw om de opgeslagen stand en voortgang te controleren.

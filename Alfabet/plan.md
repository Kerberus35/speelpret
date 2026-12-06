# Spelplan · Letterpret

Een Nederlandstalig luisterspel voor een kind van vijf. Hij hoort een letter, zoekt die op een van zes kleurrijke panelen en tikt erop. Het spel draait vanuit één HTML-bestand en bewaart zijn voortgang in de browser.

## Zo speelt hij

1. **Start.** Hij tikt op **Spelen**. Op een kleurrijke achtergrond verschijnen zes grote panelen, elk met één letter in een heldere kleur. De stem zegt bijvoorbeeld “Tik op de letter em.”
2. **Luister en kies.** Hij tikt op een paneel. De grote luidsprekerknop staat steeds op dezelfde plek en herhaalt de opdracht zo vaak als hij wil.
3. **Goed gekozen.** Het juiste paneel licht op, er barst korte confetti los en de stem zegt “Gefeliciteerd!” Zodra de stem klaar is, verschijnen automatisch zes letters en klinkt de volgende opdracht.
4. **Verkeerd gekozen.** Alleen de gekozen letter verandert. Die wordt doorgestreept en kan die ronde niet meer worden aangeklikt. De andere letters blijven op hun plek en hij mag meteen opnieuw proberen.

De panelen staan in twee rijen van drie op een breed scherm en in drie rijen van twee op een smal scherm. Grote hoofdletters, duidelijke contrasten en ruime tikvlakken houden de letters goed leesbaar. Hij speelt zonder tijdslimiet.

## Drie niveaus op één schuifregelaar

| Stand | Nieuwe letters | Wat verandert er? |
|---|---|---|
| **1 · Makkelijk** | A E I L M N O R S T | Veelvoorkomende letters. De andere opties hebben duidelijk verschillende vormen. |
| **2 · Oefenen** | B D F G H J K P U V W | Meer letters en soms een optie die erop lijkt, zoals B naast D. |
| **3 · Uitdaging** | C Q X Y Z | Minder gebruikelijke letters, waaronder de Y. De stem spreekt die uit als “Griekse ij”. |

Dit is een voorgestelde oefenindeling op basis van letterfrequentie in Nederlandse tekst en hoe makkelijk de lettervormen uit elkaar te houden zijn. Elke ronde bevat zes verschillende letters en de juiste letter wisselt van plek. [Onderzoek naar letterfrequenties in Nederlandse krantentekst](https://www.dbnl.org/tekst/_taa008198701_01/_taa008198701_01_0024.php)

Op niveau 2 en 3 vraagt het spel vooral de nieuwe letters. Letters uit eerdere niveaus komen ook terug als opdracht en als antwoordoptie. Elke nieuwe letter komt minstens één keer als opdracht aan bod voordat het spel gemiste letters op dat niveau vaker gaat herhalen. Het spel telt een letter als direct herkend als hij die bij de eerste poging goed kiest.

## Offline spelen en voortgang bewaren

- **Eén bestand.** Open `Alfabet/index.html` rechtstreeks in de browser. Vormgeving, spelregels, confetti en opgenomen Nederlandse audio zitten in het bestand, zodat het spel zonder server of internet werkt.
- **Automatisch opslaan.** Bewaar de gekozen stand en per letter het aantal oefenrondes en het aantal juiste eerste pogingen. Gebruik daarvoor `localStorage`. Opslag voor rechtstreeks geopende HTML-bestanden verschilt per browser. Toon een korte melding als opslaan niet lukt. [MDN over lokale opslag](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

### Oplevertest

1. Open `Alfabet/index.html` zonder internet in de browser waarin hij gaat spelen.
2. Kies een andere stand en speel enkele rondes. Controleer of de letteropdracht, de luidsprekerknop en “Gefeliciteerd!” ook offline hoorbaar zijn.
3. Sluit de browser en open hetzelfde bestand opnieuw. Controleer of de gekozen stand en de voortgang per letter zijn bewaard.

## Gebruikte tools en onderhoud

| Tool | Waarvoor gebruikt |
|---|---|
| HTML, CSS en JavaScript | Eén zelfstandige pagina. De vormgeving staat in `<style>`, de spelregels in het JavaScript-blok. Canvas tekent de confetti en `localStorage` bewaart de voortgang onder `letterpret.progress.v1`. |
| FFmpeg en FFprobe | MP3-bestanden inspecteren, opdrachten knippen en omzetten naar mono op 32 kHz. Met het FFmpeg-filter `silencedetect` zijn pauzes tussen opdrachten gezocht. |
| Whisper via faster-whisper | De volgorde en de knippunten van de opname lokaal controleren. |
| Python 3 | De MP3-fragmenten naar Base64 omzetten en in het JSON-blok met id `audio-clips` in `Alfabet/index.html` zetten. |
| Chromium en Node.js | Offline browsertests uitvoeren en JavaScript op syntax controleren. |

### Een opname vervangen

1. Gebruik [stem.mp3](stem.mp3) als bron voor A t/m Z en “Gefeliciteerd!”. De huidige Q en U komen uit [q.mp3](q.mp3) en [u.mp3](u.mp3). Spreek een vervangende opdracht in als één zin met een korte pauze voor de letternaam.
2. Knip met FFmpeg en geef de opname iets stilte aan beide kanten, zodat de eerste en laatste klanken heel blijven. De losse opnames voor Q en U zijn ingebouwd als MP3, mono, 32 kHz en 80 kbit/s.
3. Zet het nieuwe MP3-fragment om naar een Base64-string en vervang alleen de bijbehorende waarde in `audio-clips`. De sleutels zijn `A` t/m `Z` en `celebration`. De browser speelt deze strings als ingebouwde MP3-bronnen af.

De letters per stand staan in `levels`. Houd bij wijzigingen de marges van de schuifregelaar en de drie niveaus in JavaScript op elkaar afgestemd. Test na een audiowijziging ook een snelle niveauwissel tijdens het afspelen. De panelen van de nieuwe ronde worden aanklikbaar zodra de bijbehorende opdracht klaar is.

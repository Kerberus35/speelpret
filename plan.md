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

- **Eén bestand.** Open `index.html` rechtstreeks in de browser. Vormgeving, spelregels, confetti en opgenomen Nederlandse audio zitten in het bestand, zodat het spel zonder server of internet werkt.
- **Automatisch opslaan.** Bewaar de gekozen stand en per letter het aantal oefenrondes en het aantal juiste eerste pogingen. Gebruik daarvoor `localStorage`. Opslag voor rechtstreeks geopende HTML-bestanden verschilt per browser. Toon een korte melding als opslaan niet lukt. [MDN over lokale opslag](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

### Oplevertest

1. Open `index.html` zonder internet in de browser waarin hij gaat spelen.
2. Kies een andere stand en speel enkele rondes. Controleer of de letteropdracht, de luidsprekerknop en “Gefeliciteerd!” ook offline hoorbaar zijn.
3. Sluit de browser en open hetzelfde bestand opnieuw. Controleer of de gekozen stand en de voortgang per letter zijn bewaard.

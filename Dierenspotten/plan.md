# Spelplan · Dierenspotten

Dierenspotten is een Nederlandstalig fotospel voor kinderen rond zeven jaar. Open [het spel](index.html) rechtstreeks in je browser of kies **Dierenspotten** op het [Speelpret-overzicht](../index.html). De foto’s en geluiden staan bij het spel en werken offline.

## Spelregels

1. Kies met de schuif **Makkelijk**, **Middel** of **Moeilijk**. Een koe hoort bijvoorbeeld bij Makkelijk, een walrus bij Middel en een toekan bij Moeilijk.
2. Kies bij de foto uit vier dierennamen. Een fout antwoord wordt doorgestreept en je mag verder raden.
3. Bij een goed antwoord klinkt ‘Gefeliciteerd!’ uit Letterpret. Daarna hoor je het dier als er een opname is. Met **Luister naar het dier** kun je die opname opnieuw afspelen. Onder **Wist je dat?** staan de wetenschappelijke naam en een kort weetje.
4. Kies **Volgende foto** om verder te spelen. Het spel schudt de kaarten van het gekozen niveau en toont ze allemaal voordat het de stapel opnieuw schudt.

Alleen een goed antwoord bij de eerste poging telt mee voor **Direct goed**. De browser bewaart je score en het gekozen niveau onder de sleutel `dierenspotten.progress.v1` als lokale opslag beschikbaar is.

## Een dierkaart toevoegen

Gebruik voor de kaart, het weetje, de credits en de bestanden hetzelfde unieke ID in kleine letters, bijvoorbeeld `toekan` of `rode-panda`. Alle gegevens staan in [index.html](index.html).

1. **Foto.** Kies een duidelijke foto van de juiste soort met een licentie die hergebruik toestaat. Sla de foto op als `fotos/<id>.webp`. Een foto van circa 900 pixels breed is groot genoeg voor het spel.
2. **Kaart.** Voeg in `levels` een regel toe aan `animals` van het gewenste niveau. De velden zijn het ID, de juiste Nederlandse naam, drie verschillende foute antwoorden en een korte fotobeschrijving voor schermlezers. Beschrijf zichtbare kenmerken zonder de diernaam te verklappen. Het spel schudt de vier antwoorden vanzelf.
3. **Weetje.** Voeg onder hetzelfde ID in `facts` de wetenschappelijke naam en een kort, controleerbaar weetje toe. Gebruik één of twee korte zinnen met woorden die een zevenjarige begrijpt. Kies iets dat het dier bijzonder maakt.
4. **Fotocredits.** Voeg in het JSON-blok `photo-credits` een regel toe met de maker, de licentienaam, de licentielink en de bronpagina, in die volgorde. Gebruik `null` als de publicdomainvermelding geen aparte licentielink heeft.
5. **Geluid (optioneel).** Sla een korte, vrij te gebruiken opname van dezelfde soort op als `geluiden/<id>.ogg` en voeg de credits in dezelfde volgorde toe aan het JSON-blok `animal-sound-credits`. Als er geen opname is, laat je beide weg. De felicitatie klinkt nog steeds en het weetje verschijnt.

De bestaande toekankaart laat zien hoe de velden samenhangen:

```js
// levels → Moeilijk → animals
["toekan", "Toekan", ["Ara", "Neushoornvogel", "IJsvogel"],
  "Zwarte vogel met een lichte borst en een opvallend grote, gekleurde snavel."],

// facts
toekan: ["Ramphastos toco",
  "De enorme snavel van een toekan helpt hem afkoelen. Als hij het warm heeft, raakt hij via zijn snavel warmte kwijt."],
```

In de JSON-blokken staan de ID’s en alle tekst tussen dubbele aanhalingstekens. Laat de komma na de laatste regel weg.

## Testen

1. Open `index.html` offline en schuif naar het niveau van de nieuwe kaart. Speel de stapel door tot je de kaart ziet. Controleer de foto, de vier antwoorden en de fotocredits.
2. Geef eerst een fout antwoord en daarna het juiste. Controleer de felicitatie, de wetenschappelijke naam, het weetje en, als er een opname is, het diergeluid en de luisterknop.
3. Raad een volgende foto in één keer goed en herlaad de pagina. Controleer of de score alleen voor die ronde is verhoogd en of score en niveau bewaard blijven.
4. Controleer op desktop en een smal scherm of de kaart goed leesbaar is en of **Volgende foto** en **Alle spelletjes** werken.

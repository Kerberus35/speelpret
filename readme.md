# Speelpret

Speelpret verzamelt Nederlandstalige oefenspelletjes voor kinderen vanaf ongeveer vijf jaar. Open [het speloverzicht](index.html) rechtstreeks in je browser.

- [Letterpret](Alfabet/index.html) oefent letters op drie niveaus.
- [Getallenpret](Numbers/index.html) oefent getallen van 1 t/m 20 op twee niveaus.
- [Rekenpret](Rekenpret/index.html) oefent optellen en aftrekken met een weegschaal op drie niveaus, tot en met 10, 20 of 30. Tik op twee getallen of sleep ze naar de vakken. Bij balans kun je naar de volgende som.

Tik in Letterpret of Getallenpret op **Spelen** en kies het juiste antwoord uit zes tegels. Met **Luister** hoor je de opdracht opnieuw. Bij een fout mag je verder zoeken. Bij een goed antwoord krijg je confetti en volgt een nieuwe ronde.

Elk spel bevat de ingesproken audio in het eigen HTML-bestand en werkt zonder internet. Letterpret en Getallenpret bewaren de gekozen stand en voortgang als lokale opslag beschikbaar is.

## Een spel toevoegen

1. Zet het spel in een eigen map met een `index.html`.
2. Kopieer in [het speloverzicht](index.html) een `<li>` binnen `.games`. Pas het pad, de titel en de afbeelding aan. Het raster maakt automatisch ruimte voor de nieuwe kaart.
3. Voeg vanuit het spel een link naar `../index.html` toe om terug te gaan naar het overzicht.

## GitHub Pages

Publiceer de hoofdmap van de branch die je naar GitHub pusht. De `index.html` in de hoofdmap is het startpunt. Gebruik relatieve paden en dezelfde hoofdletters als in de mapnamen, zodat de links ook onder het projectpad werken.

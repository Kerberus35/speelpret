# Spelplan · Rekenpret

Rekenpret is een Nederlandstalig oefenspel voor optellen en aftrekken. Open [het spel](index.html) rechtstreeks in je browser of kies **Rekenpret** op het [Speelpret-overzicht](../index.html).

## Spelregels

Rechts op de weegschaal staat het doelgetal. Links staan twee lege vakken met een plus- of minteken ertussen. Kies met de **Plus/Min-schuif** de bewerking en kies een niveau.

| Niveau | Bereik |
|---|---|
| **Makkelijk** | Tot en met 10 |
| **Middel** | Tot en met 20 |
| **Moeilijk** | Tot en met 30 |

1. Tik op een van de zes getallen om het eerstvolgende lege vak te vullen. Je kunt een getal ook naar een vak naar keuze slepen.
2. Plaats een tweede getal. Bij aftrekken gaat het tweede getal van het eerste af. Elke ronde heeft minstens één oplossing en elke juiste combinatie telt.
3. Is de uitkomst te laag, dan stijgt de linkerkant. Is de uitkomst te hoog, dan zakt die kant. De tekst boven de weegschaal geeft dezelfde feedback. Tik op een geplaatst getal om het terug te leggen of sleep het terug naar de onderste rij.
4. Klopt de som, dan staat de weegschaal recht, verschijnt er confetti en klinkt ‘Gefeliciteerd!’. Tik op **Volgende som** om verder te spelen.

Een aftreksom kan 0 als doelgetal hebben. Als beide vakken hetzelfde getal nodig hebben, liggen er twee aparte tegels met dat getal klaar.

## Onderhoud

| Onderdeel | Waar het staat |
|---|---|
| Ronde en beschikbare getallen | `newRound` bepaalt het doelgetal, stelt een geldige combinatie samen en vult de rij aan tot zes tegels. |
| Plaatsen en terugleggen | `placeTile` en `returnTile` verwerken zetten via klikken, toetsenbord en slepen met muis of aanraking. |
| Feedback | `render` vergelijkt de uitkomst met het doelgetal. CSS kantelt de weegschaal en Canvas tekent de confetti. |
| Felicitatie | Het fragment `celebration` uit [Letterpret](../Alfabet/index.html) is als MP3 ingebed in het audio-element van [Rekenpret](index.html). |

Het spel werkt offline vanuit één HTML-bestand. Bij de browserinstelling voor minder beweging springt de weegschaal direct naar haar nieuwe stand en blijft de confetti achterwege.

## Testen

1. Open het spel zonder internet. Controleer de zes combinaties van niveau en bewerking en kijk of de tegels binnen het gekozen bereik blijven.
2. Probeer een uitkomst onder en boven het doelgetal. Controleer de kanteling, de tekst en het terugleggen van een tegel.
3. Los een som op met alleen het toetsenbord en met slepen op een aanraakscherm. Controleer de balans, de felicitatie en **Volgende som**.
4. Wissel tijdens een ronde van niveau of bewerking. Controleer of beide vakken leeg zijn en het teken bij de gekozen bewerking past. Gebruik **Alle spelletjes** om terug te gaan naar het overzicht.

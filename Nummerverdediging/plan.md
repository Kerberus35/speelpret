# Spelplan · Nummerverdediging

Nummerverdediging is een Nederlandstalig hoofdrekenspel. Open [het spel](index.html) rechtstreeks in je browser of kies **Nummer verdediging** op het [Speelpret-overzicht](../index.html). Het spel werkt offline. [TuxMath](https://www.tux4kids.com/tuxmath.html) van Tux4Kids is de spelinspiratie en staat als credit onderaan de pagina.

## Vereisten

- Teken vier dorpen onder een ruim luchtruim, met Nederlandse windmolens, tulpen en een strand. Zet in het midden een jongetje bij een computer.
- Laat plussommen naar de dorpen vallen. De speler typt het antwoord en drukt op **Enter**, of gebruikt de schermtoetsen en **Schiet**.
- Geef één punt voor een goed antwoord en lanceer een raket die omhoogschiet en naar de vallende som draait. Laat andere sommen doorvallen en houd de invoer actief tijdens de vlucht. Is er ruimte, dan kan de volgende som al vóór de inslag verschijnen.
- Geef een kort foutgeluid als het getypte antwoord bij geen van de actieve sommen hoort. Geef een radarpiep bij een nieuwe groep sommen, een alarm als een som dicht bij een dorp komt, een whoosh bij lancering en een explosiegeluid bij de inslag. Met de geluidsknop kan de speler alle effecten dempen.
- Laat een dorp in een stofwolk verdwijnen als een onbeantwoorde som het bereikt. Beëindig het gewone spel als alle vier de dorpen weg zijn. Bewaar het beste resultaat per getallenbereik in de browser.
- Laat in de **oefenstand** de dorpen intact en houd het tempo rustig en vast. Toon de uitkomst van een gemiste som. De oefenscore telt alleen in die ronde.
- Ondersteun pauzeren met **Pauze** of **Escape**. Als de speler van tabblad wisselt, pauzeert het spel.

## Getallenbereik en tempo

De schuif kiest het bereik van de **uitkomst**. Beide termen zijn positieve gehele getallen.

| Stand | Uitkomsten | Richttijd voor een goed antwoord |
|---|---|---|
| Minder dan 10 | 2 t/m 9 | 4 seconden |
| 10–20 | 10 t/m 20 | 5 seconden |
| 20–30 | 20 t/m 30 | 6 seconden |
| 30–100 | 30 t/m 100 | 8 seconden |

De moeilijkheidsgraadmeter toont het actuele tempo. Snelle goede antwoorden verhogen het doeltempo. Trage goede antwoorden en gemiste sommen verlagen het. Het spel beweegt geleidelijk naar het doeltempo, zodat sommen die al in beeld zijn vloeiend blijven vallen. Pauzetijd telt niet mee bij het meten van de reactietijd.

| Meter | Nieuwe sommen per groep |
|---|---|
| 0–69% | Maximaal één |
| 70–84% | Maximaal twee tegelijk |
| 85–100% | Maximaal drie tegelijk |

Een groep vult alleen vrije banen boven intacte dorpen. Elke actieve som heeft een eigen uitkomst, zodat een antwoord één doel kiest. De oefenstand voegt één nieuwe som per keer toe.

## Werkwijze en onderhoud

| Bestand | Werking |
|---|---|
| [index.html](index.html) | Bevat de spelpagina, de schuif, de meter, de score en de zichtbare en toegankelijke bediening. |
| [spel.js](spel.js) | `levels` bevat de bereiken, basistijden en reactierichttijden. `spawnWave` kiest de groepsgrootte en `spawnProblem` kiest een baan, uitkomst en twee termen. `fire` verwerkt het antwoord, `updateProblems` controleert alarmen en dorpsinslagen, en `animate` werkt het tempo en de beweging bij. Records staan in `localStorage` onder `nummerverdediging.records.v1`. |
| [landschap.js](landschap.js) | Tekent het landschap, de dorpen, de speler, de raketbogen en de stof- en explosiewolken op Canvas. `drawRocketFlight` gebruikt de actuele positie van de vallende som als eindpunt. |
| [geluid.js](geluid.js) | Maakt de geluidseffecten in de browser met Web Audio. Het geluid start na een gebruikersactie en kan via de geluidsknop worden gedempt. |

## Testen

1. Open het spel vanuit het overzicht en rechtstreeks via `index.html`. Controleer op desktop en een smal scherm of de sommen, meter en bediening leesbaar zijn en of **Alle spelletjes** teruggaat naar het overzicht.
2. Speel met het toetsenbord en met de schermtoetsen. Controleer foutgeluid, raketboog en explosie. Beantwoord een volgende som terwijl de vorige raket nog vliegt.
3. Vergelijk snelle en trage antwoorden. Controleer of de meter en valsnelheid geleidelijk in dezelfde richting veranderen. Controleer bij 70% en 85% of sommen tegelijk verschijnen, elk boven een ander dorp.
4. Laat sommen de dorpen bereiken. Controleer radar en alarm, de stofwolken, het einde na vier verloren dorpen en het record na herladen.
5. Herhaal gemiste en goede antwoorden in de oefenstand. Controleer of de dorpen intact blijven, het tempo gelijk blijft en het gewone record gelijk blijft. Test ook pauzeren, hervatten en dempen.

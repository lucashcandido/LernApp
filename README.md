# LernApp – WiSe 2026/27

Lernspiele für meine Kurse, jedes nach dem Spielprinzip eines anderen Konsolen-Klassikers (eigene Figuren und Grafiken), mit einem Startmenü im Stil einer Spielkonsole.

| Kurs | Spielprinzip | Ordner | Gebiete | Lektionen | Fragen |
|---|---|---|---|---|---|
| Einführung in Maschinelles Lernen (EMLmon) | Monster-RPG | `courses/eml` | 11 + Code-Werkstatt (Übung 2–7) | 35 | 197 |
| Informationsmanagement (INFOmon) | Monster-RPG | `courses/im` | 8 Kapitel (Fragenkatalog WiSe 25/26) | 24 | 187 |
| Introduction to Computer Science (CSmon) | Monster-RPG | `courses/ics` | 8 Units (komplett auf Englisch) | 37 | 297 |
| Grundlagen von Datenbanken (DBmon) | Dungeon-Abenteuer | `courses/gdb` | 10 | 41 | 222 |
| Stochastik 2 (Stochmon) | Jump'n'Run | `courses/sto2` | 4 | 14 | 70 |
| Einführung in die BWL (BWLmon) | Kart-Rennen | `courses/ebwl` | 2 (weitere folgen mit neuen Folien) | 14 | 89 |

## Starten

* **Lokal:** `index.html` im Browser öffnen (Doppelklick reicht). Für die Code-Werkstatt in EML braucht der Browser Internet (Pyodide vom CDN).
* **Online:** Das Spiel liegt zusätzlich als Artifact in Claude. GitHub Pages geht bei einem privaten Repo nur mit einem kostenpflichtigen GitHub-Plan.

Der Spielstand liegt im `localStorage` des Browsers (pro Kurs `lernapp-<kurs>-v1`). Der alte EMLmon-Spielstand (`emlmon-v2`) wird beim ersten Start automatisch übernommen.

## Bestehensregeln (in allen Kursen gleich)

1. **Frage gemeistert** = zweimal hintereinander richtig. Ein Fehler setzt sie zurück.
2. Rechenaufgaben (`gen(...)`) kommen jedes Mal mit **neuen Zahlen**; Multiple-Choice-Fragen erscheinen zu ~40 % als Wahr/Falsch-Prüfung einer einzelnen Antwort.
3. **Arena** öffnet erst, wenn alle Lektionen gelernt und alle Fragen des Gebiets gemeistert sind (EML: plus Code-Werkstatt). Sieg: 8 Treffer bei höchstens 1 Fehler.
4. **Klausur-Simulation** nach allen Orden: ca. 30 Fragen aus allen Kapiteln, ohne Tipps und Erklärungen bis zur Abgabe. Bestanden ab 85 % gesamt und 70 % pro Kapitel.
5. Gemeistertes wird nach 3, 7, 14 und 30 Tagen wieder **fällig** (Repetitorin im Startdorf).
6. **Klausurreife** = 60 % Anteil frisch gemeisterter Fragen + 40 % bestes Simulationsergebnis der letzten 14 Tage. „Klausurreif ✓“ = Simulation bestanden und ≥ 90 % frisch gemeistert.

## EML: Monster-Abenteuer
Der EML-Kurs ist ein großes Monster-RPG im Stil der Taschenmonster-Klassiker der 4. Generation. Figuren, Namen und Grafiken sind eigene, nur das Spielprinzip ist übernommen.
- **Welt:** Datenbach, 11 Städte mit Arena, Lernzentrum, Lernmarkt, Hörsaal und Häusern, 12 Routen (darunter zwei Höhlen und ein Moor), Brunnen, Turm, Leuchtturm, Kraftwerk, Spam-Zentrale, Lichtung, Klausurplateau und Generalisierungsgipfel. Dazu Tag und Nacht nach echter Uhrzeit.
- **Story:** Wahl eines Partners aus drei Startern, Rivale Rico, Team Overfit mit Dr. Memorix, drei umherziehende Fehlertiere (Bias, Varianz, Rauschen) und zwei Legendäre.
- **Kampf:** Menü mit Kampf, Beutel, Team und Flucht. Jede Attacke ist eine echte Frage. 12 Typen mit Stärken und Schwächen, die aus dem Stoff begründet sind (z. B. Regel schlägt Varianz, weil Regularisierung Overfitting zähmt). Dazu Statusprobleme, Items und Trainer mit Sichtlinie.
- **Fangen und Team:** 55 Arten mit Dex-Texten, die selbst Stoff erklären. Beim Fangen ist jeder Wackler des Balls eine Frage. Es gibt Level, EP, Entwicklungen, neue Attacken, ein Team aus bis zu 6 Monstern, eine Box und einen Begleiter, der hinter dir herläuft.
- **Lerngear:** Uhr, Karte mit Fliegen, Telefon (Repetitorin startet eine Wiederholung) und Fehlertier-Radar.
- **Extras:** Prüfungsturm (Serien aus fälligen Fragen), Code-Turnier, Blitzrunde und Code-Dojo.
- **Klausur-Liga:** Top Vier und Champion sind die Klausur-Simulation in fünf Runden. Es gelten die bekannten Regeln.
- **Code-Lektionen:** In jeder Code-Werkstatt bringt ein Code-Mentor die Werkzeuge der Programmierübung bei, also Python, numpy und scikit-learn. Dazu gibt es Code-Fragen: Ausgabe vorhersagen, Lücken füllen und Code-Puzzles (Zeilen in die richtige Reihenfolge bringen). Die bewerteten Übungsfunktionen werden dort nicht gelöst. Code-Fragen zählen nicht zur Kapitel-Meisterung und nicht zur Klausur.

## ICS: Monster-Abenteuer (Englisch)
Introduction to Computer Science (IU, DLBCSICS01) nutzt dieselbe Monster-RPG-Engine wie EML. Das ganze Spiel ist auf Englisch (Lektionen, Fragen, Menüs, Story); die Heldin heißt Martina. Die Übersetzung der gemeinsamen Engine-Texte steht in `engine/i18n.js` und greift, wenn ein Kurs `lang:"en"` setzt.
- **Welt:** Bitburg, 8 Städte (Datahaven, Hexton, Algoria, Booleville, Neumann City, Packetport, Kernelton, Ethica), 8 Routen, Siegesstraße, Klausurplateau und Turing-Gipfel.
- **Story:** Rivale Rico, Team Malware mit Dr. Malcode (Speicherschacht, Serverfarm, Software-Fabrik, Nordwald), drei umherziehende Fehlerwächter (Parität, Prüfsumme, CRC) und zwei Legendäre.
- **Typen:** Daten, Binär, Algorithmus, Logik, Hardware, Netzwerk, Software, Ethik und Malware. Jede Stärke ist aus dem Stoff begründet.
- **Inhalt:** alle 8 Units des Course Books, alle Aufgaben der Practice Exam (Multiple Choice und offene Fragen) plus Zufallsgeneratoren (Zahlensysteme, Bubble Sort, Wahrheitstabellen, Adressraum, Cluster).

## Spielspaß (ändert nichts an den Bestehensregeln)
- **Sound**: kleine Chiptune-Effekte und eine eigene 8-Bit-Hintergrundmusik pro Spiel, außerdem Kampf-, Blitzrunden- und ruhige Klausurmusik. Alles wird live per WebAudio erzeugt, es gibt keine Audiodateien. Musik und Effekte lassen sich im Beutel getrennt abschalten.
- **Münzen und Combos**: Jede richtige Antwort bringt Münzen. Ab drei richtigen Antworten in Folge gibt es eine Combo mit Bonus.
- **Seltene goldene Gegner**: Etwa jeder zwölfte Gegner ist golden und bringt doppelte Münzen. Gegner kommen außerdem in Varianten.
- **Tagesaufgabe und Tagesserie**: Jeden Tag gibt es ein neues Ziel, das 50 Münzen bringt.
- **16 Erfolge.**
- **Beutel** (Knopf am Gerät): Hier gibt es den Laden mit Heiltrank und Farben für die Spielfigur. Lernabkürzungen gibt es dort nicht.
- **Blitzrunde**: 60 Sekunden Fragen aus bereits gelernten Lektionen. Jede falsche Antwort kostet 5 Sekunden.

| Modus | Blitzrunde | Extras |
|---|---|---|
| RPG | Blitz-Trainerin in der Stadt | Münzfunde im hohen Gras |
| Dungeon | goldene Statue in der Stadt | Krüge zerschlagen (Münzen, Herzen); in jedem Dungeon eine Truhe, die sich täglich füllt |
| Jump'n'Run | ↓ auf der goldenen Röhre | Münzen in der Luft; ?-Blöcke und Draufspringen geben Münzen |
| Kart | Zeitrennen in der Garage | Item-Boxen bei jeder dritten richtigen Antwort in Folge (Turbo, Schild, Blitz); Rundenanzeige |

## Fragetypen

* **Auswahl** (Multiple Choice, teils als Wahr/Falsch-Prüfung einer einzelnen Antwort)
* **Zahl** (Rechenaufgaben, oft mit Zufallszahlen)
* **Eingabe** (`eingabe(...)` in `courses/<kurs>/extra.js`): kurzer Begriff, wird sofort geprüft
* **Freitext** (`frei(...)`): Erklärungen, Herleitungen, SQL. In der Artifact-Version auf claude.ai bewertet **Claude** die Antwort anhand der Kernpunkte (alle müssen erfüllt sein). Auf GitHub Pages oder lokal bewertet Claude, wenn du im Startmenü unter **Claude-Bewertung** einen eigenen Anthropic-API-Key einträgst (wird nur im Browser gespeichert, Abrechnung über die API, nicht über das Claude-Abo). Ohne Key hakst du die Kernpunkte selbst ab. In der Klausur-Simulation kommen Freitextfragen nur vor, wenn Claude bewerten kann.

## Ordner prüfen

Im Startmenü „Ordner prüfen“ wählen und den Ordner `WiSe2627` angeben. Die App vergleicht die Dateien mit der Liste `known` in `courses/registry.js` und erzeugt einen fertigen Auftrag für Claude. Claude liest die neuen Dateien, ergänzt Lektionen und Fragen und pusht hierher.

## Aufbau

```
index.html              Menü + Spielgerät (CSS, HTML)
engine/menu.js          Startmenü, Kurs laden, Ordner prüfen
engine/core.js, engine/fun.js          Kern für alle Kurse: Regeln, Fragen, Lektionen, Klausur-Simulation
engine/mode-*.js        Spielwelten: rpg, zelda (Dungeon), mario (Jump'n'Run), kart (Rennen); Kurs wählt per mode in registry.js
engine/tex.js   Formeln in LaTeX-Schrift: erkennt Mathe im Text und setzt sie mit KaTeX (vendor/katex, MIT-Lizenz)
engine/mode-hg.js, engine/hg-sprites.js, engine/hg-build.js   Monster-RPG (EML, ICS): Engine, Grafik, Bausteine für Städte/Routen
engine/content.js       Bausteine für Kursinhalte: lesson(), les(), mc(), num(), gen()
courses/registry.js     Kursliste, Klausurtermine, bekannte Quelldateien
courses/<kurs>/         course.js (Metadaten, Gebiete, Monster) + data*.js (Lektionen, Fragen)
tools/eml-werkstatt/    Quellen der EML-Code-Werkstatt (Harness, Testgeneratoren; ohne Musterlösungen)
```

### Inhalte ergänzen

* Neue Fragen immer **ans Ende einer Lektion** hängen oder in neue Lektionen packen – Fragen-IDs sind `Lektion.Nummer`, so bleiben Spielstände gültig.
* Neues Kapitel = neuer Eintrag in `CH` (Gebiet) und neue Lektionen mit dieser Kapitelnummer.
* Programmieraufgaben, die zur Zulassung zählen: nur Erklärungen, Tipps und Tests, keine Lösungen.
* Nach Änderungen `BUILD` in `courses/registry.js` hochzählen (Cache-Busting).

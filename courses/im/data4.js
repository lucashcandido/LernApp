// ===== IM Kapitel 7–8 =====

// ---------------- KAPITEL 7: Daten und Informationssysteme ----------------
lesson("7a",7,"Formatierte und unformatierte Datenbanken",[
`<table class="t"><tr><th>Formatiert</th><th>Unformatiert</th></tr>
<tr><td>Gemeinsames <b>Schema</b> für alle Daten</td><td>Extrem <b>verteilt</b>, verschiedene Anbieter</td></tr>
<tr><td>Gruppierung nach gemeinsamen Datentypen</td><td>Keine gemeinsamen Formate auf semantischer Ebene</td></tr>
<tr><td>Verwaltung durch ein <b>DBMS</b></td><td>Kein DBMS sichert die Integrität</td></tr>
<tr><td><b>Redundanzfrei</b> bzw. -arm</td><td>Keine formale Abfragesprache, Suche über <b>Strings</b></td></tr>
<tr><td>Flexible Abfragen (beliebige Verknüpfung, z.B. SQL)</td><td>Beispiel: <b>WWW</b> mit Suchmaschinen (Information Retrieval)</td></tr>
<tr><td>Effizient: kurze Zeiten für Abfrage, Verarbeitung, Änderung</td><td></td></tr></table>`,
`<h3>Transaktionssysteme vs. Analysesysteme</h3><table class="t"><tr><th>Eigenschaft</th><th>Transaktion (operativ)</th><th>Analyse (entscheidungsorientiert)</th></tr>
<tr><td>Gleichzeitige Benutzer</td><td>bis mehrere Tausend</td><td>zweistellig</td></tr><tr><td>Antwortzeiten</td><td>Millisekunden</td><td>Sekunden bis Minuten</td></tr>
<tr><td>Zugriffsfrequenz</td><td>hoch</td><td>niedrig bis mittel</td></tr><tr><td>Datenvolumen pro Zugriff</td><td>niedrig</td><td>hoch</td></tr>
<tr><td>Änderung des Bestands</td><td>laufend</td><td>durch definierte Updates</td></tr><tr><td>Aktualität</td><td>absolut</td><td>durch Updates bestimmt</td></tr>
<tr><td>Datenstruktur</td><td>detailliert</td><td>verdichtet</td></tr><tr><td>Kritische Faktoren</td><td>Performance, Antwortzeit, Fehlerfreiheit, Ausfallsicherheit</td><td>DB-Größe, strukturelle Änderungen, Datenqualität</td></tr></table>`]);
les("7a");
mc("Welches Merkmal gehört zu formatierten Datenbanken?",["Gemeinsames Schema und Verwaltung durch ein DBMS","Suche über Zeichenketten ohne Abfragesprache","Extrem verteilte Bestände ohne gemeinsames Format","Keine Integritätssicherung"],0,"Aufgabe 32.");
mc("Welches ist ein typisches Beispiel einer unformatierten Datenbank?",["Das WWW mit Suchmaschinen","Eine relationale Kundendatenbank","Ein Data Warehouse","Ein OLAP-Würfel"],0,"Information Retrieval über Strings.");
mc("Welche Antwortzeiten erwartet man typischerweise von Transaktionssystemen?",["Millisekunden","Sekunden bis Minuten","Stunden","Tage"],0,"Analysesysteme: Sekunden bis Minuten.");
mc("Wie ist das Datenvolumen pro Zugriff bei Analysesystemen?",["Hoch","Niedrig","Null","Immer genau ein Datensatz"],0,"Transaktionssysteme: niedrig.");
mc("Welche Datenstrukturierung haben Analysesysteme?",["Verdichtet","Detailliert","Unstrukturiert","Redundanzfrei auf Einzelsatzebene"],0,"Transaktionssysteme: detailliert.");
mc("Was ist ein kritischer Faktor bei Analysesystemen?",["Datenqualität","Antwortzeitverhalten im Millisekundenbereich","Tausende gleichzeitige Benutzer","Laufende Änderung des Bestands"],0,"Weitere: Datenbankgröße, strukturelle Änderungen.");

lesson("7b",7,"Data Warehouse, Datenintegration und OLAP",[
`<h3>Zentrales Data Warehouse</h3><p><b>Vorteile:</b> einheitliche Metadaten, einheitliches Sichtenmanagement, historische und aggregierte Daten, Performancegewinne (Antwortzeiten, Netzlast), Integration externer Daten, Front-Ends (Report-Tools, OLAP-Server, Spreadsheets, 4GL).</p><p><b>Nachteile:</b> Probleme bei der <b>Konsolidierung</b> der Daten, <b>aufwendige Einführung</b> (inkl. Hard- und Softwarekosten).</p>
<h3>Datenintegration</h3><p>Unterschiedliche Bereiche greifen auf <b>dieselbe Datenbasis</b> zu.</p><p><b>Ziele:</b> Vollständigkeit und Richtigkeit verbessern, Aktualität in allen Bereichen, Mehrfacheingaben und Eingabefehler vermeiden.</p>
<p><b>Funktionsintegration</b> dagegen: technisch die Neukonzeption der Anwendungen als Integration prozessbeteiligter Einzelanwendungen; organisatorisch die Einbeziehung der Organisation (Prozessreorganisation).</p>`,
`<h3>Namenskonflikte bei der Datenintegration</h3><ul><li><b>Synonyme</b>: Gleiches wird unterschiedlich bezeichnet.</li><li><b>Homonyme</b>: Gleiche Bezeichnung für Unterschiedliches.</li><li><b>Definitorische Abgrenzungen</b>: unterschiedliche fachliche Sicht (Unkosten vs. Kosten, Seemeile vs. Landmeile, „Billion“ in US vs. EU).</li></ul>
<h3>OLAP-Varianten</h3><table class="t"><tr><th>ROLAP (relational)</th><th>MOLAP (multidimensional)</th></tr>
<tr><td>Tabellen, SQL-Datenbanksysteme, Würfel dynamisch im Hauptspeicher</td><td>Multidimensionale Arrays</td></tr>
<tr><td>+ einfache Realisierung, gute Skalierbarkeit, schnelle Updates</td><td>+ hohe Performance bei Anfragen und Navigation (Adresse steht fest)</td></tr>
<tr><td>− langsamere Abfragen als MOLAP</td><td>− weniger ausgereift, proprietär, begrenzte Skalierbarkeit, langsames Füllen</td></tr></table>`]);
les("7b");
mc("Welches ist ein Nachteil eines zentralen Data Warehouses?",["Probleme bei der Konsolidierung der Daten","Einheitliche Metadaten","Aufzeichnung historischer Daten","Integration externer Daten"],0,"Außerdem: aufwendige, teure Einführung.");
mc("Was ist ein Vorteil eines zentralen Data Warehouses?",["Einheitliches Sichtenmanagement","Keine Einführungskosten","Keine Konsolidierung nötig","Nur detaillierte Daten"],0,"Aufgabe 34.");
mc("Was versteht man unter Datenintegration?",["Unterschiedliche betriebliche Bereiche greifen auf dieselbe Datenbasis zu","Integration von Einzelanwendungen in Prozesse","Verschlüsselung von Daten","Löschen doppelter Hardware"],0,"Die Integration von Anwendungen ist Funktionsintegration.");
mc("Welches ist ein Ziel der Datenintegration?",["Vermeidung von Mehrfacheingaben und Eingabefehlern","Mehr Redundanz","Getrennte Datenbestände je Abteilung","Höhere Transaktionskosten"],0,"Weitere: Vollständigkeit/Richtigkeit, Aktualität.");
mc("„Kunde“ heißt in einer Abteilung „Auftraggeber“. Welcher Namenskonflikt ist das?",["Synonym","Homonym","Definitorische Abgrenzung","Redundanz"],0,"Gleicher Sachverhalt, verschiedene Bezeichnungen.");
mc("„Billion“ bedeutet in den USA etwas anderes als in der EU. Welcher Konflikt ist das?",["Definitorische Abgrenzung (bzw. Homonym)","Synonym","Kein Konflikt","Integritätsverletzung"],0,"Lange (EU) vs. kurze (US) Skala.");
mc("Welche OLAP-Variante bietet die höchste Abfrageperformance?",["MOLAP","ROLAP","Beide gleich","Keine"],0,"Die Adresse im Würfel steht fest, keine Suche nötig.");
mc("Welche OLAP-Variante skaliert gut und ist einfach zu realisieren?",["ROLAP","MOLAP","Keine","Unformatierte Datenbanken"],0,"Baut auf SQL-Datenbanken auf.");
mc("Was ist ein Nachteil von MOLAP?",["Langsames Füllen des Würfels und begrenzte Skalierbarkeit","Langsame Abfragen","Baut auf SQL auf","Zu einfache Realisierung"],0,"Außerdem proprietär und weniger ausgereift.");

lesson("7c",7,"Management Support Systeme und Unternehmensmodellierung",[
`<h3>EIS vs. DSS</h3><p>Der Fragenkatalog verweist hier nur auf die Folien (F418 ff., F423–F429). Die übliche Abgrenzung:</p>
<table class="t"><tr><th>EIS (Executive Information System)</th><th>DSS (Decision Support System)</th></tr><tr><td>Für das <b>Top-Management</b>, verdichtete Kennzahlen, Status- und Ausnahmeberichte, Drill-down, sehr einfache Bedienung</td><td>Für Entscheider bei <b>semi-/schlecht strukturierten</b> Problemen, <b>Modelle und Methoden</b> (z.B. What-if), interaktiv</td></tr></table>
<p><i>Prüfe die Details bitte an den Folien – das steht nicht im Katalog.</i></p>
<h3>Erfolgsfaktoren für ein Management Support System</h3><ul><li>Sauberes Fachkonzept</li><li>Akzeptanz durch das Top-Management (Mentorenschaft)</li><li>Projektbegleitende Schirmherrschaft durch einen Top-Manager (Sponsor)</li><li>Bündelung von BWL-, DV- und Projektmanagementwissen im Team</li><li>Flexibilität, dynamische Struktur, aktuelle Datenbasis, Integrierbarkeit</li><li>Konzentration auf entscheidungs- und strategierelevante Informationen</li><li>Benutzerfreundlichkeit, Akzeptanz durch Benutzerbeteiligung</li><li>Sicherheits- und Katastrophenmanagement</li></ul>`,
`<h3>Ziele der Unternehmensmodellierung</h3><ul><li>Systematisierung von Informationsflüssen</li><li>Systematisierung von Integrationspotentialen (Synergien)</li><li>Datenintegration</li><li>Funktionsintegration (Entscheidungsprozessintegration)</li><li>Ableitung von (objektiven) Informationsbedarfen</li><li>Grundlage für die Planung der IT-Infrastruktur</li><li>Grundlage für Datenhaltungskonzepte (Data Warehouse)</li><li>Reorganisation von Unternehmen</li><li>Grundlage für integrierte Anwendungssysteme (Workflow Management)</li><li>Simultane Entwicklung von Unternehmensstruktur und Informationssystemen</li></ul>`]);
les("7c");
mc("Welches ist ein Erfolgskriterium für die Einführung eines Management Support Systems?",["Projektbegleitende Schirmherrschaft durch einen Top-Manager (Sponsor)","Möglichst wenig Benutzerbeteiligung","Konzentration auf operative Detaildaten","Statische Datenbasis"],0,"Aufgabe 38.");
mc("Welches ist KEIN Ziel der Unternehmensmodellierung?",["Erhöhung der Anzahl der Hierarchieebenen","Systematisierung von Informationsflüssen","Ableitung objektiver Informationsbedarfe","Grundlage für Data-Warehouse-Konzepte"],0,"Aufgabe 72.");
mc("Für welche Zielgruppe ist ein EIS typischerweise gedacht?",["Top-Management","Sachbearbeiter in der Buchhaltung","Netzwerkadministratoren","Kunden"],0,"Verdichtete Kennzahlen, Drill-down. (Details an den Folien F418 ff. prüfen.)");
mc("Was zeichnet ein DSS typischerweise aus?",["Modelle und Methoden für semi-strukturierte Entscheidungsprobleme, z.B. What-if-Analysen","Nur Statusberichte für das Top-Management","Reine Datenspeicherung","Steuerung von Workflows"],0,"(Details an den Folien F423–F429 prüfen.)");

// ---------------- KAPITEL 8: Strategie, Governance, Organisation, Vorträge ----------------
lesson("8a",8,"Strategische Bedeutung der IT",[
`<h3>Matrix der Informationsfunktion</h3><p>Achsen: <b>gegenwärtiges</b> (x) und <b>zukünftiges</b> (y) Leistungspotenzial der Informationsfunktion.</p>
<table class="t"><tr><td></td><td><b>gegenwärtig gering</b></td><td><b>gegenwärtig groß</b></td></tr><tr><td><b>zukünftig groß</b></td><td>Typ III <b>Durchbruch</b></td><td>Typ IV <b>Waffe</b></td></tr><tr><td><b>zukünftig gering</b></td><td>Typ I <b>Unterstützung</b></td><td>Typ II <b>Fabrik</b></td></tr></table>
<ul><li><b>I Unterstützung</b>: durchgehend geringer Stellenwert (klassische Zeitung, kleiner Handwerksbetrieb)</li><li><b>II Fabrik</b>: heute groß, künftig im Hintergrund; administrative Pflege bestehender Systeme (SMS-Provider vor einigen Jahren)</li><li><b>III Durchbruch</b>: Bedeutung wächst; Aufbau einer leistungsfähigen Infrastruktur (Zeitungsverlage, Einzelhandel im Umbruch)</li><li><b>IV Waffe</b>: Strategieerfolg hängt schon heute an der Infrastruktur; höchste Flexibilitätsanforderung (Onlinemedien, Carsharing, Zahlungsdienstleister, Online-Versandhandel)</li></ul>`,
`<h3>Wettbewerbsvorteile durch IT</h3><ul><li><b>Pionier</b>: erfolgreich, wenn Nachfolger nur langsam aufholen (wird schwieriger). Beispiele: Reuters, American Airlines.</li><li><b>Nachfolger</b>: lernt aus den teuren Fehlern der Pioniere (Freerider-Effekte, Cherry-Picking).</li></ul>
<h3>Carr: „IT doesn't matter“</h3><p>Durch Infrastrukturtechnologien seien kaum Wettbewerbsvorteile zu erzielen, aber schon kurze Ausfälle können verheerend sein. Deshalb: Fokus auf <b>Schwachstellen und IT-Risiken</b>, nicht auf Chancen.</p>
<h3>Proprietäre Technologien</h3><p>Hält ein Akteur andere per Patent vom Markt fern (keine Lizenz oder viel zu teuer), droht eine <b>Allianz der „Ausgestoßenen“</b>, die mit ähnlicher Technologie starken Wettbewerb erzeugt.</p>
<h3>Innovation</h3><p>Innovationen lassen sich nach dem <b>Push-Pull-Ansatz</b> typisieren (wahr). Eine Orgware-Innovation ist <b>nicht immer</b> inkrementell (falsch).</p>
<h3>Leapfrogging</h3><p>Überspringen von Stufen. <b>Nachfragerseitig</b>: verfügbare Innovation nicht kaufen und auf die nächste Generation warten. <b>Anbieterseitig</b>: eine Produktgeneration in der Entwicklung überspringen.</p>`]);
les("8a");
mc("Gegenwärtiges Leistungspotenzial der Informationsfunktion groß, zukünftiges groß. Welcher Typ?",["Typ IV Waffe","Typ II Fabrik","Typ III Durchbruch","Typ I Unterstützung"],0,"z.B. Online-Versandhandel, Zahlungsdienstleister.");
mc("Ein kleiner Handwerksbetrieb gehört zu welchem Typ?",["Typ I Unterstützung","Typ IV Waffe","Typ II Fabrik","Typ III Durchbruch"],0,"Information ist heute und künftig nur Hilfsmittel.");
mc("Heute große, künftig geringe strategische Bedeutung der IT. Welcher Typ?",["Typ II Fabrik","Typ III Durchbruch","Typ I Unterstützung","Typ IV Waffe"],0,"Beispiel: SMS-Provider vor einigen Jahren.");
mc("Zeitungsverlage und Einzelhandel im Umbruch sind typisch für …",["Typ III Durchbruch","Typ II Fabrik","Typ I Unterstützung","Typ IV Waffe"],0,"Bedeutung der IT wächst → Infrastruktur aufbauen.");
mc("Für welchen Typ ist die Forderung nach Flexibilität der IT-Infrastruktur am größten?",["Typ IV Waffe","Typ I Unterstützung","Typ II Fabrik","Für alle gleich"],0,"Aufgabe 31.");
mc("Warum richtet Carr den Blick auf Schwachstellen statt auf Chancen?",["Infrastruktur-IT bringe kaum Wettbewerbsvorteile, aber schon kurze Ausfälle können verheerend sein","Weil IT keine Risiken hat","Weil Chancen immer überwiegen","Weil Pioniere immer gewinnen"],0,"Aufgabe 42.");
mc("Was ist ein Vorteil der Nachfolger-Strategie?",["Aus den teuren Fehlern der Pioniere lernen (Freerider, Cherry-Picking)","Immer zuerst am Markt sein","Keine Kosten","Patente der Pioniere nutzen dürfen"],0,"Aufgabe 41.");
mc("Welche Gefahr birgt der Einsatz proprietärer Technologien, wenn man andere vom Markt fernhält?",["Eine Allianz der Ausgeschlossenen entwickelt eine ähnliche Technologie und erzeugt starken Wettbewerb","Gar keine","Die Technologie wird automatisch Standard","Die Lizenzgebühren sinken"],0,"Aufgabe 40.");
mc("Was ist nachfragerseitiges Leapfrogging?",["Eine verfügbare Innovation bewusst nicht kaufen und auf die nächste Generation warten","Eine Produktgeneration in der Entwicklung überspringen","Mystery Shopping","Testkäufe im ÖPNV"],0,"Anbieterseitig = Generation in der Entwicklung überspringen.");
mc("Stimmt: „Eine Orgware-Innovation ist immer eine inkrementelle Innovation“?",["Falsch","Wahr"],0,"Aufgabe 88.");

lesson("8b",8,"IT-Governance und Organisation des IM",[
`<p><b>IT-Governance</b> besteht aus Führung, Organisationsstrukturen und Prozessen, die sicherstellen, dass die IT die <b>Unternehmensstrategie und -ziele unterstützt</b>.</p>
<p><b>Die zwei wichtigsten Aufgaben:</b></p><ul><li><b>Unternehmenswert schaffen</b> durch Effizienz und Effektivität (Performance-Aspekt)</li><li><b>IT-Risiken minimieren</b>, inkl. Erfüllung gesetzlicher und weiterer Anforderungen (Conformance-Aspekt)</li></ul>
<table class="t"><tr><td><b>Conformance</b></td><td>Übereinstimmung mit Standards, Anforderungen, ethischen Normen, Vorschriften; auch Risikoreduktion</td></tr><tr><td><b>Compliance</b></td><td>Einhaltung <b>gesetzlicher</b> Vorschriften (Regeltreue)</td></tr></table>
<p>Wahr/falsch: „Management ist ohne IT-Governance nicht möglich“ → <b>falsch</b>. „IT-Governance sollte wesentlicher Bestandteil der Unternehmensführung sein“ → <b>wahr</b>.</p>`,
`<h3>Zentral vs. dezentral</h3><table class="t"><tr><th>Vorteile zentral</th><th>Vorteile dezentral</th></tr>
<tr><td>Integrierte Datenmodelle</td><td>Autonomie der Fachabteilungen</td></tr><tr><td>Zentrales Dokumentenmanagement</td><td>Schnelle Entwicklung und Änderung</td></tr><tr><td>Kein Wildwuchs, keine Mehrfacharbeit</td><td>Spezielles Fachwissen vor Ort</td></tr><tr><td>Höhere Kompatibilität, einheitliche Standards</td><td>Keine Akzeptanzprobleme und Reibungsverluste mit einer übergeordneten Instanz</td></tr><tr><td>Breiteres Know-how, Help Desk</td><td></td></tr><tr><td>Klare Verantwortung, Budgetierung, Finanzkontrolle</td><td></td></tr></table>
<h3>Infrastrukturmanagement (wahr/falsch)</h3><ul><li>✔ Datensicherheit und Datenschutz sind Aufgaben des Sicherheitsmanagements</li><li>✔ Systematische Katastrophenplanung ist Ziel des Katastrophenmanagements</li><li>✘ Restrisiken werden beim Katastrophenmanagement nicht akzeptiert</li></ul>`]);
les("8b");
mc("Was ist IT-Governance?",["Führung, Organisationsstrukturen und Prozesse, die sicherstellen, dass die IT Strategie und Ziele unterstützt","Die IT-Abteilung","Ein Gesetz zur Datensicherheit","Ein Data Warehouse"],0,"Aufgabe 28.");
mc("Welche zwei Aufgaben der IT-Governance sind die wichtigsten?",["Unternehmenswert schaffen und IT-Risiken minimieren","Hardware kaufen und Software schreiben","Kosten senken und Personal abbauen","Auktionen durchführen und Verträge schließen"],0,"Performance- und Conformance-Aspekt.");
mc("Was ist Compliance?",["Die Einhaltung gesetzlicher Vorschriften (Regeltreue)","Übereinstimmung mit ethischen Normen und Standards inkl. Risikoreduktion","Ein Workflow-System","Eine OLAP-Variante"],0,"Conformance ist weiter gefasst.");
mc("Stimmt: „Management ist ohne IT-Governance nicht möglich“?",["Falsch","Wahr"],0,"Aufgabe 88.");
mc("Stimmt: „Restrisiken werden beim Katastrophenmanagement nicht akzeptiert“?",["Falsch","Wahr"],0,"Aufgabe 88: Restrisiken werden akzeptiert.");
mc("Welcher ist ein Vorteil eines ZENTRALEN Informationsmanagements?",["Einheitliche Standards und vermiedener Wildwuchs","Hohe Autonomie der Fachabteilungen","Schnelle lokale Änderungen ohne Abstimmung","Keine Reibung mit übergeordneten Instanzen"],0,"Die anderen drei sind Vorteile der Dezentralisierung.");
mc("Welcher ist ein Vorteil eines DEZENTRALEN Informationsmanagements?",["Entwicklungen und Änderungen in kurzer Zeit","Integrierte Datenmodelle","Zentraler Help Desk","Einfachere Budgetierung"],0,"Aufgabe 71.");

lesson("8c",8,"Aus den Vorträgen (Teil IV)",[
`<h3>Mystery Shopping im ÖPNV</h3><p>Einsatz von <b>Testkunden</b> zur Erhebung der Dienstleistungsqualität. Mitarbeiter sollen es nicht merken (objektivere Beurteilung). Beispiel: Kommen Menschen mit Handicap ohne besondere Hilfe von A nach B?</p>
<h3>KI und IM – Wer haftet, wenn KI versagt?</h3><p><b>KI-Risiken:</b></p><ul><li><b>Datenschutz</b>: Datensammlung, Re-Identifizierung, Datensicherheit, DSGVO-Compliance</li><li><b>Falsche Entscheidungen</b>: Bias und Diskriminierung, algorithmisches Fehlverhalten, Intransparenz</li></ul>
<p><b>Wer kann haften?</b> Entwickler (Fehler im Algorithmus), Unternehmen (Kontrollfunktion nicht ausgeübt), Betreiber/Bediener (falsche Nutzung).</p>
<p><b>Beispiele:</b> Uber-Fall (tödlicher Unfall eines selbstfahrenden Autos, fehlende Zuverlässigkeit, fehlerhafter Algorithmus und fehlende Kontrolle); Amazon Recruiting (KI bevorzugte Männer, Bias in den Trainingsdaten → Diskriminierung).</p>`,
`<h3>Qualitätsmanagement und Informationen</h3><p>Fehlerbehebungskosten steigen <b>stark an, je später</b> ein Fehler gefunden wird. Daher ist die Beschaffung qualitätssichernder Informationen extrem wichtig.</p><p><b>Fehlerfolgekosten:</b> Personalkosten für die Behebung, Materialkosten (Ausschuss, Ersatz), Vertragsstrafen, Haftung für Schäden, Imageschaden.</p>
<h3>Machine Learning im CRM</h3><ul><li><b>Überwacht</b>: Lernen aus gelabelten Beispielen, z.B. Vorhersage, ob ein Kunde kündigt (Churn), anhand historischer Kunden mit bekanntem Ausgang.</li><li><b>Unüberwacht</b>: Muster ohne Labels, z.B. <b>Kundensegmentierung</b> per Clustering.</li></ul>
<p><i>Die ML-Beispiele sind typische Anwendungen – der Katalog verlangt nur „Funktionsweise und ein Anwendungsbeispiel“.</i></p>`]);
les("8c");
mc("Was ist Mystery Shopping?",["Einsatz von Testkunden zur Erhebung der Dienstleistungsqualität, ohne dass Mitarbeiter es merken","Online-Shopping mit Überraschungspaketen","Ein Auktionsverfahren","Eine Data-Mining-Methode"],0,"Beispiel ÖPNV: Barrierefreiheit testen.");
mc("Welches ist ein KI-Risiko aus dem Bereich „falsche Entscheidungen“?",["Bias und Diskriminierung","Re-Identifizierung","DSGVO-Compliance","Datensammlung"],0,"Die anderen gehören zu den Datenschutzproblemen.");
mc("Wer kann laut Vortrag für KI-Fehler zur Rechenschaft gezogen werden?",["Entwickler, Unternehmen und Betreiber/Bediener","Nur die KI selbst","Niemand","Nur der Staat"],0,"Entwickler: Algorithmus; Unternehmen: Kontrolle; Betreiber: falsche Nutzung.");
mc("Was war die Ursache beim Amazon-Recruiting-Fall?",["Bias in den Trainingsdaten, der zu Diskriminierung führte","Ein Hardwaredefekt","Ein Hackerangriff","Fehlende Internetverbindung"],0,"Die KI bevorzugte Männer.");
mc("Wie entwickeln sich Fehlerbehebungskosten, je später ein Fehler entdeckt wird?",["Sie steigen stark an","Sie sinken","Sie bleiben gleich","Sie werden null"],0,"Deshalb sind qualitätssichernde Informationen so wichtig.");
mc("Welches sind Fehlerfolgekosten?",["Vertragsstrafen, Haftung, Imageschaden, Ausschuss","Nur Lohnkosten der Entwickler","Lizenzgebühren","Transaktionskosten der Anbahnung"],0,"Vortrag Qualitätsmanagement.");
mc("Kundensegmentierung ohne vorgegebene Kategorien im CRM ist ein Beispiel für …",["Unüberwachtes Lernen","Überwachtes Lernen","Satisficing","Leapfrogging"],0,"Clustering findet Muster ohne Labels.");
mc("Kündigervorhersage aus historischen Kunden mit bekanntem Ausgang ist …",["Überwachtes Lernen","Unüberwachtes Lernen","Mystery Shopping","Bus Bunching"],0,"Labels (gekündigt ja/nein) sind bekannt.");

// ===== IM Kapitel 3–4 =====

// ---------------- KAPITEL 3: Information, Wissen, Kommunikation ----------------
lesson("3a",3,"Wert von Informationen",[
`<h3>Informationsparadoxon</h3><p>Der Nutzen und damit der Wert einer Information ist oft erst <b>nach Erhalt</b> bestimmbar. <b>Ex ante</b> kann man das Kosten-Nutzen-Verhältnis nicht angeben – um den Wert zu kennen, müsste man die Information schon haben.</p>
<h3>Wert ist subjektiv</h3><p>Der Wert kann nicht objektiv gemessen werden: Verschiedene Personen ziehen aus derselben Information unterschiedlichen Nutzen, abhängig von <b>Vorwissen</b> und <b>Rezeptionsniveau</b>.</p>
<div class="ex">„Diese Schulklasse hat nur wenige Kinder.“ Für Außenstehende klingt das gut. Wer die Schule kennt, liest daraus Probleme ab.</div>
<p>Eine neue Information kann (a) mit vorhandenem Wissen zu <b>mehr Wissen</b> führen, (b) <b>nicht eingeordnet</b> werden (dann ggf. nutzlos) oder (c) schon bekannt sein und Wissen nur <b>bestätigen</b>.</p>`,
`<h3>Informationsgehalt vs. Informationstiefe</h3><p><b>Informationsgehalt</b>: <i>welche</i> Information bereitgestellt wird. <b>Informationstiefe</b>: welcher <i>Aufwand</i> nötig ist, um die Information zu reproduzieren.</p>
<div class="ex">Gezeiten als Tabelle oder als Formel: gleicher Informationsgehalt. In der Tabelle liegt die Information direkt vor (hohe Tiefe), bei der Formel muss man erst rechnen (geringere Tiefe).</div>
<h3>Von Daten zu Information</h3><p>Durch das <b>Verstehen von Relationen</b> entstehen aus Daten Informationen.</p>`]);
les("3a");
mc("Was besagt das Informationsparadoxon?",["Der Wert einer Information ist oft erst nach ihrem Erhalt bestimmbar – ex ante ist kein Kosten-Nutzen-Urteil möglich","Mehr Information führt immer zu schlechteren Entscheidungen","Information verliert durch Teilen an Wert","Information ist kostenlos"],0,"Aufgabe 3.");
mc("Warum lässt sich der Wert von Informationen nicht objektiv messen?",["Er hängt vom Vorwissen und Rezeptionsniveau der Person ab","Weil Informationen keine Kosten verursachen","Weil Informationen immer explizit sind","Weil nur Daten einen Wert haben"],0,"Beispiel: wenige Kinder in einer Schulklasse – positiv für Außenstehende, Warnsignal für Kenner.");
mc("Gezeiten als Tabelle oder als Formel – was unterscheidet sich?",["Die Informationstiefe (Aufwand zur Reproduktion), nicht der Informationsgehalt","Der Informationsgehalt","Beides","Nichts"],0,"Tabelle: Information liegt direkt vor → höhere Tiefe.");
mc("Wodurch werden laut Vorlesung aus Daten Informationen?",["Durch das Verstehen von Relationen","Durch Speicherung in einer Datenbank","Durch Verschlüsselung","Durch Kompression"],0,"Aussage aus der Wahr/Falsch-Aufgabe 88 (wahr).");
mc("Eine Information ist dem Empfänger bereits bekannt. Was bewirkt sie?",["Sie bestätigt das vorhandene Wissen","Sie vermehrt das Wissen","Sie ist immer nutzlos","Sie macht Wissen implizit"],0,"Aufgabe 15.");

lesson("3b",3,"Wissen und Wissensmanagement",[
`<table class="t"><tr><th>Explizites Wissen</th><th>Implizites Wissen</th></tr>
<tr><td>Artikuliert, dokumentiert (Texte, Videos), für Dritte verfügbar</td><td>Unartikuliert, nur im Kopf des Besitzers, kann oft nicht erklärt werden – v.a. Können und Fähigkeiten</td></tr></table>
<p><b>Wissensmanagement</b> befasst sich mit der wirtschaftlichen Unterstützung (Strukturierung) der <b>Generierung, Distribution und Allokation</b> von Wissen. Die organisationale Wissensbasis besteht aus individuellen und kollektiven Wissensbeständen.</p>
<h3>Instrumente</h3><ul><li><b>Decision Support Systeme</b> (explizite Modelle und Methoden)</li><li><b>Wissensbasierte Systeme</b> (regelbasiert)</li><li><b>Data Mining</b> (Mustererkennung, KDD)</li></ul>`,
`<h3>Risiko: implizites, exklusives Wissen</h3><p>Liegt wichtiges Wissen nur implizit bei <b>einem</b> Mitarbeiter, geht es verloren, wenn er geht oder ausfällt. Neu aufbauen ist teuer (Trial and Error).</p>
<p><b>Gegenmaßnahmen:</b> implizites in <b>explizites</b> Wissen überführen (Dokumentation), <b>Job-Rotation</b> in kurzen Zyklen.</p>
<div class="ex">Ein Systemadministrator weiß als Einziger, wann und wie Wartungen laufen. Maßnahme: alle Wartungsprozesse, Anlässe und Zeitpläne schriftlich dokumentieren.</div>`]);
les("3b");
mc("Was kennzeichnet implizites Wissen?",["Es ist unartikuliert, nur im Kopf des Besitzers und betrifft v.a. Können und Fähigkeiten","Es ist in Handbüchern dokumentiert","Es ist in Datenbanken gespeichert","Es ist allen Mitarbeitern zugänglich"],0,"Explizites Wissen ist dagegen dokumentiert und für Dritte verfügbar.");
mc("Womit befasst sich Wissensmanagement?",["Mit der wirtschaftlichen Unterstützung der Generierung, Distribution und Allokation von Wissen","Nur mit der Archivierung von Dokumenten","Mit der Personalauswahl","Mit Hardware-Beschaffung"],0,"Aufgabe 78.");
mc("Welches ist ein Instrument des Wissensmanagements laut Vorlesung?",["Data Mining","Bus Bunching","Leapfrogging","Mystery Shopping"],0,"Instrumente: DSS, wissensbasierte Systeme, Data Mining.");
mc("Welche Maßnahme mindert das Risiko exklusiven impliziten Wissens?",["Wissen dokumentieren (explizit machen) und Job-Rotation","Mitarbeiter stärker spezialisieren","Weniger Dokumentation","Wissen geheim halten"],0,"Aufgabe 77.");

lesson("3c",3,"Kommunikation",[
`<h3>Watzlawick et al.: Axiome der Kommunikation</h3><ol>
<li>Man kann <b>nicht nicht kommunizieren</b> (auch Schweigen kommuniziert).</li>
<li>Jede Kommunikation hat einen <b>Inhalts- und einen Beziehungsaspekt</b>.</li>
<li>Beziehungen sind durch die <b>Interpunktion</b> von Kommunikationsabläufen geprägt (Interpretation, z.B. interkulturell).</li>
<li>Kommunikation ist <b>digital</b> (Sprache, Schrift) und <b>analog</b> (Mimik, Gestik, Tonfall).</li>
<li>Kommunikation ist <b>symmetrisch</b> (gleichberechtigt) oder <b>komplementär</b> (Abhängigkeit, z.B. Vorgesetzter–Mitarbeiter).</li></ol>`,
`<h3>Kommunikation – Koordination – Kooperation</h3><ul><li><b>Kommunikation</b>: dient der Verständigung mehrerer Personen.</li><li><b>Koordination</b>: Kommunikation zur Abstimmung aufgabenbezogener Tätigkeiten (Ziele, Aktivitäten, Menschen, Interdependenzen).</li><li><b>Kooperation</b>: Kommunikation, die zur Koordination <b>und</b> zur gemeinsamen Zielvereinbarung nötig ist.</li></ul>
<h3>Media-Richness-Theorie</h3><p>Trifft Aussagen zum Verhältnis zwischen <b>Komplexität der Kommunikationsaufgabe</b> und dem gewählten <b>Medium</b>. Komplexe Aufgaben → reichhaltige Medien.</p>
<table class="t"><tr><td>Mitarbeiterjahresgespräch</td><td>sehr komplex → Face-to-Face</td></tr><tr><td>Aufgabenübergabe alt → neu</td><td>komplex → f2f oder Videokonferenz</td></tr><tr><td>Kennzahlenreport an Abteilungsleiter</td><td>wenig komplex → E-Mail (Fax)</td></tr><tr><td>Terminabstimmung</td><td>einfach → E-Mail, ggf. Telefon</td></tr></table>`,
`<h3>CSCW vs. Workflow Management</h3><table class="t"><tr><th>CSCW</th><th>Workflow Management System</th></tr>
<tr><td><b>Computer Supported Cooperative Work</b>: Wie Gruppen durch Computer bei der Zusammenarbeit unterstützt werden. Räumlich/zeitlich getrennte Teilnehmer bearbeiten dasselbe Material.</td><td>Programme, die den <b>Arbeitsfluss</b> in einer Organisation definieren, koordinieren und steuern.</td></tr>
<tr><td><b>Unstrukturierte</b> Aufgaben, <b>geringe</b> Wiederholungsrate (Kreativprozesse, Brainstorming, Projekte)</td><td><b>Wohlstrukturierte</b> Aufgaben, <b>hoher</b> Wiederholungsgrad (Standardprozesse)</td></tr></table>`]);
les("3c");
mc("Welche Aussage gehört zu den Axiomen nach Watzlawick?",["Man kann nicht nicht kommunizieren","Kommunikation ist immer symmetrisch","Nur verbale Kommunikation zählt","Kommunikation hat nur einen Inhaltsaspekt"],0,"Auch Schweigen ist Kommunikation.");
mc("Was bedeutet „komplementäre“ Kommunikation nach Watzlawick?",["Sie beruht auf einer Abhängigkeitsbeziehung, z.B. Vorgesetzter–Mitarbeiter","Gleichberechtigte Partner","Nur schriftliche Kommunikation","Kommunikation ohne Beziehungsaspekt"],0,"Symmetrisch = gleichberechtigt.");
mc("Welche Modalitäten der Kommunikation unterscheidet Watzlawick?",["Digital (Sprache, Schrift) und analog (Mimik, Gestik, Tonfall)","Synchron und asynchron","Push und Pull","Formatiert und unformatiert"],0,"Axiom 4.");
mc("Was ist Kooperation im Sinne der Vorlesung?",["Kommunikation, die zur Koordination und zur gemeinsamen Zielvereinbarung nötig ist","Reine Verständigung zwischen Personen","Abstimmung ohne gemeinsames Ziel","Ein Workflow-System"],0,"Kommunikation ⊂ Koordination ⊂ Kooperation.");
mc("Worüber trifft die Media-Richness-Theorie Aussagen?",["Über das Verhältnis von Komplexität der Kommunikationsaufgabe und gewähltem Medium","Über den Einfluss von Medien in der Politik","Über Datenbankstrukturen","Über Transaktionskosten"],0,"Die Politik-Aussage ist in Aufgabe 88 falsch.");
mc("Welches Medium passt laut Media-Richness-Theorie zum Mitarbeiterjahresgespräch?",["Persönliches Gespräch (Face-to-Face)","E-Mail","Fax","Chat-Nachricht"],0,"Sehr komplexe Aufgabe → reichhaltigstes Medium.");
mc("Welches Medium reicht für eine einfache Terminabstimmung?",["E-Mail (ggf. Telefon)","Face-to-Face-Meeting","Videokonferenz mit dem ganzen Team","Mitarbeiterjahresgespräch"],0,"Geringe Komplexität → wenig reichhaltiges Medium genügt.");
mc("Für welche Aufgaben ist CSCW gedacht?",["Unstrukturierte Aufgaben mit geringer Wiederholungsrate, z.B. Brainstorming","Wohlstrukturierte Standardprozesse","Reine Datenhaltung","Hardware-Steuerung"],0,"Workflow-Management-Systeme zielen auf Standardprozesse.");
mc("Wofür steht CSCW?",["Computer Supported Cooperative Work","Central System for Corporate Workflows","Computer Science Collaborative Workshop","Customer Service Center Workflow"],0,"Aufgabe 87.");

// ---------------- KAPITEL 4: Transaktionskosten & NIÖ ----------------
lesson("4a",4,"Transaktionskosten",[
`<div class="f">Transaktionskosten sind Kosten für die <b>Produktion einer Koordinationsleistung</b> – für <b>Anbahnung, Vereinbarung, Abwicklung, Kontrolle und Anpassung</b> einer Transaktionsbeziehung.</div>
<p>Sie entstehen größtenteils durch <b>Beschaffung, Verarbeitung und Bereitstellung von Informationen</b>, z.B. zur Bildung, Zuordnung, Übertragung und Durchsetzung von <b>Property Rights</b>.</p>
<h3>Typische Situationen</h3><table class="t"><tr><td>Informationssuche über Partner</td><td>Informationsbeschaffungskosten (Gebrauchtwagen-, Wohnungssuche)</td></tr><tr><td>Vertragsverhandlung</td><td>Vereinbarungskosten (Kaufvertrag)</td></tr><tr><td>Abnahme einer Lieferung</td><td>Kontrollkosten (Fahrzeug und Papiere prüfen, Wohnungsübergabe)</td></tr></table>`,
`<h3>Wovon hängt die Höhe ab?</h3><ul><li><b>Art der Leistung</b> (Immobilie mit Makler, Notar, Gutachten vs. gebrauchtes Fahrrad per Handschlag)</li><li><b>Verhalten der Beteiligten</b> (wirkt jemand unseriös, wird schriftlich und mit Gutachter abgesichert)</li><li><b>Koordinationsform</b> (hierarchisch → geringer als marktlich)</li><li>Umfang/Aufwand der Kommunikation und genutzte Kanäle</li></ul>
<p>Nach <b>Williamson</b> (Organizational Failure Framework): beschränkte Rationalität, Opportunismus, asymmetrische Information, Unsicherheit über Aufgabenveränderungen – und als <b>Haupteinflussgröße die Spezifität</b>.</p>
<h3>Reduzieren</h3><ul><li>Häufigkeit/Anzahl der Kommunikationsvorgänge senken</li><li>Menge der zu übertragenden Informationen senken</li><li>Aufwand je Kommunikation senken</li><li>Effiziente IuK-Systeme und -Technologien nutzen</li></ul>`,
`<h3>Wie IM Transaktionskosten senkt</h3><p>Durch veränderte Beschaffung, Verarbeitung und Bereitstellung von Informationen und durch Abbau von <b>Informationsasymmetrien</b> (Prinzipal-Agent).</p>
<div class="ex">Beispiele: Data Warehouse für alle Entscheider; elektronische formatierte Datenübertragung per <b>EDI/XML</b> mit Kunden und Lieferanten. Flugzeugverkäufer: günstige mobile Internetzugänge mit VPN (untere Ebene) und automatische EDI-Übertragung der Produktionsdaten auf die Notebooks (keine manuelle Pflege).</div>
<p><b>Outsourcing von IM-Aufgaben</b> wirkt in beide Richtungen: Bündelung beim Dienstleister senkt TK zwischen diesen Aktivitäten. Die Informationsübertragung zwischen Unternehmen und Dienstleister kann aber teurer werden (er muss z.B. erst alle Datenflüsse kennenlernen).</p>
<p>Mit IT sinken TK bei gleicher Firmengröße. Skizze: Kurve „mit IT“ verläuft <b>unterhalb</b> der Kurve „ohne IT“.</p>`]);
les("4a");
mc("Was sind Transaktionskosten?",["Kosten für die Produktion einer Koordinationsleistung (Anbahnung, Vereinbarung, Abwicklung, Kontrolle, Anpassung)","Kosten für Rohstoffe","Kosten der Produktion von Gütern","Steuern auf Transaktionen"],0,"Sie entstehen v.a. durch Informationsbeschaffung, -verarbeitung und -bereitstellung.");
mc("Bei der Übergabe eines Gebrauchtwagens werden Fahrzeug und Papiere geprüft. Welche Transaktionskosten sind das?",["Kontrollkosten","Anbahnungskosten","Vereinbarungskosten","Residual Loss"],0,"Abnahme einer Lieferung → Kontrollkosten.");
mc("Welche Transaktionskosten entstehen bei der Suche nach einem passenden Vermieter?",["Informationsbeschaffungskosten","Kontrollkosten","Bonding Costs","Anpassungskosten"],0,"Informationssuche über potenzielle Transaktionspartner.");
mc("Was ist laut Williamson die Haupteinflussgröße auf Transaktionskosten?",["Spezifität","Firmengröße","Zinsniveau","Anzahl der Mitarbeiter"],0,"Weitere: beschränkte Rationalität, Opportunismus, asymmetrische Information, Unsicherheit.");
mc("Warum verursacht ein Immobilienkauf deutlich höhere Transaktionskosten als der Kauf eines gebrauchten Fahrrads?",["Wegen der Art der Leistung (Makler, Notar, Gutachten, formale Anforderungen)","Weil Immobilien explizites Wissen sind","Wegen der Media Richness","Weil Fahrräder keine Property Rights haben"],0,"Einflussfaktor „Art der zu erbringenden Leistung“.");
mc("Welche Maßnahme senkt Transaktionskosten NICHT?",["Die Menge der zu übertragenden Informationen erhöhen","Die Anzahl der Kommunikationsvorgänge reduzieren","Den Aufwand je Kommunikation reduzieren","Effiziente IuK-Systeme nutzen"],0,"Aufgabe 5.");
mc("Wie wirkt sich Outsourcing von IM-Aufgaben auf die Transaktionskosten aus?",["Sowohl positiv als auch negativ möglich: Bündelung senkt TK, Abstimmung mit dem Dienstleister kann sie erhöhen","Immer senkend","Immer erhöhend","Gar nicht"],0,"Aufgabe 2c.");
mc("Wie sieht die Skizze „Transaktionskosten in Abhängigkeit der Firmengröße“ mit und ohne IT aus?",["Die Kurve mit IT liegt unterhalb der Kurve ohne IT","Die Kurve mit IT liegt oberhalb","Beide Kurven sind identisch","Mit IT sinken die TK auf null"],0,"Aufgabe 58: Betriebliche IS senken Transaktions- und Agency-Kosten.");
mc("Welche Technik nennt der Katalog, um Produktionsdaten automatisch an die Notebooks von Verkäufern zu senden?",["EDI","Mystery Shopping","Leapfrogging","CSCW"],0,"Aufgabe 64: Kein manuelles Einpflegen mehr → geringere TK.");

lesson("4b",4,"Spezifität, Koordinationsformen und Sticky Information",[
`<p><b>Spezifität</b> ist ein Maß für den Handlungsspielraum, der entsteht, wenn eine Teilaufgabe an eine Person übertragen wird und das Ergebnis vom Vorgesetzten nur mit großem Aufwand kontrollierbar ist. Sie ist die <b>Haupteinflussgröße</b> der Transaktionskosten.</p>
<p>Problematisch wird es, wenn bei hoher Spezifität <b>opportunistisch</b> gehandelt wird, also Ressourcen nicht im Sinne des Unternehmens eingesetzt werden.</p>
<h3>Koordinationsformen</h3><table class="t"><tr><td><b>Marktlich</b></td><td>geringe Spezifität</td></tr><tr><td><b>Mittleren Grades</b> (hybrid)</td><td>mittlere Spezifität</td></tr><tr><td><b>Hierarchisch</b></td><td>hohe Spezifität – Partner stärker eingebunden, Opportunismus wird unterdrückt</td></tr></table>`,
`<h3>Einfluss der IT</h3><ul><li>Aufgaben mit hohem IuK-Aufwand müssen seltener intern oder an einem Standort erledigt werden.</li><li>Erst bei <b>höherer</b> Spezifität lohnt der Übergang zur Hierarchie.</li><li>Für <b>mehr</b> Aufgaben bietet sich die <b>marktliche</b> Koordination an.</li></ul><p>Grund: Ein gutes Management der IT-Struktur senkt die Transaktionskosten.</p>
<h3>Behauptung zur Sticky Information</h3><p>„IT dient in erster Linie einer streng hierarchischen Kontrollstruktur gegen sticky information.“ – <b>Kritisch zu sehen:</b> Sticky Information geht zwar oft mit hoher Spezifität einher (→ Hierarchie). IM senkt aber gerade TK und ermöglicht <b>marktorientierte</b> Koordination auch bei höherer Spezifität. Die schlechte Kontrollierbarkeit zu verbessern ist selbst Ziel des IM. Und Hierarchie dient nicht nur der Kontrolle, sondern auch dem Aufbau kollektiven Wissens.</p>`]);
les("4b");
mc("Welche Koordinationsform ist bei hohem Spezifitätsgrad angebracht?",["Hierarchische Koordination","Marktliche Koordination","Gar keine Koordination","Auktion"],0,"Hierarchie bindet stärker ein und unterdrückt Opportunismus.");
mc("Was misst Spezifität?",["Den Handlungsspielraum bei übertragenen Aufgaben, deren Ergebnis nur mit großem Aufwand kontrollierbar ist","Die Größe eines Unternehmens","Die Anzahl der Transaktionen pro Tag","Die Qualität von Daten"],0,"Hauptproblem: opportunistisches Handeln.");
mc("Wie verändert der Einsatz von IT die Wahl der Koordinationsform?",["Marktliche Koordination lohnt sich für mehr Aufgaben; Hierarchie erst bei höherer Spezifität","Es wird immer mehr hierarchisch koordiniert","IT hat keinen Einfluss","Marktliche Koordination wird unmöglich"],0,"Aufgabe 23: IT senkt Transaktionskosten.");
mc("Stimmt: „IT dient in erster Linie einer streng hierarchischen Kontrollstruktur gegen sticky information“?",["Nein – IM senkt TK und ermöglicht gerade marktorientierte Koordination auch bei höherer Spezifität","Ja, das ist der Hauptzweck der IT","Ja, weil sticky information immer marktlich koordiniert wird","Nein, weil sticky information nichts mit Spezifität zu tun hat"],0,"Aufgabe 2f.");
mc("Welche Koordinationsform verursacht laut Katalog geringere Transaktionskosten?",["Hierarchische Koordination","Marktliche, dezentrale Koordination","Beide gleich","Das hängt nur von der Firmengröße ab"],0,"Aufgabe 57.");

lesson("4c",4,"Property Rights",[
`<p><b>Property Rights</b> sind institutionell festgelegte <b>Handlungs- und Verfügungsrechte</b> rechtlicher, ökonomischer oder sozialer Natur. Sie sind die Basis für die Gestaltung (Koordination) der Informationsbeziehungen in einer Organisation.</p>
<table class="t"><tr><td><b>Usus</b></td><td>Recht zur Nutzung</td><td>einen Mietwagen fahren</td></tr><tr><td><b>Abusus</b></td><td>Recht zur formalen und materiellen Veränderung</td><td>das gemietete Auto umlackieren</td></tr><tr><td><b>Usus fructus</b></td><td>Recht zur Einbehaltung von Erträgen</td><td>Einnahmen eines Mietaxis behalten</td></tr></table>
<p>Durch Bildung, Nutzung und Tausch von Property Rights entstehen Transaktionskosten. Eine Reorganisation zur TK-Senkung bedeutet oft eine <b>Aufschlüsselung und Umverteilung</b> von Property Rights.</p>`]);
les("4c");
mc("Welches Property Right erlaubt, die Erträge eines Gutes zu behalten?",["Usus fructus","Usus","Abusus","Bonding"],0,"Beispiel: Einnahmen eines Mietaxis.");
mc("Jemand lackiert ein gemietetes Auto um. Welches Property Right wäre dafür nötig?",["Abusus","Usus","Usus fructus","Monitoring"],0,"Abusus = formale und materielle Veränderung.");
mc("Was sind Property Rights?",["Institutionell festgelegte Handlungs- und Verfügungsrechte rechtlicher, ökonomischer oder sozialer Natur","Nur Eigentumsrechte an Grundstücken","Urheberrechte an Software","Lizenzgebühren"],0,"Aufgabe 63.");
mc("Einen Mietwagen einfach fahren entspricht welchem Recht?",["Usus","Abusus","Usus fructus","Residual Loss"],0,"Usus = Nutzungsrecht.");

lesson("4d",4,"Prinzipal-Agent-Theorie und Agency-Kosten",[
`<p>Der <b>Prinzipal</b> delegiert, der <b>Agent</b> führt aus. Kennzeichen:</p><ul><li><b>Zieldiskrepanz</b> zwischen Prinzipal und Agent</li><li><b>Informationsasymmetrie</b>: Der Agent weiß mehr</li><li>Gefahr von <b>Opportunismus</b>: Der Agent erhöht seinen Nutzen zum Nachteil des Prinzipals</li></ul>
<div class="ex">Eigentümer (Prinzipal) setzt einen Geschäftsführer (Agent) ein. Unternehmen (Prinzipal) beschäftigt freie IT-Berater (Agent), die z.B. mehr Stunden abrechnen könnten als geleistet.</div>`,
`<h3>Drei Arten von Agency-Kosten</h3><table class="t"><tr><td><b>Monitoring Costs</b></td><td>Prinzipal: Überwachungs- und Anreizsysteme (Kontrollkosten)</td></tr><tr><td><b>Bonding Costs</b></td><td>Agent: den Prinzipal informieren (Signaling) und schädigende Aktionen unterlassen</td></tr><tr><td><b>Residual Loss</b></td><td>Opportunitätskosten optimaler, aber unvollständig durchsetzbarer Verträge (Differenz optimal – realisiert)</td></tr></table>
<div class="ex">IT-Berater: Bonding = Berichte oder Videokonferenzen zum Arbeitsfortschritt. Monitoring = Prinzipal verlangt ein Zeiterfassungssystem.</div>`]);
les("4d");
mc("Was kennzeichnet eine Prinzipal-Agent-Beziehung?",["Zieldiskrepanz, Informationsvorsprung des Agenten und Gefahr des Opportunismus","Gleiche Ziele und vollständige Information","Nur Verträge zwischen Unternehmen","Ein Auktionsmechanismus"],0,"Aufgabe 59.");
mc("Ein Prinzipal führt ein Zeiterfassungssystem für freie IT-Berater ein. Welche Agency-Kosten sind das?",["Monitoring Costs","Bonding Costs","Residual Loss","Transaktionskosten der Anbahnung"],0,"Überwachung durch den Prinzipal.");
mc("Ein IT-Berater schickt wöchentlich Fortschrittsberichte an den Auftraggeber. Welche Agency-Kosten sind das?",["Bonding Costs","Monitoring Costs","Residual Loss","Opportunitätskosten der Information"],0,"Der Agent informiert den Prinzipal (Signaling).");
mc("Was ist der Residual Loss?",["Opportunitätskosten optimaler, aber unvollständig durchsetzbarer Verträge","Kosten der Überwachung","Kosten des Agenten für Berichte","Verlust durch Datenverlust"],0,"Differenz zwischen optimaler und realisierter Lösung.");
mc("Wer ist bei freiberuflichen IT-Beratern der Agent?",["Der IT-Berater","Das Unternehmen","Der Staat","Der Kunde des Unternehmens"],0,"Unternehmen = Prinzipal (delegiert), Berater = Agent (führt aus).");

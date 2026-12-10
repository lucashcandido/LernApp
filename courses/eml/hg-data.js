// ===== EML-Monster-RPG: Typen, Attacken, Arten, Items =====
// Eigene Figuren und Namen. Nur das Spielprinzip folgt den Taschenmonster-Klassikern.
const HG={};
HG.TYPES={
 dat:{n:"Daten",c:"#a8a29a"},lin:{n:"Linear",c:"#3d8fd6"},kur:{n:"Kurve",c:"#f08a3c"},var:{n:"Varianz",c:"#ef7fb1"},
 reg:{n:"Regel",c:"#2fae94"},rob:{n:"Robust",c:"#b0683e"},gra:{n:"Gradient",c:"#e04a3f"},nac:{n:"Nachbar",c:"#33c1d1"},
 zuf:{n:"Zufall",c:"#5b6ee0"},met:{n:"Metrik",c:"#d9a032"},bau:{n:"Baum",c:"#5fa83c"},cod:{n:"Code",c:"#4a4a58"}};
// Typen-Tabelle: Angreifer → Verteidiger. Jede Regel hat einen Grund aus dem Stoff.
HG.EFF=[
 ["reg","var",2,"Regularisierung zähmt Overfitting."],
 ["met","var",2,"Validierung entlarvt Overfitting."],
 ["var","dat",2,"Overfitting lernt die Daten auswendig."],
 ["lin","dat",2,"Ein Modell erklärt die Daten."],
 ["kur","lin",2,"Basisfunktionen biegen jede Gerade."],
 ["rob","lin",2,"Robuste Verluste lassen sich von Ausreißern nicht ziehen – KQ-Geraden schon."],
 ["gra","lin",2,"Gradientenabstieg löst jede Regression."],
 ["gra","reg",2,"Mit Strafterm bleibt das Problem glatt und konvex – ideal für Gradienten."],
 ["nac","kur",2,"Nachbarn folgen jeder Kurve."],
 ["bau","nac",2,"Bäume brauchen kein Skalieren – KNN schon."],
 ["zuf","bau",2,"Bagging und Zufall machen aus wackligen Bäumen einen stabilen Wald."],
 ["met","zuf",2,"Ein Permutationstest trennt Können von Glück."],
 ["cod","dat",2,"Code verarbeitet Daten."],
 ["dat","cod",2,"Unsaubere Daten bringen jeden Code ins Schwitzen."],
 ["cod","cod",2,"Ein Bug kommt selten allein."],
 ["var","reg",.5,"Gegen den Strafterm kommt Overfitting nicht an."],
 ["var","met",.5,"Auf Validierungsdaten fällt Auswendiglernen auf."],
 ["lin","kur",.5,"Eine Gerade kann keine Kurve fangen."],
 ["lin","rob",.5,"Robuste Modelle ignorieren Ausreißer-Angriffe."],
 ["dat","rob",.5,"Ausreißer in den Daten lassen Robustes kalt."],
 ["gra","bau",.5,"Bäume haben keinen Gradienten."],
 ["gra","rob",.5,"Die Knicke im ℓ1-Verlust bremsen den Gradienten."],
 ["bau","var",.5,"Tiefe Bäume overfitten selbst."],
 ["zuf","met",.5,"Metriken durchschauen Zufallstreffer."],
 ["nac","bau",.5,"Achsenparallele Splits stört der Abstand nicht."],
 ["kur","reg",.5,"Der Strafterm glättet jede wilde Kurve."],
 ["reg","lin",.5,"Gegen eine schlichte Gerade gibt es wenig zu bestrafen."]];
HG.eff=(a,d)=>{let m=1,why=[];d.forEach(t=>{const r=HG.EFF.find(e=>e[0]===a&&e[1]===t);if(r){m*=r[2];why.push(r[3]);}});return {m,why};};

// Attacken. p = Stärke, e = Effekt (conf/poison/sleep = Statuschance, heal = Anteil, shield, raise/lower = Wert ±1)
HG.MOVES={
 rempler:{n:"Rempler",t:"dat",p:35},
 datenstoss:{n:"Datenstoß",t:"dat",p:45},rauschwelle:{n:"Rauschwelle",t:"dat",p:60,e:{conf:.2}},bigdata:{n:"Big Data",t:"dat",p:90},sammeln:{n:"Daten sammeln",t:"dat",p:0,e:{raise:"atk"}},
 residuum:{n:"Residuenschuss",t:"lin",p:45},kq:{n:"Kleinste Quadrate",t:"lin",p:65},normalgl:{n:"Normalgleichung",t:"lin",p:90},geradeaus:{n:"Geradeaus",t:"lin",p:0,e:{raise:"def"}},
 polywirbel:{n:"Polynomwirbel",t:"kur",p:50},basiswechsel:{n:"Basiswechsel",t:"kur",p:70,e:{conf:.15}},hochgrad:{n:"Hochgrad-Hieb",t:"kur",p:95},biegen:{n:"Verbiegen",t:"kur",p:0,e:{lower:"def"}},
 auswendig:{n:"Auswendiglernen",t:"var",p:50},overfluch:{n:"Overfit-Fluch",t:"var",p:75,e:{conf:.25}},rauschgeist:{n:"Rauschgeist",t:"var",p:95},wackeln:{n:"Varianzwackeln",t:"var",p:0,e:{conf:.8}},
 lambdastrahl:{n:"Lambda-Strahl",t:"reg",p:50},lasso:{n:"Lasso",t:"reg",p:65,e:{lower:"atk"}},ridgeschlag:{n:"Ridge-Schlag",t:"reg",p:90},ridgeschild:{n:"Ridge-Schild",t:"reg",p:0,e:{shield:1}},
 huberhieb:{n:"Huber-Hieb",t:"rob",p:50},ausreisser:{n:"Ausreißerwurf",t:"rob",p:70},medianwall:{n:"Medianwall",t:"rob",p:95},standfest:{n:"Standfest",t:"rob",p:0,e:{raise:"def"}},
 gradstoss:{n:"Gradientenstoß",t:"gra",p:50},momentum:{n:"Momentum",t:"gra",p:70},lernblitz:{n:"Lernraten-Blitz",t:"gra",p:95},abstieg:{n:"Steilster Abstieg",t:"gra",p:0,e:{raise:"atk"}},
 distanz:{n:"Distanzstrahl",t:"nac",p:50},kschwarm:{n:"k-Schwarm",t:"nac",p:70},mehrheit:{n:"Mehrheitsvotum",t:"nac",p:95},nachbarhilfe:{n:"Nachbarschaftshilfe",t:"nac",p:0,e:{heal:.4}},
 bayesblick:{n:"Bayes-Blick",t:"zuf",p:50},spamflut:{n:"Spamflut",t:"zuf",p:70,e:{poison:.3}},posterior:{n:"Posterior-Puls",t:"zuf",p:95},glaettung:{n:"Laplace-Glättung",t:"zuf",p:0,e:{heal:.3,cure:1}},
 f1schlag:{n:"F1-Schlag",t:"met",p:50},praezision:{n:"Präzisionsschuss",t:"met",p:70},recallruf:{n:"Recall-Ruf",t:"met",p:95},konfusion:{n:"Konfusionsmatrix",t:"met",p:0,e:{conf:.9}},
 astsplit:{n:"Ast-Split",t:"bau",p:50},ginischnitt:{n:"Gini-Schnitt",t:"bau",p:70},baggingsturm:{n:"Bagging-Sturm",t:"bau",p:95},wurzeln:{n:"Wurzeln schlagen",t:"bau",p:0,e:{heal:.35}},
 syntaxfehler:{n:"Syntaxfehler",t:"cod",p:50,e:{conf:.2}},numpykanone:{n:"numpy-Kanone",t:"cod",p:70},fitpredict:{n:"fit-predict",t:"cod",p:95},bugfix:{n:"Bugfix",t:"cod",p:0,e:{heal:.4,cure:1}},
 giftmuell:{n:"Datenmüll",t:"dat",p:40,e:{poison:.4}},einschlaefern:{n:"Monotone Folie",t:"dat",p:0,e:{sleep:.7}}};
// Je Typ: drei Angriffe aufsteigend und eine Statusattacke. Daraus entstehen die Lernlisten.
HG.TM={dat:["datenstoss","rauschwelle","bigdata","sammeln"],lin:["residuum","kq","normalgl","geradeaus"],kur:["polywirbel","basiswechsel","hochgrad","biegen"],
 var:["auswendig","overfluch","rauschgeist","wackeln"],reg:["lambdastrahl","lasso","ridgeschlag","ridgeschild"],rob:["huberhieb","ausreisser","medianwall","standfest"],
 gra:["gradstoss","momentum","lernblitz","abstieg"],nac:["distanz","kschwarm","mehrheit","nachbarhilfe"],zuf:["bayesblick","spamflut","posterior","glaettung"],
 met:["f1schlag","praezision","recallruf","konfusion"],bau:["astsplit","ginischnitt","baggingsturm","wurzeln"],cod:["syntaxfehler","numpykanone","fitpredict","bugfix"]};

// Arten: [id, Name, Typen, Bauplan, Farbe, Akzent, [KP,Ang,Def,Init], Entwicklung [Level, Ziel] | null, Stufe, Linie, Dex-Text, Optionen]
HG.SP={};
const _sp=(id,n,t,body,col,col2,b,evo,stage,line,dex,o)=>{let h=0;for(const ch of line)h=(h*31+ch.charCodeAt(0))|0;
 HG.SP[id]=Object.assign({id,n,t,body,col,col2,b,evo,stage,line,seed:Math.abs(h)*7+stage*101,lineSeed:Math.abs(h),dex,exp:Math.round((b[0]+b[1]+b[2]+b[3])/4*(1+stage*.25)),rate:stage},o||{});};
_sp("steigling","Steigling",["lin"],"biped","#3d8fd6","#f2c230",[50,48,52,45],[16,"regressor"],1,"steigling","Misst bei jedem Schritt seine Steigung w = Σ(x−x̄)(y−ȳ)/Σ(x−x̄)². Wird nervös, wenn alle x gleich sind – dann ist der Nenner 0.");
_sp("regressor","Regressor",["lin"],"biped","#3d8fd6","#f2c230",[68,66,70,60],[34,"normalgon"],2,"steigling","Löst die Normalgleichung XᵀXw = Xᵀy im Kopf. Mit einer Einser-Spalte in X lernt es auch den Achsenabschnitt.");
_sp("normalgon","Normalgon",["lin","reg"],"biped","#3d8fd6","#f2c230",[90,88,95,78],null,3,"steigling","Seine Gewichte sind optimal im Sinne der kleinsten Quadrate. Gegen Ausreißer trägt es einen Ridge-Panzer.");
_sp("funkelgrad","Funkelgrad",["gra"],"quad","#e04a3f","#f2c230",[45,55,42,58],[16,"gradiator"],1,"funkelgrad","Rennt immer in Richtung des steilsten Abstiegs. Ist die Lernrate zu groß, springt es über jedes Tal hinweg.");
_sp("gradiator","Gradiator",["gra"],"quad","#e04a3f","#f2c230",[62,76,58,78],[34,"konvergon"],2,"funkelgrad","Hat gelernt, seine Schrittweite anzupassen. Auf konvexem Gelände findet es zuverlässig das globale Minimum.");
_sp("konvergon","Konvergon",["gra","rob"],"quad","#e04a3f","#f2c230",[82,100,78,96],null,3,"funkelgrad","Konvergiert garantiert. Selbst Knicke wie beim ℓ1-Verlust umgeht es mit Subgradienten.");
_sp("knospling","Knospling",["bau"],"blob","#5fa83c","#f4f1ea",[55,45,55,40],[16,"splittel"],1,"knospling","Stellt jedem Besucher genau eine Ja-Nein-Frage. Je reiner die Antwortgruppen, desto zufriedener ist es.");
_sp("splittel","Splittel",["bau"],"blob","#5fa83c","#f4f1ea",[75,62,72,52],[34,"forestor"],2,"knospling","Wählt jeden Split nach der kleinsten gewichteten Gini-Unreinheit. Wird es zu tief, overfittet es.");
_sp("forestor","Forestor",["bau","zuf"],"blob","#5fa83c","#f4f1ea",[98,84,90,70],null,3,"knospling","Besteht aus vielen kleinen Bäumen, die jeweils nur zufällige Merkmale kennen. Gemeinsam stimmen sie fast immer richtig ab.");
_sp("bitti","Bitti",["dat"],"bird","#a8a29a","#f2c230",[40,42,38,56],[12,"bytex"],1,"bitti","Sammelt jeden Datenpunkt, den es findet. Ohne Annahmen kann es daraus aber keine Regel ableiten.");
_sp("bytex","Bytex",["dat"],"bird","#a8a29a","#f2c230",[63,64,58,80],null,2,"bitti","Fliegt in Schwärmen von n Datenpunkten. Je größer n, desto ruhiger fliegt der Schwarm.");
_sp("induktente","Induktente",["dat"],"bird","#f2c230","#e07b1f",[45,40,42,48],[18,"induktaurus"],1,"induktente","Wird jeden Morgen gefüttert und schließt daraus, dass es immer so bleibt. Induktive Schlüsse können falsch sein.");
_sp("induktaurus","Induktaurus",["dat","met"],"bird","#f2c230","#e07b1f",[70,68,66,70],null,2,"induktente","Hat aus der Weihnachtszeit gelernt: Es prüft seine Regeln jetzt immer auf neuen Daten.");
_sp("rauschi","Rauschi",["dat","var"],"floater","#c8c4bc","#5b6ee0",[42,50,36,64],null,1,"rauschi","Besteht nur aus zufälligem Rauschen ε. Wer es auswendig lernt, overfittet.",{time:"nacht"});
_sp("residuu","Residuu",["lin"],"blob","#3d8fd6","#1f5c99",[52,46,50,40],[20,"residuon"],1,"residuu","Zeigt immer den senkrechten Abstand zwischen Punkt und Gerade. Mit Achsenabschnitt summieren sich alle Residuu zu 0.");
_sp("residuon","Residuon",["lin"],"blob","#3d8fd6","#1f5c99",[80,70,78,55],null,2,"residuu","Quadriert jeden Fehler, bevor es ihn zählt. Große Fehler machen es deshalb besonders wütend.");
_sp("punktwolk","Punktwolk",["lin","dat"],"floater","#9fd0f5","#f4f1ea",[50,44,48,60],null,1,"punktwolk","Eine Wolke aus Datenpunkten. Durch sie passen unendlich viele Funktionen – welche die richtige ist, weiß sie nicht.");
_sp("polynomop","Polynomop",["kur"],"serpent","#f08a3c","#b8541b",[50,52,46,52],[24,"polynomax"],1,"polynomop","Hat für jeden Grad eine Windung. Mit Grad n passt es durch n + 1 Punkte exakt.");
_sp("polynomax","Polynomax",["kur","var"],"serpent","#f08a3c","#b8541b",[76,82,66,76],null,2,"polynomop","Bei Grad 9 trifft es jeden Trainingspunkt – und schlängelt sich dazwischen wild umher. Ein Musterbeispiel für Overfitting.");
_sp("basisol","Basisol",["kur","lin"],"biped","#f2c230","#f08a3c",[58,56,60,48],null,1,"basisol","Verwandelt x in φ(x) = (1, x, x², …). Bleibt dabei linear in den Gewichten.");
_sp("overfittel","Overfittel",["var"],"floater","#ef7fb1","#b8457c",[44,60,38,62],[26,"overfittan"],1,"overfittel","Merkt sich jeden Trainingspunkt perfekt. Auf neuen Daten verirrt es sich sofort.",{time:"nacht"});
_sp("overfittan","Overfittan",["var"],"floater","#ef7fb1","#b8457c",[66,90,56,88],null,2,"overfittel","Trainingsfehler 0, Testfehler riesig. Nur Kreuzvalidierung kann es enttarnen.",{time:"nacht"});
_sp("validiss","Validiss",["met","var"],"quad","#b8457c","#f4f1ea",[56,54,58,56],null,1,"validiss","Hält immer einen Teil der Daten zurück und prüft damit alle anderen. Testdaten rührt es bis zum Schluss nicht an.");
_sp("lambdrache","Lambdrache",["reg"],"quad","#2fae94","#1a6e5e",[55,54,56,46],[30,"lambdragon"],1,"lambdrache","Bestraft jedes zu große Gewicht mit λ‖w‖². Bei λ = 0 schläft es ein.");
_sp("lambdragon","Lambdragon",["reg","var"],"quad","#2fae94","#1a6e5e",[86,84,86,68],null,2,"lambdrache","Wählt sein λ per Kreuzvalidierung. Zu groß gewählt, schrumpft es alles auf 0 und underfittet.");
_sp("ridgel","Ridgel",["reg"],"blob","#7fd6c2","#2fae94",[60,42,66,38],null,1,"ridgel","Addiert λ auf die Diagonale von XᵀX. Seitdem ist die Matrix immer invertierbar.");
_sp("ausreissox","Ausreißox",["rob"],"quad","#b0683e","#6e3b1f",[62,60,62,36],[30,"huberus"],1,"ausreissox","Steht weit abseits der Herde. Quadratischer Verlust lässt sich von ihm ziehen, der Betrag kaum.");
_sp("huberus","Huberus",["rob"],"quad","#b0683e","#6e3b1f",[92,88,94,52],null,2,"ausreissox","Nahe bei sich quadratisch, weit weg linear: der Huber-Loss in Person. Glatt bei 0 und trotzdem robust.");
_sp("medianix","Medianix",["rob","dat"],"biped","#8a7e64","#e8b04a",[64,50,70,40],null,1,"medianix","Steht immer genau in der Mitte. Ein einzelner Ausreißer kann es nicht verschieben – den Mittelwert schon.");
_sp("schrittling","Schrittling",["gra"],"bird","#f08a3c","#e04a3f",[46,52,42,66],[28,"momentix"],1,"schrittling","Macht Schritte der Länge η·|∇L|. Zu kleine Schritte machen es sehr, sehr langsam.");
_sp("momentix","Momentix",["gra"],"bird","#f08a3c","#e04a3f",[68,80,60,98],null,2,"schrittling","Nimmt Schwung aus früheren Schritten mit und rollt so über kleine Mulden.");
_sp("gradientor","Gradientor",["gra","kur"],"biped","#e04a3f","#8f231c",[64,70,58,60],null,1,"gradientor","Zeigt mit dem Gradienten immer bergauf – und läuft deshalb in die Gegenrichtung.");
_sp("nachbarlin","Nachbarlin",["nac"],"blob","#33c1d1","#16808c",[52,50,50,50],[30,"nachbarion"],1,"nachbarlin","Fragt die k nächsten Nachbarn und macht, was die Mehrheit sagt. Bei k = 1 hört es nur auf den allernächsten.");
_sp("nachbarion","Nachbarion",["nac"],"blob","#33c1d1","#16808c",[80,78,76,76],null,2,"nachbarlin","Skaliert vor jeder Entscheidung alle Merkmale. Sonst würde ein Merkmal in Euro alle anderen übertönen.");
_sp("skalarie","Skalarie",["nac","reg"],"bird","#33c1d1","#f4f1ea",[54,50,52,70],null,1,"skalarie","Bringt alle Merkmale auf Mittelwert 0 und Standardabweichung 1, bevor jemand Abstände misst.");
_sp("bayesel","Bayesel",["zuf"],"floater","#5b6ee0","#2f3c99",[50,56,46,58],[32,"bayesonne"],1,"bayesel","Rechnet P(Klasse | Wörter) ∝ P(Klasse)·Π P(Wort | Klasse). Dass die Wörter unabhängig sind, nimmt es naiv an.",{time:"nacht"});
_sp("bayesonne","Bayesonne",["zuf","met"],"floater","#5b6ee0","#2f3c99",[80,88,72,82],null,2,"bayesel","Leuchtet umso heller, je größer die Posterior. Nie gesehene Wörter glättet es mit Laplace (+1).");
_sp("spamsel","Spamsel",["zuf","dat"],"bird","#7a808c","#e04a3f",[48,58,40,68],null,1,"spamsel","Ruft ständig „Gewinn! Lotto! Gratis!“. Ein Naive-Bayes-Filter erkennt es sofort.");
_sp("konfusius","Konfusius",["met"],"biped","#e8b04a","#8a5a12",[56,52,56,50],[34,"konfusor"],1,"konfusius","Trägt eine 2×2-Tafel mit TP, FP, FN und TN um den Hals. Accuracy allein überzeugt es nie.");
_sp("konfusor","Konfusor",["met"],"biped","#e8b04a","#8a5a12",[84,82,80,72],null,2,"konfusius","Rechnet Precision, Recall und F1 schneller als jeder Taschenrechner. Bei unbalancierten Klassen wird es misstrauisch.");
_sp("praezisa","Präzisa",["met","nac"],"quad","#f2c230","#e04a3f",[54,62,50,62],null,1,"praezisa","Schlägt nur zu, wenn sie sich ganz sicher ist. Hohe Precision, aber manchmal verpasst sie etwas.");
_sp("splitzweig","Splitzweig",["bau"],"serpent","#5fa83c","#2f5e1c",[54,56,52,48],[36,"ginkgor"],1,"splitzweig","Teilt sich an jeder Gabelung nach einer Ja-Nein-Frage. Seine Blätter sind möglichst rein.");
_sp("ginkgor","Ginkgor",["bau","met"],"serpent","#5fa83c","#2f5e1c",[86,88,82,66],null,2,"splitzweig","Berechnet für jeden möglichen Split 1 − Σpₖ² und nimmt den besten. Wächst nur bis zur maximalen Tiefe.");
_sp("baggix","Baggix",["bau","zuf"],"blob","#8fd27e","#f2c230",[50,50,50,56],[38,"waldox"],1,"baggix","Zieht Bootstrap-Stichproben mit Zurücklegen. Ungefähr ein Drittel der Daten sieht es dabei nie.");
_sp("waldox","Waldox",["bau","zuf"],"blob","#8fd27e","#f2c230",[88,86,84,80],null,2,"baggix","Ein ganzer Random Forest in einem Monster. Sein Mehrheitsvotum ist stabiler als jeder einzelne Baum.");
_sp("pythonix","Pythonix",["cod"],"serpent","#3d6fd6","#f2c230",[48,54,46,56],[22,"numpyrex"],1,"pythonix","Rückt alles mit genau vier Leerzeichen ein. Vergisst man den Doppelpunkt nach def, faucht es.");
_sp("numpyrex","Numpyrex",["cod"],"serpent","#3d6fd6","#f2c230",[66,76,62,76],[40,"sklearnadon"],2,"pythonix","Rechnet elementweise ohne eine einzige Schleife. Für das Matrixprodukt nimmt es @, nicht *.");
_sp("sklearnadon","Sklearnadon",["cod","met"],"serpent","#3d6fd6","#f2c230",[86,98,84,92],null,3,"pythonix","Kennt nur drei Befehle: erzeugen, fit, predict. Damit besiegt es fast jedes Modell.");
_sp("bugsy","Bugsy",["cod","dat"],"biped","#5fa83c","#2a2a30",[44,52,44,64],null,1,"bugsy","Versteckt sich in Code, der um eine Zeile falsch eingerückt ist. Mit print-Ausgaben spürt man es auf.");
_sp("biasor","Biasor",["lin","rob"],"quad","#f2c230","#8a5a12",[95,90,100,85],null,3,"biasor","Eines der drei Fehlertiere. Steht für den systematischen Fehler zu einfacher Modelle. Zieht ruhelos von Route zu Route.",{legend:true});
_sp("varianzor","Varianzor",["var","zuf"],"quad","#ef7fb1","#6b2fb0",[85,100,80,100],null,3,"varianzor","Eines der drei Fehlertiere. Steht für die Empfindlichkeit gegenüber den Trainingsdaten. Nie zweimal am selben Ort.",{legend:true});
_sp("rauschor","Rauschor",["zuf","dat"],"quad","#5b6ee0","#f4f1ea",[100,85,90,95],null,3,"rauschor","Eines der drei Fehlertiere. Steht für das Rauschen, das kein Modell der Welt erklären kann.",{legend:true});
_sp("overfitus","Overfitus",["var","dat"],"serpent","#2a2236","#e04a3f",[105,110,90,95],null,3,"overfitus","Das Monster von Team Overfit. Es hat jeden Datensatz der Region auswendig gelernt und versteht keinen einzigen.",{legend:true});
_sp("generalis","Generalis",["reg","met"],"bird","#f4f1ea","#f2c230",[110,100,105,100],null,3,"generalis","Erscheint nur denen, die auf neuen Daten genauso gut sind wie auf alten. Gilt als Hüter der Generalisierung.",{legend:true});
_sp("wiederholem","Wiederholem",["dat","met"],"biped","#8c96a3","#4f5763",[70,50,80,30],null,2,"wiederholem","Taucht genau dann auf, wenn etwas fällig ist. Nach 3, 7, 14 und 30 Tagen klopft es wieder an.");
_sp("klausurion","Klausurion",["met","dat"],"serpent","#3b3f4a","#f2c230",[120,110,110,100],null,3,"klausurion","Das Monster der Champion. Es stellt keine Fangfragen – nur Fragen, die man wirklich verstanden haben muss.",{hidden:true});
HG.STARTERS=["steigling","funkelgrad","knospling"];
// Lernliste aus den Typen erzeugen
Object.values(HG.SP).forEach(s=>{const a=HG.TM[s.t[0]],b=s.t[1]?HG.TM[s.t[1]]:HG.TM.dat;
 s.learn=[[1,"rempler"],[1,a[0]],[6,a[3]],[11,b[0]],[17,a[1]],[24,b[1]],[31,a[2]],[40,b[2]]];});

// Items
HG.ITEMS={
 trank:{n:"Trank",d:"Heilt 30 KP.",p:60,heal:30},supertrank:{n:"Supertrank",d:"Heilt 80 KP.",p:180,heal:80},hypertrank:{n:"Hypertrank",d:"Heilt alle KP.",p:400,heal:999},
 beleber:{n:"Beleber",d:"Belebt ein besiegtes Monster mit halben KP.",p:500,revive:.5},
 gegengift:{n:"Gegengift",d:"Heilt Vergiftung.",p:40,cure:"poison"},klartee:{n:"Klartee",d:"Heilt Verwirrung und Müdigkeit.",p:50,cure:"all"},
 lernball:{n:"Lernball",d:"Fängt wilde Monster. Pro Wackler eine Frage.",p:50,ball:0},superball:{n:"Superball",d:"Ein Wackler weniger.",p:150,ball:1},hyperball:{n:"Hyperball",d:"Zwei Wackler weniger.",p:300,ball:2},
 fluchtseil:{n:"Fluchtseil",d:"Bringt dich aus Höhlen und Gebäuden zum letzten Lernzentrum.",p:120,rope:1},
 sonderbonbon:{n:"Sonderbonbon",d:"Ein Monster steigt um 1 Level.",p:0,candy:1}};
HG.SHOPS=[[0,["trank","lernball","gegengift"]],[2,["superball","klartee","fluchtseil"]],[4,["supertrank","beleber"]],[7,["hyperball","hypertrank"]]];

// Erfahrung
HG.expFor=lv=>Math.floor(.8*lv*lv*lv);
HG.stats=(sp,lv)=>{const b=HG.SP[sp].b;return {hp:Math.floor(2*b[0]*lv/100)+lv+10,atk:Math.floor(2*b[1]*lv/100)+5,def:Math.floor(2*b[2]*lv/100)+5,spd:Math.floor(2*b[3]*lv/100)+5};};

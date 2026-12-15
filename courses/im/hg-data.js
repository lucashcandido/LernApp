// ===== INFOmon (Informationsmanagement): Typen, Attacken, Monster, Items =====
// Eigene Kreaturen und Namen – nur das Spielprinzip lehnt sich an die Taschenmonster-Klassiker an.
const HG={};
HG.TYPES={
 inf:{n:"Information",c:"#8a6ad8"},wis:{n:"Wissen",c:"#2fae94"},kos:{n:"Kosten",c:"#e8b04a"},dat:{n:"Daten",c:"#5b6ee0"},
 sys:{n:"System",c:"#3d8fd6"},ent:{n:"Entscheidung",c:"#e04a3f"},str:{n:"Strategie",c:"#ef7fb1"},kom:{n:"Kommunikation",c:"#33c1d1"},sil:{n:"Silo",c:"#4a4a58"}};
// Typentabelle: Angreifer → Verteidiger, jede Regel mit Begründung aus dem Stoff
HG.EFF=[
 ["inf","kos",2,"Zielgerichtetes Informationsmanagement senkt Transaktionskosten."],
 ["inf","sil",2,"IM hebt Informationsasymmetrien im Unternehmen auf."],
 ["wis","inf",2,"Vorwissen entscheidet, ob eine Information eingeordnet werden kann."],
 ["dat","wis",2,"Data Mining entdeckt Muster und schafft so Wissen."],
 ["sys","dat",2,"Ein DBMS verwaltet formatierte Daten redundanzarm."],
 ["ent","sys",2,"Die obere Wollnik-Ebene stellt Anforderungen an die Systeme."],
 ["str","ent",2,"IT-Governance richtet Entscheidungen an der Strategie aus."],
 ["str","sil",2,"Zentrales IM verhindert Wildwuchs und Datensilos."],
 ["kom","sil",2,"Kommunikation baut Informationsvorsprünge ab."],
 ["kom","wis",2,"Durch Kommunikation wird implizites Wissen explizit."],
 ["kos","str",2,"Ohne Kosten-Nutzen-Betrachtung scheitert jede Strategie."],
 ["sil","kos",2,"Informationsasymmetrie treibt Agency- und Transaktionskosten."],
 ["sil","ent",2,"Bias und fehlende Information führen zu Fehlentscheidungen."],
 ["ent","kom",2,"Media Richness: Die Entscheidung bestimmt das passende Medium."],
 ["inf","wis",.5,"Ohne Vorwissen bleibt Information wirkungslos."],
 ["dat","sys",.5,"Daten allein steuern kein System."],
 ["ent","str",.5,"Einzelentscheidungen kommen gegen die Gesamtstrategie nicht an."],
 ["kom","sys",.5,"Ein Workflow-System lässt sich nicht wegreden."],
 ["sys","ent",.5,"Systeme liefern nur Unterstützungsleistungen – entscheiden müssen Menschen."],
 ["sil","str",.5,"Governance hält Silos klein."],
 ["wis","kom",.5,"Implizites Wissen lässt sich kaum kommunizieren."],
 ["kos","kos",.5,"Kosten gegen Kosten: Opportunitätskosten heben sich auf."]];
HG.eff=(a,d)=>{let m=1,why=[];d.forEach(t=>{const r=HG.EFF.find(e=>e[0]===a&&e[1]===t);if(r){m*=r[2];why.push(r[3]);}});return {m,why};};
HG.MOVES={
 rempler:{n:"Rempler",t:"dat",p:35},
 infoblitz:{n:"Infoblitz",t:"inf",p:45},allokation:{n:"Allokation",t:"inf",p:65},pbvda:{n:"PBVDA-Welle",t:"inf",p:90},bedarf:{n:"Bedarfsanalyse",t:"inf",p:0,e:{raise:"atk"}},
 explizieren:{n:"Explizieren",t:"wis",p:45},datamining:{n:"Data Mining",t:"wis",p:65},wissensbasis:{n:"Wissensbasis",t:"wis",p:90},jobrotation:{n:"Job-Rotation",t:"wis",p:0,e:{heal:.35}},
 anbahnung:{n:"Anbahnung",t:"kos",p:45},vertragsstrafe:{n:"Vertragsstrafe",t:"kos",p:65,e:{conf:.15}},tkflut:{n:"Transaktionsflut",t:"kos",p:90},edi:{n:"EDI-Kanal",t:"kos",p:0,e:{lower:"def"}},
 sql:{n:"SQL-Abfrage",t:"dat",p:45},drilldown:{n:"Drill-down",t:"dat",p:65},olap:{n:"OLAP-Würfel",t:"dat",p:90},integration:{n:"Datenintegration",t:"dat",p:0,e:{raise:"def"}},
 workflow:{n:"Workflow",t:"sys",p:45},dbms:{n:"DBMS-Schlag",t:"sys",p:65},warehouse:{n:"Data Warehouse",t:"sys",p:90},wartung:{n:"Wartung",t:"sys",p:0,e:{heal:.4,cure:1}},
 satisficing:{n:"Satisficing",t:"ent",p:45},rekursion:{n:"Rekursion",t:"ent",p:65},shapley:{n:"Shapley-Teilung",t:"ent",p:90},heuristik:{n:"Heuristik",t:"ent",p:0,e:{raise:"atk"}},
 governance:{n:"Governance",t:"str",p:45},pionier:{n:"Pioniervorteil",t:"str",p:65},waffe:{n:"Typ-IV-Schlag",t:"str",p:90},compliance:{n:"Compliance",t:"str",p:0,e:{heal:.3,cure:1}},
 f2f:{n:"Face-to-Face",t:"kom",p:45},mediarich:{n:"Media Richness",t:"kom",p:65,e:{conf:.15}},cscw:{n:"CSCW-Teamwork",t:"kom",p:90},axiom:{n:"Axiom",t:"kom",p:0,e:{lower:"atk"}},
 asymmetrie:{n:"Asymmetrie",t:"sil",p:45,e:{poison:.3}},opportunismus:{n:"Opportunismus",t:"sil",p:65},sticky:{n:"Sticky Information",t:"sil",p:90},proliferation:{n:"Informationsflut",t:"sil",p:0,e:{sleep:.7}}};
HG.TM={inf:["infoblitz","allokation","pbvda","bedarf"],wis:["explizieren","datamining","wissensbasis","jobrotation"],kos:["anbahnung","vertragsstrafe","tkflut","edi"],
 dat:["sql","drilldown","olap","integration"],sys:["workflow","dbms","warehouse","wartung"],ent:["satisficing","rekursion","shapley","heuristik"],
 str:["governance","pionier","waffe","compliance"],kom:["f2f","mediarich","cscw","axiom"],sil:["asymmetrie","opportunismus","sticky","proliferation"]};
HG.SP={};
const _sp=(id,n,t,body,col,col2,b,evo,stage,line,dex,o)=>{let h=0;for(const ch of line)h=(h*31+ch.charCodeAt(0))|0;
 HG.SP[id]=Object.assign({id,n,t,body,col,col2,b,evo,stage,line,seed:Math.abs(h)*7+stage*101,lineSeed:Math.abs(h),dex,exp:Math.round((b[0]+b[1]+b[2]+b[3])/4*(1+stage*.25)),rate:stage},o||{});};
// Starter
_sp("infolino","Infolino",["inf"],"blob","#8a6ad8","#f2c230",[50,48,52,45],[16,"infonix"],1,"infolino","Plant, beschafft, verarbeitet, verteilt und allokiert – aber noch sehr langsam.");
_sp("infonix","Infonix",["inf"],"blob","#8a6ad8","#f2c230",[68,66,70,60],[34,"informatar"],2,"infolino","Hat gelernt, dass Information Geld kostet. Wägt jede Beschaffung gegen ihren Nutzen ab.");
_sp("informatar","Informatar",["inf","str"],"blob","#8a6ad8","#f2c230",[90,88,95,78],null,3,"infolino","Beherrscht die ganze Definition: wirtschaftlich, als Ressource, für Entscheidungen, samt Rahmenbedingungen.");
_sp("wissel","Wissel",["wis"],"quad","#2fae94","#f4f1ea",[45,55,42,58],[16,"wissbert"],1,"wissel","Weiß sehr viel – kann es aber kaum erklären. Fast alles in ihm ist implizites Wissen.");
_sp("wissbert","Wissbert",["wis"],"quad","#2fae94","#f4f1ea",[62,76,58,78],[34,"wissengon"],2,"wissel","Schreibt alles auf, was es kann. So wird implizites zu explizitem Wissen.");
_sp("wissengon","Wissengon",["wis","kom"],"quad","#2fae94","#f4f1ea",[82,100,78,96],null,3,"wissel","Hüter der organisationalen Wissensbasis. Generiert, verteilt und allokiert Wissen.");
_sp("kostrich","Kostrich",["kos"],"biped","#e8b04a","#f4f1ea",[55,45,55,40],[16,"vertragus"],1,"kostrich","Zählt bei jeder Begegnung die Anbahnungskosten. Hasst lange Verhandlungen.");
_sp("vertragus","Vertragus",["kos"],"biped","#e8b04a","#f4f1ea",[75,62,72,52],[34,"transaktor"],2,"kostrich","Kennt alle Transaktionskosten: Anbahnung, Vereinbarung, Abwicklung, Kontrolle und Anpassung.");
_sp("transaktor","Transaktor",["kos","ent"],"biped","#e8b04a","#f4f1ea",[98,84,90,70],null,3,"kostrich","Wählt die Koordinationsform nach der Spezifität: Markt, Hybrid oder Hierarchie.");
// Kapitel 1–2
_sp("defini","Defini",["inf"],"bird","#b8a0f0","#6a4fb3",[40,42,38,56],[12,"definator"],1,"defini","Sagt immer nur halbe Definitionen auf. Was fehlt, musst du selbst ergänzen.");
_sp("definator","Definator",["inf","str"],"bird","#b8a0f0","#6a4fb3",[63,64,58,80],null,2,"defini","Erkennt sofort, wenn in einer Definition die Kostenbetrachtung fehlt.");
_sp("kondra","Kondra",["str"],"serpent","#e0a8c8","#8a3a6a",[50,52,46,52],[22,"kondratieff"],1,"kondra","Bewegt sich in langen Wellen. Eine Windung dauert 40 bis 60 Jahre.");
_sp("kondratieff","Kondratieffo",["str","inf"],"serpent","#e0a8c8","#8a3a6a",[76,82,66,76],null,2,"kondra","Reitet auf der fünften Welle – der Informationstechnologie.");
_sp("ebenix","Ebenix",["sys"],"blob","#3d8fd6","#f4f1ea",[52,46,54,40],[24,"wollnikon"],1,"ebenix","Besteht aus drei übereinanderliegenden Schichten: Einsatz, Systeme, Infrastruktur.");
_sp("wollnikon","Wollnikon",["sys","inf"],"blob","#3d8fd6","#f4f1ea",[80,70,82,55],null,2,"ebenix","Schickt Anforderungen nach unten und bekommt Unterstützungsleistungen nach oben – und manchmal umgekehrt.");
_sp("infrasaur","Infrasaur",["sys"],"quad","#5a6a8a","#f2c230",[60,52,64,40],[30,"netzosaurus"],1,"infrasaur","Lebt auf der untersten Ebene. Betriebssysteme, Rechner und Netze sind sein Revier.");
_sp("netzosaurus","Netzosaurus",["sys","str"],"quad","#5a6a8a","#f2c230",[92,82,96,58],null,2,"infrasaur","Kümmert sich auch um Sicherheits- und Katastrophenmanagement. Restrisiken akzeptiert es.");
_sp("controlli","Controlli",["kos","sys"],"floater","#c8b070","#3d8fd6",[48,44,56,58],null,1,"controlli","Schwebt über allen drei Ebenen – IV-Controlling ist ebenenübergreifend.");
// Kapitel 3
_sp("paradoxi","Paradoxi",["inf"],"floater","#9a8fe0","#f4f1ea",[48,56,46,60],[28,"paradoxon"],1,"paradoxi","Wie viel es wert ist, weißt du erst, nachdem du es gefangen hast.",{time:"nacht"});
_sp("paradoxon","Paradoxon",["inf","wis"],"floater","#9a8fe0","#f4f1ea",[70,84,64,84],null,2,"paradoxi","Ex ante unbewertbar. Selbst Profis streiten über seinen Nutzen.",{time:"nacht"});
_sp("tiefling","Tiefling",["wis","dat"],"serpent","#2a8a7a","#a8e0d0",[52,54,48,58],null,1,"tiefling","Trägt die Gezeitentabelle auf dem Rücken: gleicher Informationsgehalt wie die Formel, aber größere Tiefe.");
_sp("watzel","Watzel",["kom"],"biped","#33c1d1","#f4f1ea",[54,50,52,58],[26,"axiomat"],1,"watzel","Kann nicht nicht kommunizieren. Selbst sein Schweigen sagt etwas.");
_sp("axiomat","Axiomat",["kom","wis"],"biped","#33c1d1","#f4f1ea",[84,80,86,62],null,2,"watzel","Kennt alle fünf Axiome und unterscheidet stets Inhalts- und Beziehungsaspekt.");
_sp("richmedi","Richmedi",["kom"],"bird","#7fd6e8","#1a6e8a",[46,52,40,72],null,1,"richmedi","Wählt für komplexe Aufgaben reichhaltige Medien – für Terminabsprachen reicht ihm eine Mail.");
_sp("cscwurm","Cscwurm",["kom","sys"],"serpent","#5ad0c0","#2a5a8a",[52,52,54,50],null,1,"cscwurm","Hilft Gruppen bei unstrukturierten, kreativen Aufgaben – selbst über Zeitzonen hinweg.");
// Kapitel 4
_sp("spezifix","Spezifix",["kos"],"quad","#c89a4a","#5a3a14",[56,52,60,50],[32,"hierarchon"],1,"spezifix","Je spezifischer seine Aufgabe, desto schwerer ist es zu kontrollieren.");
_sp("hierarchon","Hierarchon",["kos","str"],"quad","#c89a4a","#5a3a14",[90,80,96,60],null,2,"spezifix","Bei hoher Spezifität übernimmt es die Koordination – Opportunismus wird unterdrückt.");
_sp("ususel","Ususel",["kos"],"blob","#e8d08a","#8a5a12",[66,44,62,36],null,1,"ususel","Darf das Gut nur nutzen (usus). Umlackieren oder Erträge behalten darf es nicht.");
_sp("fructus","Fructus",["kos","inf"],"bird","#f2c230","#e07b1f",[50,58,48,62],null,1,"fructus","Behält die Erträge seiner Arbeit – usus fructus.");
_sp("agentil","Agentil",["sil"],"biped","#5a5a6a","#e04a3f",[48,56,44,58],[24,"opportuno"],1,"agentil","Weiß mehr als sein Prinzipal und nutzt es gern aus.",{time:"nacht"});
_sp("opportuno","Opportuno",["sil","kos"],"biped","#5a5a6a","#e04a3f",[72,86,66,80],null,2,"agentil","Rechnet mehr Stunden ab als geleistet. Nur Monitoring Costs halten es auf.",{time:"nacht"});
_sp("bondi","Bondi",["kos","kom"],"bird","#a8d0f0","#e8b04a",[46,50,48,64],null,1,"bondi","Schickt dem Prinzipal ständig Berichte – Bonding Costs auf Flügeln.");
// Kapitel 5
_sp("bedarfo","Bedarfo",["inf"],"blob","#f08a3c","#b8541b",[52,46,54,40],[26,"standion"],1,"bedarfo","Fragt immer: Welcher Inhalt? In welcher Form? Wann?");
_sp("standion","Standion",["inf","ent"],"blob","#f08a3c","#b8541b",[84,80,86,62],null,2,"bedarfo","Lebt in der Schnittmenge aus objektivem Bedarf, Nachfrage und Angebot.");
_sp("giesskanne","Gießkanno",["inf","kos"],"floater","#7ab35a","#3e7a34",[58,48,60,44],null,1,"giesskanne","Verteilt Informationen nach dem Total-Ansatz an alle – teuer und kaum individuell.");
_sp("beifang","Beifang",["dat"],"serpent","#8ab0c8","#3a5a7a",[50,52,50,54],null,1,"beifang","Entsteht als Nebenprodukt operativer Systeme. Wer ihn fängt, bekommt viel zu viele Berichte.");
_sp("satisfy","Satisfy",["ent"],"quad","#e07a5a","#f4f1ea",[48,58,40,70],null,1,"satisfy","Sucht nicht das Optimum, nur etwas, das gut genug ist. Sein Anspruchsniveau sinkt mit der Zeit.");
_sp("schutzi","Schutzi",["sys","str"],"biped","#5a7ad8","#f2c230",[56,52,60,50],[30,"viavix"],1,"schutzi","Wacht über Vertraulichkeit und Integrität.");
_sp("viavix","Viavix",["sys","str"],"biped","#5a7ad8","#f2c230",[86,84,90,74],null,2,"schutzi","Schützt alle vier Ziele: Vertraulichkeit, Integrität, Authentizität, Verfügbarkeit.");
// Kapitel 6
_sp("puzzlet","Puzzlet",["ent"],"blob","#e04a3f","#f4f1ea",[48,52,50,56],[28,"problemo"],1,"puzzlet","Alle sind sich einig, wie es gelöst wird. Ein echtes Puzzle.");
_sp("problemo","Problemo",["ent","wis"],"blob","#e04a3f","#f4f1ea",[74,82,70,78],null,2,"puzzlet","Über seine Lösung streiten alle – es ist ein Problem, kein Puzzle mehr.");
_sp("shapling","Shapling",["ent"],"bird","#d8483a","#f2c230",[50,56,48,62],[30,"koalitor"],1,"shapling","Teilt jede Beute fair nach seinem Beitrag zur Koalition auf.");
_sp("koalitor","Koalitor",["ent","str"],"bird","#d8483a","#f2c230",[82,92,74,90],null,2,"shapling","Bildet Allianzen und berechnet den Shapley-Wert jedes Mitglieds im Kopf.");
_sp("hollandaise","Hollandai",["ent","kos"],"quad","#f2a83a","#2a5ad8",[52,56,50,60],null,1,"hollandaise","Senkt den Preis Schritt für Schritt. Absprachen halten bei ihm nie.");
_sp("bunchbus","Bunchbus",["sys"],"quad","#f2c230","#3a3a48",[62,50,64,42],null,1,"bunchbus","Fährt nie allein. Ist es verspätet, holt der nächste Bus es ein – Bus Bunching.");
_sp("pidd","Piddel",["ent","dat"],"blob","#c87ae0","#f4f1ea",[50,48,52,58],null,1,"pidd","Modelliert einfach, denkt kompliziert und verliebt sich nie in Daten.");
// Kapitel 7
_sp("cubix","Cubix",["dat"],"blob","#5b6ee0","#f2c230",[50,56,48,62],[30,"molapor"],1,"cubix","Ein kleiner Datenwürfel. Dreht man ihn, sieht man den Umsatz nach Region, Produkt und Monat.");
_sp("molapor","Molapor",["dat","sys"],"blob","#5b6ee0","#f2c230",[76,86,70,92],null,2,"cubix","Speichert alles in multidimensionalen Arrays. Antwortet blitzschnell, füllt sich aber langsam.");
_sp("rolapin","Rolapin",["dat","sys"],"quad","#6a8ae0","#f4f1ea",[60,54,58,62],null,1,"rolapin","Baut seinen Würfel dynamisch aus Tabellen. Skaliert gut, ist aber etwas langsamer.");
_sp("synonymo","Synonymo",["dat"],"serpent","#8a9ae8","#3a3a7a",[52,52,52,52],null,1,"synonymo","Heißt in jeder Abteilung anders. Ein Albtraum für die Datenintegration.");
_sp("warehaus","Warehaus",["sys","dat"],"quad","#3a5aa8","#c8d0e8",[84,62,92,40],null,1,"warehaus","Hält historische und aggregierte Daten mit einheitlichen Metadaten. Die Einführung war teuer.");
_sp("eisbert","Eisbert",["sys","str"],"bird","#9fd0f5","#2a4a8a",[56,54,56,60],null,1,"eisbert","Zeigt dem Top-Management verdichtete Kennzahlen – ein Klick, und es bohrt tiefer.");
// Kapitel 8
_sp("governo","Governo",["str"],"floater","#ef7fb1","#f4f1ea",[54,48,56,52],[32,"compliant"],1,"governo","Sorgt dafür, dass die IT die Unternehmensstrategie unterstützt.");
_sp("compliant","Compliantus",["str"],"floater","#ef7fb1","#f4f1ea",[86,78,88,74],null,2,"governo","Schafft Unternehmenswert und minimiert IT-Risiken – Performance und Conformance.");
_sp("waffelix","Waffelix",["str","inf"],"quad","#b8457c","#f4f1ea",[54,60,54,58],null,1,"waffelix","Typ IV: Schon heute hängt sein Erfolg an der Informationsfunktion.");
_sp("leapfrog","Leapfrosch",["str"],"bird","#5fa83c","#f2c230",[46,52,44,70],null,1,"leapfrog","Überspringt einfach eine Produktgeneration.");
_sp("mystery","Mysteryo",["kom","inf"],"biped","#4a3a62","#f2c230",[50,54,50,58],null,1,"mystery","Ein Testkunde. Die Mitarbeiter merken nicht, dass sie geprüft werden.",{time:"nacht"});
_sp("biasor","Biasor",["sil","ent"],"serpent","#3a2a4a","#e04a3f",[56,58,52,56],null,1,"biasor","Aus einseitigen Trainingsdaten geboren. Diskriminiert, ohne es zu merken.",{time:"nacht"});
// Team Silo
_sp("silito","Silito",["sil"],"blob","#4a4a58","#e04a3f",[48,52,52,48],[24,"silonator"],1,"silito","Hortet Informationen nur für sich. Teilen findet es unnötig.");
_sp("silonator","Silonator",["sil","dat"],"blob","#4a4a58","#e04a3f",[74,82,76,68],null,2,"silito","Ein riesiger Datensilo. Niemand sonst kommt an seine Daten.");
_sp("proliferax","Proliferax",["sil","inf"],"floater","#6a5a7a","#f2c230",[50,58,46,62],null,1,"proliferax","Überschüttet Manager mit Berichten, bis niemand mehr etwas findet.");
// Legendär
_sp("vertrauli","Vertrauli",["sys","kom"],"quad","#3d8fd6","#f4f1ea",[95,90,100,85],null,3,"vertrauli","Einer der drei Schutzgeister. Wacht darüber, dass Dritte nichts mitlesen. Zieht von Route zu Route.",{legend:true});
_sp("integrion","Integrion",["sys","dat"],"quad","#5b6ee0","#f2c230",[85,100,80,100],null,3,"integrion","Einer der drei Schutzgeister. Sorgt dafür, dass Informationen unverändert ankommen.",{legend:true});
_sp("authentos","Authentos",["sys","str"],"quad","#e04a3f","#3a3a48",[100,85,90,95],null,3,"authentos","Einer der drei Schutzgeister. Prüft, ob jemand wirklich der ist, der er zu sein behauptet.",{legend:true});
_sp("asymmetron","Asymmetron",["sil","kos"],"serpent","#2a2236","#e04a3f",[105,110,90,95],null,3,"asymmetron","Das Monster von Team Silo. Nährt sich von Informationsvorsprüngen und versteckten Daten.",{legend:true});
_sp("allokatos","Allokatos",["inf","str"],"bird","#f4f1ea","#6a4fb3",[110,100,105,100],null,3,"allokatos","Erscheint nur denen, die die richtige Information zur richtigen Zeit am richtigen Ort haben – zu vertretbaren Kosten.",{legend:true});
_sp("wiederholem","Wiederholem",["dat","wis"],"biped","#8c96a3","#4f5763",[70,50,80,30],null,2,"wiederholem","Taucht genau dann auf, wenn etwas fällig ist. Klopft nach 3, 7, 14 und 30 Tagen wieder an.");
_sp("klausurion","Klausurion",["ent","str"],"serpent","#3b3f4a","#f2c230",[120,110,110,100],null,3,"klausurion","Das Monster des Champions. Fragt alles aus dem Fragenkatalog.",{hidden:true});
HG.STARTERS=["infolino","wissel","kostrich"];
Object.values(HG.SP).forEach(s=>{const a=HG.TM[s.t[0]],b=s.t[1]?HG.TM[s.t[1]]:HG.TM.dat;
 s.learn=[[1,"rempler"],[1,a[0]],[6,a[3]],[11,b[0]],[17,a[1]],[24,b[1]],[31,a[2]],[40,b[2]]];});
HG.LEGENDS=["vertrauli","integrion","authentos"];HG.REVIEW="wiederholem";HG.BLITZMON="defini";
HG.ITEMS={
 trank:{n:"Trank",d:"Heilt 30 KP.",p:60,heal:30},supertrank:{n:"Supertrank",d:"Heilt 80 KP.",p:180,heal:80},hypertrank:{n:"Hypertrank",d:"Heilt alle KP.",p:400,heal:999},
 beleber:{n:"Beleber",d:"Belebt ein besiegtes Monster mit halben KP.",p:500,revive:.5},
 gegengift:{n:"Transparenz-Tee",d:"Heilt Vergiftung durch Asymmetrie.",p:40,cure:"poison"},klartee:{n:"Klartee",d:"Heilt Verwirrung und Müdigkeit.",p:50,cure:"all"},
 lernball:{n:"Lernball",d:"Fängt wilde Monster. Pro Wackler eine Frage.",p:50,ball:0},superball:{n:"Superball",d:"Ein Wackler weniger.",p:150,ball:1},hyperball:{n:"Hyperball",d:"Zwei Wackler weniger.",p:300,ball:2},
 fluchtseil:{n:"Fluchtseil",d:"Bringt dich aus Höhlen und Gebäuden zum letzten Lernzentrum.",p:120,rope:1},
 sonderbonbon:{n:"Sonderbonbon",d:"Ein Monster steigt um 1 Level.",p:0,candy:1}};
HG.SHOPS=[[0,["trank","lernball","gegengift"]],[2,["superball","klartee","fluchtseil"]],[4,["supertrank","beleber"]],[6,["hyperball","hypertrank"]]];
HG.expFor=lv=>Math.floor(.8*lv*lv*lv);
HG.stats=(sp,lv)=>{const b=HG.SP[sp].b;return {hp:Math.floor(2*b[0]*lv/100)+lv+10,atk:Math.floor(2*b[1]*lv/100)+5,def:Math.floor(2*b[2]*lv/100)+5,spd:Math.floor(2*b[3]*lv/100)+5};};
HG.TXT={roamer:"Der Schutzgeist",roamers:"Schutzgeister"};

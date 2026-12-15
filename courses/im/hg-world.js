// ===== INFOmon (Informationsmanagement): Welt, Story, Trainer =====
// Kachel-Legende wie in courses/eml/hg-world.js (gebaut mit engine/hg-build.js)
// ---------- Arenen ----------
HG.GYM={
 1:{look:{hair:"#6a4fb3",hairStyle:1,top:"#f2c230",bottom:"#3f2c7a",glasses:true},team:"defini:8,infolino:9,definator:11",ta:["Lena","lass","defini:7"],tb:["Tom","youngster","kondra:7,defini:8"]},
 2:{look:{hair:"#1f5c99",hairStyle:2,top:"#3d8fd6",bottom:"#26304a"},team:"controlli:12,ebenix:13,wollnikon:15",ta:["Sven","nerd","ebenix:11"],tb:["Mia","lass","infrasaur:11,controlli:12"],need:"keller",away:"Ein Zettel: „Bin im Aktenkeller. Jemand hortet dort alle Akten! – Ebbo“"},
 3:{look:{hair:"#1a6e5e",hairStyle:1,top:"#2fae94",bottom:"#3a3a48"},team:"richmedi:16,tiefling:17,axiomat:19",ta:["Jan","youngster","watzel:15"],tb:["Ida","lass","cscwurm:15,richmedi:16"]},
 4:{look:{hair:"#8a5a12",glasses:true,top:"#e8b04a",bottom:"#2a2a30"},team:"ususel:20,fructus:21,hierarchon:23",ta:["Nox","scientist","spezifix:19"],tb:["Vera","lass","bondi:19,ususel:20"],need:"turm",away:"Ein Zettel: „Ich bin im Transparenzturm. Dort oben regt sich etwas. – Toni“"},
 5:{look:{hair:"#b8541b",hairStyle:1,top:"#f08a3c",bottom:"#26304a"},team:"beifang:25,giesskanne:26,standion:28",ta:["Ben","hiker","satisfy:24"],tb:["Lia","lass","bedarfo:24,schutzi:25"]},
 6:{look:{hair:"#8f231c",top:"#e04a3f",bottom:"#26304a",hat:"#8f231c"},team:"hollandaise:30,problemo:31,koalitor:33",ta:["Kurt","hiker","bunchbus:29"],tb:["Ole","youngster","pidd:29,shapling:30"],need:"auktion",away:"Die Arena ist zu. Aus dem Auktionshaus hört man verdächtiges Flüstern."},
 7:{look:{hair:"#2f3c99",hairStyle:2,top:"#5b6ee0",bottom:"#2a2a30"},team:"synonymo:35,warehaus:36,molapor:38",ta:["Eva","coder","rolapin:34"],tb:["Max","nerd","cubix:34,eisbert:35"],need:"silo",away:"Ein Zettel: „Team Silo hat das Datensilo besetzt. Ich muss dorthin! – Dana“"},
 8:{look:{hair:"#b8457c",hairStyle:4,top:"#ef7fb1",bottom:"#26304a"},team:"leapfrog:40,waffelix:41,compliant:43",ta:["Pia","lass","governo:39"],tb:["Leo","youngster","mystery:39,leapfrog:40"],need:"wald",away:"Ein Zettel: „Bin im Nordwald. Dr. Asymmetrius ist dort! – Govi“"}};
// Klausur-Liga (= Klausur-Simulation in fünf Runden)
HG.LIGA=[
 {name:"Ina Def",title:"Top Vier",look:{hair:"#6a4fb3",hairStyle:1,top:"#f4f1ea",bottom:"#6a4fb3",glasses:true},team:"definator:48,wollnikon:49,informatar:51",say:"Willkommen in der Klausur-Liga. Hier zählt jede Frage aus dem Fragenkatalog. Erklärungen gibt es erst am Ende."},
 {name:"Kurt Kosten",title:"Top Vier",look:{hair:"#8a5a12",hairStyle:2,top:"#e8b04a",bottom:"#2a2236"},team:"axiomat:49,hierarchon:50,transaktor:52",say:"Wissen, Kommunikation, Transaktionskosten. Wie hoch sind deine Agency-Kosten heute?"},
 {name:"Sina Spiel",title:"Top Vier",look:{hair:"#e04a3f",hairStyle:4,top:"#2a2a30",bottom:"#e04a3f"},team:"standion:50,koalitor:51,problemo:53",say:"Bedarfsanalyse und Spieltheorie. Ich löse jeden Spielbaum rückwärts – du auch?"},
 {name:"Wolf Würfel",title:"Top Vier",look:{hair:"#2f3c99",hairStyle:1,top:"#5b6ee0",bottom:"#1d1a26"},team:"molapor:51,viavix:52,compliant:54",say:"Data Warehouse, OLAP, Governance. Die Letzte der Top Vier – bereit für den Drill-down?"},
 {name:"Professorin Ina Formann",title:"Champion",look:{hair:"#1d1a26",hairStyle:1,top:"#6a4fb3",bottom:"#1d1a26",coat:true},team:"informatar:54,wissengon:54,transaktor:55,klausurion:58",say:"Überrascht? Auch Professorinnen trainieren. Ich frage alles aus dem Fragenkatalog – von der Definition bis zur IT-Governance."}];

// ---------- Wollnikheim ----------
(()=>{const W=26,H=20,G=_grid(W,H,".");
 _rect(G,0,0,W-1,1,"T");_rect(G,0,H-2,W-1,H-1,"T");_rect(G,0,0,0,H-1,"T");_rect(G,W-1,0,W-1,H-1,"T");
 _rect(G,0,9,W-1,10,"=");_rect(G,0,9,0,10,"T");_rect(G,12,0,13,8,"=");_rect(G,12,0,13,1,"T");
 _rect(G,3,13,8,16,"~");_rect(G,16,12,23,16,"f");_rect(G,16,14,23,14,"h");
 const B=[{x:3,y:4,w:5,h:4,kind:"home",dx:5,roof:"#d0584a"},{x:15,y:3,w:7,h:5,kind:"lab",dx:18,roof:"#6a4fb3"},{x:21,y:11,w:4,h:3,kind:"house",dx:22,roof:"#3d8fd6"}];
 B.forEach(b=>{_rect(G,b.x,b.y,b.x+b.w-1,b.y+b.h-1,"B");_put(G,b.dx,b.y+b.h-1,"D");for(let y=b.y+b.h;y<9;y++)_put(G,b.dx,y,"=");});
 _put(G,22,14,"=");_put(G,22,15,"=");_rect(G,22,15,22,16,"=");
 _put(G,10,8,"s");[[2,8],[11,11],[23,8]].forEach(([x,y])=>_put(G,x,y,"l"));
 const m=_map("wollnikheim",{G,name:"Wollnikheim",ch:1,music:"rpg",buildings:B,signs:{"10,8":COURSE.townSign}});
 m.edges.e={to:"route1"};m.edges.n={to:"gipfel"};
 m.gates.push({t:[[12,2],[13,2]],flag:"won",msg:"Ein Wachposten: „Der Allokationsgipfel ist nur für Champions der Klausur-Liga.“"});
 m.npcs.push({id:"kind",x:9,y:12,look:"kid",dir:"r",wander:1,say:"Professorin Formann sagt: Information ist eine Ressource. Und Ressourcen kosten Geld!"});
 m.trig.push({x:24,y:9,w:2,h:2,unless:"starter",steps:[["say","Mama ruft: „Halt! Ohne Monster gehst du nicht ins hohe Gras. Geh erst ins Labor zu Professorin Formann!“"],["pwalk","l"]]});
 const home=_room("wollnikheim-home","home",{name:"Zuhause"});home.exitTo={map:"wollnikheim",x:5,y:8};
 home.npcs.push({id:"mama",x:3,y:2,look:"mom",dir:"d",act:"mama",name:"Mama"});
 const lab=_room("wollnikheim-lab","lab",{name:"Labor von Professorin Ina Formann"});lab.exitTo={map:"wollnikheim",x:18,y:8};
 lab.npcs.push({id:"prof",x:6,y:2,look:"prof",dir:"d",act:"prof",name:COURSE.prof});
 lab.npcs.push({id:"assi",x:10,y:6,look:"scientist",dir:"l",say:"Ich bin die Assistentin. Alle Fragen hier stammen aus dem Fragenkatalog. Die offenen Fragen sind wie in der Klausur – mit Punkten in Klammern."});
 lab.npcs.push({id:"rico",x:9,y:3,look:"rival",dir:"l",name:"Rico",if:"rico_lab",unless:"starter"});
 lab.balls=[[5,3,"infolino"],[6,3,"wissel"],[7,3,"kostrich"]];
 const house=_room("wollnikheim-house2","house",{name:"Nachbarhaus"});house.exitTo={map:"wollnikheim",x:22,y:14};
 house.npcs.push({id:"opa",x:3,y:3,look:"elder",dir:"d",say:"Ich habe fünf Kondratieff-Wellen erlebt … na gut, zwei. Aber die Informationstechnologie ist die spannendste!"});
 B[2].to="wollnikheim-house2";B[0].to="wollnikheim-home";B[1].to="wollnikheim-lab";
})();
// Allokationsgipfel (nach der Liga)
(()=>{const G=_grid(16,14,".");_rect(G,0,0,15,0,"T");_rect(G,0,0,0,13,"T");_rect(G,15,0,15,13,"T");_rect(G,0,13,15,13,"T");_rect(G,7,13,8,13,"=");_rect(G,7,1,8,12,"=");
 for(let i=0;i<20;i++){const x=1+(i*7)%14,y=1+(i*5)%12;if(G[y][x]===".")G[y][x]=i%3?"R":"f";}
 const m=_map("gipfel",{G,name:"Allokationsgipfel",ch:CH.length-1,music:"zelda"});m.edges.s={to:"wollnikheim"};
 m.npcs.push({id:"allokatos",x:7,y:3,mon:"allokatos",dir:"d",act:"legend",lv:60,unless:"caught:allokatos"});})();

// ---------- Routen ----------
const T_=(...a)=>_tr(...a);
route("route1",{ch:1,name:"Route 1 · Definitionswiese",sign:"Route 1 · Definitionswiese – Kapitel 1: Grundlagen und Definition",west:"wollnikheim",east:"definitia",w:40,
 enc:[["defini",2,4,45],["kondra",2,4,35],["silito",3,4,20,"nacht"]],
 trainers:[T_("m1a","Schüler","Ole","youngster","defini:3"),T_("m1b","Studentin","Pia","lass","kondra:3,defini:4")],items:[["trank",2],["lernball",3]]});
route("route2",{ch:2,name:"Route 2 · Ebenensee",sign:"Route 2 · Ebenensee – Kapitel 2: Ebenenmodell nach Wollnik",west:"definitia",east:"ebenstadt",w:44,water:[[14,3,24,6],[26,12,34,15]],
 enc:[["ebenix",5,8,35],["infrasaur",5,7,25],["controlli",6,8,15],["defini",5,7,15],["silito",6,8,10,"nacht"]],
 trainers:[T_("m2a","Angler","Hugo","hiker","infrasaur:6,ebenix:6"),T_("m2b","Nerd","Lars","nerd","controlli:7"),T_("m2c","Studentin","Ines","lass","ebenix:7")],items:[["superball",1],["trank",2]]});
route("route3",{ch:3,name:"Route 3 · Wissenswald",sign:"Route 3 · Wissenswald – Kapitel 3: Information, Wissen und Kommunikation",west:"ebenstadt",east:"wissenshain",w:44,trees:70,patches:9,
 enc:[["watzel",9,12,30],["paradoxi",9,11,20,"nacht"],["tiefling",9,11,20],["richmedi",10,12,15],["cscwurm",10,12,15]],
 trainers:[T_("m3a","Wanderer","Udo","hiker","tiefling:10"),T_("m3b","Schülerin","Kim","lass","watzel:10,richmedi:11"),T_("m3c","Rüpel","Silo-Rüpel","grunt","silito:11,proliferax:11",{pre:"Team Silo! Wir halten Wissen schön implizit – dann braucht man uns!",post:"Grr … du hast alles dokumentiert?!"})],items:[["klartee",1],["lernball",3]]});
route("route4",{ch:4,name:"Route 4 · Kostenpass",sign:"Route 4 · Kostenpass – Kapitel 4: Transaktionskosten und Neue Institutionenökonomik",west:"wissenshain",east:"kostenhafen",w:44,ledges:[[6,12,13],[18,26,5],[30,36,13]],
 enc:[["spezifix",13,16,30],["ususel",13,15,25],["bondi",13,15,20],["agentil",14,16,15,"nacht"],["fructus",14,16,10]],
 trainers:[T_("m4a","Forscherin","Dora","scientist","spezifix:14"),T_("m4b","Schüler","Fritz","youngster","ususel:14,bondi:14"),T_("m4c","Nerd","Gerd","nerd","fructus:15")],items:[["supertrank",1],["superball",2]]});
cave("route5",{ch:5,name:"Route 5 · Bedarfsstollen",west:"kostenhafen",east:"bedarfsfeld",w:38,
 enc:[["bedarfo",17,20,30],["beifang",17,19,25],["giesskanne",17,19,20],["satisfy",18,20,15],["schutzi",18,21,10]],
 trainers:[T_("m5a","Wanderer","Bernd","hiker","beifang:18,bedarfo:18"),T_("m5b","Rüpel","Silo-Rüpel","grunt","proliferax:19,silito:19",{pre:"Wir schicken jedem Manager tausend Berichte. Dann findet keiner mehr das Wichtige!",post:"Was? Du machst eine Bedarfsanalyse?"}),T_("m5c","Forscherin","Otti","scientist","satisfy:19,schutzi:19")],items:[["fluchtseil",1],["supertrank",1],["hyperball",1]]});
route("route6",{ch:6,name:"Route 6 · Spieltheoriestrand",sign:"Route 6 · Spieltheoriestrand – Kapitel 6: Entscheidungen, Modelle und Spieltheorie",west:"bedarfsfeld",east:"spielberg",w:44,water:[[0,13,43,15]],deco:"z",
 enc:[["puzzlet",22,25,35],["shapling",22,24,25],["hollandaise",22,24,20],["bunchbus",23,26,10],["pidd",23,25,10]],
 trainers:[T_("m6a","Wanderer","Hannes","hiker","bunchbus:23"),T_("m6b","Schwimmerin","Marie","lass","puzzlet:23,shapling:24"),T_("m6c","Forscher","Klaus","scientist","pidd:24,hollandaise:24")],items:[["beleber",1],["trank",3]]});
route("route7",{ch:7,name:"Route 7 · Würfelpfad",sign:"Route 7 · Würfelpfad – Kapitel 7: Datenbanken, Data Warehouse und Informationssysteme",west:"spielberg",east:"datenburg",w:46,ledges:[[5,11,6],[14,22,12],[26,33,5],[36,42,12]],
 enc:[["cubix",27,30,25],["rolapin",27,29,20],["synonymo",27,29,20],["warehaus",27,29,15],["eisbert",28,30,10],["silonator",28,30,10,"nacht"]],
 trainers:[T_("m7a","Bergsteigerin","Gina","hiker","warehaus:28"),T_("m7b","Nerd","Paul","nerd","synonymo:28,cubix:29"),T_("m7c","Analystin","Sara","coder","rolapin:29,eisbert:29")],items:[["hyperball",1],["supertrank",2]]});
route("route8",{ch:8,name:"Route 8 · Governance-Allee",sign:"Route 8 · Governance-Allee – Kapitel 8: Strategie, IT-Governance, Organisation",west:"datenburg",east:"governia",w:42,tree:"h",trees:34,
 enc:[["governo",32,35,35],["leapfrog",32,34,25],["waffelix",33,35,20],["mystery",33,35,10,"nacht"],["biasor",33,35,10,"nacht"]],
 trainers:[T_("m8a","Schülerin","Nele","lass","governo:33"),T_("m8b","Schüler","Jonas","youngster","leapfrog:33,waffelix:34"),T_("m8c","Forscherin","Uta","scientist","mystery:35")],items:[["superball",3],["sonderbonbon",1]]});
cave("route9",{ch:8,name:"Siegesstraße",west:"governia",east:"plateau",w:42,mix:1,
 enc:[["definator",42,45,15],["wollnikon",42,44,15],["axiomat",42,44,15],["hierarchon",42,44,15],["koalitor",42,44,15],["molapor",42,45,10],["opportuno",42,44,15,"nacht"]],
 trainers:[T_("m9a","Ass-Trainer","Igor","hiker","hierarchon:44,netzosaurus:45"),T_("m9b","Ass-Trainerin","Selma","scientist","compliant:45,standion:45"),T_("m9c","Ass-Analyst","Hagen","coder","molapor:45,viavix:44")],items:[["hypertrank",2],["beleber",2],["sonderbonbon",1]]});

// ---------- Städte ----------
town("definitia",{name:"Definitia",ch:1,park:"garden",west:"route1",east:"route2",roof:"#8a6ad8",arenaRoof:"#f2c230",
 tips:["Merke PBVDA: Planung, Beschaffung, Verarbeitung, Distribution, Allokation – wirtschaftlich, als Ressource, für Entscheidungen.","Lernbälle sind das Wichtigste! Jeder Wackler ist eine Frage – wer den Stoff kann, fängt alles.","„Richtige Information, richtige Zeit, richtiger Ort“ klingt gut – aber wo bleiben die Kosten?"],
 houses:[["elder","Wirtschaftsinformatik baut Informationssysteme. Informationsmanagement verbindet IT mit Entscheidungen. Darum ist es so nah am Operations Research.",["lernball",5]],["kid","Meine Lehrerin sagt, IT ist ein ermöglichendes Instrumentarium. Ich glaube, sie meint mein Tablet."]]});
town("ebenstadt",{name:"Ebenstadt",ch:2,park:"pond",west:"route2",east:"route3",roof:"#3d8fd6",arenaRoof:"#1f5c99",
 tips:["Wollnik: Informationseinsatz oben, IuK-Systeme in der Mitte, Infrastruktur unten.","Nach unten fließen Anforderungen, nach oben Unterstützungsleistungen – und manchmal auch umgekehrt!","IV-Controlling gehört auf alle drei Ebenen – es ist ebenenübergreifend."],
 houses:[["mom","Mein Mann sagt, Wissensmanagement gehört nach oben. Ich sage, ein bisschen auch in die Mitte. Laut Katalog haben wir beide recht!"],["hiker","Im Aktenkeller im Süden war gestern Licht. Und Leute mit grauen Kapuzen …"]]});
town("wissenshain",{name:"Wissenshain",ch:3,park:"grove",west:"route3",east:"route4",roof:"#2fae94",arenaRoof:"#1a6e5e",
 tips:["Explizites Wissen steht im Handbuch. Implizites Wissen steckt nur im Kopf.","Man kann nicht nicht kommunizieren – sagt Watzlawick.","Mitarbeiterjahresgespräch? Face-to-Face! Terminabstimmung? Eine Mail reicht."],
 houses:[["elder","Den Wert einer Information kennst du erst, wenn du sie hast. Das ist das Informationsparadoxon."],["kid","Ich habe meinem Opa gesagt, ich habe nur wenige Mitschüler. Er fand das toll. Mein Lehrer nicht."]]});
town("kostenhafen",{name:"Kostenhafen",ch:4,park:"fence",mirror:false,shuffle:false,west:"route4",east:"route5",roof:"#e8b04a",arenaRoof:"#8a5a12",
 tips:["Transaktionskosten: Anbahnung, Vereinbarung, Abwicklung, Kontrolle, Anpassung.","Hohe Spezifität? Dann lieber hierarchisch koordinieren.","Im Norden steht der Transparenzturm. Man sagt, dort schlafen drei Schutzgeister."],
 houses:[["scientist","Usus, Abusus, Usus fructus: nutzen, verändern, Erträge behalten. Mit meinem Mietwagen darf ich nur das Erste."],["kid","Mein Papa ist Prinzipal. Sein Geschäftsführer ist Agent. Klingt wie ein Spionagefilm!"]]});
town("bedarfsfeld",{name:"Bedarfsfeld",ch:5,park:"rocks",west:"route5",east:"route6",roof:"#f08a3c",arenaRoof:"#b8541b",
 tips:["Informationsstand = objektiver Bedarf ∩ Nachfrage ∩ Angebot.","Total-Ansatz = Gießkanne. Null-Ansatz = keine Standardberichte. Nebenprodukt = Beifang.","Vertraulichkeit, Integrität, Authentizität, Verfügbarkeit – die vier Schutzziele."],
 houses:[["elder","Ich suche seit Monaten eine Wohnung. Mittlerweile reicht mir auch eine ohne Balkon. Satisficing nennt man das wohl.",["supertrank",2]],["lass","Mein Chef bekommt jeden Tag 40 Berichte. Er liest keinen. Informationsproliferation!"]]});
town("spielberg",{name:"Spielberg",ch:6,park:"beach",ground:"z",mirror:false,shuffle:false,west:"route6",east:"route7",roof:"#e04a3f",arenaRoof:"#8f231c",
 tips:["Spielbäume löst man rückwärts – das Rekursionsprinzip.","Bei der holländischen Auktion halten Absprachen nicht. Wer zuerst zugreift, gewinnt.","Im Osten ist das Auktionshaus. Seit Tagen gehen dort alle Preise seltsam aus …"],
 houses:[["hiker","Wenn der Bus zu spät ist, holt ihn der nächste ein. Dann kommen zwei auf einmal. Bus Bunching!"],["mom","Mein Sohn hat Sudoku gelöst und behauptet, das sei ein Puzzle, kein Problem. Er hat recht."]]});
town("datenburg",{name:"Datenburg",ch:7,park:"stone",mirror:false,shuffle:false,west:"route7",east:"route8",roof:"#5b6ee0",arenaRoof:"#2f3c99",
 tips:["Transaktionssysteme antworten in Millisekunden, Analysesysteme in Sekunden bis Minuten.","MOLAP: schnell bei Abfragen, langsam beim Füllen. ROLAP: skalierbar, aber langsamer.","Synonym: gleiches Ding, anderer Name. Homonym: gleicher Name, anderes Ding."],
 houses:[["scientist","Unser Data Warehouse hat einheitliche Metadaten. Die Einführung war allerdings sündhaft teuer.",["hyperball",1]],["kid","Im Datensilo im Norden laufen Leute mit grauen Kapuzen herum!"]]});
town("governia",{name:"Governia",ch:8,park:"grove",mirror:false,shuffle:false,west:"route8",east:"route9",roof:"#ef7fb1",arenaRoof:"#b8457c",
 low:[["arena",3,12,7,5,6],["turm",15,12,5,5,17],["house",20,13,4,4,21]],
 tips:["IT-Governance: Unternehmenswert schaffen und IT-Risiken minimieren.","Typ IV Waffe: heute und morgen hängt alles an der Informationsfunktion.","Der Prüfungsturm hier stellt dir genau die Fragen, die gerade fällig sind. Perfekt zum Wiederholen!"],
 houses:[["elder","Ein Unternehmen schickte Testkunden in den Bus. Niemand merkte es. Mystery Shopping!"]]});
// Klausurplateau
(()=>{const W=20,H=16,G=_grid(W,H,".");_rect(G,0,0,W-1,0,"T");_rect(G,0,H-1,W-1,H-1,"T");_rect(G,W-1,0,W-1,H-1,"T");_rect(G,0,0,0,H-1,"T");_rect(G,0,9,0,10,"=");
 _rect(G,0,9,12,10,"=");_rect(G,10,3,10,8,"=");
 const B=[{x:7,y:1,w:7,h:5,kind:"liga",dx:10,roof:"#3b3f4a",sym:"★",emb:"#f2c230"},{x:2,y:3,w:5,h:5,kind:"center",dx:4,roof:"#d0504a"}];
 B.forEach(b=>{_rect(G,b.x,b.y,b.x+b.w-1,b.y+b.h-1,"B");_put(G,b.dx,b.y+b.h-1,"D");for(let y=b.y+b.h;y<9;y++)_put(G,b.dx,y,"=");});
 _rect(G,13,11,18,14,"f");
 const m=_map("plateau",{G,name:"Klausurplateau",ch:CH.length-1,music:"rpg",buildings:B});m.edges.w={to:"route9"};
 B[0].to="plateau-liga";B[1].to="plateau-center";
 const c=_room("plateau-center","center",{name:"Klausurplateau · Lernzentrum",ch:CH.length-1});c.exitTo={map:"plateau",x:4,y:8};_furnish(c,"center",{ch:CH.length-1,tips:["Letzte Chance zum Heilen und Wiederholen vor der Liga!"]},0);
 const l=_room("plateau-liga","liga",{name:"Klausur-Liga",ch:CH.length-1});l.exitTo={map:"plateau",x:10,y:6};
 l.npcs.push({id:"liga",x:6,y:2,look:{hair:"#1d1a26",top:"#3b3f4a",bottom:"#1d1a26",hat:"#f2c230"},dir:"d",act:"liga",name:"Liga-Wache"});})();

// ---------- Besondere Orte ----------
// Aktenkeller (Ebenstadt)
(()=>{const G=_grid(16,12,"X");_rect(G,1,2,14,10,":");_rect(G,5,4,10,6,"~");_rect(G,7,10,8,11,":");
 const m=_map("keller",{G,name:"Aktenkeller",env:"cave",bg:"cave",ch:2,music:"zelda"});m.exitTo={map:"ebenstadt",x:23,y:15};m.exitAt=[[7,11],[8,11]];
 m.npcs.push({id:"g1",x:3,y:8,dir:"r",sight:4,tr:_tr("mkeller1","Rüpel","Silo-Rüpel","grunt","silito:9,proliferax:9",{ch:2,pre:"Wir sperren alle Akten hier unten ein! Wer etwas wissen will, muss uns fragen.",post:"Mist, du kennst den Weg ins Archiv …"})});
 m.npcs.push({id:"g2",x:12,y:7,dir:"l",sight:4,tr:_tr("mkeller2","Rüpel","Silo-Rüpelin","grunt","proliferax:10,silito:10",{ch:2,pre:"Informationsasymmetrie ist unser Geschäftsmodell!",post:"Pff. Dann eben nicht."})});
 m.npcs.push({id:"g3",x:7,y:3,dir:"d",sight:3,tr:_tr("mkeller3","Rüpel-Chef","Hort","grunt","silito:11,proliferax:11,agentil:12",{ch:2,pre:"Ich bin Hort von Team Silo! Unser Boss Dr. Asymmetrius will, dass jede Abteilung ihre Daten für sich behält!",post:"Na schön, wir ziehen ab. Aber Team Silo kommt wieder!",win:[["flag","keller"],["say","Hort flieht aus dem Keller. Ebbo Ebener kommt herein: „Danke! Die Akten sind wieder für alle Ebenen zugänglich. Komm in meine Arena, wenn du so weit bist!“"],["hide","g1"],["hide","g2"],["hide","g3"]]})});
 m.npcs.push({id:"ebbo",x:9,y:10,look:HG.GYM[2].look,dir:"u",name:"Ebbo Ebener",unless:"keller",say:"Team Silo hortet hier unten alle Akten! Ich halte die Stellung. Kannst du sie vertreiben?"});})();
// Transparenzturm (Kostenhafen)
(()=>{const G=_grid(14,14,"w");_rect(G,0,0,13,1,"x");_rect(G,0,0,0,13,"K");_rect(G,13,0,13,13,"K");_rect(G,4,5,9,8,"k");_put(G,6,13,"m");_put(G,12,2,"S");
 const m=_map("turm1",{G,name:"Transparenzturm",env:"in",bg:"indoor",ch:4,music:"zelda"});m.exitTo={map:"kostenhafen",x:12,y:4};
 m.npcs.push({id:"rico",x:6,y:9,look:"rival",dir:"d",name:"Rico",unless:"rico2",act:"rival",rival:2});
 m.npcs.push({id:"m1",x:3,y:3,look:"scientist",dir:"r",sight:4,tr:_tr("mturm1a","Archivarin","Theda","scientist","bondi:18,ususel:18",{ch:4,pre:"In diesem Turm gibt es keine Informationsasymmetrie. Hier weiß jeder alles!"})});
 m.warps["12,2"]={to:"turm2",x:11,y:2,dir:"l"};
 const G2=_grid(14,12,"w");_rect(G2,0,0,13,1,"x");_rect(G2,0,0,0,11,"K");_rect(G2,13,0,13,11,"K");_put(G2,12,2,"S");_rect(G2,4,4,9,7,"k");
 const t2=_map("turm2",{G:G2,name:"Transparenzturm · Spitze",env:"in",bg:"indoor",ch:4,music:"zelda"});t2.warps["12,2"]={to:"turm1",x:11,y:2,dir:"l"};
 t2.npcs.push({id:"toni",x:6,y:3,look:HG.GYM[4].look,dir:"d",name:"Toni Transakt",act:"script",unless:"turm",steps:[["say",["Toni Transakt: „Du bist gekommen! Spürst du das? Hier oben haben die drei Schutzgeister geschlafen.“","„Vertrauli, Integrion und Authentos. Sie wachen über Vertraulichkeit, Integrität und Authentizität.“"]],["legends"],["say",["Drei Schatten springen auf und verschwinden in alle Richtungen!","Toni Transakt: „Sie sind erwacht und ziehen jetzt durch die Routen. Wer sie fangen will, braucht viel Wissen – und Geduld.“","„Komm in meine Arena. Ich warte dort auf dich.“"]],["flag","turm"],["flag","roam"],["hide","toni"]]});})();
// Auktionshaus (Spielberg) – Team Silo, Boss 1
(()=>{const G=_grid(16,14,"w");_rect(G,0,0,15,1,"x");_rect(G,0,0,0,13,"K");_rect(G,15,0,15,13,"K");_put(G,7,13,"m");_put(G,14,2,"S");_rect(G,3,4,12,4,"t");_rect(G,3,9,12,9,"t");_put(G,7,4,"w");_put(G,8,9,"w");
 const m=_map("auktion1",{G,name:"Auktionshaus",env:"in",bg:"indoor",ch:6,music:"zelda"});m.exitTo={map:"spielberg",x:22,y:8};m.warps["14,2"]={to:"auktion2",x:13,y:2,dir:"l"};
 m.npcs.push({id:"g1",x:2,y:11,dir:"r",sight:6,unless:"auktion",tr:_tr("mauk1a","Rüpel","Silo-Rüpel","grunt","agentil:30,silonator:30",{ch:6,pre:"Wir haben abgesprochen, nicht über 100 zu bieten. Bei der englischen Auktion klappt das prima!",post:"Und bei der holländischen hat uns einer verraten …"})});
 m.npcs.push({id:"g2",x:13,y:7,dir:"l",sight:6,unless:"auktion",tr:_tr("mauk1b","Rüpel","Silo-Rüpelin","grunt","opportuno:31",{ch:6,pre:"Ich bin hier Agentin. Mein Prinzipal weiß nicht, was ich tue – herrlich!"})});
 m.npcs.push({id:"g3",x:4,y:6,dir:"d",sight:3,unless:"auktion",tr:_tr("mauk1c","Rüpel","Silo-Rüpel","grunt","proliferax:30,silito:31",{ch:6})});
 const G2=_grid(14,12,"w");_rect(G2,0,0,13,1,"x");_rect(G2,0,0,0,11,"K");_rect(G2,13,0,13,11,"K");_put(G2,13,2,"S");_rect(G2,3,5,10,5,"c");_put(G2,6,5,"w");
 const t=_map("auktion2",{G:G2,name:"Auktionshaus · Hinterzimmer",env:"in",bg:"indoor",ch:6,music:"zelda"});t.warps["13,2"]={to:"auktion1",x:13,y:2,dir:"l"};
 t.npcs.push({id:"adm",x:6,y:7,dir:"d",sight:4,unless:"auktion",look:{hair:"#ef7fb1",hairStyle:1,top:"#3a3a48",bottom:"#3a3a48",logo:"#9aa0ac"},tr:_tr("mauk2a","Vorstand","Sticky Sina","grunt","opportuno:32,silonator:32",{ch:6,pre:"Ich bin Sticky Sina. Meine Informationen kleben – niemand bekommt sie von mir los!",post:"Du hast mich mit IT einfach umgangen? Marktliche Koordination … gemein."})});
 t.npcs.push({id:"boss",x:6,y:3,dir:"d",look:"boss",name:"Dr. Asymmetrius",unless:"auktion",tr:_tr("asym1","Boss","Dr. Asymmetrius","boss","opportuno:33,silonator:33,proliferax:32",{ch:6,pre:"Ah, der Störenfried. Ich bin Dr. Asymmetrius. Wer mehr weiß, gewinnt jede Auktion – und ich weiß immer mehr!",post:"Hmpf. Du hast die Asymmetrie aufgehoben … Wir sehen uns wieder!",win:[["flag","auktion"],["say","Dr. Asymmetrius und Team Silo ziehen ab. Spiro Theo stürmt herein: „Die Auktionen sind wieder fair! Danke! Meine Arena ist offen.“"],["hide","boss"],["hide","adm"]]})});})();
// Datensilo (Datenburg) – Boss 2
(()=>{const G=_grid(16,14,"w");_rect(G,0,0,15,1,"x");_rect(G,0,0,0,13,"P");_rect(G,15,0,15,13,"P");_put(G,7,13,"m");_put(G,14,2,"S");_rect(G,2,5,6,5,"P");_rect(G,9,9,13,9,"P");
 const m=_map("silo1",{G,name:"Datensilo",env:"in",bg:"indoor",ch:7,music:"zelda"});m.exitTo={map:"datenburg",x:22,y:8};m.warps["14,2"]={to:"silo2",x:13,y:2,dir:"l"};
 m.npcs.push({id:"g1",x:2,y:8,dir:"r",sight:6,unless:"silo",tr:_tr("msilo1a","Rüpel","Silo-Rüpel","grunt","silonator:34,synonymo:34",{ch:7,pre:"Jede Abteilung nennt den Kunden anders. Synonyme überall – viel Spaß bei der Datenintegration!"})});
 m.npcs.push({id:"g2",x:13,y:4,dir:"l",sight:6,unless:"silo",tr:_tr("msilo1b","Rüpel","Silo-Rüpelin","grunt","proliferax:34,opportuno:35",{ch:7,pre:"Ein zentrales Data Warehouse? Wozu? Wir haben doch 40 Excel-Listen!",post:"Ups. Lauter Konsolidierungsprobleme."})});
 const G2=_grid(14,12,"w");_rect(G2,0,0,13,1,"x");_rect(G2,0,0,0,11,"P");_rect(G2,13,0,13,11,"P");_put(G2,13,2,"S");_rect(G2,4,6,9,6,"P");
 const t=_map("silo2",{G:G2,name:"Datensilo · Kommandozentrale",env:"in",bg:"indoor",ch:7,music:"zelda"});t.warps["13,2"]={to:"silo1",x:13,y:2,dir:"l"};
 t.npcs.push({id:"adm",x:3,y:8,dir:"r",sight:5,unless:"silo",look:{hair:"#5b6ee0",hairStyle:2,top:"#3a3a48",bottom:"#3a3a48",logo:"#9aa0ac"},tr:_tr("msilo2a","Vorstand","Opportuna","grunt","opportuno:36,silonator:36",{ch:7,pre:"Ich bin Opportuna. Ich rechne mehr Stunden ab, als ich arbeite – und niemand merkt es!",post:"Ein Zeiterfassungssystem?! Monitoring Costs – wie unfair!"})});
 t.npcs.push({id:"boss",x:6,y:3,dir:"d",look:"boss",name:"Dr. Asymmetrius",unless:"silo",tr:_tr("asym2","Boss","Dr. Asymmetrius","boss","silonator:37,opportuno:36,biasor:37",{ch:7,pre:"Schon wieder du! In diesem Silo verstecke ich die Daten aller Abteilungen. Ohne Datenintegration seid ihr verloren!",post:"Unglaublich … Dann bleibt nur noch der Nordwald. Dort erwecke ich Asymmetron!",win:[["flag","silo"],["say","Dr. Asymmetrius flieht. Dana Würfel, die Arenaleiterin, kommt herein: „Das Silo ist offen! Jetzt integrieren wir alle Daten. Meine Arena ist wieder offen.“"],["hide","boss"],["hide","adm"]]})});})();
// Nordwald-Lichtung (von Governia aus)
(()=>{const G=_grid(16,14,".");_rect(G,0,0,15,1,"T");_rect(G,0,0,0,13,"T");_rect(G,15,0,15,13,"T");_rect(G,0,12,15,13,"T");_rect(G,7,12,8,13,"=");_rect(G,7,4,8,11,"=");
 for(let i=0;i<16;i++){const x=1+(i*5)%14,y=2+(i*3)%9;if(G[y][x]===".")G[y][x]=i%4?"T":"f";}_rect(G,6,3,9,5,".");
 const m=_map("lichtung",{G,name:"Nordwald · Lichtung",ch:8,music:"zelda"});
 m.npcs.push({id:"boss",x:7,y:4,dir:"d",look:"boss",name:"Dr. Asymmetrius",unless:"wald",tr:_tr("asym3","Boss","Dr. Asymmetrius","boss","opportuno:40,silonator:40,biasor:41,asymmetron:43",{ch:8,pre:"Zu spät! Asymmetron ist erwacht – genährt von jedem Informationsvorsprung dieser Welt!",post:"Nein … Ohne Informationsasymmetrie hat Asymmetron keine Kraft. Vielleicht hätte ich auf IT-Governance setzen sollen … Ich gebe auf.",win:[["flag","wald"],["say",["Dr. Asymmetrius: „Team Silo löst sich auf. Ich werde … Wissensmanager. Ehrlich. Und alles dokumentieren.“","Er verschwindet zwischen den Bäumen. Zurück bleibt Asymmetron – verwirrt und frei."]],["hide","boss"],["show","asymmetron"]]})});
 m.npcs.push({id:"asymmetron",x:7,y:3,mon:"asymmetron",dir:"d",act:"legend",lv:43,if:"wald",unless:"caught:asymmetron"});})();
// Prüfungsturm (Governia)
(()=>{const r=_room("governia-turm","turm",{name:"Prüfungsturm",ch:8});r.exitTo={map:"governia",x:17,y:17};
 r.npcs.push({id:"pt",x:5,y:2,look:{hair:"#3a3a48",top:"#ef7fb1",bottom:"#3a3a48",hat:"#3a3a48"},dir:"d",act:"pruefturm",name:"Turmwächterin"});
 r.npcs.push({id:"pt2",x:9,y:5,look:"scientist",dir:"l",say:"Im Prüfungsturm kämpfst du Runde um Runde. Gefragt wird, was bei dir gerade fällig ist oder noch wackelt."});})();
addExtra("kostenhafen",{x:21,y:1,w:4,h:7,kind:"tower",dx:22,roof:"#8a5a12",to:"turm1",label:"Transparenzturm"});
addExtra("spielberg",{x:20,y:3,w:5,h:5,kind:"markt",dx:22,roof:"#8f231c",to:"auktion1",label:"Auktionshaus"});
addExtra("datenburg",{x:20,y:3,w:5,h:5,kind:"kraftwerk",dx:22,roof:"#2f3c99",to:"silo1",label:"Datensilo"});
// Kellerzugang in Ebenstadt
(()=>{const m=HG.MAPS.ebenstadt,G=m.rows.map(r=>r.split(""));const wx=m.buildings.some(b=>b.x>20&&b.y>10)?2:27;_put(G,wx,12,"Y");_put(G,wx,11,"s");_put(G,wx,13,".");m.rows=G.map(r=>r.join(""));m.warps[wx+",12"]={to:"keller",x:7,y:10,dir:"u"};m.signs[wx+",11"]="Der Aktenkeller.";HG.MAPS.keller.exitTo={map:"ebenstadt",x:wx,y:13};})();
// Governia: Weg nach Norden zur Lichtung
(()=>{const m=HG.MAPS.governia,G=m.rows.map(r=>r.split(""));_rect(G,13,0,13,8,"=");m.rows=G.map(r=>r.join(""));m.edges.n={to:"lichtung"};HG.MAPS.lichtung.edges.s={to:"governia"};})();

// ---------- Rivale ----------
HG.RIVAL={1:{lv:6,map:"route1"},2:{lv:20},3:{lv:33},4:{lv:46}};
HG.rivalTeam=(n,starter)=>{const opp={infolino:"wissel",wissel:"kostrich",kostrich:"infolino"}[starter]||"wissel";
 const evo={infolino:["infolino","infonix","informatar"],wissel:["wissel","wissbert","wissengon"],kostrich:["kostrich","vertragus","transaktor"]}[opp];
 const L=HG.RIVAL[n].lv;return n===1?[[evo[0],L]]:n===2?[["defini",L-2],["ebenix",L-1],[evo[1],L]]:n===3?[["definator",L-2],["wollnikon",L-1],["axiomat",L-1],[evo[1],L+1]]:[["definator",L-2],["hierarchon",L-1],["koalitor",L-1],["molapor",L-1],[evo[2],L+1]];};
HG.RIVALTXT={pre:{1:["Rico: „Na, auch schon da? Mal sehen, wer von uns zuerst die Definition auswendig kann!“"],2:["Rico: „Du schon wieder. Hast du gehört? Hier oben sollen drei Schutzgeister schlafen. Ich fang sie alle!“"],3:["Rico: „Ich habe gehört, du hast Team Silo aus dem Auktionshaus vertrieben. Nicht schlecht. Aber gegen mich hilft keine Spieltheorie!“"],4:["Rico: „Hier endet die Siegesstraße. Ich habe die ganze Nacht den Fragenkatalog wiederholt. Diesmal gewinne ich!“"]},
 post:{1:"Was? Verloren? … Ich lerne mehr! Wir sehen uns!",2:"Grr. Na gut, die Schutzgeister überlasse ich dir. Vorerst.",3:"Du … wirst echt gut. Aber ich auch!",4:"… Du hast gewonnen. Fair. Geh und schlag die Liga. Ich wiederhole derweil."}};
HG.MAPS.route1.npcs.push({id:"rico",x:36,y:9,look:"rival",dir:"l",name:"Rico",unless:"rico1",act:"rival",rival:1});
HG.MAPS.route1.trig.push({x:33,y:9,w:2,h:2,unless:"rico1",steps:[["rival",1]]});
HG.MAPS.spielberg.npcs.push({id:"rico",x:4,y:9,look:"rival",dir:"l",name:"Rico",unless:"rico3",act:"rival",rival:3});
HG.MAPS.spielberg.trig.push({x:2,y:9,w:2,h:2,unless:"rico3",steps:[["rival",3]]});
HG.MAPS.route9.npcs.push({id:"rico",x:37,y:9,look:"rival",dir:"l",name:"Rico",unless:"rico4",act:"rival",rival:4});
HG.MAPS.route9.trig.push({x:34,y:9,w:2,h:2,unless:"rico4",steps:[["rival",4]]});
townGuards(["definitia","ebenstadt","wissenshain","kostenhafen","bedarfsfeld","spielberg","datenburg","governia"]);
HG.MIGRATE=b=>[].concat(b>=2?["keller"]:[],b>=4?["turm","roam"]:[],b>=6?["auktion"]:[],b>=7?["silo"]:[],b>=8?["wald"]:[]);
HG.START={map:"wollnikheim-home",x:5,y:5,dir:"d",out:{map:"wollnikheim",x:5,y:8}};
HG.TOWNS=["wollnikheim","definitia","ebenstadt","wissenshain","kostenhafen","bedarfsfeld","spielberg","datenburg","governia","plateau"];
HG.TXT.champEnd="„Übrigens: Nördlich von Wollnikheim ist jetzt der <b>Allokationsgipfel</b> offen. Und der Prüfungsturm in Governia hält dich frisch – bis zur echten Klausur.“";

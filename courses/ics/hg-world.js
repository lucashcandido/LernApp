// ===== CSmon (ICS): world, story, trainers =====
// Tiles: see courses/eml/hg-world.js (same legend, built with engine/hg-build.js)
// ---------- Gyms ----------
HG.GYM={
 1:{look:{hair:"#a8a29a",hairStyle:1,top:"#f2c230",bottom:"#5a4a32",glasses:true},team:"pixi:8,datling:9,infodor:11",ta:["Lena","lass","pixi:7"],tb:["Tom","youngster","datling:7,pixi:8"]},
 2:{look:{hair:"#8a5a12",hairStyle:2,top:"#e8b04a",bottom:"#26304a"},team:"asciat:12,octling:13,hexapod:15",ta:["Sven","nerd","octling:11"],tb:["Mia","lass","asciat:11,parix:12"],need:"keller",away:"Ein Zettel: „Bin im Speicherschacht. Jemand stiehlt dort Bits! – Hexa“"},
 3:{look:{hair:"#b8541b",hairStyle:1,top:"#f08a3c",bottom:"#3a3a48"},team:"queuey:16,stackling:17,binarbor:19",ta:["Jan","youngster","jumpix:15"],tb:["Ida","lass","linkat:15,queuey:16"]},
 4:{look:{hair:"#2f3c99",glasses:true,top:"#5b6ee0",bottom:"#2a2a30"},team:"implix:20,nandit:21,xorbit:23",ta:["Nox","scientist","xorb:19"],tb:["Vera","lass","tautolo:19,implix:20"],need:"turm",away:"Ein Zettel: „Ich bin im Logikturm. Dort oben passiert etwas Seltsames. – George“"},
 5:{look:{hair:"#8f231c",hairStyle:1,top:"#e04a3f",bottom:"#26304a"},team:"registar:25,ramster:26,cacheon:28",ta:["Ben","hiker","busby:24"],tb:["Lia","lass","flopsel:24,cachet:25"]},
 6:{look:{hair:"#16808c",top:"#33c1d1",bottom:"#26304a",hat:"#16808c"},team:"dnsling:30,wifly:31,routeron:33",ta:["Kurt","hiker","switchel:29"],tb:["Ole","youngster","pinglet:29,packeton:30"],need:"serverfarm",away:"Die Arena ist abgeschlossen. Aus der Serverfarm hört man lautes Rauschen."},
 7:{look:{hair:"#1a6e5e",hairStyle:2,top:"#2fae94",bottom:"#2a2a30"},team:"driverat:35,biosaurus:36,kernelion:38",ta:["Eva","coder","appling:34"],tb:["Max","nerd","fatling:34,chipmunk:35"],need:"botnetz",away:"Ein Zettel: „Team Malware hat die Software-Fabrik besetzt. Ich muss dorthin! – Linus“"},
 8:{look:{hair:"#b8457c",hairStyle:4,top:"#ef7fb1",bottom:"#26304a"},team:"privacat:40,neuronel:41,acmira:43",ta:["Pia","lass","ethicorn:39"],tb:["Leo","youngster","privacat:39,neuronel:40"],need:"wald",away:"Ein Zettel: „Bin im Nordwald. Dr. Malcode ist dort! – Grace“"}};
// Exam League (= exam simulation in five rounds)
HG.LIGA=[
 {name:"Bina Ry",title:"Top Vier",look:{hair:"#3d8fd6",hairStyle:1,top:"#f4f1ea",bottom:"#3d8fd6",glasses:true},team:"hexapod:48,pixeleon:49,bytegon:51",say:"Willkommen in der Klausur-Liga. Alle Fragen sind auf Englisch – genau wie in der echten Klausur. Erklärungen gibt es erst am Ende."},
 {name:"Al Gorithm",title:"Top Vier",look:{hair:"#b8541b",hairStyle:2,top:"#f08a3c",bottom:"#2a2236"},team:"binarbor:49,xorbit:50,algoron:52",say:"Sortieren, Suchen, Logik. Wie viele Vertauschungen brauchst du, um mich zu schlagen?"},
 {name:"Ram Cache",title:"Top Vier",look:{hair:"#e04a3f",hairStyle:4,top:"#2a2a30",bottom:"#e04a3f"},team:"cacheon:50,firewalrus:51,routeron:53",say:"Hardware und Netze. Ich prüfe jedes Paket – und jede Antwort."},
 {name:"Sofia Ware",title:"Top Vier",look:{hair:"#1a6e5e",hairStyle:1,top:"#2fae94",bottom:"#1d1a26"},team:"biosaurus:51,kernelion:52,acmira:54",say:"Die letzte der Top Vier. BIOS, Betriebssystem, Software und Ethik. Bereit zum Booten?"},
 {name:"Exa Minerva",title:"Champion",look:{hair:"#1d1a26",hairStyle:1,top:"#2f8f5b",bottom:"#1d1a26",coat:true},team:"algoron:54,bytegon:54,boolgon:55,examinator:58",say:"Ich bin Exa Minerva, Champion der Liga. Ich frage alles aus Introduction to Computer Science – von Bits bis Ethik."}];

// ---------- Bitburg ----------
(()=>{const W=26,H=20,G=_grid(W,H,".");
 _rect(G,0,0,W-1,1,"T");_rect(G,0,H-2,W-1,H-1,"T");_rect(G,0,0,0,H-1,"T");_rect(G,W-1,0,W-1,H-1,"T");
 _rect(G,0,9,W-1,10,"=");_rect(G,0,9,0,10,"T");_rect(G,12,0,13,8,"=");_rect(G,12,0,13,1,"T");
 _rect(G,3,13,8,16,"~");_rect(G,16,12,23,16,"f");_rect(G,16,14,23,14,"h");
 const B=[{x:3,y:4,w:5,h:4,kind:"home",dx:5,roof:"#d0584a"},{x:15,y:3,w:7,h:5,kind:"lab",dx:18,roof:"#2f8f5b"},{x:21,y:11,w:4,h:3,kind:"house",dx:22,roof:"#3d8fd6"}];
 B.forEach(b=>{_rect(G,b.x,b.y,b.x+b.w-1,b.y+b.h-1,"B");_put(G,b.dx,b.y+b.h-1,"D");for(let y=b.y+b.h;y<9;y++)_put(G,b.dx,y,"=");});
 _put(G,22,14,"=");_put(G,22,15,"=");_rect(G,22,15,22,16,"=");
 _put(G,10,8,"s");[[2,8],[11,11],[23,8]].forEach(([x,y])=>_put(G,x,y,"l"));
 const m=_map("bitburg",{G,name:"Bitburg",ch:1,music:"rpg",buildings:B,signs:{"10,8":"Bitburg – hier ist alles entweder 0 oder 1."}});
 m.edges.e={to:"route1"};m.edges.n={to:"gipfel"};
 m.gates.push({t:[[12,2],[13,2]],flag:"won",msg:"Ein Wachposten: „Der Turing-Gipfel ist nur für Champions der Klausur-Liga.“"});
 m.npcs.push({id:"kind",x:9,y:12,look:"kid",dir:"r",wander:1,say:"Professorin Byte sagt: Ein Computer ist eigentlich nur ein Prozessor mit Speicher. Und alles darin ist binär!"});
 m.trig.push({x:24,y:9,w:2,h:2,unless:"starter",steps:[["say","Mama ruft: „Halt! Ohne Monster gehst du nicht ins hohe Gras. Geh erst ins Labor zu Professorin Ada Byte!“"],["pwalk","l"]]});
 const home=_room("bitburg-home","home",{name:"Zuhause"});home.exitTo={map:"bitburg",x:5,y:8};
 home.npcs.push({id:"mama",x:3,y:2,look:"mom",dir:"d",act:"mama",name:"Mama"});
 const lab=_room("bitburg-lab","lab",{name:"Labor von Professorin Ada Byte"});lab.exitTo={map:"bitburg",x:18,y:8};
 lab.npcs.push({id:"prof",x:6,y:2,look:"prof",dir:"d",act:"prof",name:COURSE.prof});
 lab.npcs.push({id:"assi",x:10,y:6,look:"scientist",dir:"l",say:"Ich bin die Assistentin. Die Lektionen und Fragen hier sind alle auf Englisch – wie die Klausur. Wer die Begriffe auf Englisch kennt, ist im Vorteil!"});
 lab.npcs.push({id:"rico",x:9,y:3,look:"rival",dir:"l",name:"Rico",if:"rico_lab",unless:"starter"});
 lab.balls=[[5,3,"bitling"],[6,3,"sortlet"],[7,3,"gatelet"]];
 const house=_room("bitburg-house2","house",{name:"Nachbarhaus"});house.exitTo={map:"bitburg",x:22,y:14};
 house.npcs.push({id:"opa",x:3,y:3,look:"elder",dir:"d",say:"Mein erster Computer hatte 64 Kilobyte Speicher. 16-Bit-Adressen, 2¹⁶ = 65.536 Bytes. Mehr ging nicht!"});
 B[2].to="bitburg-house2";B[0].to="bitburg-home";B[1].to="bitburg-lab";
})();
// Turing summit (after the League)
(()=>{const G=_grid(16,14,".");_rect(G,0,0,15,0,"T");_rect(G,0,0,0,13,"T");_rect(G,15,0,15,13,"T");_rect(G,0,13,15,13,"T");_rect(G,7,13,8,13,"=");_rect(G,7,1,8,12,"=");
 for(let i=0;i<20;i++){const x=1+(i*7)%14,y=1+(i*5)%12;if(G[y][x]===".")G[y][x]=i%3?"R":"f";}
 const m=_map("gipfel",{G,name:"Turing-Gipfel",ch:CH.length-1,music:"zelda"});m.edges.s={to:"bitburg"};
 m.npcs.push({id:"turingon",x:7,y:3,mon:"turingon",dir:"d",act:"legend",lv:60,unless:"caught:turingon"});})();

// ---------- Routes ----------
const T_=(...a)=>_tr(...a);
route("route1",{ch:1,name:"Route 1 · Datenwiese",sign:"Route 1 · Datenwiese – Unit 1: Basic Concepts of Data Processing",west:"bitburg",east:"datahaven",w:40,
 enc:[["pixi",2,4,40],["datling",2,4,40],["adwarg",3,4,20,"nacht"]],
 trainers:[T_("i1a","Schüler","Ole","youngster","pixi:3"),T_("i1b","Studentin","Pia","lass","datling:3,pixi:4")],items:[["trank",2],["lernball",3]]});
route("route2",{ch:2,name:"Route 2 · Hexsee",sign:"Route 2 · Hexsee – Unit 2: Information Representation",west:"datahaven",east:"hexton",w:44,water:[[14,3,24,6],[26,12,34,15]],
 enc:[["octling",5,8,35],["asciat",5,7,25],["unicodon",6,8,15],["pixi",5,7,15],["parix",6,8,10,"nacht"]],
 trainers:[T_("i2a","Angler","Hugo","hiker","octling:6,octling:6"),T_("i2b","Nerd","Lars","nerd","asciat:7"),T_("i2c","Studentin","Ines","lass","unicodon:7")],items:[["superball",1],["trank",2]]});
route("route3",{ch:3,name:"Route 3 · Sortierwald",sign:"Route 3 · Sortierwald – Unit 3: Algorithms and Data Structures",west:"hexton",east:"algoria",w:44,trees:70,patches:9,
 enc:[["stackling",9,12,30],["queuey",9,11,25],["treelet",9,11,20],["linkat",10,12,15],["jumpix",10,12,10]],
 trainers:[T_("i3a","Wanderer","Udo","hiker","treelet:10"),T_("i3b","Schülerin","Kim","lass","queuey:10,stackling:11"),T_("i3c","Rüpel","Rüpel","grunt","malwurm:11,adwarg:11",{pre:"Team Malware! Wir verstecken uns in jedem Programm, das niemand testet!",post:"Grr … du hast unseren Wurm sofort entdeckt."})],items:[["klartee",1],["lernball",3]]});
route("route4",{ch:4,name:"Route 4 · Wahrheitstal",sign:"Route 4 · Wahrheitstal – Unit 4: Propositional Logic, Boolean Algebra and Circuit Design",west:"algoria",east:"booleville",w:44,ledges:[[6,12,13],[18,26,5],[30,36,13]],
 enc:[["xorb",13,16,30,"nacht"],["implix",13,15,30],["nandit",13,15,20],["tautolo",14,16,20]],
 trainers:[T_("i4a","Forscherin","Dora","scientist","implix:14"),T_("i4b","Schüler","Fritz","youngster","nandit:14,xorb:14"),T_("i4c","Nerd","Gerd","nerd","tautolo:15")],items:[["supertrank",1],["superball",2]]});
cave("route5",{ch:5,name:"Route 5 · Siliziumhöhle",west:"booleville",east:"neumann",w:38,
 enc:[["ramster",17,20,30],["cachet",17,19,25],["busby",17,19,20],["registar",18,20,15],["flopsel",18,21,10]],
 trainers:[T_("i5a","Wanderer","Bernd","hiker","busby:18,ramster:18"),T_("i5b","Rüpel","Rüpel","grunt","malwurm:19,spambot:19",{pre:"Wir übertakten jede CPU, bis sie glüht! Rechenleistung für Team Malware!",post:"Was? Meine Register sind übergelaufen?"}),T_("i5c","Forscherin","Otti","scientist","registar:19,cachet:19")],items:[["fluchtseil",1],["supertrank",1],["hyperball",1]]});
route("route6",{ch:6,name:"Route 6 · Glasfaserküste",sign:"Route 6 · Glasfaserküste – Unit 6: Networks and the Internet",west:"neumann",east:"packetport",w:44,water:[[0,13,43,15]],deco:"z",
 enc:[["packeton",22,25,35],["pinglet",22,24,25],["switchel",22,24,20],["wifly",23,26,10],["dnsling",23,25,10]],
 trainers:[T_("i6a","Wanderer","Hannes","hiker","switchel:23"),T_("i6b","Schwimmerin","Marie","lass","packeton:23,pinglet:24"),T_("i6c","Forscher","Klaus","scientist","dnsling:24,wifly:24")],items:[["beleber",1],["trank",3]]});
route("route7",{ch:7,name:"Route 7 · Bootpfad",sign:"Route 7 · Bootpfad – Unit 7: Software",west:"packetport",east:"kernelton",w:46,ledges:[[5,11,6],[14,22,12],[26,33,5],[36,42,12]],
 enc:[["kernelix",27,30,25],["biosaur",27,29,20],["driverat",27,29,20],["appling",27,29,15],["fatling",28,30,10],["chipmunk",28,30,10]],
 trainers:[T_("i7a","Bergsteigerin","Gina","hiker","biosaur:28"),T_("i7b","Nerd","Paul","nerd","driverat:28,kernelix:29"),T_("i7c","Programmiererin","Sara","coder","appling:29,bugsy:29")],items:[["hyperball",1],["supertrank",2]]});
route("route8",{ch:8,name:"Route 8 · Kodexweg",sign:"Route 8 · Kodexweg – Unit 8: Computer Science as a Discipline",west:"kernelton",east:"ethica",w:42,tree:"h",trees:34,
 enc:[["ethicorn",32,35,35],["privacat",32,34,30],["neuronel",33,35,25],["trojanox",33,35,10,"nacht"]],
 trainers:[T_("i8a","Schülerin","Nele","lass","ethicorn:33"),T_("i8b","Schüler","Jonas","youngster","privacat:33,neuronel:34"),T_("i8c","Forscherin","Uta","scientist","neuronel:35")],items:[["superball",3],["sonderbonbon",1]]});
cave("route9",{ch:8,name:"Siegesstraße",west:"ethica",east:"plateau",w:42,mix:1,
 enc:[["hexapod",42,45,15],["binarbor",42,44,15],["xorbit",42,44,15],["cacheon",42,44,15],["routeron",42,44,15],["kernelion",42,45,10],["trojanox",42,44,15,"nacht"]],
 trainers:[T_("i9a","Ass-Trainer","Igor","hiker","firewalrus:44,gigaram:45"),T_("i9b","Ass-Trainerin","Selma","scientist","acmira:45,xorbit:45"),T_("i9c","Ass-Programmierer","Hacki","coder","kernelion:45,biosaurus:44")],items:[["hypertrank",2],["beleber",2],["sonderbonbon",1]]});

// ---------- Towns ----------
town("datahaven",{name:"Datahaven",ch:1,park:"garden",west:"route1",east:"route2",roof:"#a8a29a",arenaRoof:"#f2c230",
 tips:["Data processing = input → processing → output. Und Speichern gehört auch dazu!","Lernbälle sind das Wichtigste! Jeder Wackler ist eine Frage – wer den Stoff kann, fängt alles.","Data mining sucht in riesigen Datenmengen nach Mustern, die vorher niemand kannte."],
 houses:[["elder","Daten allein sind nur Zeichen. Erst mit Kontext werden sie zu Information – und mit Erfahrung zu Wissen.",["lernball",5]],["kid","Mein Papa ist Information Security Analyst. Er schützt Firmen vor Hackern!"]]});
town("hexton",{name:"Hexton",ch:2,park:"pond",west:"route2",east:"route3",roof:"#e8b04a",arenaRoof:"#8a5a12",
 tips:["Ein Byte hat 8 Bit und damit 2⁸ = 256 mögliche Werte.","Hex-Ziffer = 4 Bit, Oktal-Ziffer = 3 Bit. Darum ist Oktal 10 gleich binär 1000.","Mit 2 Bit pro Pixel gibt es 2² = 4 Farben. Mit 24 Bit (RGB) über 16 Millionen."],
 houses:[["mom","Mein Sohn schreibt Farben nur noch als #FF8800. Er sagt, das sind drei Bytes: Rot, Grün, Blau."],["hiker","Am Speicherschacht im Süden war gestern Licht. Und Leute mit einem roten M auf der Jacke …"]]});
town("algoria",{name:"Algoria",ch:3,park:"grove",west:"route3",east:"route4",roof:"#f08a3c",arenaRoof:"#b8541b",
 tips:["Bubble Sort braucht für n Elemente höchstens n(n−1)/2 Vertauschungen. Bei 5 Elementen also 10.","Binäre Suche halbiert die Liste bei jedem Schritt – aber nur, wenn sie sortiert ist!","Stack = LIFO (last in, first out). Queue = FIFO (first in, first out)."],
 houses:[["elder","Ein Algorithmus muss eindeutig, ausführbar und endlich sein. Ein Kochrezept ist fast einer – nur „eine Prise Salz“ ist zu ungenau."],["kid","Ich habe 5 Karten mit Bubble Sort sortiert. Es hat ewig gedauert!"]]});
town("booleville",{name:"Booleville",ch:4,park:"fence",mirror:false,shuffle:false,west:"route4",east:"route5",roof:"#5b6ee0",arenaRoof:"#2f3c99",
 tips:["Eine Formel mit n Variablen hat eine Wahrheitstabelle mit 2ⁿ Zeilen.","p ⇒ q ist nur dann falsch, wenn p wahr und q falsch ist.","Im Norden steht der Logikturm. Man sagt, drei Fehlerwächter schlafen dort: Parität, Prüfsumme und CRC."],
 houses:[["scientist","Erfüllbar heißt: Es gibt mindestens eine Belegung, die die Formel wahr macht. p ∧ ¬p ist nie erfüllbar."],["kid","XOR ist wie bei Geschwistern: Es ist nur lustig, wenn genau einer etwas Süßes bekommt!"]]});
town("neumann",{name:"Neumann City",ch:5,park:"rocks",west:"route5",east:"route6",roof:"#e04a3f",arenaRoof:"#8f231c",
 tips:["Von-Neumann-Architektur: Daten und Befehle liegen im selben Speicher.","Der Program Counter (PC) zeigt auf den nächsten Befehl.","Cache-Hierarchie: Festplatte → RAM → L3 → L2 → L1 → CPU."],
 houses:[["elder","Früher musste man den IRQ von Hand einstellen. Heute macht das Plug and Play!",["supertrank",2]],["lass","Ein Supercomputer wird in FLOPS gemessen. Peta heißt 10¹⁵!"]]});
town("packetport",{name:"Packetport",ch:6,park:"beach",ground:"z",mirror:false,shuffle:false,west:"route6",east:"route7",roof:"#33c1d1",arenaRoof:"#16808c",
 tips:["Das OSI-Modell hat 7 Schichten: Application, Presentation, Session, Transport, Network, Data Link, Physical.","DNS übersetzt Namen in IP-Adressen. DHCP verteilt IP-Adresse, Subnetzmaske und Gateway automatisch.","Im Osten steht die Serverfarm. Seit Tagen ist das Internet hier furchtbar langsam …"],
 houses:[["hiker","Über 99 % der interkontinentalen Daten laufen durch Unterseekabel. Satelliten haben zu viel Latenz."],["mom","Mein smarter Kühlschrank hatte noch das Standardpasswort. Jetzt ist er Teil eines Botnetzes!"]]});
town("kernelton",{name:"Kernelton",ch:7,park:"stone",mirror:false,shuffle:false,west:"route7",east:"route8",roof:"#2fae94",arenaRoof:"#1a6e5e",
 tips:["Boot-Vorgang: BIOS aus dem ROM → POST → Betriebssystem suchen → in den RAM laden.","Schichten: Anwendung → Betriebssystem → Treiber → BIOS → Hardware.","Ein Mikrocontroller hat CPU, RAM und I/O-Pins auf einem einzigen Chip."],
 houses:[["scientist","Wasserfall: eine Phase nach der anderen. Spirale: Runden mit Risikoanalyse. Agile: kurze Sprints.",["hyperball",1]],["kid","In der Software-Fabrik im Norden laufen Leute mit roten M's herum!"]]});
town("ethica",{name:"Ethica",ch:8,park:"grove",mirror:false,shuffle:false,west:"route8",east:"route9",roof:"#ef7fb1",arenaRoof:"#b8457c",
 low:[["arena",3,12,7,5,6],["turm",15,12,5,5,17],["house",20,13,4,4,21]],
 tips:["ACM-Kodex: Trage zur Gesellschaft bei, vermeide Schaden, sei ehrlich und fair, respektiere Privatsphäre.","Narrow AI kann eine Sache. General AI – alles – gibt es noch nicht.","Der Prüfungsturm hier stellt dir genau die Fragen, die gerade fällig sind. Perfekt zum Wiederholen!"],
 houses:[["elder","Ein UI-Designer gestaltet das Front End. Ein Web-Developer kann HTML, CSS, JavaScript und PHP."]]});
// Exam plateau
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

// ---------- Special places ----------
// Memory shaft (Hexton)
(()=>{const G=_grid(16,12,"X");_rect(G,1,2,14,10,":");_rect(G,5,4,10,6,"~");_rect(G,7,10,8,11,":");
 const m=_map("keller",{G,name:"Speicherschacht",env:"cave",bg:"cave",ch:2,music:"zelda"});m.exitTo={map:"hexton",x:23,y:15};m.exitAt=[[7,11],[8,11]];
 m.npcs.push({id:"g1",x:3,y:8,dir:"r",sight:4,tr:_tr("keller1","Rüpel","Rüpel","grunt","malwurm:9,adwarg:9",{ch:2,pre:"Wir klauen hier jedes achte Bit! Merkt doch keiner, oder?",post:"Ein Paritätsbit hat uns verraten? Mist!"})});
 m.npcs.push({id:"g2",x:12,y:7,dir:"l",sight:4,tr:_tr("keller2","Rüpel","Rüpelin","grunt","adwarg:10,malwurm:10",{ch:2,pre:"Mit genug gestohlenen Bytes bauen wir das größte Botnetz der Welt!",post:"Pff. Dann eben nicht."})});
 m.npcs.push({id:"g3",x:7,y:3,dir:"d",sight:3,tr:_tr("keller3","Rüpel-Chef","Proxy","grunt","malwurm:11,adwarg:11,spambot:12",{ch:2,pre:"Ich bin Proxy von Team Malware! Unser Boss Dr. Malcode will jeden Computer der Region kontrollieren!",post:"Na schön, wir ziehen ab. Aber Team Malware kommt wieder!",win:[["flag","keller"],["say","Proxy flieht aus dem Schacht. Hexa Decimal kommt herein: „Danke! Die Bits sind wieder vollständig. Komm in meine Arena, wenn du so weit bist!“"],["hide","g1"],["hide","g2"],["hide","g3"]]})});
 m.npcs.push({id:"hexa",x:9,y:10,look:HG.GYM[2].look,dir:"u",name:"Hexa Decimal",unless:"keller",say:"Team Malware stiehlt Bits aus dem Speicher! Ich halte hier die Stellung. Kannst du sie vertreiben?"});})();
// Logic tower (Booleville)
(()=>{const G=_grid(14,14,"w");_rect(G,0,0,13,1,"x");_rect(G,0,0,0,13,"K");_rect(G,13,0,13,13,"K");_rect(G,4,5,9,8,"k");_put(G,6,13,"m");_put(G,12,2,"S");
 const m=_map("turm1",{G,name:"Logikturm",env:"in",bg:"indoor",ch:4,music:"zelda"});m.exitTo={map:"booleville",x:12,y:4};
 m.npcs.push({id:"rico",x:6,y:9,look:"rival",dir:"d",name:"Rico",unless:"rico2",act:"rival",rival:2});
 m.npcs.push({id:"m1",x:3,y:3,look:"scientist",dir:"r",sight:4,tr:_tr("lturm1a","Mönchin","Theda","scientist","implix:18,tautolo:18",{ch:4,pre:"In diesem Turm ist jede Aussage entweder wahr oder falsch. Ein Drittes gibt es nicht."})});
 m.warps["12,2"]={to:"turm2",x:11,y:2,dir:"l"};
 const G2=_grid(14,12,"w");_rect(G2,0,0,13,1,"x");_rect(G2,0,0,0,11,"K");_rect(G2,13,0,13,11,"K");_put(G2,12,2,"S");_rect(G2,4,4,9,7,"k");
 const t2=_map("turm2",{G:G2,name:"Logikturm · Spitze",env:"in",bg:"indoor",ch:4,music:"zelda"});t2.warps["12,2"]={to:"turm1",x:11,y:2,dir:"l"};
 t2.npcs.push({id:"george",x:6,y:3,look:HG.GYM[4].look,dir:"d",name:"George Gate",act:"script",unless:"turm",steps:[["say",["George Gate: „Du bist gekommen! Spürst du das? Hier oben haben die drei Fehlerwächter geschlafen.“","„Paritor, Checksumo und CRCerus. Sie prüfen, ob Daten unterwegs verfälscht wurden.“"]],["legends"],["say",["Drei Schatten springen auf und verschwinden in alle Richtungen!","George Gate: „Sie sind erwacht und ziehen jetzt durch die Routen. Wer sie fangen will, braucht viel Wissen – und Geduld.“","„Komm in meine Arena. Ich warte dort auf dich.“"]],["flag","turm"],["flag","roam"],["hide","george"]]});})();
// Server farm (Packetport) – Team Malware boss 1
(()=>{const G=_grid(16,14,"w");_rect(G,0,0,15,1,"x");_rect(G,0,0,0,13,"P");_rect(G,15,0,15,13,"P");_put(G,7,13,"m");_put(G,14,2,"S");_rect(G,3,4,12,4,"P");_rect(G,3,9,12,9,"P");_put(G,7,4,"w");_put(G,8,9,"w");
 const m=_map("server1",{G,name:"Serverfarm",env:"in",bg:"indoor",ch:6,music:"zelda"});m.exitTo={map:"packetport",x:22,y:8};m.warps["14,2"]={to:"server2",x:13,y:2,dir:"l"};
 m.npcs.push({id:"g1",x:2,y:11,dir:"r",sight:6,unless:"serverfarm",tr:_tr("server1a","Rüpel","Rüpel","grunt","spambot:30,malwurm:30",{ch:6,pre:"Eine Million Anfragen pro Sekunde! Der Server hier ist gleich am Ende – DDoS!",post:"Load Balancing? Davon hat uns keiner was gesagt!"})});
 m.npcs.push({id:"g2",x:13,y:7,dir:"l",sight:6,unless:"serverfarm",tr:_tr("server1b","Rüpel","Rüpelin","grunt","trojanox:31",{ch:6,pre:"Unsere Pakete haben gefälschte Absender-IPs. Kein Router findet uns!"})});
 m.npcs.push({id:"g3",x:4,y:6,dir:"d",sight:3,unless:"serverfarm",tr:_tr("server1c","Rüpel","Rüpel","grunt","adwarg:30,spambot:31",{ch:6})});
 const G2=_grid(14,12,"w");_rect(G2,0,0,13,1,"x");_rect(G2,0,0,0,11,"P");_rect(G2,13,0,13,11,"P");_put(G2,13,2,"S");_rect(G2,3,5,10,5,"c");_put(G2,6,5,"w");
 const t=_map("server2",{G:G2,name:"Serverfarm · Leitstand",env:"in",bg:"indoor",ch:6,music:"zelda"});t.warps["13,2"]={to:"server1",x:13,y:2,dir:"l"};
 t.npcs.push({id:"adm",x:6,y:7,dir:"d",sight:4,unless:"serverfarm",look:{hair:"#ef7fb1",hairStyle:1,top:"#2a2a30",bottom:"#2a2a30",logo:"#e04a3f"},tr:_tr("server2a","Vorstand","Ingrid Phish","grunt","spambot:32,trojanox:32",{ch:6,pre:"Ich bin Ingrid Phish, Vorstand von Team Malware. Klick doch mal auf diesen Link … Er ist ganz sicher. Ohne HTTPS, aber egal!",post:"Du hast auf das Schloss-Symbol geachtet. Schlau."})});
 t.npcs.push({id:"boss",x:6,y:3,dir:"d",look:"boss",name:"Dr. Malcode",unless:"serverfarm",tr:_tr("malcode1","Boss","Dr. Malcode","boss","trojanox:33,spambot:33,malwurm:32",{ch:6,pre:"Ah, der Störenfried. Ich bin Dr. Malcode. Mit dieser Serverfarm flute ich jede Website der Region mit Anfragen!",post:"Hmpf. Der Router blockt meine Pakete … Wir sehen uns wieder!",win:[["flag","serverfarm"],["say","Dr. Malcode und Team Malware ziehen ab. Tim Packet stürmt herein: „Das Netz läuft wieder! Ich danke dir. Die Arena ist offen!“"],["hide","boss"],["hide","adm"]]})});})();
// Software factory (Kernelton) – boss 2
(()=>{const G=_grid(16,14,"w");_rect(G,0,0,15,1,"x");_rect(G,0,0,0,13,"K");_rect(G,15,0,15,13,"K");_put(G,7,13,"m");_put(G,14,2,"S");_rect(G,2,5,6,5,"P");_rect(G,9,9,13,9,"P");
 const m=_map("fabrik1",{G,name:"Software-Fabrik",env:"in",bg:"indoor",ch:7,music:"zelda"});m.exitTo={map:"kernelton",x:22,y:8};m.warps["14,2"]={to:"fabrik2",x:13,y:2,dir:"l"};
 m.npcs.push({id:"g1",x:2,y:8,dir:"r",sight:6,unless:"botnetz",tr:_tr("fabrik1a","Rüpel","Rüpel","grunt","trojanox:34,bugsy:34",{ch:7,pre:"Wir bauen in jede App einen Trojaner ein. Sieht aus wie ein Spiel, ist aber Malware!"})});
 m.npcs.push({id:"g2",x:13,y:4,dir:"l",sight:6,unless:"botnetz",tr:_tr("fabrik1b","Rüpel","Rüpelin","grunt","adwarg:34,spambot:35",{ch:7,pre:"Beta-Test? Wozu? Wir liefern direkt die Alpha aus!",post:"Ups. Lauter Bugs."})});
 const G2=_grid(14,12,"w");_rect(G2,0,0,13,1,"x");_rect(G2,0,0,0,11,"K");_rect(G2,13,0,13,11,"K");_put(G2,13,2,"S");_rect(G2,4,6,9,6,"P");
 const t=_map("fabrik2",{G:G2,name:"Software-Fabrik · Chefbüro",env:"in",bg:"indoor",ch:7,music:"zelda"});t.warps["13,2"]={to:"fabrik1",x:13,y:2,dir:"l"};
 t.npcs.push({id:"adm",x:3,y:8,dir:"r",sight:5,unless:"botnetz",look:{hair:"#5b6ee0",hairStyle:2,top:"#2a2a30",bottom:"#2a2a30",logo:"#e04a3f"},tr:_tr("fabrik2a","Vorstand","Ransom Rolf","grunt","trojanox:36,malwurm:36",{ch:7,pre:"Ich bin Ransom Rolf. Ich verschlüssele deine Dateien – und du zahlst, um sie zurückzubekommen!",post:"Du hattest ein Backup?! Unfair!"})});
 t.npcs.push({id:"boss",x:6,y:3,dir:"d",look:"boss",name:"Dr. Malcode",unless:"botnetz",tr:_tr("malcode2","Boss","Dr. Malcode","boss","trojanox:37,bugsy:36,spambot:37",{ch:7,pre:"Schon wieder du! In dieser Fabrik installiere ich Malware auf Millionen IoT-Geräten. Die meisten haben noch ihr Standardpasswort!",post:"Unglaublich … Dann bleibt nur noch der Nordwald. Dort erwecke ich Botnetor!",win:[["flag","botnetz"],["say","Dr. Malcode flieht. Linus Kernel, der Arenaleiter, kommt herein: „Die Fabrik ist frei! Ich spiele gleich einen Patch auf. Meine Arena ist wieder offen.“"],["hide","boss"],["hide","adm"]]})});})();
// North forest clearing (from Ethica)
(()=>{const G=_grid(16,14,".");_rect(G,0,0,15,1,"T");_rect(G,0,0,0,13,"T");_rect(G,15,0,15,13,"T");_rect(G,0,12,15,13,"T");_rect(G,7,12,8,13,"=");_rect(G,7,4,8,11,"=");
 for(let i=0;i<16;i++){const x=1+(i*5)%14,y=2+(i*3)%9;if(G[y][x]===".")G[y][x]=i%4?"T":"f";}_rect(G,6,3,9,5,".");
 const m=_map("lichtung",{G,name:"Nordwald · Lichtung",ch:8,music:"zelda"});
 m.npcs.push({id:"boss",x:7,y:4,dir:"d",look:"boss",name:"Dr. Malcode",unless:"wald",tr:_tr("malcode3","Boss","Dr. Malcode","boss","trojanox:40,spambot:40,malwurm:41,botnetor:43",{ch:8,pre:"Zu spät! Botnetor ist erwacht – ein Monster aus einer Million gekaperter Geräte!",post:"Nein … Ohne Standardpasswörter hat Botnetor keine Kraft. Vielleicht hätte ich den ACM-Kodex lesen sollen … Ich gebe auf.",win:[["flag","wald"],["say",["Dr. Malcode: „Team Malware löst sich auf. Ich werde … Information Security Analyst. Ehrlich.“","Er verschwindet zwischen den Bäumen. Zurück bleibt Botnetor – verwirrt und frei."]],["hide","boss"],["show","botnetor"]]})});
 m.npcs.push({id:"botnetor",x:7,y:3,mon:"botnetor",dir:"d",act:"legend",lv:43,if:"wald",unless:"caught:botnetor"});})();
// Exam tower (Ethica)
(()=>{const r=_room("ethica-turm","turm",{name:"Prüfungsturm",ch:8});r.exitTo={map:"ethica",x:17,y:17};
 r.npcs.push({id:"pt",x:5,y:2,look:{hair:"#3a3a48",top:"#ef7fb1",bottom:"#3a3a48",hat:"#3a3a48"},dir:"d",act:"pruefturm",name:"Turmwächterin"});
 r.npcs.push({id:"pt2",x:9,y:5,look:"scientist",dir:"l",say:"Im Prüfungsturm kämpfst du Runde um Runde. Gefragt wird, was bei dir gerade fällig ist oder noch wackelt. Spaced Repetition, nur spannender!"});})();
addExtra("booleville",{x:21,y:1,w:4,h:7,kind:"tower",dx:22,roof:"#2f3c99",to:"turm1",label:"Logikturm"});
addExtra("packetport",{x:20,y:3,w:5,h:5,kind:"kraftwerk",dx:22,roof:"#16808c",to:"server1",label:"Serverfarm"});
addExtra("kernelton",{x:20,y:3,w:5,h:5,kind:"kraftwerk",dx:22,roof:"#1a6e5e",to:"fabrik1",label:"Software-Fabrik"});
// Shaft in Hexton
(()=>{const m=HG.MAPS.hexton,G=m.rows.map(r=>r.split(""));const wx=m.buildings.some(b=>b.x>20&&b.y>10)?2:27;_put(G,wx,12,"Y");_put(G,wx,11,"s");_put(G,wx,13,".");m.rows=G.map(r=>r.join(""));m.warps[wx+",12"]={to:"keller",x:7,y:10,dir:"u"};m.signs[wx+",11"]="Der Speicherschacht.";HG.MAPS.keller.exitTo={map:"hexton",x:wx,y:13};})();
// Ethica: path north to the clearing
(()=>{const m=HG.MAPS.ethica,G=m.rows.map(r=>r.split(""));_rect(G,13,0,13,8,"=");m.rows=G.map(r=>r.join(""));m.edges.n={to:"lichtung"};HG.MAPS.lichtung.edges.s={to:"ethica"};})();

// ---------- Rival ----------
HG.RIVAL={1:{lv:6,map:"route1"},2:{lv:20},3:{lv:33},4:{lv:46}};
HG.rivalTeam=(n,starter)=>{const opp={bitling:"sortlet",sortlet:"gatelet",gatelet:"bitling"}[starter]||"sortlet";
 const evo={bitling:["bitling","nibblet","bytegon"],sortlet:["sortlet","quicksorter","algoron"],gatelet:["gatelet","flipflop","boolgon"]}[opp];
 const L=HG.RIVAL[n].lv;return n===1?[[evo[0],L]]:n===2?[["pixi",L-2],["octling",L-1],[evo[1],L]]:n===3?[["pixeleon",L-2],["stacktor",L-1],["xorbit",L-1],[evo[1],L+1]]:[["pixeleon",L-2],["cacheon",L-1],["routeron",L-1],["binarbor",L-1],[evo[2],L+1]];};
HG.RIVALTXT={pre:{1:["Rico: „Na, auch schon da? Mal sehen, wer von uns zuerst Bits von Bytes unterscheiden kann!“"],2:["Rico: „Du schon wieder. Hast du gehört? Hier oben sollen drei Fehlerwächter schlafen. Parität, Prüfsumme, CRC. Ich fang sie alle!“"],3:["Rico: „Ich habe gehört, du hast Team Malware vertrieben. Nicht schlecht. Aber gegen mich hilft keine Firewall!“"],4:["Rico: „Hier endet die Siegesstraße. Ich habe die ganze Nacht OSI-Schichten wiederholt. Diesmal gewinne ich!“"]},
 post:{1:"Was? Verloren? … Ich lerne mehr! Wir sehen uns!",2:"Grr. Na gut, die Fehlerwächter überlasse ich dir. Vorerst.",3:"Du … wirst echt gut. Aber ich auch!",4:"… Du hast gewonnen. Fair. Geh und schlag die Liga. Ich wiederhole derweil."}};
HG.MAPS.route1.npcs.push({id:"rico",x:36,y:9,look:"rival",dir:"l",name:"Rico",unless:"rico1",act:"rival",rival:1});
HG.MAPS.route1.trig.push({x:33,y:9,w:2,h:2,unless:"rico1",steps:[["rival",1]]});
HG.MAPS.packetport.npcs.push({id:"rico",x:4,y:9,look:"rival",dir:"l",name:"Rico",unless:"rico3",act:"rival",rival:3});
HG.MAPS.packetport.trig.push({x:2,y:9,w:2,h:2,unless:"rico3",steps:[["rival",3]]});
HG.MAPS.route9.npcs.push({id:"rico",x:37,y:9,look:"rival",dir:"l",name:"Rico",unless:"rico4",act:"rival",rival:4});
HG.MAPS.route9.trig.push({x:34,y:9,w:2,h:2,unless:"rico4",steps:[["rival",4]]});
townGuards(["datahaven","hexton","algoria","booleville","neumann","packetport","kernelton","ethica"]);
HG.MIGRATE=b=>[].concat(b>=2?["keller"]:[],b>=4?["turm","roam"]:[],b>=6?["serverfarm"]:[],b>=7?["botnetz"]:[],b>=8?["wald"]:[]);
HG.START={map:"bitburg-home",x:5,y:5,dir:"d",out:{map:"bitburg",x:5,y:8}};
HG.TOWNS=["bitburg","datahaven","hexton","algoria","booleville","neumann","packetport","kernelton","ethica","plateau"];
HG.TXT.champEnd="„Übrigens: Nördlich von Bitburg ist jetzt der <b>Turing-Gipfel</b> offen. Und der Prüfungsturm in Ethica hält dich frisch, bis zur echten Klausur.“";

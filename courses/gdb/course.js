// Kurs-Metadaten: Grundlagen von Datenbanken (Annett Ungethüm, UHH)
const COURSE={id:"gdb",title:"Grundlagen von Datenbanken",brand:"DBmon",
 shell:"#2f6fb8",shell2:"#1b467a",town:"Tabellstadt",prof:"Professorin Codd",hero:"Lucas",
 townSign:"Tabellstadt – hier hat jede Zeile einen Schlüssel und jede Spalte einen Namen.",
 water:"Im Teich spiegeln sich zwei Tabellen. Zusammen ergeben sie ein kartesisches Produkt – viel zu viele Zeilen.",
 prep:{1:"im",2:"auf der",3:"am",4:"auf dem",5:"in der",6:"im",7:"in der",8:"an den",9:"in der",10:"im"},
 span:"von SQL über ER-Modell, Relationale Algebra und Normalformen bis zu Puffern und B-Bäumen",
 home:["Zuhause. Auf dem Tisch liegt ein Zettel:","„Klausur Grundlagen von Datenbanken: 18.02.2027, 9:30 Uhr (Audimax 1 & 2), 120 Minuten. Zweittermin: 18.03.2027, 9:30 Uhr. Mündliche Prüfung Mitte bis Ende März nach Absprache.“","„Tipp aus Folie 8: Alle Übungsblätter selbstständig ohne Unterlagen durcharbeiten und am Ende einen Cheat Sheet schreiben.“"],
 help:"Pfeiltasten/WASD laufen · Leertaste/Enter = A · Esc = B · Jede Frage muss zweimal hintereinander sitzen · Rechenaufgaben (Tupel zählen, Hüllen, Puffer, B-Baum-Höhen) kommen jedes Mal mit neuen Zahlen · Arenen: 8 Treffer, max. 1 Fehler · Am Ende: Klausur-Simulation."};
const CH=[null,
 {n:1,t:"SQL-Grundlagen",zone:"Tabellenhafen",mon:{name:"Selektor",shape:"cube",col:"#3d8fd6",col2:"#1f5c99",sym:"SQL"},leader:"Sela Query"},
 {n:2,t:"ER-Modellierung",zone:"Entitätenwiese",mon:{name:"Relatier",shape:"duck",col:"#f2c230",col2:"#b8541b",sym:"◇"},leader:"Erik Chen"},
 {n:3,t:"Relationenmodell & ER→Relationen",zone:"Schlüsselberg",mon:{name:"Tupelino",shape:"blob",col:"#2fae94",col2:"#1a6e5e",sym:"PK"},leader:"Prima Key"},
 {n:4,t:"Vererbung, DDL & Integrität",zone:"Constraint-Hügel",mon:{name:"Kaskadon",shape:"spike",col:"#e04a3f",col2:"#8f231c",sym:"FK"},leader:"Cass Cade"},
 {n:5,t:"Relationale Algebra",zone:"Algebra-Allee",mon:{name:"Projektor",shape:"ghost",col:"#5b6ee0",col2:"#2f3c99",sym:"π"},leader:"Theta Join"},
 {n:6,t:"Geschachteltes SQL & Optimierung",zone:"Operatorbaumwald",mon:{name:"Subquerl",shape:"dragon",col:"#33c1d1",col2:"#16808c",sym:"σ"},leader:"Opti Mira"},
 {n:7,t:"Entwurfstheorie: FDs & Hüllen",zone:"Abhängigkeitsau",mon:{name:"Anomalix",shape:"ghost",col:"#ef7fb1",col2:"#b8457c",sym:"→"},leader:"Armin Strong"},
 {n:8,t:"Normalformen",zone:"Normalformfelsen",mon:{name:"Normalo",shape:"cube",col:"#b0683e",col2:"#6e3b1f",sym:"3NF"},leader:"Nora Boyce"},
 {n:9,t:"Architektur, Puffer & Indexe",zone:"Pufferbucht",mon:{name:"Seitenfänger",shape:"blob",col:"#8c6bd6",col2:"#4f3a8f",sym:"LRU"},leader:"Lena Ru"},
 {n:10,t:"B-Bäume & B*-Bäume",zone:"B-Baum-Hain",mon:{name:"Splittling",shape:"spike",col:"#4f9a35",col2:"#2f6e22",sym:"B"},leader:"Rudi Bayer"}];
const BOSS={name:"Queryzilla",shape:"dragon",col:"#3b3f4a",col2:"#15171c",sym:"⋈"};
const STARTER={name:"Tupelchen",shape:"blob",col:"#f4f1ea",col2:"#2f6fb8",sym:"t"};
const GOLEM={name:"Wiederholem",shape:"cube",col:"#8c96a3",col2:"#4f5763",sym:"↻"};

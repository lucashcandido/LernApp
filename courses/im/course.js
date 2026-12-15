// Kurs-Metadaten: Informationsmanagement (Uni Hamburg, Prof. Voß, WiSe 2025/26 – Fragenkatalog)
const COURSE={id:"im",title:"Informationsmanagement",brand:"INFOmon",legacyKey:null,
 shell:"#6a4fb3",shell2:"#3f2c7a",town:"Wollnikheim",prof:"Professorin Ina Formann",hero:"Lucas",
 townSign:"Wollnikheim – die richtige Information, zur richtigen Zeit … aber zu welchen Kosten?",
 water:"Das Wasser ist klar. Man sieht bis auf den Grund – vollständige Information, ganz ohne Transaktionskosten.",
 prep:{},
 span:"vom Ebenenmodell nach Wollnik über Transaktionskosten, Wissen und Entscheidungen bis zu Data Warehouse und IT-Governance",
 home:["Zuhause. Auf dem Tisch liegt ein Zettel:","„Informationsmanagement (Prof. Voß): Die Klausur nutzt Fragen aus dem Fragenkatalog. Prüfe dich mit der Klausur-Liga, bis alles sitzt!“"],
 help:"Pfeiltasten/WASD laufen · Leertaste/Enter = A · Esc = Startmenü (Team, Dex, Beutel, Lerngear) · Jede Aktion im Kampf ist eine Frage, jede Frage muss zweimal hintereinander richtig sein · Fangen: pro Wackler eine Frage · Arenen: 8 Treffer, max. 1 Fehler · Die Liga ist die Klausur-Simulation"};
const CH=[null,
 {n:1,t:"Grundlagen und Definition des Informationsmanagements",zone:"Definitia",mon:{name:"Infolino",shape:"blob",col:"#8a6ad8",col2:"#f2c230",sym:"i"},leader:"Lena Definitz"},
 {n:2,t:"Ebenenmodell nach Wollnik",zone:"Ebenstadt",mon:{name:"Ebenix",shape:"cube",col:"#3d8fd6",col2:"#1f5c99",sym:"≡"},leader:"Ebbo Ebener"},
 {n:3,t:"Information, Wissen und Kommunikation",zone:"Wissenshain",mon:{name:"Wissel",shape:"ghost",col:"#2fae94",col2:"#1a6e5e",sym:"?"},leader:"Paula Kommuna"},
 {n:4,t:"Transaktionskosten und Neue Institutionenökonomik",zone:"Kostenhafen",mon:{name:"Kostrich",shape:"duck",col:"#e8b04a",col2:"#8a5a12",sym:"€"},leader:"Toni Transakt"},
 {n:5,t:"Informationsbedarf, -beschaffung und -logistik",zone:"Bedarfsfeld",mon:{name:"Bedarfo",shape:"blob",col:"#f08a3c",col2:"#b8541b",sym:"∩"},leader:"Bea Darf"},
 {n:6,t:"Entscheidungen, Modelle und Spieltheorie",zone:"Spielberg",mon:{name:"Shapling",shape:"dragon",col:"#e04a3f",col2:"#8f231c",sym:"♟"},leader:"Spiro Theo"},
 {n:7,t:"Datenbanken, Data Warehouse und Informationssysteme",zone:"Datenburg",mon:{name:"Cubix",shape:"cube",col:"#5b6ee0",col2:"#2f3c99",sym:"▦"},leader:"Dana Würfel"},
 {n:8,t:"Strategie, IT-Governance, Organisation und Vorträge",zone:"Governia",mon:{name:"Governo",shape:"dragon",col:"#ef7fb1",col2:"#b8457c",sym:"★"},leader:"Govi Strateg"}];
const BOSS={name:"Klausurion",shape:"dragon",col:"#3b3f4a",col2:"#15171c",sym:"✎"};
const STARTER={name:"Infolino",shape:"blob",col:"#f4f1ea",col2:"#6a4fb3",sym:"i"};
const GOLEM={name:"Wiederholem",shape:"cube",col:"#8c96a3",col2:"#4f5763",sym:"↻"};

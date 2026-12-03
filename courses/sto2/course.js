// Kurs-Metadaten: Stochastik 2 (handschriftliche Vorlesung WiSe 26/27)
const COURSE={id:"sto2",title:"Stochastik 2",brand:"Stochmon",
 shell:"#7a3fb0",shell2:"#4a2470",town:"Omegadorf",prof:"Professor Kolmogorov",hero:"Lucas",
 townSign:"Omegadorf – hier ist jedes Ereignis messbar und jede Dichte integriert zu 1.",
 water:"Im Teich liegt eine Glockenkurve. Ihre Fläche ist genau 1.",
 prep:{1:"im",2:"auf der",3:"im",4:"auf der"},
 span:"stetige Verteilungen, mehrdimensionale Verteilungen, Mischungen und Markovketten",
 home:["Zuhause. Auf dem Tisch liegen deine Vorlesungsnotizen vom 19.10., 26.10. und 02.11.2026.","Ein Zettel: „Klausurtermin Stochastik 2 noch nicht bekannt – im Moodle nachsehen und dann in der LernApp eintragen lassen.“"],
 help:"Pfeiltasten/WASD laufen · Leertaste/Enter = A · Esc = B · Jede Frage muss zweimal hintereinander sitzen · Fast alle Rechenaufgaben kommen mit neuen Zahlen · Zahlen mit Komma oder als Bruch eingeben (z. B. 0,25 oder 1/4) · Arenen: 8 Treffer, max. 1 Fehler · Am Ende: Klausur-Simulation."};
const CH=[null,
 {n:1,t:"Stetige Verteilungen",zone:"Dichtetal",mon:{name:"Dichterich",shape:"ghost",col:"#9b6bd6",col2:"#5b3a8f",sym:"f"},leader:"Carla Gauß"},
 {n:2,t:"Mehrdimensionale Verteilungen",zone:"Randdichte-Ebene",mon:{name:"Fubinix",shape:"cube",col:"#3d8fd6",col2:"#1f5c99",sym:"∬"},leader:"Guido Fubini"},
 {n:3,t:"Mischungen",zone:"Mischwald",mon:{name:"Mixel",shape:"blob",col:"#2fae94",col2:"#1a6e5e",sym:"α"},leader:"Alma Alpha"},
 {n:4,t:"Markovketten",zone:"Übergangsinsel",mon:{name:"Markovitz",shape:"spike",col:"#e08a3c",col2:"#9a4f17",sym:"P"},leader:"Andrej Kette"}];
const BOSS={name:"Integralon",shape:"dragon",col:"#3b3f4a",col2:"#15171c",sym:"∫"};
const STARTER={name:"Zufällchen",shape:"blob",col:"#f4f1ea",col2:"#7a3fb0",sym:"ω"};
const GOLEM={name:"Wiederholem",shape:"cube",col:"#8c96a3",col2:"#4f5763",sym:"↻"};

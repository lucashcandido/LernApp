// ===== Kursliste der LernApp =====
// known = Dateien aus dem Ordner WiSe2627, aus denen der Kurs schon gebaut ist (Dateiname reicht, Unterordner egal).
// „Ordner prüfen“ im Startmenü meldet alles andere als neu.
const BUILD="2026-12-19a";
const COURSES=[
 {id:"eml",mode:"hg",genre:"Monster-Abenteuer",title:"Einführung in Maschinelles Lernen",short:"EML",brand:"EMLmon",sym:"ŷ",color:"#c8322b",chapters:11,
  folder:"Einführung in Maschinelles lernen",
  exam:[{d:"2027-02-02",l:"Klausur"},{d:"2027-03-24",l:"Zweittermin"}],
  scripts:["courses/eml/course.js","courses/eml/data.js","courses/eml/data2.js","courses/eml/werkstatt.js","engine/extra.js","courses/eml/extra.js","courses/eml/code.js","engine/hg-sprites.js","courses/eml/hg-data.js","engine/hg-build.js","courses/eml/hg-world.js"],
  known:["Einführung Maschinelles Lernen Handout Teil 1.pdf","Einführung Maschinelles Lernen Teil 2.pdf","Einführung in Maschinelles Lernen Teil 3.pdf","Einführung in Maschinelles Lernen Teil 5.pdf","slides_lecture_handout_part_06.pdf","slides_lecture_handout_part_07.pdf",
   "Programmierübung Übung 2 EML 26 27.zip","Programmierübung Übung 3 Nov 13.zip","Programmierübung - Übung 2-20261130.zip","Programmierübung - Übung 3-20261130.zip","Programmierübung - Übung 4-20261130.zip","Programmierübung - Übung 5-20261130.zip","Programmierübung - Übung 6-20261130.zip","Programmierübung - Übung 7-20261130.zip"]},
 {id:"ics",mode:"hg",genre:"Monster-Abenteuer",title:"Introduction to Computer Science",short:"ICS",brand:"CSmon",sym:"01",color:"#1f7a8c",chapters:8,
  folder:"Introduction to Computer Science",examNote:"IU-Klausur DLBCSICS01 (Englisch) – Termin selbst buchen",
  exam:[],
  scripts:["engine/content.js","courses/ics/course.js","courses/ics/data1.js","courses/ics/data2.js","courses/ics/data3.js","courses/ics/data4.js","engine/extra.js","courses/ics/extra.js","engine/hg-sprites.js","courses/ics/hg-data.js","engine/hg-build.js","courses/ics/hg-world.js"],
  known:["001-2023-1016_DLBCSICS01_Course_Book.pdf","DLBCSICS01_Practice_Exam.pdf"]},
 {id:"im",mode:"hg",genre:"Monster-Abenteuer",title:"Informationsmanagement",short:"IM",brand:"INFOmon",sym:"i",color:"#6a4fb3",chapters:8,
  folder:"Informationsmanagement",examNote:"Klausur Informationsmanagement (Uni Hamburg) – Fragen aus dem Fragenkatalog",
  exam:[],
  scripts:["engine/content.js","courses/im/course.js","courses/im/data1.js","courses/im/data2.js","courses/im/data3.js","courses/im/data4.js","engine/extra.js","courses/im/extra.js","engine/hg-sprites.js","courses/im/hg-data.js","engine/hg-build.js","courses/im/hg-world.js"],
  known:["IM.2025-26_WiSe.Fragenkatalog (1) (1).pdf","IM.2025-26_WiSe.Fragenkatalog_mit_Zusatzfragen.pdf"]},
 {id:"gdb",mode:"zelda",genre:"Dungeon-Abenteuer",title:"Grundlagen von Datenbanken",short:"GDB",brand:"DBmon",sym:"⋈",color:"#2f6fb8",chapters:10,
  folder:"Grundlagen von Datenbanken",
  exam:[{d:"2027-02-18",l:"Klausur"},{d:"2027-03-18",l:"Zweittermin"}],
  scripts:["engine/content.js","courses/gdb/course.js","courses/gdb/data1.js","courses/gdb/data2.js","courses/gdb/data3.js","courses/gdb/data4.js","engine/extra.js","courses/gdb/extra.js"],
  known:["Zusammenfassung Slideset 01.pdf","Zusammenfassung Slideset 02.pdf","Zusammenfassung Slideset 03.pdf","Zusammenfassung Slideset 04.pdf","Zusammenfassung Slideset 05.pdf","Zusammenfassung Slideset 06.pdf","Slideset07.pdf","Zusammenfassung Slideset 08.pdf","Slideset 09.pdf","Slideset 10.pdf"]},
 {id:"sto2",mode:"mario",genre:"Jump'n'Run",title:"Stochastik 2",short:"STO2",brand:"Stochmon",sym:"∫",color:"#7a3fb0",chapters:4,
  folder:"Stochastik 2",examNote:"Klausurtermin noch nicht bekannt",
  exam:[],
  scripts:["engine/content.js","courses/sto2/course.js","courses/sto2/data.js","engine/extra.js","courses/sto2/extra.js"],
  known:["Vorlesung 26.10.19.pdf","Vorlesung 26.10.2026.pdf","Vorlesung 261102 (1).pdf"]},
 {id:"ebwl",mode:"kart",genre:"Kart-Rennen",title:"Einführung in die Betriebswirtschaftslehre",short:"EBWL",brand:"BWLmon",sym:"€",color:"#2f8f5b",chapters:2,
  folder:"Einführung in die Betriebwirtschaftslehre",
  exam:[{d:"2027-02-03",l:"Klausur"},{d:"2027-03-25",l:"Zweittermin"}],
  scripts:["engine/content.js","courses/ebwl/course.js","courses/ebwl/data.js","engine/extra.js","courses/ebwl/extra.js"],
  known:["EBWL Organisatorisches und Gliederung (1).pdf","Gegenstand der BWL (7).pdf","Planung und Entscheidung Universität Hamburg.pdf"]}
];

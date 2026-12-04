// ===== Eingabe- und Freitextfragen (für alle Kurse) =====
// eingabe(lektion, frage, [akzeptierte Antworten oder RegExp], erklärung)  – wird im Spiel sofort geprüft
// frei(lektion, frage, [Kernpunkte], musterlösung, {e, rows, ph})          – Claude bewertet (sonst Selbstbewertung)
function _chOf(l){const L=LES.find(x=>x.id===l);if(!L)throw new Error("Lektion "+l+" fehlt");return L.ch;}
function eingabe(l,q,acc,e,o){QS.push(Object.assign({ch:_chOf(l),l,t:"x",q,acc,e},o||{}));}
function frei(l,q,pts,model,o){QS.push(Object.assign({ch:_chOf(l),l,t:"o",q,pts,model,e:""},o||{}));}

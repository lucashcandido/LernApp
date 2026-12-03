// ===== Bausteine für Kursinhalte =====
// lesson(id, kapitel, titel, [seiten…])  – jede Seite ist HTML; .ex = Beispiel, .f = Formel, .mk = Merke, table.t = Tabelle
// les(id) setzt die Lektion für die folgenden Fragen.
// mc(frage, [optionen], indexRichtig, erklärung)   num(frage, zahl, erklärung, toleranz?)
// gen(beschriftung, R => ({q, ans, e, tol}) oder ({q, opts, a, e}))  – Rechenaufgabe mit Zufallszahlen, jedes Mal neu.
// Neue Fragen immer ans ENDE einer Lektion hängen, dann bleiben Spielstände gültig.
const LES=[],QS=[];let CUR=null;
function lesson(id,ch,title,pages){LES.push({id,ch,title,pages});}
function les(id){CUR=id;}
const _ch=()=>{const l=LES.find(x=>x.id===CUR);if(!l)throw new Error("Lektion "+CUR+" fehlt");return l.ch;};
function mc(q,opts,a,e){QS.push({ch:_ch(),l:CUR,t:"m",q,opts,a,e});}
function num(q,ans,e,tol){QS.push({ch:_ch(),l:CUR,t:"n",q,ans,e,tol});}
function gen(label,fn){const s=fn(Math.random);QS.push({ch:_ch(),l:CUR,t:s.opts?"m":"n",q:label,gen:fn});}
// Hilfen für Zufallszahlen
const ri=(R,a,b)=>a+Math.floor(R()*(b-a+1));
const rp=(R,arr)=>arr[Math.floor(R()*arr.length)];
const shuf=(R,arr)=>{const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const de=(x,d=4)=>String(+(+x).toFixed(d)).replace(".",",");
// MC aus richtiger Antwort + Distraktoren (doppelte werden entfernt)
const mcOpts=(R,right,wrong)=>{const w=[...new Set(wrong.map(String))].filter(x=>x!==String(right)).slice(0,3);const opts=shuf(R,[String(right),...w]);return {opts,a:opts.indexOf(String(right))};};

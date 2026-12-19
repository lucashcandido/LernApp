// ===== Startmenü (PS2-Stil) + Kurs laden + Ordner-Prüfung =====
(()=>{
const q=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const norm=s=>String(s).normalize("NFC").toLowerCase().trim();
const DAY=864e5;
let sel=Math.max(0,COURSES.findIndex(c=>c.id===LS.get("lernapp-last","")));

// ---------- Kurs laden ----------
function load(src){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src+"?v="+BUILD;s.onload=res;s.onerror=()=>rej(new Error("Konnte "+src+" nicht laden"));document.body.appendChild(s);});}
async function start(c){
 LS.set("lernapp-last",c.id);
 history.replaceState(null,"","#"+c.id);
 q("menu").hidden=true;q("game").hidden=false;
 try{await load("engine/i18n.js");for(const s of c.scripts)await load(s);await load("engine/core.js");await load("engine/fun.js");await load("engine/mode-"+(c.mode||"rpg")+".js");}
 catch(e){q("game").hidden=true;q("menu").hidden=false;alert(e.message);}
}
window.backToMenu=()=>{history.replaceState(null,"",location.pathname+location.search);location.reload();};

// ---------- Hintergrund: leuchtende Türme wie im PS2-Browser ----------
const bg=q("bgc"),g=bg.getContext("2d");let towers=[],W=0,H=0;
function size(){W=bg.width=innerWidth*devicePixelRatio;H=bg.height=innerHeight*devicePixelRatio;}
addEventListener("resize",size);size();
for(let i=0;i<46;i++){const a=i/46*Math.PI*2,r=.55+Math.random()*.6;towers.push({a,r,h:3+Math.floor(Math.random()*13),ph:Math.random()*6});}
const dust=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),v:.00005+Math.random()*.00018,s:Math.random()*1.8+.4}));
let rot=0,last=0;
function frame(t){
 const dt=Math.min(50,t-last);last=t;if(!q("menu").hidden){
 rot+=dt*.000045;
 g.fillStyle="#01030a";g.fillRect(0,0,W,H);
 const grd=g.createRadialGradient(W*.5,H*.62,0,W*.5,H*.62,Math.max(W,H)*.7);grd.addColorStop(0,"rgba(40,70,170,.35)");grd.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=grd;g.fillRect(0,0,W,H);
 const cx=W/2,cy=H*.66,R=Math.min(W,H)*.62,u=Math.max(3,Math.min(W,H)/150);
 const items=towers.map(o=>{const a=o.a+rot;return {o,x:Math.sin(a)*o.r,z:Math.cos(a)*o.r};}).sort((a,b)=>a.z-b.z);
 for(const it of items){
  const p=1/(1.9-it.z*.9),x=cx+it.x*R*p,base=cy+it.z*R*.18*p,s=u*p*1.6,al=.18+.55*(it.z+1.2)/2.4;
  for(let k=0;k<it.o.h;k++){const tw=.6+.4*Math.sin(t*.0012+it.o.ph+k*.6);
   g.fillStyle=`rgba(${120+60*tw|0},${170+50*tw|0},255,${(al*tw*(1-k/it.o.h*.55)).toFixed(3)})`;
   g.fillRect(x-s/2,base-k*s*1.25-s,s,s);}
  g.fillStyle=`rgba(120,170,255,${(al*.25).toFixed(3)})`;g.fillRect(x-s/2,base+s*.4,s,s*.35);
 }
 for(const d of dust){d.y-=d.v*dt;if(d.y<0){d.y=1;d.x=Math.random();}g.fillStyle="rgba(170,200,255,.55)";g.fillRect(d.x*W,d.y*H,d.s*devicePixelRatio,d.s*devicePixelRatio);}
 }
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ---------- Karussell ----------
function days(d){return Math.ceil((new Date(d+"T09:00:00")-new Date())/DAY);}
function nextExam(c){const e=(c.exam||[]).find(x=>days(x.d)>=0);return e;}
function render(){
 const sum=LS.get("lernapp-summary",{}),scan=LS.get("lernapp-scan",{new:{}});
 q("cases").innerHTML=COURSES.map((c,i)=>{const n=(scan.new[c.id]||[]).length;return `<button class="case${i===sel?" on":""}" data-i="${i}" style="--c:${c.color}" aria-label="${esc(c.title)}"><span class="spine">${esc(c.short)}</span><span class="cover"><span class="brand">${esc(c.brand)}</span><span class="ct">${esc(c.title)}</span><span class="sym">${esc(c.sym||"")}</span></span>${n?`<span class="new">NEU ${n}</span>`:""}</button>`;}).join("");
 q("cases").querySelectorAll(".case").forEach(b=>{b.onclick=()=>{const i=+b.dataset.i;if(i===sel)start(COURSES[sel]);else{sel=i;render();}};});
 const c=COURSES[sel],s=sum[c.id],e=nextExam(c),n=(scan.new[c.id]||[]).length;
 const rf=s?s.reife:0;
 q("info").innerHTML=`<h2>${esc(c.title)}</h2>
 <div class="irow"><span>${e?`${esc(e.l)}: <b>${new Date(e.d+"T09:00:00").toLocaleDateString("de-DE")}</b> · noch <b>${days(e.d)}</b> Tage`:esc(c.examNote||"Klausurtermin noch nicht bekannt")}</span><span>${esc(c.genre||"")} · ${c.chapters} Kapitel</span></div>
 <div class="reife"><div class="rl"><span>Klausurreife</span><b>${rf} %${s&&s.ready?" ✓ klausurreif":""}</b></div><div class="rbar"><i style="width:${rf}%"></i></div></div>
 <div class="irow dim2">${s?`Orden ${s.badges}/${s.nb} · Lektionen ${s.les}/${s.nles} · Fragen gemeistert ${s.mastered}/${s.total}${s.passed?" · Klausur-Simulation bestanden":""}`:"Noch nicht gespielt"}${n?` · <b class="nw">${n} neue Datei${n>1?"en":""} im Ordner</b>`:""}</div>`;
}
function move(d){sel=(sel+d+COURSES.length)%COURSES.length;render();}
addEventListener("keydown",e=>{
 if(q("menu").hidden)return;
 if(!q("scan").hidden){if(e.key==="Escape")q("scan").hidden=true;return;}
 if(e.key==="ArrowLeft"){e.preventDefault();move(-1);}
 else if(e.key==="ArrowRight"){e.preventDefault();move(1);}
 else if(e.key==="Enter"||e.key===" "){if(e.target.tagName==="BUTTON"&&e.target.closest("#mbar"))return;e.preventDefault();start(COURSES[sel]);}
 else if(e.key==="r"||e.key==="R")refresh();
});
q("mStart").onclick=()=>start(COURSES[sel]);
q("mPrev").onclick=()=>move(-1);q("mNext").onclick=()=>move(1);
q("mHelp").onclick=()=>{q("scan").hidden=false;q("scanBody").innerHTML=HELP;q("scanTitle").textContent="So funktioniert die LernApp";};
q("mScan").onclick=()=>refresh();
q("mKey").onclick=()=>{q("scan").hidden=false;q("scanTitle").textContent="Claude-Bewertung";keyPanel(q("scanBody"));};
q("scanClose").onclick=()=>q("scan").hidden=true;

const HELP=`<p>Jeder Kurs ist eine eigene Pixelwelt: ein Gebiet pro Kapitel, in jedem Gebiet erklärt eine Tutorin den Stoff in kurzen Lektionen, danach fragen dich die Monster im Gras ab.</p>
<h3>Wann hast du bestanden?</h3><ul>
<li><b>Frage gemeistert</b> = zweimal hintereinander richtig. Ein Fehler setzt sie zurück. Rechenaufgaben kommen jedes Mal mit neuen Zahlen.</li>
<li><b>Arena</b> öffnet erst, wenn alle Fragen des Gebiets sitzen (und ggf. die Code-Werkstatt gelöst ist): 8 Treffer, höchstens 1 Fehler.</li>
<li><b>Klausur-Simulation</b> nach allen Orden: ca. 30 Fragen aus allen Kapiteln, keine Tipps. Bestanden ab 85 % gesamt und 70 % in jedem Kapitel.</li>
<li>Gemeistertes wird nach 3, 7, 14 und 30 Tagen wieder fällig. <b>Klausurreife</b> = 60 % „frisch gemeisterter Stoff“ + 40 % bestes Simulationsergebnis der letzten 14 Tage. <b>Klausurreif ✓</b> heißt: Simulation bestanden und ≥ 90 % sitzt frisch.</li></ul>
<h3>Ordner prüfen</h3><p>Wähle deinen Ordner <b>WiSe2627</b>. Die App vergleicht ihn mit den Dateien, aus denen die Kurse gebaut wurden, zeigt dir neue Folien oder Übungen und schreibt dir einen fertigen Auftrag, den du Claude schicken kannst. Claude baut daraus neue Lektionen und Fragen und lädt sie ins Repo.</p>
<p class="dim2">Steuerung: ← → Kurs wählen · Enter starten · R Ordner prüfen. Dein Spielstand liegt nur in diesem Browser.</p>`;

// ---------- Ordner prüfen ----------
const EXT=/\.(pdf|zip|ipynb|py|png|jpe?g|txt|md|pptx?|docx?|xlsx?|csv|json|html?)$/i;
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open("lernapp",1);r.onupgradeneeded=()=>r.result.createObjectStore("kv");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});}
async function idbGet(k){const d=await idb();return new Promise(res=>{const r=d.transaction("kv").objectStore("kv").get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>res(null);});}
async function idbSet(k,v){const d=await idb();return new Promise(res=>{const t=d.transaction("kv","readwrite");t.objectStore("kv").put(v,k);t.oncomplete=res;t.onerror=res;});}
async function walkHandle(h){
 const out=[];
 async function rec(dir,path,depth){
  for await(const [name,e] of dir.entries()){
   if(name.startsWith("."))continue;
   if(e.kind==="directory"){if(depth<4)await rec(e,path.concat(name),depth+1);}
   else{let size=0,mt=0;try{const f=await e.getFile();size=f.size;mt=f.lastModified;}catch(_){}
    out.push({seg:path.concat(name),size,mt});}
  }
 }
 await rec(h,[],0);return {root:h.name,files:out};
}
function viaInput(){
 return new Promise(res=>{
  const inp=document.createElement("input");inp.type="file";inp.multiple=true;inp.webkitdirectory=true;inp.style.display="none";document.body.appendChild(inp);
  inp.onchange=()=>{const fs=[...inp.files];inp.remove();if(!fs.length)return res(null);
   const root=fs[0].webkitRelativePath.split("/")[0];
   res({root,files:fs.filter(f=>!f.name.startsWith(".")).map(f=>({seg:f.webkitRelativePath.split("/").slice(1),size:f.size,mt:f.lastModified}))});};
  inp.oncancel=()=>{inp.remove();res(null);};
  inp.click();
 });
}
async function pick(){
 if(window.showDirectoryPicker){
  try{
   let h=await idbGet("dir").catch(()=>null);
   if(h){let p=await h.queryPermission({mode:"read"});if(p!=="granted")p=await h.requestPermission({mode:"read"});if(p!=="granted")h=null;}
   if(!h){h=await showDirectoryPicker({id:"wise2627",mode:"read"});await idbSet("dir",h).catch(()=>{});}
   return await walkHandle(h);
  }catch(e){if(e&&e.name==="AbortError")return null;}
 }
 return viaInput();
}
function analyze(scan){
 const ack=new Set(LS.get("lernapp-ack",[]));
 const res={root:scan.root,courses:{},other:{}};
 const byFolder=new Map(COURSES.map(c=>[norm(c.folder),c]));
 const rootCourse=byFolder.get(norm(scan.root));
 for(const f of scan.files){
  let c,top,rel;
  if(rootCourse){c=rootCourse;rel=f.seg;}
  else{if(f.seg.length<2)continue;top=f.seg[0];c=byFolder.get(norm(top));rel=f.seg.slice(1);}
  const name=f.seg[f.seg.length-1];if(!EXT.test(name))continue;
  if(c){const known=new Set(c.known.map(norm));const key=c.id+"/"+norm(name);
   if(known.has(norm(name))||ack.has(key))continue;
   (res.courses[c.id]=res.courses[c.id]||[]).push({name,rel:rel.join("/"),size:f.size,mt:f.mt,key});}
  else if(top){const key="dir:"+norm(top);if(ack.has(key))continue;(res.other[top]=res.other[top]||{key,files:[]}).files.push({name,rel:rel.join("/"),size:f.size,mt:f.mt});}
 }
 return res;
}
const mb=b=>b>1e6?(b/1e6).toFixed(1).replace(".",",")+" MB":Math.max(1,Math.round(b/1e3))+" kB";
const dt=t=>t?new Date(t).toLocaleDateString("de-DE"):"";
let RES=null;
async function refresh(){
 q("scan").hidden=false;q("scanTitle").textContent="Ordner prüfen";
 q("scanBody").innerHTML=`<p>Wähle deinen Kursordner <b>WiSe2627</b> (oder einen einzelnen Kursordner darin). Die Dateien werden nur hier im Browser verglichen, nichts wird hochgeladen.</p><div class="sacts"><button class="mbtn pri" id="pickBtn">Ordner auswählen</button></div><p class="dim2" id="pickSt"></p>`;
 q("pickBtn").onclick=async()=>{q("pickSt").textContent="Lese Ordner …";
  let scan=null;try{scan=await pick();}catch(e){q("pickSt").textContent="Fehler: "+e.message;return;}
  if(!scan){q("pickSt").textContent="Kein Ordner gewählt.";return;}
  RES=analyze(scan);
  const nw={};COURSES.forEach(c=>nw[c.id]=(RES.courses[c.id]||[]).map(f=>f.name));
  LS.set("lernapp-scan",{t:Date.now(),new:nw});render();showRes();};
}
function showRes(){
 const r=RES,cs=COURSES.filter(c=>r.courses[c.id]),ot=Object.keys(r.other);
 let h=`<p>Ordner <b>${esc(r.root)}</b> geprüft.</p>`;
 if(!cs.length&&!ot.length){h+=`<p><b>Alles aktuell.</b> Es gibt keine Dateien, die noch nicht im Spiel sind.</p>`;q("scanBody").innerHTML=h;return;}
 cs.forEach(c=>{h+=`<h3>${esc(c.title)} <span class="dim2">(${r.courses[c.id].length} neu)</span></h3><ul class="flist">${r.courses[c.id].map((f,i)=>`<li><label><input type="checkbox" checked data-k="${esc(f.key)}" data-c="${c.id}" data-i="${i}"> ${esc(f.rel)} <span class="dim2">${mb(f.size)} · ${dt(f.mt)}</span></label></li>`).join("")}</ul>`;});
 if(ot.length)h+=`<h3>Ordner ohne Kurs</h3><p class="dim2">Soll daraus ein neuer Kurs werden? Haken setzen, dann steht es im Auftrag.</p><ul class="flist">${ot.map(n=>`<li><label><input type="checkbox" data-k="${esc(r.other[n].key)}" data-o="${esc(n)}"> ${esc(n)} <span class="dim2">${r.other[n].files.length} Dateien</span></label></li>`).join("")}</ul>`;
 h+=`<h3>Auftrag für Claude</h3><p class="dim2">Kopieren und Claude schicken. Claude liest die Dateien, baut Lektionen und Fragen und lädt alles ins Repo.</p><textarea id="prompt" rows="12" readonly></textarea>
 <div class="sacts"><button class="mbtn pri" id="cpy">Auftrag kopieren</button><button class="mbtn" id="ackBtn">Markierte ausblenden</button></div><p class="dim2" id="cpySt"></p>`;
 q("scanBody").innerHTML=h;
 const upd=()=>q("prompt").value=promptText();
 q("scanBody").querySelectorAll("input[type=checkbox]").forEach(x=>x.onchange=upd);upd();
 q("cpy").onclick=async()=>{const t=q("prompt");try{await navigator.clipboard.writeText(t.value);q("cpySt").textContent="Kopiert ✓";}catch(e){t.select();try{document.execCommand("copy");q("cpySt").textContent="Kopiert ✓";}catch(_){q("cpySt").textContent="Bitte den Text markieren und mit ⌘C kopieren.";}}};
 q("ackBtn").onclick=()=>{const a=new Set(LS.get("lernapp-ack",[]));q("scanBody").querySelectorAll("input:checked").forEach(x=>a.add(x.dataset.k));LS.set("lernapp-ack",[...a]);
  const sc=LS.get("lernapp-scan",{new:{}});q("scanBody").querySelectorAll("input:checked[data-c]").forEach(x=>{const l=sc.new[x.dataset.c]||[];sc.new[x.dataset.c]=l.filter(n=>n!==r.courses[x.dataset.c][+x.dataset.i].name);});LS.set("lernapp-scan",sc);
  q("scan").hidden=true;render();};
}
function promptText(){
 const r=RES,box=[...q("scanBody").querySelectorAll("input:checked")];
 const per={},oth=[];
 box.forEach(x=>{if(x.dataset.c){(per[x.dataset.c]=per[x.dataset.c]||[]).push(r.courses[x.dataset.c][+x.dataset.i]);}else if(x.dataset.o)oth.push(x.dataset.o);});
 if(!Object.keys(per).length&&!oth.length)return "Nichts ausgewählt.";
 let t=`Hallo Claude! Bitte aktualisiere meine LernApp (GitHub-Repo lucashcandido/lernapp).\nIn meinem Ordner „${r.root}“ (Desktop) gibt es neue Dateien:\n`;
 COURSES.forEach(c=>{if(!per[c.id])return;t+=`\n• ${c.title} → Kurs „${c.id}“ (courses/${c.id}/), Ordner „${c.folder}“:\n`+per[c.id].map(f=>`   – ${f.rel} (${mb(f.size)}, ${dt(f.mt)})`).join("\n")+"\n";});
 oth.forEach(n=>{t+=`\n• Neuer Ordner „${n}“ → bitte als neuen Kurs anlegen:\n`+r.other[n].files.slice(0,25).map(f=>`   – ${f.rel} (${mb(f.size)})`).join("\n")+(r.other[n].files.length>25?`\n   – … und ${r.other[n].files.length-25} weitere`:"")+"\n";});
 t+=`\nBitte:\n1. Lies die neuen Dateien vollständig.\n2. Baue daraus Lektionen, die kein Vorwissen voraussetzen (Schritt für Schritt, mit konkreten Beispielen), und Fragen dazu – auch Rechenaufgaben mit Zufallszahlen. Neue Kapitel werden neue Gebiete. Bei Programmieraufgaben nur Erklärungen, Tipps und Tests in der Code-Werkstatt, keine fertigen Lösungen (die zählen zur Zulassung).\n3. Trage die Dateien in courses/registry.js unter „known“ ein (Spielstände bleiben erhalten: neue Fragen nur ans Ende einer Lektion oder in neue Lektionen).\n4. Teste alles, pushe es ins Repo und aktualisiere das Artifact.\nDie Bestehensregeln bleiben: 2× richtig in Folge, Arena 8 Treffer bei max. 1 Fehler, Klausur-Simulation ≥ 85 % gesamt und ≥ 70 % pro Kapitel.`;
 return t;
}

// ---------- Start ----------
const h=location.hash.slice(1),c0=COURSES.find(c=>c.id===h);
if(c0)start(c0);else{q("menu").hidden=false;render();}
})();

// ===== Claude-Bewertung außerhalb von claude.ai (GitHub Pages, lokal): eigener API-Key =====
const KEYK="lernapp-claude-key";
function apiKey(){try{return localStorage.getItem(KEYK)||"";}catch(e){return "";}}
async function apiAsk(prompt,key){
 const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key||apiKey(),"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},
  body:JSON.stringify({model:"claude-sonnet-5-5",max_tokens:700,messages:[{role:"user",content:prompt}]})});
 if(!r.ok){let m="";try{m=(await r.json()).error.message;}catch(e){}const e=new Error(m||("HTTP "+r.status));e.code=r.status===401?"API-Key ungültig":r.status===429?"Limit erreicht":r.status===400&&/credit/i.test(m)?"kein Guthaben":"HTTP "+r.status;throw e;}
 const j=await r.json();const t=(j.content||[]).map(c=>c.text||"").join("");const m=t.match(/\{[\s\S]*\}/);
 if(!m){const e=new Error("parse");e.code="Antwort unlesbar";throw e;}return JSON.parse(m[0]);}
function keyPanel(el,done){const k=apiKey(),inClaude=!!(window.claude&&window.claude.use);const T=(de,en)=>(typeof langEN==="function"&&langEN())?en:de;
 const e=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
 el.innerHTML=T(`<p>In der Artifact-Version auf claude.ai bewertet Claude deine Freitext-Antworten automatisch. ${inClaude?"<b>Du bist gerade dort – hier ist nichts zu tun.</b>":"Hier (GitHub Pages oder lokal) geht das nur mit einem <b>eigenen API-Key</b> von Anthropic."}</p>
 <ul><li>Den Key bekommst du in der <b>Anthropic Console</b> (console.anthropic.com → API Keys). Die API wird <b>separat vom Claude-Abo</b> abgerechnet. Eine Bewertung kostet grob unter einem Cent.</li>
 <li>Lege dort am besten ein <b>Ausgabenlimit</b> fest und nutze einen eigenen Key nur für die LernApp.</li>
 <li>Der Key bleibt <b>nur in diesem Browser</b> gespeichert und wird nur an api.anthropic.com geschickt – nie ins Repo. Auf fremden oder geteilten Rechnern bitte nicht eintragen.</li></ul>`,`<p>In the artifact version on claude.ai, Claude grades your free-text answers automatically. ${inClaude?"<b>You are there right now – nothing to do here.</b>":"Here (GitHub Pages or local) that only works with your <b>own API key</b> from Anthropic."}</p>
 <ul><li>You get the key in the <b>Anthropic Console</b> (console.anthropic.com → API Keys). The API is billed <b>separately from the Claude subscription</b>. One grading costs roughly less than a cent.</li>
 <li>Best set a <b>spending limit</b> there and use a separate key just for the LernApp.</li>
 <li>The key is stored <b>only in this browser</b> and is only sent to api.anthropic.com – never to the repo. Please don't enter it on shared or other people's computers.</li></ul>`)+`
 <p>Status: <b id="kst">${k?T("Key gespeichert","Key saved")+" (…"+e(k.slice(-4))+")":T("kein Key gespeichert","no key saved")}</b></p>
 <input id="kin" type="password" autocomplete="off" placeholder="sk-ant-…" style="width:100%;font:15px ui-monospace,Menlo,monospace;padding:8px;border-radius:8px;border:2px solid #3a4a7a;background:#fff;color:#1b1c1f">
 <div class="acts" style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><button class="mbtn btn" id="ksave">${T("Speichern & testen","Save & test")}</button>${k?`<button class="mbtn btn" id="kdel">${T("Key entfernen","Remove key")}</button>`:""}${done?`<button class="mbtn btn" id="kok">${T("Fertig","Done")}</button>`:""}</div><p id="kmsg"></p>`;
 const msg=t=>el.querySelector("#kmsg").innerHTML=t;
 el.querySelector("#ksave").onclick=async()=>{const v=el.querySelector("#kin").value.trim()||k;if(!v)return msg(T("Bitte einen Key eintragen.","Please enter a key."));
  msg(T("Teste …","Testing …"));try{await apiAsk('Antworte nur mit diesem JSON: {"ok":true}',v);try{localStorage.setItem(KEYK,v);}catch(x){}msg(T("✓ Funktioniert! Freitext-Antworten bewertet ab jetzt Claude. (Eine bereits offene Frage noch nicht.)","✓ Works! Claude now grades your free-text answers. (Not a question that is already open.)"));
   el.querySelector("#kst").textContent=T("Key gespeichert","Key saved")+" (…"+v.slice(-4)+")";if(window.onKeyChange)onKeyChange();}
  catch(x){msg(T("✗ Test fehlgeschlagen: ","✗ Test failed: ")+e(x.code||x.message)+(x.message&&x.code!==x.message?" – "+e(x.message):"")+T(". Der Key wurde nicht gespeichert.",". The key was not saved."));}};
 if(el.querySelector("#kdel"))el.querySelector("#kdel").onclick=()=>{try{localStorage.removeItem(KEYK);}catch(x){}if(window.onKeyChange)onKeyChange();keyPanel(el,done);};
 if(el.querySelector("#kok"))el.querySelector("#kok").onclick=done;}

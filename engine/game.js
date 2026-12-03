// ===== LernApp-Engine: läuft für jeden Kurs (COURSE, CH, LES, QS, BOSS, STARTER, GOLEM kommen aus courses/<id>/) =====
if(typeof WSX==="undefined"){window.WSX=[];window.WS=null;window.codeFor=()=>null;window.exDone=()=>true;window.tDone=()=>true;window.openWS=()=>{};}
const CO=Object.assign({town:"Lernstadt",prof:"Professorin",hero:"Lucas",water:"Das Wasser glitzert.",prep:{},home:["Zuhause."],help:"",brand:"Lernmon"},COURSE);
document.title=CO.brand+" – "+CO.title;
document.querySelector(".top h1").textContent=CO.brand;
if(CO.shell){document.documentElement.style.setProperty("--shell",CO.shell);document.documentElement.style.setProperty("--shell2",CO.shell2||CO.shell);}
document.querySelector(".help").innerHTML=CO.help;

// Stabile Fragen-IDs: Lektion + laufende Nummer (neue Fragen am Ende einer Lektion verschieben nichts)
{const cnt={};QS.forEach(q=>{cnt[q.l]=(cnt[q.l]||0)+1;q.id=q.l+"."+cnt[q.l];});}

// ===== Zustand =====
const KEY="lernapp-"+CO.id+"-v1";
const DAY=864e5;
const DEF={x:8,y:7,dir:"d",hp:100,xp:0,badges:[],st:{},spawn:[8,8],intro:false,won:false,learned:[],sims:[]};
let S=JSON.parse(JSON.stringify(DEF));
try{
 const raw=localStorage.getItem(KEY);
 if(raw)S=Object.assign(S,JSON.parse(raw));
 else if(CO.legacyKey&&localStorage.getItem(CO.legacyKey)){
  // Alter Spielstand (EMLmon): Fortschritt übernehmen. Wer eine Frage zuletzt richtig hatte, braucht jetzt noch EINE richtige Antwort.
  const old=JSON.parse(localStorage.getItem(CO.legacyKey));const st={};
  Object.entries(old.st||{}).forEach(([i,s])=>{const q=QS[+i];if(q)st[q.id]={c:s.c||0,w:s.w||0,r:s.last===1?1:0,t:0};});
  S=Object.assign(S,old,{st,sims:[],migrated:true});
 }
}catch(e){}
S.sims=S.sims||[];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const lvl=()=>5+Math.floor(S.xp/50);
const chQ=ch=>QS.filter(q=>q.ch===ch);
// Gemeistert = zweimal hintereinander richtig. Ein Fehler setzt die Serie auf 0.
const isM=q=>{const s=S.st[q.id];return !!(s&&s.r>=2);};
const IV=[0,0,3,7,14,30];
const isDue=q=>{const s=S.st[q.id];if(!s||s.r<2)return false;return Date.now()-(s.t||0)>IV[Math.min(5,s.r)]*DAY;};
const fresh=q=>isM(q)&&!isDue(q);
const mastery=ch=>{const l=chQ(ch);return [l.filter(isM).length,l.length];};
const lesOf=ch=>LES.filter(l=>l.ch===ch);
const lesById=id=>LES.find(l=>l.id===id);
const isL=id=>S.learned.includes(id);
const lq=ch=>chQ(ch).filter(q=>isL(q.l));
const lesQ=id=>QS.filter(q=>q.l===id);
const lesM=id=>{const l=lesQ(id);return [l.filter(isM).length,l.length];};
const nextL=ch=>lesOf(ch).find(l=>!isL(l.id));
const lastL=ch=>{const l=lesOf(ch).filter(x=>isL(x.id));return l[l.length-1];};
const readyNext=ch=>{const n=nextL(ch);if(!n)return false;return lq(ch).every(isM);};
const NCH=CH.length-1,ARENA=NCH+1;
const PASS={tot:.85,ch:.7,days:14};
function reife(){
 const f=QS.filter(fresh).length/QS.length,now=Date.now(),rec=S.sims.filter(x=>now-x.t<PASS.days*DAY);
 const best=rec.reduce((a,x)=>Math.max(a,x.p),0),passed=rec.some(x=>x.pass);
 return {pct:Math.round(100*(.6*f+.4*best)),fresh:f,best,passed,ready:passed&&f>=.9};
}
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(S));
  const sum=JSON.parse(localStorage.getItem("lernapp-summary")||"{}"),r=reife();
  sum[CO.id]={reife:r.pct,ready:r.ready,passed:r.passed,badges:S.badges.length,nb:NCH,mastered:QS.filter(isM).length,total:QS.length,les:S.learned.length,nles:LES.length,last:Date.now()};
  localStorage.setItem("lernapp-summary",JSON.stringify(sum));
 }catch(e){}
}

// ===== Karte =====
const T=16,VW=15,VH=11,ZW=22,ZH=14,NZ=NCH+2,MW=ZW*NZ,MH=ZH;
const map=[],buildings=[],npcs=[],signs={};
function rng(seed){return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function rect(x1,y1,x2,y2,c){for(let y=y1;y<=y2;y++)for(let x=x1;x<=x2;x++)map[y][x]=c;}
function bld(x,y,w,h,roof,dx,kind,ch){buildings.push({x,y,w,h,roof,dx,dy:y+h-1,kind,ch});rect(x,y,x+w-1,y+h-1,"B");map[y+h-1][dx]="D";}
for(let y=0;y<MH;y++)map.push(Array(MW).fill("g"));
for(let z=0;z<NZ;z++){
 const x0=z*ZW,r=rng(z*97+5+CO.id.length*13);
 for(let x=x0;x<x0+ZW;x++){map[0][x]="T";map[ZH-1][x]="T";if(r()<.55)map[1][x]="T";if(r()<.55)map[ZH-2][x]="T";map[7][x]="p";}
 if(z<NZ-1){const gx=x0+ZW-1;for(let y=0;y<MH;y++)map[y][gx]="T";map[7][gx]=z===0?"p":"X";}
 if(z===0)for(let y=0;y<MH;y++)map[y][0]="T";
 if(z===NZ-1)for(let y=0;y<MH;y++)map[y][MW-1]="T";
 if(z===0){
  bld(3,2,5,3,"#e04a3f",5,"heal");map[5][5]=map[6][5]="p";
  bld(13,2,5,3,"#3d8fd6",15,"home");map[5][15]=map[6][15]="p";
  rect(3,10,6,11,"w");
  npcs.push({x:9,y:6,kind:"prof",shirt:"#f4f1ea",cap:"#7a7f87"});
  npcs.push({x:12,y:9,kind:"rep",shirt:"#8c96a3",cap:"#2f3c99"});
  map[8][19]="s";signs["19,8"]=`→ Route 1: ${CH[1].zone}. Hier beginnt der Stoff.`;
  map[8][4]="s";signs["4,8"]=CO.townSign||CO.town;
 }else if(z<=NCH){
  const c=CH[z];
  rect(x0+2,2,x0+8,5,"t");rect(x0+2,9,x0+9,11,"t");
  if(codeFor(z)){bld(x0+13,9,5,2,"#2a2a30",x0+15,"code",z);for(let y=8;y<=11;y++)map[y][x0+12]="p";for(let x=x0+12;x<=x0+15;x++)map[11][x]="p";rect(x0+18,10,x0+19,11,"t");}
  else rect(x0+12,10,x0+19,11,"t");
  if(z%3===2)rect(x0+10,2,x0+11,4,"w");
  if(z%3===0){map[5][x0+11]="T";map[9][x0+11]="T";map[4][x0+10]="T";}
  bld(x0+13,2,6,3,c.mon.col,x0+15,"gym",z);map[5][x0+15]=map[6][x0+15]="p";
  npcs.push({x:x0+2,y:6,kind:"tutor",ch:z,shirt:c.mon.col,cap:c.mon.col2});
  map[8][x0+4]="s";signs[(x0+4)+",8"]=`Gebiet ${z}: ${c.zone}. Thema: ${c.t}. Arenaleitung: ${c.leader}.`;
 }else{
  bld(x0+6,2,10,4,"#3b3f4a",x0+11,"final",0);map[6][x0+11]="p";
  npcs.push({x:x0+2,y:6,kind:"tutor",ch:ARENA,shirt:"#3b3f4a",cap:"#f2c230"});
  map[8][x0+4]="s";signs[(x0+4)+",8"]=`Klausur-Arena. Nur wer alle ${NCH} Orden trägt, darf zur Klausur-Simulation.`;
 }
 for(let y=2;y<ZH-2;y++)for(let x=x0+1;x<x0+ZW-1;x++)if(map[y][x]==="g"&&r()<.05)map[y][x]="f";
}
const zoneOf=x=>Math.floor(x/ZW);
const npcAt=(x,y)=>npcs.find(n=>n.x===x&&n.y===y);
function walk(x,y){if(x<0||y<0||x>=MW||y>=MH)return false;const t=map[y][x];
 if(t==="X")return S.badges.includes(zoneOf(x));
 return "gtpf".includes(t)&&!npcAt(x,y);}

// ===== Zeichnen =====
const cv=$("cv"),cx=cv.getContext("2d");cx.imageSmoothingEnabled=false;
function R(x,y,w,h,c){cx.fillStyle=c;cx.fillRect(x,y,w,h);}
function tile(t,X,Y,x,y,tm){
 R(X,Y,T,T,"#78c850");
 if(t==="g"){if((x*7+y*13)%5===0){R(X+4,Y+5,1,2,"#5fa83c");R(X+10,Y+11,1,2,"#5fa83c");}}
 else if(t==="f"){R(X+5,Y+5,2,2,(x+y)%2?"#f7f0f0":"#f2c230");R(X+10,Y+9,2,2,"#ef7fb1");R(X+6,Y+7,1,2,"#4f9a35");}
 else if(t==="t"){R(X,Y,T,T,"#5aa83a");for(let i=0;i<4;i++){const bx=X+1+i*4,by=Y+((i%2)?3:9);R(bx,by,1,5,"#2f6e22");R(bx+1,by-1,1,4,"#3d8a2a");R(bx+2,by,1,5,"#2f6e22");}}
 else if(t==="p"||t==="X"){R(X,Y,T,T,"#e6cf96");if((x+y*3)%4===0)R(X+3,Y+9,2,1,"#c9ae6d");if((x*5+y)%6===1)R(X+11,Y+4,2,1,"#c9ae6d");
  if(t==="X"&&!S.badges.includes(zoneOf(x))){R(X+2,Y+3,12,4,"#fff");for(let i=0;i<3;i++)R(X+3+i*4,Y+3,2,4,"#d23b33");R(X+2,Y+7,2,8,"#555");R(X+12,Y+7,2,8,"#555");}}
 else if(t==="w"){R(X,Y,T,T,"#4a9de0");const o=Math.floor(tm/300+x)%4;R(X+2+o,Y+4,5,1,"#9fd0f5");R(X+8-o,Y+11,5,1,"#9fd0f5");}
 else if(t==="T"){R(X+6,Y+10,4,6,"#7a4a24");cx.fillStyle="#2e6b2e";cx.beginPath();cx.arc(X+8,Y+7,7.5,0,7);cx.fill();cx.fillStyle="#3f8f3a";cx.beginPath();cx.arc(X+6,Y+5,4,0,7);cx.fill();R(X+5,Y+3,2,1,"#6cc062");}
 else if(t==="s"){R(X+7,Y+8,2,7,"#7a4a24");R(X+2,Y+2,12,7,"#a8703a");R(X+3,Y+3,10,5,"#d6a465");R(X+4,Y+5,8,1,"#7a4a24");}
}
function drawB(b,ox,oy){
 const X=b.x*T-ox,Y=b.y*T-oy,W=b.w*T,H=b.h*T;
 R(X+2,Y+H-2,W,4,"rgba(0,0,0,.18)");
 R(X,Y+T*.9,W,H-T*.9,"#f2ecdf");R(X,Y+H-3,W,3,"#cfc6b3");
 R(X-2,Y,W+4,T*1.2,b.roof);R(X-2,Y+T*1.2-3,W+4,3,"rgba(0,0,0,.25)");R(X,Y+2,W,2,"rgba(255,255,255,.25)");
 for(let i=0;i<b.w;i++){const wx=b.x+i;if(wx===b.dx)continue;if(b.h>2)R(wx*T-ox+4,Y+T*1.6,8,6,"#7cc3ea");}
 const D=b.dx*T-ox;R(D+3,Y+H-11,10,11,"#5a3a22");R(D+3,Y+H-11,10,2,"#3b2414");
 if(b.kind==="gym"||b.kind==="final"){cx.fillStyle="#fff";cx.beginPath();cx.arc(X+W/2,Y+T*.6,6,0,7);cx.fill();cx.fillStyle=b.roof;cx.font='7px "Press Start 2P",monospace';cx.textAlign="center";cx.textBaseline="middle";cx.fillText(b.kind==="final"?"★":String(b.ch),X+W/2+.5,Y+T*.6+1);}
 if(b.kind==="code"){R(X+W/2-12,Y+3,24,10,"#f2c230");cx.fillStyle="#2a2a30";cx.font='7px "Press Start 2P",monospace';cx.textAlign="center";cx.textBaseline="middle";cx.fillText("py",X+W/2,Y+8.5);}
 if(b.kind==="heal"){R(X+W/2-1,Y+3,3,9,"#fff");R(X+W/2-4,Y+6,9,3,"#fff");}
}
function person(X,Y,dir,shirt,cap,step){
 R(X+3,Y+14,10,2,"rgba(0,0,0,.2)");
 const lg=step?2:0;R(X+5,Y+11,2,4-(lg?1:0),"#2a2a40");R(X+9,Y+11,2,4-(lg?0:1),"#2a2a40");
 R(X+4,Y+7,8,5,shirt);R(X+4,Y+11,8,1,"rgba(0,0,0,.2)");
 R(X+4,Y+2,8,6,"#f5c99b");R(X+3,Y+1,10,3,cap);
 if(dir==="d"){R(X+6,Y+5,1,1,"#222");R(X+9,Y+5,1,1,"#222");R(X+3,Y+4,10,1,cap);}
 else if(dir==="u"){R(X+4,Y+2,8,4,cap);}
 else if(dir==="l"){R(X+5,Y+5,1,1,"#222");R(X+1,Y+3,4,1,cap);}
 else{R(X+10,Y+5,1,1,"#222");R(X+11,Y+3,4,1,cap);}
}
const P={x:S.x,y:S.y,dir:S.dir,mv:false,t:0,fx:0,fy:0,step:0};
if(!(P.x>=0&&P.y>=0&&P.x<MW&&P.y<MH&&walk(P.x,P.y))){P.x=8;P.y=7;}
function draw(tm){
 const px=P.mv?(P.fx+(P.x-P.fx)*P.t):P.x,py=P.mv?(P.fy+(P.y-P.fy)*P.t):P.y;
 const ox=Math.round(Math.max(0,Math.min(px*T-(VW*T-T)/2,MW*T-VW*T))),oy=Math.round(Math.max(0,Math.min(py*T-(VH*T-T)/2,MH*T-VH*T)));
 const x1=Math.floor(ox/T),y1=Math.floor(oy/T);
 for(let y=y1;y<=y1+VH&&y<MH;y++)for(let x=x1;x<=x1+VW&&x<MW;x++){const t=map[y][x];if(t!=="B"&&t!=="D")tile(t,x*T-ox,y*T-oy,x,y,tm);else R(x*T-ox,y*T-oy,T,T,"#78c850");}
 buildings.forEach(b=>{if((b.x+b.w)*T>ox&&b.x*T<ox+VW*T)drawB(b,ox,oy);});
 npcs.forEach(n=>{if(n.x*T>ox-T&&n.x*T<ox+VW*T)person(n.x*T-ox,n.y*T-oy,"d",n.shirt,n.cap,0);});
 person(Math.round(px*T-ox),Math.round(py*T-oy),P.dir,"#2f6bd6","#d23b33",P.mv&&P.t>.3&&P.t<.8?P.step:0);
 if(map[Math.round(py)][Math.round(px)]==="t"&&!P.mv){const X=Math.round(px*T-ox),Y=Math.round(py*T-oy);for(let i=0;i<4;i++){R(X+1+i*4,Y+11,1,5,"#2f6e22");R(X+2+i*4,Y+10,1,6,"#3d8a2a");}}
}

// ===== Monster-Sprites =====
function drawMon(c,m,flip){
 const g=c.getContext("2d"),s=c.width/100;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);
 g.setTransform(flip?-s:s,0,0,s,flip?c.width:0,0);g.lineWidth=2.5;g.strokeStyle="rgba(20,20,25,.75)";g.lineJoin="round";
 const F=(col)=>{g.fillStyle=col;g.fill();g.stroke();};
 g.fillStyle="rgba(0,0,0,.18)";g.beginPath();g.ellipse(50,90,30,6,0,0,7);g.fill();
 let eyes=[[41,50],[59,50]],belly=[50,68];
 if(m.shape==="blob"){g.beginPath();g.ellipse(36,30,7,10,-.4,0,7);F(m.col2);g.beginPath();g.ellipse(64,30,7,10,.4,0,7);F(m.col2);
  g.beginPath();g.ellipse(50,60,31,27,0,0,7);F(m.col);g.beginPath();g.ellipse(36,86,9,5,0,0,7);F(m.col2);g.beginPath();g.ellipse(64,86,9,5,0,0,7);F(m.col2);}
 else if(m.shape==="duck"){g.beginPath();g.ellipse(56,66,30,21,0,0,7);F(m.col);g.beginPath();g.arc(38,38,17,0,7);F(m.col);
  g.beginPath();g.moveTo(22,36);g.lineTo(6,42);g.lineTo(22,48);g.closePath();F(m.col2);g.beginPath();g.ellipse(76,58,12,8,-.5,0,7);F(m.col2);
  g.beginPath();g.ellipse(46,88,7,3,0,0,7);F(m.col2);g.beginPath();g.ellipse(64,88,7,3,0,0,7);F(m.col2);eyes=[[33,33],[45,33]];belly=[50,70];}
 else if(m.shape==="spike"){g.beginPath();for(let i=0;i<18;i++){const a=i/18*Math.PI*2-Math.PI/2,r=i%2?25:38;g.lineTo(50+Math.cos(a)*r,58+Math.sin(a)*r*.92);}g.closePath();F(m.col2);
  g.beginPath();g.arc(50,58,25,0,7);F(m.col);eyes=[[42,52],[58,52]];belly=[50,68];}
 else if(m.shape==="ghost"){g.beginPath();g.moveTo(20,84);g.lineTo(20,52);g.arc(50,52,30,Math.PI,0);g.lineTo(80,84);for(let i=0;i<4;i++){g.quadraticCurveTo(76-i*15,76,72-i*15,84);}g.closePath();F(m.col);
  g.beginPath();g.ellipse(16,62,6,10,.5,0,7);F(m.col2);g.beginPath();g.ellipse(84,62,6,10,-.5,0,7);F(m.col2);eyes=[[40,46],[60,46]];belly=[50,66];}
 else if(m.shape==="dragon"){g.beginPath();g.moveTo(38,52);g.lineTo(4,18);g.lineTo(14,46);g.lineTo(30,64);g.closePath();F(m.col2);g.beginPath();g.moveTo(62,52);g.lineTo(96,18);g.lineTo(86,46);g.lineTo(70,64);g.closePath();F(m.col2);
  g.beginPath();g.moveTo(70,78);g.quadraticCurveTo(96,84,92,62);g.lineTo(86,70);g.quadraticCurveTo(84,78,68,72);F(m.col2);
  g.beginPath();g.ellipse(50,66,24,22,0,0,7);F(m.col);g.beginPath();g.moveTo(40,24);g.lineTo(36,10);g.lineTo(46,20);F("#f4f1ea");g.beginPath();g.moveTo(60,24);g.lineTo(64,10);g.lineTo(54,20);F("#f4f1ea");
  g.beginPath();g.arc(50,36,16,0,7);F(m.col);eyes=[[44,34],[56,34]];belly=[50,70];}
 else{g.beginPath();g.moveTo(26,30);g.lineTo(16,14);g.lineTo(34,26);F("#f4f1ea");g.beginPath();g.moveTo(74,30);g.lineTo(84,14);g.lineTo(66,26);F("#f4f1ea");
  g.beginPath();g.roundRect(20,26,60,58,10);F(m.col);g.beginPath();g.roundRect(26,30,48,10,5);g.fillStyle="rgba(255,255,255,.25)";g.fill();
  g.beginPath();g.roundRect(26,84,12,6,3);F(m.col2);g.beginPath();g.roundRect(62,84,12,6,3);F(m.col2);eyes=[[40,50],[60,50]];belly=[50,70];}
 g.beginPath();g.ellipse(belly[0],belly[1]+2,15,11,0,0,7);g.fillStyle="rgba(255,255,255,.55)";g.fill();
 eyes.forEach(([x,y])=>{g.beginPath();g.arc(x,y,6,0,7);F("#fff");g.beginPath();g.arc(x+1.5,y+1,3,0,7);g.fillStyle="#15171c";g.fill();g.beginPath();g.arc(x+.5,y-1,1.2,0,7);g.fillStyle="#fff";g.fill();});
 g.save();if(flip){g.translate(belly[0],0);g.scale(-1,1);g.translate(-belly[0],0);}
 g.fillStyle=m.col2;g.font=`800 ${m.sym.length>2?11:15}px Nunito,sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText(m.sym,belly[0],belly[1]+2);g.restore();
}

// ===== Kopfzeile =====
function hud(){
 $("badges").innerHTML=CH.slice(1).map(c=>`<span class="bdg${S.badges.includes(c.n)?" on":""}" style="${S.badges.includes(c.n)?"background:"+c.mon.col:""}" title="Orden ${c.n}: ${esc(c.t)}">${c.n}</span>`).join("");
 const tot=QS.filter(isM).length,r=reife();
 $("lvl").innerHTML=`<span>${esc(STARTER.name)} Lv ${lvl()}</span><span>KP ${Math.max(0,S.hp)}/100</span><span>Gemeistert ${tot}/${QS.length}</span><span>Klausurreife ${r.pct} %${r.ready?" ✓":""}</span>`;
}

// ===== Dialog =====
let D=null;
function say(lines,cb,choices){D={lines:[].concat(lines),i:0,cb,choices};showD();}
function showD(){
 const dl=$("dialog");dl.hidden=false;$("dtext").innerHTML=D.lines[D.i];
 const last=D.i===D.lines.length-1;$("dch").innerHTML="";$("dmore").hidden=!!(last&&D.choices);
 if(last&&D.choices){D.choices.forEach(([lab,fn],k)=>{const b=document.createElement("button");b.className="btn"+(k===0?" pri":"");b.textContent=lab;b.onclick=e=>{e.stopPropagation();closeD();fn&&fn();};$("dch").appendChild(b);});}
}
function closeD(){$("dialog").hidden=true;D=null;}
function advD(){if(!D)return;if(D.i<D.lines.length-1){D.i++;showD();return;}if(D.choices)return;const cb=D.cb;closeD();cb&&cb();}
$("dialog").addEventListener("click",()=>{if(D&&!(D.i===D.lines.length-1&&D.choices))advD();});

let bannerT;function banner(txt){const b=$("banner");b.textContent=txt;b.classList.add("show");clearTimeout(bannerT);bannerT=setTimeout(()=>b.classList.remove("show"),2400);}

// ===== Interaktion =====
const DIRS={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
function heal(){S.hp=100;hud();save();}
function act(){
 const [dx,dy]=DIRS[P.dir],fx=P.x+dx,fy=P.y+dy;if(fy<0||fy>=MH)return;
 const n=npcAt(fx,fy);if(n)return talk(n);
 const t=map[fy][fx];
 if(t==="D"){const b=buildings.find(b=>b.dx===fx&&b.dy===fy);if(b)enter(b);return;}
 if(t==="s")return say(esc(signs[fx+","+fy]||""));
 if(t==="X"&&!S.badges.includes(zoneOf(fx))){const z=zoneOf(fx);return say(`Eine Schranke. Ein Schild: „Weiter nur mit dem Orden von <b>${esc(CH[z].leader)}</b> (Gebiet ${z}: ${esc(CH[z].t)}).“`);}
 if(t==="w")return say(esc(CO.water));
}
function mLine(ch){const [m,n]=mastery(ch);return `Gemeistert: <b>${m}/${n}</b> Fragen.`;}
function streakTxt(q){const s=S.st[q.id];if(!s)return "neu";if(isDue(q))return "fällig zur Wiederholung";if(s.r>=2)return "gemeistert";return s.r===1?"1× richtig – noch 1× zum Meistern":"offen";}
function talk(n){
 if(n.kind==="prof"){
  if(!S.intro)return intro();
  const tot=QS.filter(isM).length,r=reife();
  return say([`${esc(CO.prof)}: „Du hast ${S.badges.length} von ${NCH} Orden und ${tot} von ${QS.length} Fragen gemeistert. Deine <b>Klausurreife</b> liegt bei <b>${r.pct} %</b>.“`,
   "„Eine Frage gilt als gemeistert, wenn du sie <b>zweimal hintereinander</b> richtig beantwortet hast. Ein Fehler setzt die Serie auf null. Rechenfragen kommen jedes Mal mit neuen Zahlen – auswendig lernen hilft nicht.“",
   "„Gemeistertes wird nach 3, 7, 14 und 30 Tagen wieder <b>fällig</b>. Die Repetitorin dort unten stellt dir alles, was wackelt oder fällig ist.“",
   `„Klausurreif bist du, wenn du die <b>Klausur-Simulation</b> in der Arena mit mindestens 85 % insgesamt und 70 % in jedem Kapitel bestanden hast (in den letzten ${PASS.days} Tagen) und mindestens 90 % des Stoffs frisch sitzt.“`]);
 }
 if(n.kind==="rep")return review();
 if(n.kind==="tutor"){
  heal();S.spawn=[n.x,n.y+1];save();
  if(n.ch===ARENA){const r=reife();return say(["Tutor: „Dein "+esc(STARTER.name)+" ist geheilt.“",`„In der Arena wartet <b>${esc(BOSS.name)}</b> mit der Klausur-Simulation: Fragen aus allen ${NCH} Kapiteln, keine Tipps und keine Erklärungen bis zum Ende.“`,`„Bestanden ab 85 % gesamt und 70 % pro Kapitel. Bisher: ${S.sims.length} Versuche${r.best?`, bestes Ergebnis der letzten ${PASS.days} Tage ${Math.round(r.best*100)} %`:""}.“`]);}
  return tutor(n.ch);
 }
}
function tutor(ch){
 const c=CH[ch],nx=nextL(ch),cur=lastL(ch);
 if(!cur)return say([`Tutorin: „Willkommen ${(CO.prep||{})[ch]||"im"} <b>${esc(c.zone)}</b>! Hier lernst du <b>${esc(c.t)}</b>. Du musst nichts vorher wissen – ich erkläre dir alles Schritt für Schritt.“`,"„Wir fangen mit der ersten Lektion an. Lies in Ruhe, danach testen dich die Monster im hohen Gras genau dazu. Jede Frage musst du zweimal hintereinander richtig beantworten.“"],()=>teach(nx.id));
 if(nx&&readyNext(ch))return say(`Tutorin: „Alles aus Lektion ${cur.id} sitzt! Bereit für <b>Lektion ${nx.id}: ${esc(nx.title)}</b>?“`,null,[["Lektion starten",()=>teach(nx.id)],["Später",null]]);
 if(nx){const m=lq(ch).filter(isM).length,k=lq(ch).length;
  return say([`Tutorin: „Bevor die nächste Lektion kommt, übe im hohen Gras. Von den Fragen zu dem, was du schon gelernt hast, sitzen <b>${m}/${k}</b>.“`,"„Willst du eine Lektion nochmal lesen?“"],null,[[`Lektion ${cur.id} ansehen`,()=>openLesson(cur.id)],["Lernbuch",()=>openDex(ch)],["Nein",null]]);}
 const [m,k]=mastery(ch);
 if(m<k)return say([`Tutorin: „Du hast alle Lektionen dieses Gebiets gelernt. Gemeistert: <b>${m}/${k}</b> Fragen. Sobald alle sitzen, öffnet ${esc(c.leader)} die Arena.“`],null,[["Lernbuch",()=>openDex(ch)],["Weiter üben",null]]);
 const cx_=codeFor(ch);if(cx_&&!exDone(cx_.id))return say(`Tutorin: „Alle Fragen sitzen! Bevor ${esc(c.leader)} dich empfängt, löse noch die <b>${esc(cx_.title)}</b> in der Code-Werkstatt (dunkles Haus mit „py“-Schild).“`);
 return say(`Tutorin: „Alles gemeistert! Die Arena von ${esc(c.leader)} steht dir offen: 8 Treffer, höchstens 1 Fehler.“`,null,[["Lernbuch",()=>openDex(ch)],["Los",null]]);
}
function teach(id){openLesson(id,()=>{if(!isL(id))S.learned.push(id);save();hud();
 const l=lesById(id);say(`Tutorin: „Gut gemacht! Lektion ${id} ist in deinem Lernbuch. Im hohen Gras fragen dich die ${esc(CH[l.ch].mon.name)} jetzt genau dazu – ${lesQ(id).length} Fragen, jede zweimal hintereinander richtig. Dann kommt die nächste Lektion.“`);});}
function enter(b){
 if(b.kind==="code"){const ex=codeFor(b.ch),l=lesById(ex.needs);
  if(!isL(ex.needs))return say(`Code-Werkstatt: „Hier programmierst du <b>${esc(ex.title)}</b> aus deinem Kurs. Lerne zuerst <b>Lektion ${l.id}: ${esc(l.title)}</b> bei der Tutorin, dort steht die Mathe, die du brauchst.“`);
  S.done=S.done||{};
  if(!ex.tasks.some(tDone)&&!(S.code&&S.code[ex.tasks[0]]))return say([`Code-Werkstatt: „Willkommen! Hier schreibst du echten Python-Code, genau wie in <b>${esc(ex.nb)}</b>.“`,"„Wir bauen die Funktionen Schritt für Schritt auf. Zu jeder Aufgabe gibt es eine Erklärung, drei Tipps und automatische Tests mit den echten Datensätzen aus deiner Übung – aber keine fertige Lösung, denn die Aufgaben zählen zur Zulassung.“","„Die Notebook-Funktionen haben dieselben Namen und Signaturen wie im Notebook. Wenn alle Tests grün sind, kannst du sie dort übernehmen.“"],()=>openWS(ex.id));
  return openWS(ex.id);}
 if(b.kind==="heal"){heal();S.spawn=[5,5];save();return say(`Lernzentrum: „Dein ${esc(STARTER.name)} ist wieder voll fit! Komm jederzeit wieder.“`);}
 if(b.kind==="home")return say(CO.home);
 if(b.kind==="gym"){
  const c=CH[b.ch],[m,n]=mastery(b.ch);
  if(S.badges.includes(b.ch))return say(`${esc(c.leader)}: „Du trägst meinen Orden schon. Revanche zum Üben?“`,null,[["Kämpfen",()=>gym(b.ch)],["Nein",null]]);
  const cx_=codeFor(b.ch);
  if(m>=n&&cx_&&!exDone(cx_.id))return say([`Die Tür ist verschlossen. Ein Schild: „${esc(c.leader)} empfängt nur, wer auch die <b>${esc(cx_.title)}</b> in der Code-Werkstatt gelöst hat.“`,"Die Werkstatt ist das dunkle Gebäude mit dem gelben „py“-Schild weiter unten in diesem Gebiet."]);
  if(m<n){const ls=lesOf(b.ch),ln=ls.filter(l=>isL(l.id)).length;return say([`Die Tür ist verschlossen. Ein Schild: „${esc(c.leader)} empfängt nur, wer alle <b>${ls.length} Lektionen</b> gelernt und alle <b>${n} Fragen</b> zu ${esc(c.t)} gemeistert hat.“`,`Dein Stand: Lektionen ${ln}/${ls.length}, Fragen ${m}/${n}. Die Tutorin am Eingang des Gebiets hilft dir weiter.`]);}
  return say(`${esc(c.leader)}: „Du kennst jede Frage dieses Gebiets. Mal sehen, ob es auch unter Druck hält! <b>8 Treffer, höchstens 1 Fehler.</b>“`,null,[["Kämpfen!",()=>gym(b.ch)],["Noch nicht",null]]);
 }
 if(b.kind==="final"){
  if(S.badges.length<NCH)return say(`Die Arena ist verschlossen. Du brauchst alle ${NCH} Orden (du hast ${S.badges.length}).`);
  return say([`Eine Stimme hallt: „Ich bin ${esc(BOSS.name)}. Ich stelle dir eine Klausur aus allen Kapiteln.“`,"„Keine Tipps, keine Erklärungen, kein Nachschlagen. Die Auswertung gibt es erst am Ende. Bestanden ab 85 % gesamt und 70 % in jedem Kapitel.“"],null,[["Klausur beginnen",finalB],["Noch üben",null]]);
 }
}
function intro(){
 S.intro=true;save();
 say([`${esc(CO.prof)}: „Willkommen in ${esc(CO.town)}, ${esc(CO.hero)}!“`,`„Das ist <b>${esc(STARTER.name)}</b>. Es weiß noch nichts – es muss erst lernen, und du mit ihm.“`,`„Östlich liegen ${NCH} Gebiete, eins pro Kapitel von <b>${esc(CO.title)}</b>: ${esc(CO.span||"")}.“`,"„Du musst nichts vorher wissen. In jedem Gebiet erklärt dir eine Tutorin den Stoff in kurzen <b>Lektionen</b> mit Beispielen. Erst danach geht es ins Gras.“","„Im hohen Gras greifen wilde Monster an und fragen <b>nur, was du schon gelernt hast</b>. Eine Frage sitzt erst, wenn du sie <b>zweimal hintereinander</b> richtig hast. Bei Fehlern bekommst du die Erklärung und kannst die Lektion nochmal ansehen.“","„Jede Arena öffnet erst, wenn <b>jede</b> Frage ihres Gebiets sitzt, und verlangt 8 Treffer bei höchstens 1 Fehler. Erst mit dem Orden geht die Schranke zum nächsten Gebiet auf.“","„Am Ende wartet die <b>Klausur-Simulation</b>. Wer sie mit 85 % besteht, ist klausurreif. Alle Lektionen stehen im Lernbuch unten am Gerät. Los geht's!“"]);
}

// ===== Kampf =====
let B=null;
function weight(q){const s=S.st[q.id];if(!s)return 5;if(isDue(q))return 4;if(s.r>=2)return .6/Math.max(1,s.c);if(s.r===1)return 6;return 7+s.w;}
function pickW(list,asked){let l=list.filter(q=>!asked.has(q.id));if(!l.length){asked.clear();l=list;}
 let tot=l.reduce((a,q)=>a+weight(q),0),r=Math.random()*tot;for(const q of l){r-=weight(q);if(r<=0)return q;}return l[l.length-1];}
function inst(q){let x=q;if(q.gen){const g=q.gen(Math.random);x=Object.assign({},q,g,{t:g.opts?"m":"n"});}
 // Wahr/Falsch-Variante: Eine einzelne Antwort wird zur Prüfung vorgelegt. So hilft es nicht, die längste Option zu raten.
 if(x.t==="m"&&x.opts.length>2&&Math.random()<.4){const wrong=x.opts.map((_,i)=>i).filter(i=>i!==x.a);const show=Math.random()<.5?x.a:wrong[Math.floor(Math.random()*wrong.length)];
  x=Object.assign({},x,{tf:true,cand:x.opts[show],right:x.opts[x.a],opts:["Ja, das ist richtig","Nein, das ist falsch"],a:show===x.a?0:1});}
 return x;}
const rightTxt=q=>q.t!=="m"?fmt(q.ans):q.tf?`${q.opts[q.a]} – die richtige Antwort ist: ${q.right}`:q.opts[q.a];
function startB(cfg){
 B=Object.assign({ehp:cfg.hits,asked:new Set(),lock:false,err:0},cfg);
 $("world").hidden=true;$("battle").hidden=false;
 drawMon($("ce"),B.mon,false);drawMon($("cp"),STARTER,true);
 $("en").textContent=B.title;$("el").textContent="Lv "+B.lv;$("pn").textContent=STARTER.name;bars();
 qb(`<p class="qtext">${B.intro}</p><div class="acts"><button class="btn pri" id="go">${B.kind==="final"?"Klausur starten":"Kämpfen"}</button>${B.kind==="wild"?'<button class="btn" id="run">Fliehen</button>':""}</div>`);
 $("go").onclick=nextQ;if($("run"))$("run").onclick=endB;$("go").focus();
}
function bars(){
 const e=Math.max(0,B.ehp/B.hits*100),p=Math.max(0,S.hp);
 $("eh").style.width=e+"%";$("eh").className=e<25?"low":e<55?"mid":"";
 $("ph").style.width=p+"%";$("ph").className=p<25?"low":p<55?"mid":"";
 let t=`Lv ${lvl()} · KP ${Math.max(0,S.hp)}/100`;
 if(B.kind==="gym")t=`Fehler ${B.err}/${B.maxErr} erlaubt`;
 else if(B.kind==="final")t=`Frage ${Math.min(B.list.length,B.ans.length+(B.cur?1:0))}/${B.list.length}`;
 else if(!B.dmg)t+=" · Übung";
 $("pl").textContent=t;hud();
}
function qb(h){$("qbox").innerHTML=h;}
function nextQ(){
 const q0=B.pick(B);B.asked.add(q0.id);const q=inst(q0);B.cur=q;B.lock=false;bars();
 const meta=B.kind==="final"?`<div class="qmeta">Klausur · Frage ${B.ans.length+1}/${B.list.length} · Kapitel ${q.ch}</div>`:`<div class="qmeta">Lektion ${q.l} · ${esc(lesById(q.l).title)} · ${streakTxt(q)}${q.gen?" · neue Zahlen":""}</div>`;
 if(q.t==="m"){
  const order=q.tf?[0,1]:q.opts.map((o,i)=>i).sort(()=>Math.random()-.5);B.order=order;
  qb(meta+`<div class="qtext">${q.html?q.q:esc(q.q)}${q.tf?`<div class="cand">Vorgeschlagene Antwort: <b>${esc(q.cand)}</b></div><div class="tfq">Ist das die richtige Antwort?</div>`:""}</div><div class="opts">${order.map((i,k)=>`<button class="btn" data-i="${i}">${String.fromCharCode(65+k)}) ${esc(q.opts[i])}</button>`).join("")}</div><div id="fb"></div>`);
  document.querySelectorAll(".opts .btn").forEach(b=>b.onclick=()=>answer(+b.dataset.i===q.a,b,q.opts[+b.dataset.i]));
 }else{
  qb(meta+`<div class="qtext">${q.html?q.q:esc(q.q)}</div><form class="numrow" id="nf"><input id="ni" inputmode="decimal" autocomplete="off" placeholder="Zahl, z. B. 1,5 oder 23/14" aria-label="Antwort"><button class="btn pri">${B.kind==="final"?"Abgeben":"Angriff!"}</button></form><div id="fb"></div>`);
  $("nf").onsubmit=e=>{e.preventDefault();const v=$("ni").value;if(!v.trim())return;answer(checkNum(v,q),null,v);};
  $("ni").focus();
 }
}
function parse(s){s=s.trim().replace(/\s/g,"").replace(/−/g,"-").replace(/^=/,"").replace(/%$/,"");const m=s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);if(m)return +m[1]/+m[2];return /^-?\d*\.?\d+(e-?\d+)?$/.test(s)?parseFloat(s):NaN;}
function checkNum(v,q){const tol=q.tol!=null?q.tol:Math.max(.001,Math.abs(q.ans)*.005);
 return [v.replace(",","."),v.replace(/\./g,"").replace(",",".")].some(c=>{const x=parse(c);return isFinite(x)&&Math.abs(x-q.ans)<=tol;});}
const fmt=x=>String(+(+x).toFixed(4)).replace(".",",");
function record(q,ok){
 const s=S.st[q.id]||(S.st[q.id]={c:0,w:0,r:0,t:0});
 if(ok){s.c++;s.r=(s.r||0)+1;s.t=Date.now();S.xp+=10;}else{s.w++;s.r=0;}
}
function answer(ok,btn,given){
 if(B.lock)return;B.lock=true;const q=B.cur;
 record(q,ok);
 document.querySelectorAll(".opts .btn").forEach(b=>b.disabled=true);if($("ni"))$("ni").disabled=true;
 if(B.kind==="final"){
  B.ans.push({q,ok,given});B.ehp--;if(btn)btn.classList.add("picked");
  $("fb").innerHTML=`<div class="acts"><button class="btn pri" id="nx">${B.ans.length<B.list.length?"Nächste Frage":"Klausur abgeben"}</button></div>`;
  $("nx").onclick=resolve;$("nx").focus();bars();save();return;
 }
 if(ok){B.ehp--;anim("me");}else{B.err++;S.hp-=B.dmg;anim("mp");}
 document.querySelectorAll(".opts .btn").forEach(b=>{if(+b.dataset.i===q.a)b.classList.add("right");});
 if(btn&&!ok)btn.classList.add("wrong");
 const right=rightTxt(q),s=S.st[q.id];
 const st=ok?(s.r>=2?" Diese Frage sitzt jetzt.":" Noch einmal richtig, dann sitzt sie."):"";
 $("fb").innerHTML=`<div class="feed ${ok?"ok":"bad"}"><strong>${ok?"Treffer! Richtig."+st:"Daneben! Richtig wäre: "+esc(right)}</strong>${q.html?q.e:esc(q.e)}</div><div class="acts"><button class="btn pri" id="nx">Weiter</button>${ok?"":`<button class="btn" id="lx">Lektion ${q.l} nochmal ansehen</button>`}</div>`;
 $("nx").onclick=resolve;if($("lx"))$("lx").onclick=()=>openLesson(q.l);$("nx").focus();bars();save();
}
function anim(id){const el=$(id);el.classList.remove("hit");void el.offsetWidth;el.classList.add("hit");}
function resolve(){
 if(B.kind==="final"){if(B.ans.length>=B.list.length)return simEnd();return nextQ();}
 if(B.kind==="gym"&&B.err>B.maxErr)return lose();
 if(B.ehp<=0)return win();
 if(S.hp<=0)return lose();
 nextQ();
}
function win(){
 const k=B.kind;let txt;
 if(k==="wild")txt=`${esc(B.mon.name)} wurde besiegt! ${esc(STARTER.name)} bekommt Erfahrung. ${mLine(B.ch)}`;
 if(k==="gym"){const first=!S.badges.includes(B.ch);if(first)S.badges.push(B.ch);S.hp=100;
  txt=first?`${esc(CH[B.ch].leader)}: „Stark!“ Du erhältst den <b>Orden ${B.ch}: ${esc(CH[B.ch].t)}</b>. Die Schranke nach Osten ist jetzt offen.${S.badges.length===NCH?` Alle ${NCH} Orden – die Klausur-Simulation wartet!`:""}`:"Revanche gewonnen. Sitzt weiterhin!";}
 if(k==="review")txt="Wiederholung geschafft! Jede Frage braucht weiterhin zwei richtige Antworten in Folge.";
 save();qb(`<p class="qtext">${txt}</p><div class="acts"><button class="btn pri" id="ok">Weiter</button></div>`);$("ok").onclick=endB;$("ok").focus();
}
function lose(){
 if(B.kind==="gym"){S.hp=100;save();
  qb(`<p class="qtext">${esc(CH[B.ch].leader)}: „Zwei Fehler – das reicht heute nicht für den Orden.“ Die falschen Fragen sind wieder offen. Übe sie im Gras oder bei der Repetitorin und komm zurück, sobald wieder alles sitzt.</p><div class="acts"><button class="btn pri" id="ok">Weiter</button></div>`);
  $("ok").onclick=endB;$("ok").focus();return;}
 qb(`<p class="qtext">${esc(STARTER.name)} ist erschöpft … Du wirst zurück zur letzten Tutorin gebracht und geheilt. Die Erklärungen oben sind nicht verloren: Die offenen Fragen kommen bald wieder.</p><div class="acts"><button class="btn pri" id="ok">Weiter</button></div>`);
 $("ok").onclick=()=>{S.hp=100;P.x=S.spawn[0];P.y=S.spawn[1];P.dir="d";endB();};$("ok").focus();
}
function endB(){B=null;$("battle").hidden=true;$("world").hidden=false;grace=3;S.x=P.x;S.y=P.y;save();hud();
 const z=zoneOf(P.x);if(z>=1&&z<=NCH&&readyNext(z)&&lastL(z)){const nx=nextL(z);say(`Die Tutorin ruft: „Alle Fragen zu Lektion ${lastL(z).id} sitzen! Hier kommt <b>Lektion ${nx.id}: ${esc(nx.title)}</b>.“`,null,[["Lektion starten",()=>teach(nx.id)],["Später (bei der Tutorin)",null]]);}
 else if(z>=1&&z<=NCH&&!nextL(z)&&mastery(z)[0]===mastery(z)[1]&&!S.badges.includes(z)){const cx_=codeFor(z);say(cx_&&!exDone(cx_.id)?`Alle ${mastery(z)[1]} Fragen zu ${esc(CH[z].t)} sitzen! Jetzt fehlt nur noch die Code-Werkstatt (${esc(cx_.title)}), dann öffnet die Arena.`:`Alle ${mastery(z)[1]} Fragen zu ${esc(CH[z].t)} sitzen. Die Arena von ${esc(CH[z].leader)} ist offen!`);}}
function wild(ch){
 const c=CH[ch];
 startB({kind:"wild",ch,mon:c.mon,title:c.mon.name,lv:2+ch*4+Math.floor(Math.random()*3),hits:3,dmg:20,intro:`Ein wildes <b>${esc(c.mon.name)}</b> erscheint! Es weiß alles über ${esc(c.t)}.`,
  pick:b=>{const old=QS.filter(q=>q.ch!==ch&&q.ch<ch&&S.st[q.id]&&(S.st[q.id].r<2||isDue(q)));if(old.length&&Math.random()<.25)return pickW(old,b.asked);return pickW(lq(ch),b.asked);}});
}
function gym(ch){const c=CH[ch];startB({kind:"gym",ch,mon:Object.assign({},c.mon),title:c.leader+"s "+c.mon.name,lv:6+ch*5,hits:8,dmg:0,maxErr:1,intro:`Arenaleitung <b>${esc(c.leader)}</b> schickt ein starkes ${esc(c.mon.name)} in den Kampf! <b>8 Treffer, höchstens 1 Fehler.</b>`,pick:b=>pickW(chQ(ch),b.asked)});}
function finalB(){
 const per=Math.max(3,Math.ceil(30/NCH)),list=[];
 for(let ch=1;ch<=NCH;ch++){const pool=chQ(ch).slice().sort(()=>Math.random()-.5);list.push(...pool.slice(0,per));}
 list.sort(()=>Math.random()-.5);
 startB({kind:"final",ch:0,mon:BOSS,title:BOSS.name,lv:60,hits:list.length,dmg:0,list,ans:[],
  intro:`<b>${esc(BOSS.name)}</b> verteilt die Klausur: <b>${list.length} Fragen</b> aus allen ${NCH} Kapiteln (${per} pro Kapitel). Keine Tipps, keine Erklärungen, keine Lektionen bis zur Abgabe. Bestanden ab <b>85 %</b> gesamt und <b>70 %</b> in jedem Kapitel.`,
  pick:b=>b.list[b.ans.length]});
}
function simEnd(){
 const A=B.ans,n=A.length,ok=A.filter(a=>a.ok).length,p=ok/n,per={};
 A.forEach(a=>{const c=per[a.q.ch]||(per[a.q.ch]={n:0,ok:0});c.n++;if(a.ok)c.ok++;});
 const weakCh=Object.entries(per).filter(([c,v])=>v.ok/v.n<PASS.ch).map(([c])=>+c);
 const pass=p>=PASS.tot&&!weakCh.length;
 S.sims.push({t:Date.now(),p,pass,per:Object.fromEntries(Object.entries(per).map(([c,v])=>[c,v.ok/v.n]))});
 if(pass)S.won=true;S.hp=100;save();
 B.report={A,p,per,pass,weakCh};
 qb(`<p class="qtext">${pass?`<b>Bestanden!</b> ${Math.round(p*100)} % richtig (${ok}/${n}), jedes Kapitel über 70 %. ${esc(BOSS.name)} verneigt sich.`:`<b>Nicht bestanden.</b> ${Math.round(p*100)} % richtig (${ok}/${n}).${p<PASS.tot?" Nötig sind 85 %.":""}${weakCh.length?` Unter 70 % in Kapitel ${weakCh.join(", ")}.`:""} Die falschen Fragen sind wieder offen – die Repetitorin hat sie schon.`}</p><div class="acts"><button class="btn pri" id="rep">Auswertung ansehen</button><button class="btn" id="ok">Zurück zur Karte</button></div>`);
 const rep=B.report;$("rep").onclick=()=>openReport(rep);$("ok").onclick=endB;$("rep").focus();
}
function openReport(rp){
 const rows=Object.entries(rp.per).sort((a,b)=>a[0]-b[0]).map(([c,v])=>`<div class="row"><div><b>${c}. ${esc(CH[c].t)}</b></div><div class="bar"><i style="width:${v.ok/v.n*100}%;${v.ok/v.n<PASS.ch?"background:var(--bad)":""}"></i></div><div class="num">${v.ok}/${v.n}</div></div>`).join("");
 const wrong=rp.A.filter(a=>!a.ok).map(a=>{const q=a.q,right=rightTxt(q);return `<div class="entry"><h3>Kapitel ${q.ch} · Lektion ${q.l}</h3><div>${q.html?q.q:esc(q.q)}${q.tf?`<p>Vorgeschlagen: ${esc(q.cand)}</p>`:""}</div><p><b>Deine Antwort:</b> ${esc(a.given)}<br><b>Richtig:</b> ${esc(right)}</p><p class="dim">${q.html?q.e:esc(q.e)}</p></div>`;}).join("");
 modal("Klausur-Auswertung",`<p style="margin:0 0 8px"><b>${Math.round(rp.p*100)} %</b> · ${rp.pass?"bestanden":"nicht bestanden"} (nötig: 85 % gesamt, 70 % pro Kapitel)</p>${rows}<h3 style="margin:16px 0 4px">Falsch beantwortet (${rp.A.filter(a=>!a.ok).length})</h3>${wrong||"<p>Keine einzige falsche Antwort.</p>"}`);
}
function review(){
 const top=Math.min(NCH,S.badges.length+1);
 const pool=QS.filter(q=>{const s=S.st[q.id];return q.ch<=top&&isL(q.l)&&s&&(s.r<2||isDue(q));});
 if(!pool.length)return say("Repetitorin: „Gerade wackelt nichts und nichts ist fällig. Komm wieder, wenn du Fehler gemacht hast oder ein paar Tage vergangen sind.“");
 const due=pool.filter(isDue).length;
 say(`Repetitorin: „Ich habe <b>${pool.length}</b> Fragen gesammelt${due?` (davon ${due} fällig zur Wiederholung)`:""}. Üben ohne Schaden?“`,null,[["Los",()=>startB({kind:"review",ch:0,mon:GOLEM,title:GOLEM.name,lv:lvl(),hits:Math.min(8,pool.length*2),dmg:0,intro:`Das <b>${esc(GOLEM.name)}</b> rollt heran. Hier kostet ein Fehler keine KP.`,pick:b=>pickW(pool,b.asked)})],["Später",null]]);
}

// ===== Modal: Lernbuch & Fortschritt =====
let dexCh=1;
function modal(title,html){$("modal").querySelector(".panel").classList.remove("wide");WS=null;$("mt").textContent=title;$("mb").innerHTML=html;$("modal").hidden=false;$("mclose").focus();}
function closeM(){$("modal").hidden=true;$("modal").querySelector(".panel").classList.remove("wide");WS=null;if(LP){const c=LP.onClose;LP=null;c&&c();}}
$("mclose").onclick=closeM;$("modal").addEventListener("click",e=>{if(e.target.id==="modal")closeM();});
function openDex(ch){dexCh=ch||dexCh;
 const c=CH[dexCh],[m,n]=mastery(dexCh);
 modal("Lernbuch",`<div class="tabs">${CH.slice(1).map(k=>`<button class="tab${k.n===dexCh?" on":""}" data-c="${k.n}">${k.n}</button>`).join("")}</div>
 <div class="dexhead"><canvas id="dexc" width="168" height="168"></canvas><div><h3 style="margin:0">Kapitel ${c.n}: ${esc(c.t)}</h3><p style="margin:0;color:var(--muted)">${esc(c.zone)} · gemeistert ${m}/${n}</p></div></div>
 ${lesOf(dexCh).map(l=>{const [a,b]=lesM(l.id);return isL(l.id)?`<div class="row"><div><b>Lektion ${l.id}</b> · ${esc(l.title)}</div><div class="bar"><i style="width:${b?a/b*100:0}%"></i></div><button class="btn" data-l="${l.id}">Lesen</button></div>`:`<div class="row lock"><div><b>Lektion ${l.id}</b> · ${esc(l.title)}</div><div class="dim">noch nicht gelernt</div><span>🔒</span></div>`;}).join("")}
 <p class="dim" style="margin-top:10px">Neue Lektionen gibt die Tutorin im Gebiet ${c.n}, sobald die Fragen zur vorigen Lektion sitzen.</p>`);
 drawMon($("dexc"),c.mon,false);
 document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>openDex(+b.dataset.c));
 document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>openLesson(b.dataset.l,null,()=>openDex(dexCh)));
}
let LP=null;
function openLesson(id,onDone,onClose){
 const l=lesById(id);LP={l,i:0,onDone,onClose};
 $("modal").querySelector(".panel").classList.remove("wide");WS=null;$("mt").textContent=`Lektion ${l.id} · ${l.title}`;$("modal").hidden=false;$("mclose").textContent="Schließen";lessonPage();
}
function lessonPage(){
 const {l,i,onDone}=LP,last=i===l.pages.length-1;
 $("mb").innerHTML=`<div class="lp">${l.pages[i]}</div><div class="lnav"><button class="btn" id="lprev" ${i?"":"disabled"}>Zurück</button><span class="dots">${l.pages.map((_,k)=>`<i class="${k===i?"on":""}"></i>`).join("")}</span><button class="btn pri" id="lnext">${last?(onDone?"Verstanden!":"Fertig"):"Weiter"}</button></div>`;
 $("mb").scrollTop=0;
 $("lprev").onclick=()=>{LP.i--;lessonPage();};
 $("lnext").onclick=()=>{if(!last){LP.i++;lessonPage();return;}const d=LP.onDone,c=LP.onClose;LP=null;$("modal").hidden=true;d&&d();c&&c();};
 $("lnext").focus();
}
function openProg(){
 const r=reife();
 const rows=CH.slice(1).map(c=>{const [m,n]=mastery(c.n);const weak=chQ(c.n).filter(q=>S.st[q.id]&&S.st[q.id].r===0).slice(0,3),due=chQ(c.n).filter(isDue).length;
  const ls=lesOf(c.n);return `<div class="row"><div><b>${c.n}. ${esc(c.t)}</b>${S.badges.includes(c.n)?" ✓ Orden":""}<br><span class="dim">Lektionen ${ls.filter(l=>isL(l.id)).length}/${ls.length}${due?` · ${due} fällig`:""}</span>${weak.length?`<ul class="weak">${weak.map(q=>`<li>${esc(q.q.length>80?q.q.slice(0,78)+"…":q.q)}</li>`).join("")}</ul>`:""}</div><div class="bar"><i style="width:${m/n*100}%"></i></div><div class="num">${m}/${n}</div></div>`;}).join("");
 const tot=QS.filter(isM).length,wr=Object.values(S.st).reduce((a,s)=>a+s.w,0),rt=Object.values(S.st).reduce((a,s)=>a+s.c,0);
 const crow=WSX.map(x=>{const d=x.tasks.filter(tDone).length;return `<div class="row"><div><b>Code-Werkstatt</b> · ${esc(x.title)}<br><span class="dim">Gebiet ${x.ch}</span></div><div class="bar"><i style="width:${d/x.tasks.length*100}%"></i></div><div class="num">${d}/${x.tasks.length}</div></div>`;}).join("");
 const sims=S.sims.slice(-5).reverse().map(x=>`<li>${new Date(x.t).toLocaleDateString("de-DE")}: ${Math.round(x.p*100)} % ${x.pass?"✓ bestanden":"✗"}</li>`).join("");
 modal("Fortschritt",`<div class="mk" style="margin-bottom:10px"><b>Klausurreife: ${r.pct} %</b>${r.ready?" – <b>klausurreif ✓</b>":""}<br>Frisch gemeistert: ${Math.round(r.fresh*100)} % des Stoffs (Ziel ≥ 90 %) · beste Klausur-Simulation der letzten ${PASS.days} Tage: ${r.best?Math.round(r.best*100)+" %":"noch keine"} (Ziel ≥ 85 %, jedes Kapitel ≥ 70 %)${sims?`<ul class="weak">${sims}</ul>`:""}</div>
 <p style="margin:0 0 8px"><b>${tot}/${QS.length}</b> Fragen gemeistert · ${S.badges.length}/${NCH} Orden · ${rt} richtige, ${wr} falsche Antworten</p>${rows}${crow}
 <div class="acts"><button class="btn" id="rst">Spielstand zurücksetzen</button></div><p style="font-size:13px;color:var(--muted)">Der Spielstand liegt nur in diesem Browser.</p>`);
 $("rst").onclick=()=>{const b=$("rst");if(b.dataset.s){S=JSON.parse(JSON.stringify(DEF));P.x=S.x;P.y=S.y;P.dir="d";save();hud();closeM();intro();}else{b.dataset.s=1;b.textContent="Wirklich alles löschen?";}};
}
$("bDex").onclick=()=>openDex(Math.min(NCH,Math.max(1,zoneOf(P.x))));
$("bProg").onclick=openProg;

// ===== Eingabe & Schleife =====
const held=[];let grace=0,lastZ=-1;
const KM={ArrowUp:"u",ArrowDown:"d",ArrowLeft:"l",ArrowRight:"r",w:"u",s:"d",a:"l",d:"r",W:"u",S:"d",A:"l",D:"r"};
function A(){if(!$("modal").hidden)return;if(B){const b=$("nx")||$("ok")||$("go");if(b)b.click();return;}if(D){if(D.i===D.lines.length-1&&D.choices){const f=$("dch").querySelector("button");f&&f.click();}else advD();return;}act();}
function Bk(){if(!$("modal").hidden)return closeM();if(D){if(D.choices&&D.i===D.lines.length-1){closeD();}else advD();}}
addEventListener("keydown",e=>{
 if(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")return;
 const d=KM[e.key];
 if(LP&&!$("modal").hidden&&(e.key==="ArrowRight"||e.key==="ArrowLeft")){e.preventDefault();const b=$(e.key==="ArrowRight"?"lnext":"lprev");if(b&&!b.disabled)b.click();return;}
 if(d&&!B){e.preventDefault();if(!held.includes(d))held.push(d);return;}
 if(e.key===" "||e.key==="Enter"||e.key==="e"||e.key==="E"){if(e.target.tagName==="BUTTON"&&(B||!$("modal").hidden||D))return;e.preventDefault();A();}
 if(e.key==="Escape")Bk();
 if(B&&/^[1-4]$/.test(e.key)){const o=document.querySelectorAll(".opts .btn")[+e.key-1];if(o&&!o.disabled)o.click();}
});
addEventListener("keyup",e=>{const d=KM[e.key];if(d){const i=held.indexOf(d);if(i>=0)held.splice(i,1);}});
addEventListener("blur",()=>held.length=0);
document.querySelectorAll(".key").forEach(k=>{const d=k.dataset.dir;
 k.addEventListener("pointerdown",e=>{e.preventDefault();if(!held.includes(d))held.push(d);});
 ["pointerup","pointerleave","pointercancel"].forEach(ev=>k.addEventListener(ev,()=>{const i=held.indexOf(d);if(i>=0)held.splice(i,1);}));});
$("bA").onclick=A;$("bB").onclick=Bk;
const zName=z=>z===0?CO.town:z===ARENA?"Klausur-Arena":`Gebiet ${z}: ${CH[z].zone}`;
function onStep(){
 S.x=P.x;S.y=P.y;S.dir=P.dir;const z=zoneOf(P.x);
 if(z!==lastZ){lastZ=z;banner(zName(z));
  if(z>=1&&z<=NCH&&!lastL(z)){held.length=0;save();return tutor(z);}}
 save();
 if(grace>0){grace--;return;}
 if(map[P.y][P.x]==="t"&&z>=1&&z<=NCH){if(!lq(z).length){banner("Erst zur Tutorin: Lektion 1 fehlt noch");return;}if(Math.random()<.16){held.length=0;wild(z);}}
}
let prev=0;
function loop(tm){
 const dt=Math.min(50,tm-prev);prev=tm;
 if(!B){
  if(P.mv){P.t+=dt/150;if(P.t>=1){P.mv=false;P.t=0;onStep();}}
  if(!P.mv&&!D&&$("modal").hidden&&held.length){const d=held[held.length-1];P.dir=d;const [dx,dy]=DIRS[d];
   if(walk(P.x+dx,P.y+dy)){P.fx=P.x;P.fy=P.y;P.x+=dx;P.y+=dy;P.mv=true;P.t=0;P.step^=1;}}
  draw(tm);
 }
 requestAnimationFrame(loop);
}
hud();lastZ=zoneOf(P.x);save();
if(!S.intro)setTimeout(intro,300);
else if(S.migrated){S.migrated=false;save();say(["Neue LernApp-Regeln! Dein EMLmon-Spielstand wurde übernommen – Orden, Lektionen und Code-Werkstatt bleiben.",`„Ab jetzt sitzt eine Frage erst nach <b>zwei richtigen Antworten in Folge</b>. Alles, was du zuletzt richtig hattest, braucht deshalb noch eine Bestätigung.“`,"„Neu: Arenen verlangen 8 Treffer bei höchstens 1 Fehler, und die Klausur-Arena ist jetzt eine echte Klausur-Simulation. Deine Klausurreife siehst du oben und im Startmenü.“"]);}
else banner(zName(lastZ));
if(document.fonts)document.fonts.ready.then(()=>draw(performance.now()));
requestAnimationFrame(loop);

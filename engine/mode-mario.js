// ===== Spielmodus „Jump'n'Run“ (Prinzip der Plattform-Klassiker): seitlich scrollende Level, ?-Blöcke, Burgen =====
window.MODE=(()=>{
const T=16,VW=15,H=11,SEG=48,TOWN=24;
const cv=$("cv"),cx=cv.getContext("2d");cx.imageSmoothingEnabled=false;
const R=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(x,y,w,h);};
function rng(seed){return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const segStart=s=>s===0?0:TOWN+(s-1)*SEG;
const NS=NCH+2,MW=TOWN+SEG*NCH+28;
const map=[];for(let y=0;y<H;y++)map.push(Array(MW).fill(" "));
const npcs=[],doors=[],foesInit=[];
const set=(x,y,c)=>{if(x>=0&&x<MW&&y>=0&&y<H)map[y][x]=c;};
for(let x=0;x<MW;x++){set(x,9,"=");set(x,10,"=");}
// Stadt
for(let x=2;x<=6;x++)for(let y=5;y<=8;y++)set(x,y,"h");doors.push({x:4,kind:"home"});
for(let x=9;x<=12;x++)for(let y=6;y<=8;y++)set(x,y,"k");doors.push({x:10,kind:"heal"});
npcs.push({x:15,kind:"prof",col:"#f4f1ea"},{x:19,kind:"rep",col:"#8c96a3"});
set(22,8,"s");set(17,8,"V");set(18,8,"V");
const gold=[];[[13,6],[14,5],[15,6],[17,4],[18,4]].forEach(([x,y])=>gold.push({x,y}));
// Kapitel-Level
for(let s=1;s<=NCH;s++){const x0=segStart(s),r=rng(s*71+3);
 npcs.push({x:x0+3,kind:"tutor",ch:s,col:CH[s].mon.col});set(x0+6,8,"s");
 // Lücken
 [14,27].forEach(g=>{if(r()<.85){const w=2+(r()<.4?1:0);for(let i=0;i<w;i++){set(x0+g+i,9," ");set(x0+g+i,10," ");}}});
 // Röhren
 [10,22,34].forEach(p=>{if(r()<.7){const h=1+Math.floor(r()*2);for(let y=8;y>8-h;y--){set(x0+p,y,"P");set(x0+p+1,y,"P");}}});
 // Plattformen mit ?-Blöcken
 [[8,5],[18,5],[30,4],[38,5]].forEach(([px,py])=>{const w=3+Math.floor(r()*2);for(let i=0;i<w;i++)set(x0+px+i,py,i%2?"?":"b");});
 set(x0+25,5,"?");
 [[14,6],[15,5],[16,6],[27,6],[28,5],[29,6],[19,3],[20,3],[21,3],[31,2],[32,2],[38,3],[39,3]].forEach(([x,y])=>{if(map[y][x0+x]===" ")gold.push({x:x0+x,y});});
 // Gegner
 [12,20,31,36].forEach(e=>{if(r()<.8)foesInit.push({x:(x0+e)*T,seg:s});});
 // Burg
 for(let x=x0+40;x<=x0+45;x++)for(let y=4;y<=8;y++)set(x,y,"c");doors.push({x:x0+42,kind:"gym",ch:s});
 for(let y=1;y<=8;y++)set(x0+47,y,"X");
}
// Finale
{const x0=segStart(NCH+1);npcs.push({x:x0+3,kind:"tutor",ch:ARENA,col:"#3b3f4a"});
 for(let x=x0+10;x<=x0+20;x++)for(let y=2;y<=8;y++)set(x,y,"C");doors.push({x:x0+15,kind:"final"});for(let y=0;y<H;y++)set(MW-1,y,"=");}
for(let y=0;y<H;y++)set(0,y,"=");
const segOf=x=>{const tx=Math.floor(x/T);if(tx<TOWN)return 0;return Math.min(NCH+1,1+Math.floor((tx-TOWN)/SEG));};
const used=new Set();
function solid(tx,ty){if(ty<0)return false;if(tx<0||tx>=MW||ty>=H)return ty<H&&true;const t=map[ty][tx];
 if(t==="X")return !S.badges.includes(segOf(tx*T));return "=bP?u".includes(t)||(t==="?"&&true);}
const got=new Set();
let P={x:8*T,y:8*T,vx:0,vy:0,on:false,dir:"r",st:0,step:0},foes=[],lastSeg=-1,inv=0,bumps=[],jumpHeld=false,camX=0;
function resetFoes(){foes=foesInit.map(f=>({x:f.x,y:8*T,vx:-.03,seg:f.seg,alive:true,squash:0}));}
function box(x,y){return [[x+2,y+1],[x+13,y+1],[x+2,y+15],[x+13,y+15],[x+2,y+8],[x+13,y+8]];}
const hit=(x,y)=>box(x,y).some(([px,py])=>{const tx=Math.floor(px/T),ty=Math.floor(py/T);if(ty>=H||ty<0)return false;const t=tx>=0&&tx<MW?map[ty][tx]:"=";
 if(t==="?")return !used.has(tx+","+ty)||true;return t==="="||t==="b"||t==="P"||t==="V"||t==="u"||(t==="X"&&!S.badges.includes(segOf(tx*T)));});
function heroSprite(c,X,Y,dir,step,s=1){const r=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(X+x*s,Y+y*s,w*s,h*s);};const f=dir==="l";
 r(3,0,10,4,"#7a3fb0");r(f?1:9,2,6,2,"#7a3fb0");r(6,1,3,2,"#fff");r(7,1,1,1,"#222");
 r(4,4,8,5,"#f5c99b");r(f?5:9,5,1,1,"#222");r(3,9,10,4,heroCol("#2fae94"));r(5,9,6,4,"#1a6e5e");
 r(3,13,4,3-(step?1:0),"#5a3a22");r(9,13,4,3-(step?0:1),"#5a3a22");}
function foeSprite(f){const X=Math.round(f.x-camX),Y=Math.round(f.y),c=CH[f.seg],awake=lq(f.seg).length>0;
 if(f.squash>0){R(X+1,Y+12,14,4,c.mon.col);return;}
 cx.fillStyle=awake?c.mon.col:"#9a96a6";cx.beginPath();cx.ellipse(X+8,Y+9,7,7,0,0,7);cx.fill();R(X+2,Y+13,5,3,awake?c.mon.col2:"#666");R(X+9,Y+13,5,3,awake?c.mon.col2:"#666");
 R(X+4,Y+6,3,3,"#fff");R(X+9,Y+6,3,3,"#fff");R(X+5,Y+7,1,2,"#111");R(X+10,Y+7,1,2,"#111");}
function tile(t,X,Y,tx,ty,tm){
 if(t==="="){R(X,Y,T,T,ty===9?"#c0743c":"#9a5a2c");if(ty===9){R(X,Y,T,3,"#5fb04a");R(X,Y+3,T,1,"#3f8a33");}R(X+3,Y+8,2,2,"rgba(0,0,0,.15)");}
 else if(t==="b"){R(X,Y,T,T,"#b5603a");R(X,Y+7,T,1,"#7a3a20");R(X+7,Y,1,7,"#7a3a20");R(X+3,Y+8,1,8,"#7a3a20");R(X,Y,T,1,"#e08a5c");}
 else if(t==="?"){const u=used.has(tx+","+ty);R(X,Y,T,T,u?"#8a6a4a":"#f2b630");R(X+1,Y+1,T-2,1,u?"#a08060":"#ffe08a");R(X,Y+T-1,T,1,"#7a4a14");
  if(!u){cx.fillStyle="#7a4a14";cx.font='9px "Press Start 2P",monospace';cx.textAlign="center";cx.textBaseline="middle";cx.fillText("?",X+8.5,Y+9+Math.sin(tm/200)*.6);}}
 else if(t==="P"){const left=map[ty][tx-1]!=="P",top=ty===0||map[ty-1][tx]!=="P";R(X,Y,T,T,"#3fae4a");R(left?X+3:X,Y,4,T,"#7ad67f");if(top){R(X-(left?1:0),Y,T+1,5,"#2f8f3a");R(X,Y+1,T,2,"#7ad67f");}}
 else if(t==="V"){const left=map[ty][tx-1]!=="V";R(X,Y,T,T,"#d9a521");R(left?X+3:X,Y,4,T,"#ffe08a");R(X-(left?1:0),Y,T+1,5,"#a87a10");R(X,Y+1,T,2,"#ffe08a");if(left){cx.fillStyle="#7a4a14";cx.font='6px "Press Start 2P",monospace';cx.textAlign="center";cx.fillText("⚡",X+16,Y+12);}}
 else if(t==="h"){R(X,Y,T,T,"#e6d2a8");if(ty===5)R(X,Y,T,5,"#c0392b");}
 else if(t==="k"){R(X,Y,T,T,"#fff");if(ty===6)R(X,Y,T,5,"#e04a3f");}
 else if(t==="c"||t==="C"){R(X,Y,T,T,t==="C"?"#4a4656":"#9a8a7a");R(X,Y+7,T,1,"rgba(0,0,0,.25)");R(X+7,Y,1,7,"rgba(0,0,0,.25)");if(ty===(t==="C"?2:4)&&tx%2===0)R(X+2,Y-6,12,6,t==="C"?"#4a4656":"#9a8a7a");}
 else if(t==="X"){if(!S.badges.includes(segOf(tx*T))){R(X+6,Y,4,T,"#ddd");if(ty===1){R(X+2,Y,12,8,"#d23b33");}}else if(ty===1){R(X+7,Y,2,T,"#bbb");R(X+9,Y+2,8,6,"#2fae94");}else R(X+7,Y,2,T,"#bbb");}
 else if(t==="s"){R(X+7,Y+8,2,8,"#6b4423");R(X+2,Y+2,12,7,"#a8703a");R(X+3,Y+3,10,5,"#d6a465");}
}
function drawDoors(){doors.forEach(d=>{const X=d.x*T-camX;if(X<-20||X>260)return;R(X+2,6*T+(d.kind==="final"?-8:0),12,(d.kind==="final"?3*T+8:3*T),"#2b1a10");
 if(d.kind==="gym"||d.kind==="final"){const open=d.kind==="final"||gymOpen(d.ch)||S.badges.includes(d.ch);R(X+4,6*T+4,8,8,open?"#120c08":"#5a3a22");cx.fillStyle="#f2c230";cx.font='6px "Press Start 2P",monospace';cx.textAlign="center";cx.fillText(d.kind==="final"?"★":String(d.ch),X+8,6*T-2);}
 if(d.kind==="heal"){R(X+6,4*T+6,4,10,"#e04a3f");R(X+3,4*T+9,10,4,"#e04a3f");}});}
function npcSprite(n){const X=n.x*T-camX,Y=8*T;if(X<-20||X>260)return;R(X+3,Y+5,10,10,n.col);R(X+4,Y,8,6,"#f5c99b");R(X+3,Y-1,10,3,n.kind==="tutor"?"#5a3a22":"#555");R(X+6,Y+2,1,1,"#222");R(X+9,Y+2,1,1,"#222");
 if(n.kind==="tutor"&&n.ch!==ARENA&&n.ch<=NCH&&readyNext(n.ch)){cx.fillStyle="#f2c230";cx.font='8px "Press Start 2P",monospace';cx.textAlign="center";cx.fillText("!",X+8,Y-6);}}
function hudBar(){R(0,0,240,12,"rgba(0,0,0,.45)");cx.fillStyle="#fff";cx.font='6px "Press Start 2P",monospace';cx.textAlign="left";cx.textBaseline="middle";
 const s=segOf(P.x+8);cx.fillText(s===0?CO.town:s>NCH?"FINALE":`WELT ${s}`,4,6.5);cx.fillText("♥"+Math.max(0,S.hp),96,6.5);if(s>=1&&s<=NCH){const [m,k]=mastery(s);cx.fillText(`${m}/${k} SITZEN`,150,6.5);}}
function draw(tm){
 camX=Math.round(Math.max(0,Math.min(P.x-7*T,MW*T-VW*T)));
 const g=cx.createLinearGradient(0,0,0,176);g.addColorStop(0,"#5cb4f0");g.addColorStop(1,"#a8dcf8");cx.fillStyle=g;cx.fillRect(0,0,240,176);
 for(let i=0;i<6;i++){const X=((i*97-camX*.4)%330+330)%330-40;R(X,20+i%3*14,26,6,"#fff");R(X+5,15+i%3*14,16,6,"#fff");}
 for(let i=0;i<5;i++){const X=((i*140-camX*.6)%420+420)%420-60;cx.fillStyle="#7ccf6a";cx.beginPath();cx.arc(X+30,144,30,Math.PI,0);cx.fill();}
 const x1=Math.floor(camX/T);for(let y=0;y<H;y++)for(let x=x1;x<=x1+VW&&x<MW;x++){const t=map[y][x];if(t!==" ")tile(t,x*T-camX,y*T,x,y,tm);}
 gold.forEach(g=>{if(got.has(g.x+","+g.y))return;const X=g.x*T-camX;if(X<-16||X>250)return;const w=Math.abs(Math.sin(tm/250+g.x))*5+1;R(X+8-w/2,g.y*T+3,w,10,"#f2c230");R(X+8-w/4,g.y*T+5,Math.max(1,w/3),6,"#fff6c0");});
 drawDoors();npcs.forEach(npcSprite);foes.forEach(f=>{if(f.alive||f.squash>0)foeSprite(f);});
 bumps=bumps.filter(c=>(c.t-=16)>0);bumps.forEach(c=>{R(c.x-camX+5,c.y-(300-c.t)/12,6,8,"#f2c230");});
 if(!(inv>0&&Math.floor(tm/80)%2))heroSprite(cx,Math.round(P.x-camX),Math.round(P.y),P.dir,P.on&&Math.abs(P.vx)>0?P.step:1);
 if(onPipe())cx.fillStyle="#fff",cx.font='7px "Press Start 2P",monospace',cx.textAlign="center",cx.fillText("↓",P.x-camX+8,P.y-4);
 const o=near();if(o){const X=(o.n?o.n.x:o.d?o.d.x:o.s)*T-camX;cx.fillStyle="#fff";cx.font='7px "Press Start 2P",monospace';cx.textAlign="center";cx.fillText("↑",X+8,(o.d?5:7)*T-2);}
 hudBar();
}
function onPipe(){if(!P.on)return false;const ty=Math.floor((P.y+17)/T),tx=Math.floor((P.x+8)/T);return map[ty]&&map[ty][tx]==="V";}
function near(){const cxp=P.x+8;
 const n=npcs.find(n=>Math.abs(n.x*T+8-cxp)<14);if(n)return {n};
 const d=doors.find(d=>Math.abs(d.x*T+8-cxp)<12&&P.on);if(d)return {d};
 const tx=Math.floor(cxp/T);if(map[8][tx]==="s")return {s:tx};return null;}
function interact(o){if(o.n){const n=o.n;if(n.kind==="prof")return atProf();if(n.kind==="rep")return review();return atTutor(n.ch);}
 if(o.d){const k=o.d.kind;if(k==="home")return atHome();if(k==="heal")return atHeal();if(k==="gym")return atGym(o.d.ch);if(k==="final")return atFinal();}
 if(o.s!=null){const s=segOf(o.s*T);return say(s===0?esc(CO.townSign||CO.town):`Welt ${s}: ${esc(CH[s].zone)}. Thema: ${esc(CH[s].t)}. In der Burg wartet ${esc(CH[s].leader)}.`);}}
function hurtFall(){S.hp-=20;inv=1200;if(S.hp<=0){S.hp=100;banner("Alle Herzen weg – zurück zum Weltanfang");}else banner("In die Lücke gefallen! −20");save();hud();MODE.respawn();}
return {id:"mario",
 W:{tutor:"Der Lernmeister",rep:"Die Wiederholerin",healName:"Die Heilhütte",badge:"Stern",badges:"Sterne",badgeOne:"den Stern",
  practice:"an den ?-Blöcken und gegen die Gegner in dieser Welt",practiceIntro:"stellen dir die ?-Blöcke und die Gegner genau dazu Fragen",afterLesson:"Die ?-Blöcke und Gegner in dieser Welt fragen dich jetzt genau dazu",
  gymOf:c=>"die Burg von "+c.leader,worldIntro:"Rechts liegen die Welten, eine pro Kapitel.",
  practiceRules:"Spring von unten gegen ?-Blöcke oder lauf in Gegner hinein – dann kommen Fragen zu dem, was du schon gelernt hast. Draufspringen erledigt einen Gegner ohne Frage.",
  gymRules:"Die Burg am Ende jeder Welt öffnet erst, wenn jede Frage sitzt: 8 Treffer, höchstens 1 Fehler. Mit dem Stern geht die Fahne zur nächsten Welt hoch.",
  controls:"←/→ laufen, A springt, ↑ spricht mit Leuten, liest Schilder und öffnet Türen. Sammle Münzen in der Luft. Auf der goldenen Röhre in der Stadt bringt ↓ dich in die Blitzrunde.",finalIntro:"In der letzten Burg wartet die Klausur-Simulation:",
  go:"Los!",run:"Abhauen",attack:"Hüpfer!",hitTxt:"Treffer! Richtig.",missTxt:"Aua!",hpName:"Herzen",
  winWild:B=>"Erledigt – Münzen regnen!",gymTitle:c=>c.leader+" (Burg)",gymIntro:c=>"Tief in der Burg wartet <b>"+esc(c.leader)+"</b> mit "+esc(c.mon.name)+"!",
  wildIntro:c=>"Ein <b>"+esc(c.mon.name)+"</b> versperrt den Weg!",unlockTxt:"Die Fahne am Weltende geht hoch – der Weg ist frei.",loseTxt:"Puh … zurück zum Anfang der Welt."},
 init(){const sp=S.m.pos;if(sp){P.x=sp[0];P.y=sp[1];}if(hit(P.x,P.y)||P.y>8*T){P.x=8*T;P.y=8*T;}lastSeg=segOf(P.x+8);resetFoes();},
 welcome(){banner(lastSeg===0?CO.town:lastSeg>NCH?"Finale":`Welt ${lastSeg}: ${CH[lastSeg].zone}`);},
 curCh(){const s=segOf(P.x+8);return s>=1&&s<=NCH?s:0;},
 setSpawn(){},
 respawn(){const s=segOf(P.x+8);P.x=(segStart(s)+(s===0?8:1))*T;P.y=8*T;P.vx=P.vy=0;},
 reset(){P.x=8*T;P.y=8*T;S.m={};resetFoes();used.clear();},
 stop(){held.length=0;P.vx=0;},
 A(){if(P.on){P.vy=-.43;P.on=false;sfx("jump");}},
 _dbg:()=>({P,foes,used}),
 frame(dt,tm){
  if(inv>0)inv-=dt;
  if(!busy()){
   const L=held.includes("l"),Rr=held.includes("r");P.vx=(Rr?1:0)-(L?1:0);if(P.vx)P.dir=P.vx>0?"r":"l";
   if(held.includes("d")&&onPipe()){held.length=0;blitz();return draw(tm);}
   if(held.includes("u")&&!jumpHeld){jumpHeld=true;const o=near();if(o)interact(o);}if(!held.includes("u"))jumpHeld=false;
   const nx=P.x+P.vx*dt*.09;if(!hit(nx,P.y))P.x=nx;
   if(P.vy>=0&&hit(P.x,P.y+1.5)){P.vy=0;P.on=true;}else{P.on=false;
   P.vy=Math.min(.5,P.vy+dt*.0012);let ny=P.y+P.vy*dt;
   if(hit(P.x,ny)){if(P.vy>0){P.y=Math.floor((ny+15)/T)*T-16;P.on=true;}else{// Kopf stößt an
     const tx=Math.floor((P.x+8)/T),ty=Math.floor(ny/T);if(map[ty]&&map[ty][tx]==="?"&&!used.has(tx+","+ty)){used.add(tx+","+ty);bumps.push({x:tx*T,y:(ty-1)*T,t:300});coins(1);const s=segOf(P.x+8);if(s>=1&&s<=NCH){if(lq(s).length){P.vy=0;P.y=(ty+1)*T;practice(s);return draw(tm);}else banner("Erst zum Lernmeister am Weltanfang – Lektion 1 fehlt");}}
     P.y=(ty+1)*T;}P.vy=0;}else{P.y=ny;P.on=false;}}
   if(P.vx){P.st+=dt;if(P.st>110){P.st=0;P.step^=1;}}
   gold.forEach(g=>{const k=g.x+","+g.y;if(!got.has(k)&&Math.abs(g.x*T-P.x)<12&&Math.abs(g.y*T-P.y)<14){got.add(k);coins(1);}});
   if(P.y>H*T)hurtFall();
   const s=segOf(P.x+8);if(s!==lastSeg){lastSeg=s;used.clear();got.clear();banner(s===0?CO.town:s>NCH?"Finale":`Welt ${s}: ${CH[s].zone}`);if(enterChapter(s)){held.length=0;}}
   foes.forEach(f=>{if(f.squash>0){f.squash-=dt;return;}if(!f.alive)return;if(lq(f.seg).length){const nx2=f.x+f.vx*dt;const tx=Math.floor((nx2+(f.vx>0?15:0))/T);if(hit(nx2,f.y)||map[9][tx]===" ")f.vx*=-1;else f.x=nx2;}
    if(inv<=0&&Math.abs(f.x-P.x)<12&&Math.abs(f.y-P.y)<14){if(P.vy>0&&P.y<f.y-6){f.alive=false;f.squash=400;P.vy=-.3;bumps.push({x:f.x,y:f.y-T,t:300});coins(2);}
     else if(lq(f.seg).length){f.alive=false;MODE._foe=f;practice(f.seg);}else{inv=900;P.vx=0;P.x+=P.x<f.x?-12:12;banner("Erst zum Lernmeister – Lektion 1 fehlt");}}});
   S.m.pos=[Math.round(P.x),Math.round(P.y)];
  }
  draw(tm);},
 bStart(B){const a=$("battle").querySelector(".arena");a.className="arena sky";
  a.innerHTML=`<div class="ground"></div><div class="qblock" id="qbk">?</div><div class="mon e" id="me"><canvas width="200" height="200" id="ce"></canvas></div><div class="hero" id="mp"><canvas width="64" height="64" id="cp"></canvas></div>${INFO}`;
  drawMon($("ce"),B.kind==="final"?BOSS:B.mon,false);const c=$("cp").getContext("2d");c.imageSmoothingEnabled=false;heroSprite(c,0,0,"r",0,4);},
 bHit(who){if(who==="foe"){anim($("me"));const q=$("qbk");q.classList.remove("bump");void q.offsetWidth;q.classList.add("bump");const h=$("mp");h.classList.remove("jump");void h.offsetWidth;h.classList.add("jump");}else if(who==="hero")anim($("mp"));},
 bEnd(res,kind){inv=1200;if(MODE._foe&&res!=="win"&&kind==="wild"){MODE._foe.alive=true;MODE._foe.x+=MODE._foe.x>P.x?28:-28;}MODE._foe=null;
  if(foes.filter(f=>f.seg===segOf(P.x+8)).every(f=>!f.alive))setTimeout(()=>foes.forEach(f=>{if(f.seg===segOf(P.x+8)){f.alive=true;f.x=foesInit[foes.indexOf(f)].x;}}),2000);save();}
};})();
boot();

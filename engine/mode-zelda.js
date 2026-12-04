// ===== Spielmodus „Dungeon-Abenteuer“ (Prinzip der Top-Down-Action-Adventure-Klassiker) =====
// Ein Raum pro Bildschirm, Raumwechsel am Rand, Gegner laufen herum, Schwerthieb oder Berührung startet die Fragen.
window.MODE=(()=>{
const T=16,CW=15,CH_=11,NR=NCH+2;
const cv=$("cv"),cx=cv.getContext("2d");cx.imageSmoothingEnabled=false;
const R=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(x,y,w,h);};
function rng(seed){return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
// Räume bauen
const rooms=[];
for(let r=0;r<NR;r++){
 const m=[];for(let y=0;y<CH_;y++)m.push(Array(CW).fill("."));
 const rnd=rng(r*131+7);
 if(r===0){
  for(let x=0;x<CW;x++){m[0][x]="T";m[CH_-1][x]="T";}for(let y=0;y<CH_;y++){m[y][0]="T";m[y][CW-1]="T";}
  m[5][CW-1]=">";m[4][CW-1]=m[6][CW-1]=".";
  for(let x=1;x<=4;x++)for(let y=1;y<=3;y++)m[y][x]="h";m[3][2]="H";
  for(let x=9;x<=11;x++)for(let y=1;y<=2;y++)m[y][x]="q";m[2][10]="Q";
  m[8][2]=m[8][3]=m[9][2]=m[9][3]="w";m[7][12]="s";m[8][6]="B";
  for(let y=1;y<CH_-1;y++)for(let x=1;x<CW-1;x++)if(m[y][x]==="."&&rnd()<.06)m[y][x]="f";
 }else{
  for(let x=0;x<CW;x++){m[0][x]="#";m[CH_-1][x]="#";}for(let y=0;y<CH_;y++){m[y][0]="#";m[y][CW-1]="#";}
  m[5][0]="<";m[5][CW-1]=r<=NCH?"L":"#";
  m[0][7]=r<=NCH?"G":"F";m[0][6]=m[0][8]="t";
  m[1][1]="t";m[1][4]="t";
  if(r<=NCH){m[9][13]="s";const P_=[[3,3],[11,3],[3,7],[11,7],[7,5]];const k=r%3;P_.forEach(([x,y],i)=>{if((i+k)%2===0&&m[y][x]===".")m[y][x]="b";});}
  if(r<=NCH){[[1,8],[1,9],[2,9],[13,7],[13,8]].forEach(([x,y])=>{if(m[y][x]===".")m[y][x]="p";});m[1][12]="c";}
  if(r===NR-1){m[3][4]=m[3][10]="b";}
 }
 rooms.push(m);
}
const sages=r=>r===0?[]:[{x:2.5,y:2,kind:"tutor",ch:r>NCH?ARENA:r}];
const townNpc=[{x:7,y:5,kind:"prof"},{x:11,y:7,kind:"rep"}];
const npcsOf=r=>r===0?townNpc:sages(r);
const solidT=(r,tx,ty)=>{if(tx<0||ty<0||tx>=CW||ty>=CH_)return false;const t=rooms[r][ty][tx];
 if(t==="L")return !S.badges.includes(r);
 if(t==="p")return !(r===room&&broken.has(tx+","+ty));
 return "#ThqHQwtbGFscB".includes(t);};
let broken=new Set(),drops=[];
const chestOpen=r=>(S.m.chest||{})[r]===today();
let room=0,P={x:7*T,y:7*T,dir:"d",step:0,st:0,sw:0},foes=[],trans=0,lastRoom=-1,inv=0;
function spawnFoes(){foes=[];broken=new Set();drops=[];if(room<1||room>NCH)return;const c=CH[room];const rnd=Math.random;
 for(let i=0;i<3;i++){let x,y,k=0;do{x=(2+Math.floor(rnd()*11))*T;y=(3+Math.floor(rnd()*6))*T;k++;}while((solidAt(x,y)||Math.hypot(x-P.x,y-P.y)<56)&&k<40);
  foes.push({x,y,dx:0,dy:0,t:0,alive:true,hue:i});}}
function solidAt(x,y){const pts=[[x+2,y+4],[x+13,y+4],[x+2,y+15],[x+13,y+15]];return pts.some(([px,py])=>solidT(room,Math.floor(px/T),Math.floor(py/T))||npcsOf(room).some(n=>Math.abs(n.x*T-px+8)<10&&Math.abs(n.y*T-py+8)<10));}
function tile(t,X,Y,x,y,tm){
 const out=room===0;
 if(out){R(X,Y,T,T,"#7fc65a");if((x*7+y*5)%6===0)R(X+5,Y+6,1,2,"#5e9e3f");}
 else{R(X,Y,T,T,(x+y)%2?"#5b5a66":"#535260");R(X,Y,T,1,"rgba(255,255,255,.06)");}
 if(t==="T"){R(X+6,Y+10,4,6,"#6b4423");cx.fillStyle="#2d6a33";cx.beginPath();cx.arc(X+8,Y+7,7.5,0,7);cx.fill();cx.fillStyle="#3e8c45";cx.beginPath();cx.arc(X+6,Y+5,4,0,7);cx.fill();}
 else if(t==="#"||t==="t"){R(X,Y,T,T,"#2e2b3a");R(X+1,Y+1,6,6,"#3d394d");R(X+9,Y+1,6,6,"#3d394d");R(X+5,Y+9,6,6,"#3d394d");
  if(t==="t"){R(X+6,Y+8,4,6,"#7a4a24");const f=Math.sin(tm/90+x)*1.5;R(X+5,Y+3+f,6,5,"#f2a33a");R(X+6,Y+4+f,4,3,"#ffe08a");}}
 else if(t==="b"){R(X+1,Y+1,14,14,"#7d7890");R(X+1,Y+1,14,3,"#9a95ad");R(X+1,Y+13,14,2,"#4b475a");}
 else if(t==="L"){if(S.badges.includes(room)){R(X,Y,T,T,"#3a3646");}else{R(X,Y,T,T,"#6e4a2a");R(X+2,Y+2,12,12,"#8a5d34");R(X+6,Y+6,4,5,"#f2c230");}}
 else if(t==="G"||t==="F"){const open=t==="G"&&(gymOpen(room)||S.badges.includes(room));R(X-2,Y,T+4,T,"#2e2b3a");R(X+1,Y+3,14,13,open?"#120f18":"#5a1f2a");if(!open){R(X+3,Y+5,10,9,"#7a2a38");R(X+6,Y+8,4,4,"#f2c230");}cx.fillStyle="#f2c230";cx.font='6px "Press Start 2P",monospace';cx.textAlign="center";cx.fillText(t==="F"?"★":String(room),X+8,Y+3);}
 else if(t==="h"){R(X,Y,T,T,"#c9734a");R(X,Y+T-3,T,3,"#8f4b2c");}
 else if(t==="H"){R(X,Y,T,T,"#c9734a");R(X+4,Y+4,8,12,"#3b2414");}
 else if(t==="q"||t==="Q"){R(X,Y,T,T,"#9fb2c8");R(X+2,Y+2,12,12,"#4aa3e0");const o=Math.floor(tm/200)%3;R(X+4+o,Y+6,4,1,"#d6f0ff");if(t==="Q"){R(X+6,Y-2,4,8,"#d6f0ff");}}
 else if(t==="w"){R(X,Y,T,T,"#4a9de0");const o=Math.floor(tm/300+x)%4;R(X+2+o,Y+4,5,1,"#9fd0f5");}
 else if(t==="s"){R(X+7,Y+8,2,7,"#6b4423");R(X+2,Y+2,12,7,"#a8703a");R(X+3,Y+3,10,5,"#d6a465");}
 else if(t==="f"){R(X+6,Y+6,2,2,"#f2c230");R(X+9,Y+9,2,2,"#ef7fb1");}
 else if(t===">"||t==="<"){if(!out)R(X,Y,T,T,"#3a3646");}
 else if(t==="p"){if(!broken.has(x+","+y)){R(X+3,Y+13,10,3,"rgba(0,0,0,.3)");cx.fillStyle="#b5653a";cx.beginPath();cx.ellipse(X+8,Y+9,6,6,0,0,7);cx.fill();R(X+5,Y+2,6,3,"#8a4a28");R(X+4,Y+8,8,1,"#d98a55");}else{R(X+3,Y+11,3,2,"#8a4a28");R(X+10,Y+12,3,2,"#8a4a28");}}
 else if(t==="c"){const o=chestOpen(room);R(X+1,Y+5,14,10,"#7a4a1e");R(X+1,Y+5,14,3,o?"#3a2410":"#a86a2c");R(X+1,Y+9,14,1,"#f2c230");R(X+6,Y+8,4,4,"#f2c230");if(!o&&Math.floor(tm/400)%3===0)R(X+12,Y+3,2,2,"#fff6c0");}
 else if(t==="B"){R(X+2,Y+12,12,4,"#8c8896");R(X+4,Y+2,8,11,"#b3afbf");R(X+6,Y+4,4,7,"#f2c230");R(X+7,Y+5,2,2,"#fff6c0");}
}
function heroSprite(c,X,Y,dir,step,s=1){const r=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(X+x*s,Y+y*s,w*s,h*s);};
 r(3,14,10,2,"rgba(0,0,0,.25)");const tc=heroCol("#3463c9");r(4,1,8,4,"#2b4d9e");r(3,4,10,8,tc);r(5,4,6,5,"#f5c99b");
 if(dir==="u")r(5,4,6,5,"#2b4d9e");else{r(6,6,1,1,"#222");r(9,6,1,1,"#222");}
 r(4,11,3,4-(step?1:0),"#4a3324");r(9,11,3,4-(step?0:1),"#4a3324");
 const lx=dir==="l"?1:12;r(lx,9,3,4,"#f2c230");r(lx+1,10,1,2,"#fff6c0");}
function foeSprite(f,c){const X=Math.round(f.x),Y=Math.round(f.y),awake=lq(room).length>0;
 R(X+2,Y+13,12,3,"rgba(0,0,0,.25)");cx.fillStyle=awake?c.mon.col:"#8b8796";cx.beginPath();cx.ellipse(X+8,Y+9,7,6,0,0,7);cx.fill();
 cx.fillStyle=awake?c.mon.col2:"#5d5a66";cx.fillRect(X+3,Y+12,3,3);cx.fillRect(X+10,Y+12,3,3);R(X+5,Y+6,2,2,"#fff");R(X+9,Y+6,2,2,"#fff");R(X+6,Y+7,1,1,"#111");R(X+10,Y+7,1,1,"#111");}
function npcSprite(n){const X=n.x*T,Y=n.y*T;const col=n.kind==="prof"?"#f4f1ea":n.kind==="rep"?"#8c96a3":"#a33a3a";
 R(X+3,Y+14,10,2,"rgba(0,0,0,.25)");R(X+3,Y+5,10,10,col);R(X+5,Y+2,6,5,"#f5c99b");R(X+4,Y+1,8,2,n.kind==="tutor"?"#e8e2d0":"#555");
 if(n.kind==="tutor"){R(X+5,Y+7,6,3,"#e8e2d0");}R(X+6,Y+4,1,1,"#222");R(X+9,Y+4,1,1,"#222");}
function hearts(){const n=5,h=Math.max(0,S.hp)/20;for(let i=0;i<n;i++){const X=4+i*10,Y=3;const full=h>=i+1,half=!full&&h>i;
 cx.fillStyle="#000";cx.fillRect(X,Y,9,8);cx.fillStyle=full?"#e8383d":half?"#f08a8c":"#4a3d48";cx.fillRect(X+1,Y+1,3,3);cx.fillRect(X+5,Y+1,3,3);cx.fillRect(X+1,Y+3,7,2);cx.fillRect(X+2,Y+5,5,1);cx.fillRect(X+3,Y+6,3,1);}
 if(room>=1&&room<=NCH){const [m,k]=mastery(room);cx.fillStyle="rgba(0,0,0,.55)";cx.fillRect(160,2,78,10);cx.fillStyle="#f2c230";cx.font='6px "Press Start 2P",monospace';cx.textAlign="left";cx.fillText(`${m}/${k} sitzen`,163,10);}}
function draw(tm){
 const m=rooms[room];for(let y=0;y<CH_;y++)for(let x=0;x<CW;x++)tile(m[y][x],x*T,y*T,x,y,tm);
 npcsOf(room).forEach(npcSprite);
 drops.forEach(d=>{const b=Math.sin(tm/120)*1.5;if(d.k==="h"){R(d.x+3,d.y+4+b,4,4,"#e8383d");R(d.x+7,d.y+4+b,4,4,"#e8383d");R(d.x+4,d.y+7+b,6,3,"#e8383d");}else{cx.fillStyle="#f2c230";cx.beginPath();cx.ellipse(d.x+7,d.y+8+b,4,5,0,0,7);cx.fill();R(d.x+6,d.y+5+b,2,6,"#fff6c0");}});
 const c=CH[room];if(room>=1&&room<=NCH)foes.forEach(f=>f.alive&&foeSprite(f,c));
 if(!(inv>0&&Math.floor(tm/80)%2))heroSprite(cx,Math.round(P.x),Math.round(P.y),P.dir,P.step);
 if(P.sw>0){const [dx,dy]=DIRS[P.dir];R(P.x+8+dx*12-(dy?1:5),P.y+9+dy*12-(dx?1:5),dy?2:10,dx?2:10,"#e8eef5");}
 hearts();
 if(trans>0){R(0,0,240,176,`rgba(0,0,0,${Math.min(1,trans/150)})`);}
}
const DIRS={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
const zName=r=>r===0?CO.town:r>NCH?"Finaldungeon":`Dungeon ${r}: ${CH[r].zone}`;
function goRoom(nr,ex){room=nr;S.m.room=room;trans=260;P.x=ex;spawnFoes();save();banner(zName(room));if(enterChapter(room))held.length=0;}
function front(){const [dx,dy]=DIRS[P.dir];const fx=P.x+8+dx*12,fy=P.y+10+dy*12;return [Math.floor(fx/T),Math.floor(fy/T),fx,fy];}
function encounter(f){if(!lq(room).length){banner(`Erst zum Weisen in der Ecke – Lektion 1 fehlt`);inv=900;return;}f.alive=false;MODE._foe=f;practice(room);}
return {id:"zelda",
 W:{tutor:"Der Weise",rep:"Die Hüterin der Wiederholung",healName:"Die Quelle",badge:"Siegel",badges:"Siegel",badgeOne:"das Siegel",
  practice:"gegen die Wächter in diesem Dungeon",practiceIntro:"fordern dich die Wächter im Dungeon genau dazu heraus",afterLesson:"Die Wächter im Dungeon prüfen dich jetzt genau dazu",
  gymOf:c=>"die Bosskammer von "+c.leader,worldIntro:"Östlich liegen die Dungeons, einer pro Kapitel.",
  practiceRules:"Triff die Wächter mit dem Schwert (A) oder lauf in sie hinein – dann stellen sie dir Fragen zu dem, was du schon gelernt hast.",
  gymRules:"Die Bosskammer oben im Dungeon öffnet sich erst, wenn jede Frage sitzt: 8 Treffer, höchstens 1 Fehler. Mit dem Siegel öffnet sich die Tür nach Osten.",
  controls:"Pfeiltasten laufen, A schlägt oder spricht, Lernbuch unten am Gerät. Zerschlag Krüge für Münzen, öffne jeden Tag die Truhen, und an der goldenen Statue in der Stadt wartet die Blitzrunde.",finalIntro:"Hinter der großen Tür wartet die Klausur-Simulation:",
  go:"Ziehen!",run:"Zurückweichen",attack:"Zuschlagen!",hitTxt:"Treffer! Richtig.",missTxt:"Autsch!",hpName:"Herzen",
  winWild:B=>"Der Wächter zerfällt zu Staub.",gymTitle:c=>c.mon.name+" (Boss)",gymIntro:c=>"Die Tür fällt ins Schloss. <b>"+esc(c.leader)+"</b> erscheint als "+esc(c.mon.name)+"!",
  wildIntro:c=>"Ein Wächter (<b>"+esc(c.mon.name)+"</b>) stellt sich dir in den Weg!",unlockTxt:"Die verschlossene Tür nach Osten springt auf.",loseTxt:"Dir wird schwarz vor Augen … Du erwachst am Eingang des Dungeons."},
 init(){room=Math.min(NR-1,Math.max(0,S.m.room||0));const sp=S.m.pos;if(sp){P.x=sp[0];P.y=sp[1];}else{P.x=7*T;P.y=7*T;}if(solidAt(P.x,P.y)){P.x=7*T;P.y=7*T;}lastRoom=room;spawnFoes();},
 welcome(){banner(zName(room));},
 curCh(){return room>=1&&room<=NCH?room:0;},
 setSpawn(){},
 respawn(){P.x=1*T+4;P.y=5*T;if(room===0){P.x=7*T;P.y=7*T;}},
 reset(){room=0;P.x=7*T;P.y=7*T;S.m={};spawnFoes();},
 stop(){held.length=0;},
 A(){const [tx,ty,fx,fy]=front();
  const n=npcsOf(room).find(n=>Math.abs(n.x*T+8-fx)<12&&Math.abs(n.y*T+8-fy)<12);
  if(n){if(n.kind==="prof")return atProf();if(n.kind==="rep")return review();return atTutor(n.ch);}
  const t=(rooms[room][ty]||[])[tx];
  if(t==="G")return atGym(room);if(t==="F")return atFinal();if(t==="H")return atHome();if(t==="Q"||t==="q")return atHeal();
  if(t==="s")return say(room===0?esc(CO.townSign||CO.town):`Dungeon ${room}: ${esc(CH[room].zone)}. Thema: ${esc(CH[room].t)}. Boss: ${esc(CH[room].leader)}.`);
  if(t==="L"&&!S.badges.includes(room))return say(`Eine verschlossene Tür. Ein Schild: „Nur mit dem Siegel von <b>${esc(CH[room].leader)}</b>.“`);
  if(t==="w")return say(esc(CO.water));
  if(t==="B")return blitz();
  if(t==="c"){if(chestOpen(room))return say("Die Truhe ist leer. Morgen füllt sie sich wieder.");S.m.chest=S.m.chest||{};S.m.chest[room]=today();const n=10+Math.floor(Math.random()*16);S.coins+=n;sfx("ach");save();return say(`Du öffnest die Truhe: <b>${n} 🪙</b>! (Jeden Tag füllt sich jede Truhe neu.)`);}
  P.sw=160;sfx("tick");
  if(t==="p"&&!broken.has(tx+","+ty)){broken.add(tx+","+ty);sfx("bad");const r_=Math.random();if(r_<.55)drops.push({x:tx*T,y:ty*T,k:S.hp<100&&r_<.2?"h":"c"});return;}const f=foes.find(f=>f.alive&&Math.abs(f.x+8-fx)<14&&Math.abs(f.y+8-fy)<14);if(f)encounter(f);},
 _dbg:()=>({P,foes}),
 frame(dt,tm){
  if(trans>0)trans-=dt;if(inv>0)inv-=dt;if(P.sw>0)P.sw-=dt;
  if(!busy()&&trans<=120&&held.length){const d=held[held.length-1];P.dir=d;const [dx,dy]=DIRS[d],v=dt*.075;
   const nx=P.x+dx*v,ny=P.y+dy*v;if(!solidAt(nx,P.y))P.x=nx;if(!solidAt(P.x,ny))P.y=ny;P.st+=dt;if(P.st>140){P.st=0;P.step^=1;}
   if(P.x<-6&&room>0)goRoom(room-1,(CW-1)*T-2);else if(P.x>(CW-1)*T+6&&room<NR-1&&(room===0||S.badges.includes(room)))goRoom(room+1,2);
   drops=drops.filter(d=>{if(Math.abs(d.x-P.x)<10&&Math.abs(d.y-P.y)<10){if(d.k==="h"){S.hp=Math.min(100,S.hp+20);hud();sfx("ok");}else coins(1+Math.floor(Math.random()*3));save();return false;}return true;});
   P.x=Math.max(-6,Math.min((CW-1)*T+6,P.x));S.m.pos=[Math.round(P.x),Math.round(P.y)];}
  if(!busy()&&room>=1&&room<=NCH){const awake=lq(room).length>0;foes.forEach(f=>{if(!f.alive)return;if(awake){f.t-=dt;if(f.t<=0){f.t=500+Math.random()*900;const d=["u","d","l","r",null][Math.floor(Math.random()*5)];[f.dx,f.dy]=d?DIRS[d]:[0,0];}
    const v=dt*.035,nx=f.x+f.dx*v,ny=f.y+f.dy*v;if(!solidAt(nx,f.y)&&nx>T&&nx<(CW-2)*T)f.x=nx;else f.t=0;if(!solidAt(f.x,ny)&&ny>T&&ny<(CH_-2)*T)f.y=ny;else f.t=0;}
   if(inv<=0&&Math.abs(f.x-P.x)<11&&Math.abs(f.y-P.y)<11)encounter(f);});}
  draw(tm);},
 bStart(B){const a=$("battle").querySelector(".arena");a.className="arena dg";
  a.innerHTML=`<div class="torch l"></div><div class="torch r"></div><div class="mon e" id="me"><canvas width="200" height="200" id="ce"></canvas></div><div class="hero" id="mp"><canvas width="64" height="64" id="cp"></canvas></div>${INFO}`;
  drawMon($("ce"),B.kind==="final"?BOSS:B.mon,false);const c=$("cp").getContext("2d");c.imageSmoothingEnabled=false;heroSprite(c,0,0,"u",0,4);},
 bHit(who){if(who!=="step")anim($(who==="foe"?"me":"mp"));},
 bEnd(res,kind){inv=1200;if(res!=="win"&&MODE._foe&&kind==="wild"){MODE._foe.alive=true;MODE._foe.x=Math.min(12*T,MODE._foe.x+24);}MODE._foe=null;
  if(foes.length&&foes.every(f=>!f.alive))setTimeout(spawnFoes,1500);S.m.room=room;save();}
};})();
boot();

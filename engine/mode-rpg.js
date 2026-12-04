// ===== Spielmodus „Monster-RPG“ (Prinzip der Taschenmonster-Klassiker): Gebiete, hohes Gras, Arenen =====
window.MODE=(()=>{
const T=16,VW=15,VH=11,ZW=22,ZH=14,NZ=NCH+2,MW=ZW*NZ,MH=ZH;
const map=[],buildings=[],npcs=[],signs={};
const cv=$("cv"),cx=cv.getContext("2d");cx.imageSmoothingEnabled=false;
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
  npcs.push({x:16,y:9,kind:"blitz",shirt:"#f2c230",cap:"#b8541b"});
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
 const X=b.x*T-ox,Y=b.y*T-oy,Wd=b.w*T,H=b.h*T;
 R(X+2,Y+H-2,Wd,4,"rgba(0,0,0,.18)");R(X,Y+T*.9,Wd,H-T*.9,"#f2ecdf");R(X,Y+H-3,Wd,3,"#cfc6b3");
 R(X-2,Y,Wd+4,T*1.2,b.roof);R(X-2,Y+T*1.2-3,Wd+4,3,"rgba(0,0,0,.25)");R(X,Y+2,Wd,2,"rgba(255,255,255,.25)");
 for(let i=0;i<b.w;i++){const wx=b.x+i;if(wx===b.dx)continue;if(b.h>2)R(wx*T-ox+4,Y+T*1.6,8,6,"#7cc3ea");}
 const Dd=b.dx*T-ox;R(Dd+3,Y+H-11,10,11,"#5a3a22");R(Dd+3,Y+H-11,10,2,"#3b2414");
 if(b.kind==="gym"||b.kind==="final"){cx.fillStyle="#fff";cx.beginPath();cx.arc(X+Wd/2,Y+T*.6,6,0,7);cx.fill();cx.fillStyle=b.roof;cx.font='7px "Press Start 2P",monospace';cx.textAlign="center";cx.textBaseline="middle";cx.fillText(b.kind==="final"?"★":String(b.ch),X+Wd/2+.5,Y+T*.6+1);}
 if(b.kind==="code"){R(X+Wd/2-12,Y+3,24,10,"#f2c230");cx.fillStyle="#2a2a30";cx.font='7px "Press Start 2P",monospace';cx.textAlign="center";cx.textBaseline="middle";cx.fillText("py",X+Wd/2,Y+8.5);}
 if(b.kind==="heal"){R(X+Wd/2-1,Y+3,3,9,"#fff");R(X+Wd/2-4,Y+6,9,3,"#fff");}
}
function person(X,Y,dir,shirt,cap,step){
 R(X+3,Y+14,10,2,"rgba(0,0,0,.2)");
 const lg=step?2:0;R(X+5,Y+11,2,4-(lg?1:0),"#2a2a40");R(X+9,Y+11,2,4-(lg?0:1),"#2a2a40");
 R(X+4,Y+7,8,5,shirt);R(X+4,Y+11,8,1,"rgba(0,0,0,.2)");R(X+4,Y+2,8,6,"#f5c99b");R(X+3,Y+1,10,3,cap);
 if(dir==="d"){R(X+6,Y+5,1,1,"#222");R(X+9,Y+5,1,1,"#222");R(X+3,Y+4,10,1,cap);}
 else if(dir==="u"){R(X+4,Y+2,8,4,cap);}else if(dir==="l"){R(X+5,Y+5,1,1,"#222");R(X+1,Y+3,4,1,cap);}else{R(X+10,Y+5,1,1,"#222");R(X+11,Y+3,4,1,cap);}
}
const P={x:S.x,y:S.y,dir:S.dir,mv:false,t:0,fx:0,fy:0,step:0};
let grace=0,lastZ=-1;
function draw(tm){
 const px=P.mv?(P.fx+(P.x-P.fx)*P.t):P.x,py=P.mv?(P.fy+(P.y-P.fy)*P.t):P.y;
 const ox=Math.round(Math.max(0,Math.min(px*T-(VW*T-T)/2,MW*T-VW*T))),oy=Math.round(Math.max(0,Math.min(py*T-(VH*T-T)/2,MH*T-VH*T)));
 const x1=Math.floor(ox/T),y1=Math.floor(oy/T);
 for(let y=y1;y<=y1+VH&&y<MH;y++)for(let x=x1;x<=x1+VW&&x<MW;x++){const t=map[y][x];if(t!=="B"&&t!=="D")tile(t,x*T-ox,y*T-oy,x,y,tm);else R(x*T-ox,y*T-oy,T,T,"#78c850");}
 buildings.forEach(b=>{if((b.x+b.w)*T>ox&&b.x*T<ox+VW*T)drawB(b,ox,oy);});
 npcs.forEach(n=>{if(n.x*T>ox-T&&n.x*T<ox+VW*T)person(n.x*T-ox,n.y*T-oy,"d",n.shirt,n.cap,0);});
 person(Math.round(px*T-ox),Math.round(py*T-oy),P.dir,heroCol("#2f6bd6"),"#d23b33",P.mv&&P.t>.3&&P.t<.8?P.step:0);
 if(map[Math.round(py)][Math.round(px)]==="t"&&!P.mv){const X=Math.round(px*T-ox),Y=Math.round(py*T-oy);for(let i=0;i<4;i++){R(X+1+i*4,Y+11,1,5,"#2f6e22");R(X+2+i*4,Y+10,1,6,"#3d8a2a");}}
}
const DIRS={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
const zName=z=>z===0?CO.town:z===ARENA?"Klausur-Arena":`Gebiet ${z}: ${CH[z].zone}`;
function onStep(){
 S.x=P.x;S.y=P.y;S.dir=P.dir;const z=zoneOf(P.x);
 if(z!==lastZ){lastZ=z;banner(zName(z));if(enterChapter(z)){held.length=0;return;}}
 save();
 if(grace>0){grace--;return;}
 if(map[P.y][P.x]==="t"&&z>=1&&z<=NCH){const r_=Math.random();if(r_<.16){held.length=0;practice(z);}else if(r_<.2){coins(1);}}
}
return {id:"rpg",
 W:{},
 init(){if(!(P.x>=0&&P.y>=0&&P.x<MW&&P.y<MH&&walk(P.x,P.y))){P.x=8;P.y=7;}lastZ=zoneOf(P.x);if(!S.spawn)S.spawn=[8,8];},
 welcome(){banner(zName(lastZ));},
 curCh(){return zoneOf(P.x);},
 setSpawn(k){S.spawn=k==="heal"?[5,5]:[P.x,P.y+1];},
 respawn(){P.x=S.spawn[0];P.y=S.spawn[1];P.dir="d";},
 reset(){P.x=8;P.y=7;P.dir="d";S.spawn=[8,8];},
 stop(){held.length=0;},
 A(){const [dx,dy]=DIRS[P.dir],fx=P.x+dx,fy=P.y+dy;if(fy<0||fy>=MH)return;
  const n=npcAt(fx,fy);if(n){if(n.kind==="prof")return atProf();if(n.kind==="rep")return review();if(n.kind==="blitz")return blitz();return atTutor(n.ch);}
  const t=map[fy][fx];
  if(t==="D"){const b=buildings.find(b=>b.dx===fx&&b.dy===fy);if(!b)return;if(b.kind==="code")return atCode(b.ch);if(b.kind==="heal")return atHeal();if(b.kind==="home")return atHome();if(b.kind==="gym")return atGym(b.ch);if(b.kind==="final")return atFinal();}
  if(t==="s")return say(esc(signs[fx+","+fy]||""));
  if(t==="X"&&!S.badges.includes(zoneOf(fx))){const z=zoneOf(fx);return say(`Eine Schranke. Ein Schild: „Weiter nur mit dem Orden von <b>${esc(CH[z].leader)}</b> (Gebiet ${z}: ${esc(CH[z].t)}).“`);}
  if(t==="w")return say(esc(CO.water));},
 frame(dt,tm){
  if(P.mv){P.t+=dt/150;if(P.t>=1){P.mv=false;P.t=0;onStep();}}
  if(!P.mv&&!busy()&&held.length){const d=held[held.length-1];P.dir=d;const [dx,dy]=DIRS[d];
   if(walk(P.x+dx,P.y+dy)){P.fx=P.x;P.fy=P.y;P.x+=dx;P.y+=dy;P.mv=true;P.t=0;P.step^=1;}}
  draw(tm);},
 bStart(B){$("battle").querySelector(".arena").className="arena";$("battle").querySelector(".arena").innerHTML=`<div class="plat e"></div><div class="plat p"></div><div class="mon e" id="me"><canvas width="200" height="200" id="ce"></canvas></div><div class="mon p" id="mp"><canvas width="200" height="200" id="cp"></canvas></div>${INFO}`;
  drawMon($("ce"),B.mon,false);drawMon($("cp"),STARTER,true);},
 bHit(who){if(who!=="step")anim($(who==="foe"?"me":"mp"));},
 bEnd(){grace=3;S.x=P.x;S.y=P.y;save();}
};})();
boot();

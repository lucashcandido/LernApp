// ===== Spielmodus „HG“: großes Monster-RPG (Prinzip der Taschenmonster-Klassiker der 4. Generation) =====
// Welt mit Städten, Routen, Höhlen und Gebäuden, Story mit Rivale und Team Overfit, Monster fangen (pro Wackler eine Frage),
// Team, Level, Entwicklungen, Typen, Trainer, Tag und Nacht, Lerngear, Minispiele, Liga = Klausur-Simulation.
// Die Lernregeln aus core.js gelten unverändert: Jede Aktion im Kampf ist eine echte Frage.
window.MODE=(()=>{
const T=16,cv=$("cv"),cx=cv.getContext("2d");let VW=15,VH=11;cx.imageSmoothingEnabled=false;
const DIRS={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]},OPP={u:"d",d:"u",l:"r",r:"l"};
const SP=HG.SP,MV=HG.MOVES,TY=HG.TYPES;
let G=null;// Spielzustand (S.m.hg)
let map=null,P={x:0,y:0,dir:"d",mv:0,fx:0,fy:0,step:0,jump:0},trail=[],npcState={},anim=[],busyScript=false,lastStepT=0;
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const R=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(x,y,w,h);};

// ---------- Hilfen: Monster ----------
let uid=Date.now()%100000;
function mk(sp,lv,o){const s=SP[sp],m={id:++uid,sp,lv,exp:HG.expFor(lv),st:null,shiny:!!(o&&o.shiny)||Math.random()<1/128};
 m.moves=s.learn.filter(([l])=>l<=lv).map(x=>x[1]).filter((v,i,a)=>a.indexOf(v)===i).slice(-4);m.hp=stat(m).hp;return m;}
const stat=m=>HG.stats(m.sp,m.lv);
const alive=m=>m&&m.hp>0;
const team=()=>G.team;
const lead=()=>G.team.find(alive)||G.team[0];
const spName=m=>m.nick||SP[m.sp].n;
const avgLv=()=>Math.max(5,Math.round(G.team.reduce((a,m)=>a+m.lv,0)/Math.max(1,G.team.length)));
function seen(sp){G.dex.seen[sp]=1;}
function caught(sp){G.dex.seen[sp]=1;G.dex.caught[sp]=1;}
function addMon(m){caught(m.sp);if(G.team.length<6){G.team.push(m);return "team";}G.box.push(m);return "box";}
function healAll(){G.team.forEach(m=>{m.hp=stat(m).hp;m.st=null;});S.hp=100;}
// ---------- Flags ----------
function flag(f){if(!f)return true;if(f==="won")return !!S.won;if(f==="starter")return G.team.length>0;if(f.startsWith("badge"))return S.badges.includes(+f.slice(5));
 if(f.startsWith("tr:"))return !!G.flags[f];if(f.startsWith("caught:"))return !!G.dex.caught[f.slice(7)];return !!G.flags[f];}
function setFlag(f){G.flags[f]=1;save();}
const visible=n=>(!n.if||flag(n.if))&&(!n.unless||!flag(n.unless))&&!(npcState[map.id+":"+n.id]||{}).hide;
// ---------- Tageszeit ----------
function tod(){if(window._tod)return window._tod;const h=new Date().getHours();return h>=20||h<5?"nacht":h<10?"morgen":h<18?"tag":"abend";}
const isNight=()=>{const t=tod();return t==="nacht"||t==="abend";};

// ---------- Karte ----------
function load(id,x,y,dir,silent){
 const old=map&&map.id;map=HG.MAPS[id];if(!map){console.error($t("Karte fehlt"),id);return;}
 G.map=id;G.x=x;G.y=y;P.x=x;P.y=y;P.dir=dir||P.dir;P.mv=0;trail=[];
 if(!G.visited.includes(id))G.visited.push(id);
 if(HG.TOWNS.includes(id)&&!G.towns.includes(id))G.towns.push(id);
 (map.npcs||[]).forEach(n=>{const k=id+":"+n.id;if(!npcState[k])npcState[k]={x:n.x,y:n.y,dir:n.dir,t:0};});
 if(old!==id){moveRoamers();if(!silent)banner(map.name||"");}
 save();
}
const tileAt=(x,y)=>{if(!map||y<0||x<0||y>=map.h||x>=map.w)return null;return map.rows[y][x];};
function gateAt(x,y){return map.gates.find(g=>!flag(g.flag)&&g.t.some(([a,b])=>a===x&&b===y));}
function npcAt(x,y){return (map.npcs||[]).find(n=>{if(!visible(n))return false;const s=npcState[map.id+":"+n.id];return s.x===x&&s.y===y;});}
function itemAt(x,y){return map.items.find(i=>i.x===x&&i.y===y&&!G.taken[i.id]);}
const WALK=".,=fz:wgkmnNYDCS";
function passable(x,y,dir){const t=tileAt(x,y);if(t===null)return false;
 if(gateAt(x,y))return false;if(t==="q")return !npcAt(x,y);
 if(t==="^")return dir==="d";
 if(!WALK.includes(t))return false;
 if(npcAt(x,y)||itemAt(x,y))return false;
 return true;}
function bldAt(x,y){return (map.buildings||[]).find(b=>b.dx===x&&b.y+b.h-1===y);}

// ---------- Zeichnen ----------
let layer=null;
function look(l){return typeof l==="string"?HGS.LOOK[l]||HGS.LOOK.youngster:l;}
function draw(tm){
 const px=P.mv?P.fx+(P.x-P.fx)*P.t:P.x,py=P.mv?P.fy+(P.y-P.fy)*P.t:P.y,jumpY=P.jump?Math.sin(Math.PI*P.t)*8:0;
 const CW=cv.width,CH_=cv.height,ox=Math.round(Math.max(Math.min(0,(map.w*T-CW)/2),Math.min(px*T-(CW-T)/2,map.w*T-CW))),oy=Math.round(Math.max(Math.min(0,(map.h*T-CH_)/2),Math.min(py*T-(CH_-T)/2,map.h*T-CH_)));
 R(0,0,cv.width,cv.height,map.env==="cave"?"#1d1610":map.env==="in"?"#1d1a26":"#2f7d3a");
 const env={night:isNight()&&map.env==="out",cave:map.env==="cave"};
 const x1=Math.floor(ox/T),y1=Math.floor(oy/T);
 if(!layer||layer.id!==map.id||layer.night!==env.night||layer.rows!==map.rows){layer=HGS.buildMapLayer(map,env.night,env.cave);layer.rows=map.rows;}
 cx.drawImage(layer.c,-ox,-oy);
 layer.anim.forEach(([x,y,t])=>{if(x<x1-1||x>x1+VW+1||y<y1-1||y>y1+VH+1)return;
  if(t==="q"&&!gateAt(x,y)&&map.gates.some(g=>g.t.some(([a,b])=>a===x&&b===y)))t="g";
  if(t==="q"||t==="g"||t==="P")HGS.tile(cx,t,x*T-ox,y*T-oy,x,y,tm,env);else HGS.animTile(cx,t,x*T-ox,y*T-oy,x,y,tm,env,layer.at);});
 // Items
 map.items.forEach(i=>{if(G.taken[i.id])return;const X=i.x*T-ox,Y=i.y*T-oy;R(X+4,Y+12,8,2,"rgba(0,0,0,.2)");cx.fillStyle="#2f6bd6";cx.beginPath();cx.arc(X+8,Y+8,5,Math.PI,0);cx.fill();cx.fillStyle="#f4f1ea";cx.beginPath();cx.arc(X+8,Y+8,5,0,Math.PI);cx.fill();R(X+3,Y+7,10,2,"#f2c230");R(X+7,Y+6,2,4,"#fff");});
 // Starterbälle im Labor
 if(map.balls&&!G.team.length)map.balls.forEach(([x,y])=>{const X=x*T-ox,Y=y*T-oy;cx.fillStyle="#2f6bd6";cx.beginPath();cx.arc(X+8,Y+7,4,Math.PI,0);cx.fill();cx.fillStyle="#f4f1ea";cx.beginPath();cx.arc(X+8,Y+7,4,0,Math.PI);cx.fill();R(X+4,Y+6,8,2,"#f2c230");});
 // Figuren nach y sortiert
 const ents=[];
 (map.npcs||[]).forEach(n=>{if(!visible(n))return;const s=npcState[map.id+":"+n.id];const nx=s.mv?s.fx+(s.x-s.fx)*s.t:s.x,ny=s.mv?s.fy+(s.y-s.fy)*s.t:s.y;ents.push({y:ny,f:()=>{
  const X=Math.round(nx*T-ox),Y=Math.round(ny*T-oy);
  if(n.mon){const b=Math.sin(tm/300)*1.5;R(X-2,Y+12,20,4,"rgba(0,0,0,.25)");HGS.drawMon(cx,SP[n.mon],X-8,Y-14+b,32,{});return;}
  cx.fillStyle="rgba(10,30,20,.25)";cx.beginPath();cx.ellipse(X+8,Y+14.5,5.5,2,0,0,7);cx.fill();HGS.personC(cx,X,Y-4,s.dir,s.mv&&s.t>.25&&s.t<.75?1:0,look(n.look||(n.tr&&HG.TR[n.tr]&&HG.TR[n.tr].look)));
  if(s.alert){R(X+5,Y-14,6,9,"#fff");R(X+5,Y-14,6,9,"#fff");cx.fillStyle="#d23b33";cx.fillRect(X+7,Y-13,2,5);cx.fillRect(X+7,Y-7,2,1);}}});});
 // Begleiter
 const lm=G.team.length?lead():null;
 if(lm&&trail.length){const tp=trail[0];const fx=tp.mv?tp.fx+(tp.x-tp.fx)*P.t:tp.x,fy=tp.mv?tp.fy+(tp.y-tp.fy)*P.t:tp.y;
  ents.push({y:fy-.01,f:()=>{const X=Math.round(fx*T-ox),Y=Math.round(fy*T-oy),b=P.mv?Math.abs(Math.sin(P.t*Math.PI))*2:0;R(X+3,Y+13,10,3,"rgba(0,0,0,.22)");HGS.drawMon(cx,SP[lm.sp],X-2,Y-6-b,20,{shiny:lm.shiny,flip:tp.dir==="r"});}});}
 ents.push({y:py,f:()=>{const X=Math.round(px*T-ox),Y=Math.round(py*T-oy-jumpY);cx.fillStyle="rgba(10,30,20,.25)";cx.beginPath();cx.ellipse(X+8,Math.round(py*T-oy)+14.5,5.5-jumpY*.2,2,0,0,7);cx.fill();HGS.personC(cx,X,Y-4,P.dir,P.mv&&P.t>.2&&P.t<.8?(P.step?1:3):0,heroLook());
  const t=tileAt(Math.round(px),Math.round(py));if((t===","||t==="N")&&!P.mv){const c=t==="N"?"#2a4224":"#3b8a37";for(let i=0;i<4;i++){R(X+1+i*4,Y+9,1,6,c);R(X+2+i*4,Y+10,1,5,"#6cc260");}}}});
 ents.sort((a,b)=>a.y-b.y).forEach(e=>e.f());
 // Tageszeit
 HGS.lightPass(cx,cv.width,cv.height,map.env==="out"?tod():"tag",layer.lights,ox,oy,map.env,[px*T-ox+8,py*T-oy+6],tm);
 if(map.env==="cave"){const g=cx.createRadialGradient(px*T-ox+8,py*T-oy+8,30,px*T-ox+8,py*T-oy+8,150);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(1,"rgba(0,0,0,.55)");cx.fillStyle=g;cx.fillRect(0,0,cv.width,cv.height);}
 anim=anim.filter(a=>a(tm));
}
function heroLook(){const L=Object.assign({},HGS.LOOK.hero,CO.heroLook||{});if(S.cos&&S.cos.col)L.top=S.cos.col;return L;}

// ---------- Bewegung ----------
function tryMove(d){
 if(busyScript)return;P.dir=d;const [dx,dy]=DIRS[d];let nx=P.x+dx,ny=P.y+dy;
 // Kartenränder
 if(nx<0||ny<0||nx>=map.w||ny>=map.h){const e=map.edges[{l:"w",r:"e",u:"n",d:"s"}[d]];
  if(e)return edgeTo(e.to,d,nx,ny);
  const ex=exitTarget();if(ex&&d==="d")return warpTo(ex.map,ex.x,ex.y,"d");return;}
 const t=tileAt(nx,ny);
 if(t==="^"&&d==="d"){if(passable(nx,ny+1,"d")){start(nx,ny+1,1);sfx("jump");}return;}
 if(t==="D"){const b=bldAt(nx,ny);if(b&&b.to)return enterBuilding(b);}
 if(!passable(nx,ny,d)){const g=gateAt(nx,ny);if(g&&g.msg&&performance.now()-lastBump>900){lastBump=performance.now();held.length=0;say(g.msg);}return;}
 start(nx,ny,0);
}
let lastBump=0;
function start(nx,ny,jump){trail.unshift({x:P.x,y:P.y,dir:P.dir,mv:1,fx:trail[0]?trail[0].x:P.x,fy:trail[0]?trail[0].y:P.y});trail.length=Math.min(trail.length,1);
 P.fx=P.x;P.fy=P.y;P.x=nx;P.y=ny;P.mv=1;P.t=0;P.jump=jump;P.step^=1;}
function exitTarget(){return (G.ret[map.id])||map.exitTo;}
function edgeTo(id,d,nx,ny){const m=HG.MAPS[id];if(!m)return;let x,y;
 if(d==="r"){x=0;y=ny;}else if(d==="l"){x=m.w-1;y=ny;}else if(d==="u"){y=m.h-1;x=nx;}else{y=0;x=nx;}
 // nächstes begehbares Feld am Rand
 const ok=(a,b)=>{const t=m.rows[b]&&m.rows[b][a];return t&&WALK.includes(t);};
 if(!ok(x,y)){let best=null,bd=1e9;for(let i=0;i<(d==="l"||d==="r"?m.h:m.w);i++){const a=d==="l"||d==="r"?x:i,b=d==="l"||d==="r"?i:y;if(ok(a,b)){const dd=Math.abs(a-x)+Math.abs(b-y);if(dd<bd){bd=dd;best=[a,b];}}}if(best)[x,y]=best;}
 fade(()=>{load(id,x,y,d);onArrive();});}
function enterBuilding(b){const m=HG.MAPS[b.to];if(!m)return say($t("Die Tür ist verschlossen."));
 let mx=null,my=null;m.rows.forEach((r,y)=>{const i=r.indexOf("m");if(i>=0&&mx===null){mx=i;my=y;}});
 if(mx===null){mx=Math.floor(m.w/2);my=m.h-2;}
 G.ret[m.id]={map:map.id,x:b.dx,y:b.y+b.h};sfx("tick");fade(()=>{load(b.to,mx,my,"u");onArrive();});}
function warpTo(id,x,y,dir){fade(()=>{load(id,x,y,dir);onArrive();});}
let fadeT=0,fadeCb=null;
function fade(cb){fadeT=performance.now();fadeCb=cb;busyScript=true;held.length=0;
 anim.push(tm=>{const e=performance.now()-fadeT;const a=e<180?e/180:e<360?1-(e-180)/180:0;if(e>=180&&fadeCb){const f=fadeCb;fadeCb=null;f();}R(0,0,cv.width,cv.height,`rgba(0,0,0,${Math.max(0,a)})`);if(e>=360){busyScript=false;return false;}return true;});}
function onArrive(){checkTrig();if(map.isRoute&&map.ch&&!map.mix)setTimeout(()=>{if(!busy()&&!busyScript)enterChapter(map.ch);},300);}
function onStep(){
 const t=tileAt(P.x,P.y);G.x=P.x;G.y=P.y;G.dir=P.dir;
 if(G.repel>0)G.repel--;
 // Warps
 const w=map.warps[P.x+","+P.y];if(w){if(map.env==="out")G.ret[w.to]={map:map.id,x:P.x,y:P.y+1};warpTo(w.to,w.x,w.y,w.dir||P.dir);return;}
 if(checkTrig())return;if(checkSight())return;
 // Begegnungen
 const enc=map.enc&&(t===","||t==="N"||(map.caveEnc&&t===":"));
 if(enc&&Math.random()<(map.rate||.1)){
  if(G.flags.roam&&Math.random()<.18){const r=Object.entries(G.roam).find(([sp,v])=>v.map===map.id&&!G.dex.caught[sp]);if(r){held.length=0;return startWild(r[0],40,{roam:true});}}
  const ch=map.ch;if(!map.mix&&!lq(ch).length){if(!G.noLesWarn){G.noLesWarn=1;banner($t("Erst die Lektion bei der Mentorin lernen!"));}return;}
  held.length=0;const e=pickEnc();if(e)startWild(e[0],e[1]);}
 save();
}
function pickEnc(){const night=isNight();const l=map.enc.filter(e=>!e[4]||(e[4]==="nacht")===night);const tot=l.reduce((a,e)=>a+e[3],0);let r=Math.random()*tot;
 for(const e of l){r-=e[3];if(r<=0)return [e[0],e[1]+Math.floor(Math.random()*(e[2]-e[1]+1))];}return null;}
function checkTrig(){for(const tg of map.trig||[]){if(P.x>=tg.x&&P.x<tg.x+(tg.w||1)&&P.y>=tg.y&&P.y<tg.y+(tg.h||1)&&flag(tg.if)&&!(tg.unless&&flag(tg.unless))&&!(tg.once&&G.flags[tg.once])){held.length=0;if(tg.once)setFlag(tg.once);run(tg.steps);return true;}}return false;}
// Sichtlinien der Trainer
function checkSight(){
 for(const n of map.npcs||[]){if(!visible(n)||!n.sight)continue;if(n.tr&&flag("tr:"+n.tr))continue;if(n.act==="rival"&&flag("rico"+n.rival))continue;if(!n.tr&&n.act!=="rival")continue;
  const s=npcState[map.id+":"+n.id];const [dx,dy]=DIRS[s.dir];
  for(let i=1;i<=n.sight;i++){const x=s.x+dx*i,y=s.y+dy*i;if(x===P.x&&y===P.y){held.length=0;spot(n,s,i);return true;}if(!passable(x,y,s.dir)&&!(x===P.x&&y===P.y))break;}}
 return false;}
function spot(n,s,dist){busyScript=true;s.alert=1;sfx("tick");
 setTimeout(()=>{s.alert=0;walkNpc(n,s,dist-1,()=>{s.dir=OPP[P.dir]===s.dir?s.dir:s.dir;P.dir=OPP[s.dir];busyScript=false;challenge(n);});},700);}
function walkNpc(n,s,k,cb){if(k<=0)return cb();const [dx,dy]=DIRS[s.dir];s.fx=s.x;s.fy=s.y;s.x+=dx;s.y+=dy;s.mv=1;s.t=0;setTimeout(()=>{s.mv=0;walkNpc(n,s,k-1,cb);},180);}

// ---------- Skripte ----------
function run(steps,done){busyScript=false;let i=0;const next=()=>{if(i>=steps.length){done&&done();return;}const st=steps[i++];exec(st,next);};next();}
function exec(st,next){const [k,a,b]=st;
 if(k==="say")return say([].concat(a),next);
 if(k==="flag"){setFlag(a);return next();}
 if(k==="hide"){npcState[map.id+":"+a]=Object.assign(npcState[map.id+":"+a]||{},{hide:1});return next();}
 if(k==="show"){const s=npcState[map.id+":"+a];if(s)s.hide=0;return next();}
 if(k==="give"){giveItem(a,b||1);return say($t`Du erhältst <b>${b||1}× ${HG.ITEMS[a].n}</b>.`,next);}
 if(k==="mon"){const m=mk(a,b);const w=addMon(m);sfx("ach");return say($t`Du erhältst <b>${SP[a].n}</b> (Lv ${b})!${w==="box"?$t(" Es wurde in deine Box geschickt."):""}`,next);}
 if(k==="heal"){healAll();sfx("ok");return next();}
 if(k==="pwalk"){const d=a[0];const [dx,dy]=DIRS[d];P.dir=d;if(passable(P.x+dx,P.y+dy,d))start(P.x+dx,P.y+dy,0);setTimeout(next,220);return;}
 if(k==="warp")return warpTo(a,b,st[3],st[4]);
 if(k==="legends"){legendCut(next);return;}
 if(k==="choose")return say(a,null,b.map(([l,s])=>[l,()=>run(s)]));
 if(k==="rival"){const n=(map.npcs||[]).find(x=>x.rival===a);if(n&&visible(n)){const s=npcState[map.id+":"+n.id];P.dir=OPP[s.dir];return rivalBattle(n);}return next();}
 next();}
function legendCut(next){const sps=HG.LEGENDS||["biasor","varianzor","rauschor"];let t0=performance.now();busyScript=true;sfx("shiny");
 anim.push(tm=>{const e=performance.now()-t0;sps.forEach((sp,i)=>{const a=Math.min(1,e/600),x=40+i*60+(e>1200?(i-1)*(e-1200)/4:0),y=40-(e>1200?(e-1200)/6:0);HGS.drawMon(cx,SP[sp],x,y,48,{alpha:a*(e>1800?Math.max(0,1-(e-1800)/500):1)});});
  if(e>2400){busyScript=false;next();return false;}return true;});
 sps.forEach(sp=>{G.roam[sp]={map:rnd(roamMaps())};seen(sp);});}
function roamMaps(){return Object.values(HG.MAPS).filter(m=>m.isRoute&&!m.caveEnc&&G.visited.includes(m.id)).map(m=>m.id).concat(["route1"]);}
function moveRoamers(){if(!G.flags.roam)return;Object.keys(G.roam).forEach(sp=>{if(!G.dex.caught[sp]&&Math.random()<.6)G.roam[sp].map=rnd(roamMaps());});}

// ---------- Interaktion ----------
function A_(){
 if(busyScript||P.mv)return;
 const [dx,dy]=DIRS[P.dir];let fx=P.x+dx,fy=P.y+dy;let t=tileAt(fx,fy);
 if(t==="c"){const n=npcAt(fx+dx,fy+dy);if(n)return talk(n);}
 const n=npcAt(fx,fy);if(n)return talk(n);
 const it=itemAt(fx,fy);if(it){G.taken[it.id]=1;giveItem(it.item,it.n);sfx("coin");return say($t`Du findest <b>${it.n}× ${HG.ITEMS[it.item].n}</b>!`);}
 if(map.balls&&t==="t"){const b=map.balls.find(([x,y])=>x===fx&&y===fy);if(b){if(G.team.length)return say((HG.FLAV&&HG.FLAV.table)||$t`Der Tisch ist leer. ${esc(CO.prof)} hat die anderen Monster weggebracht.`);return chooseStarter(b[2]);}}
 if(map.pc&&map.pc[0]===fx&&map.pc[1]===fy)return openPC();
 if(map.pcs&&map.pcs.some(([x,y])=>x===fx&&y===fy)){if(map.pcAct==="werkstatt")return atCode(map.ch);}
 if(t==="P")return say((HG.FLAV&&HG.FLAV.pc)||"Auf dem Bildschirm läuft eine Kreuzvalidierung. Fold 3 von 5 …");
 if(t==="K")return say(rnd((HG.FLAV&&HG.FLAV.shelf)||["Ein Regal voller Lehrbücher: „Statistisches Lernen“, „Lineare Algebra“, „Python für Einsteiger“.","Ein Buch fällt auf: „Bias und Varianz – eine Liebesgeschichte“.","Lauter Ordner mit Übungsblättern. Auf einem steht: „Zulassung: 50 %!“"]));
 if(t==="b")return say((HG.FLAV&&HG.FLAV.board)||"Auf der Tafel steht: „Lernen = Induktion. Ohne Annahmen kein Lernen.“");
 const sg=map.signs[fx+","+fy];if(sg)return say(sg);
 if(t==="s")return say(map.name||$t("Ein Schild."));
 if(t==="~")return say((HG.FLAV&&HG.FLAV.water)||"Das Wasser glitzert. Irgendwo darin schwimmt ein Residuum, das sich zu 0 aufsummiert.");
 if(t==="H")return say($t("Ein Heilgerät. Sprich mit der Pflegerin."));
 // Begleiter ansprechen
 if(G.team.length&&trail[0]&&trail[0].x===fx&&trail[0].y===fy){const m=lead();return say(`${esc(spName(m))} ${rnd([$t("schaut dich fröhlich an."),$t("hüpft auf und ab. Es will weiterlernen!"),$t("summt eine Melodie aus der Arena."),$t("schnuppert am hohen Gras."),isNight()?$t("gähnt. Es ist schon spät."):$t("genießt die Sonne.")])}`);}
}
function talk(n){const s=npcState[map.id+":"+n.id];if(!n.mon)s.dir=OPP[P.dir];
 if(n.tr&&!flag("tr:"+n.tr))return challenge(n);
 if(n.tr){const t=HG.TR[n.tr];return say(`${esc(t.cls)} ${esc(t.name)}: „${esc(t.post||rnd([$t("Du bist stark! Ich muss mehr wiederholen."),$t("Ich lese die Lektion nochmal."),$t("Gut gekämpft!")]))}“`);}
 const a=n.act;
 if(a&&ACT[a])return ACT[a](n);
 if(n.say){let txt=[n.say];if(n.give&&!G.flags["give:"+map.id+n.id]){setFlag("give:"+map.id+n.id);giveItem(n.give[0],n.give[1]);sfx("coin");txt.push($t`Du erhältst <b>${n.give[1]}× ${HG.ITEMS[n.give[0]].n}</b>.`);}
  return say(txt);}
}
function challenge(n){
 if(n.act==="rival")return rivalBattle(n);
 const t=HG.TR[n.tr];say(`${esc(t.cls)} ${esc(t.name)}: „${esc(t.pre||rnd([$t("He, du! Lass uns kämpfen – mit Wissen!"),$t("Unsere Blicke haben sich getroffen. Kampf!"),$t("Ich habe die Lektion gelesen. Du auch?"),$t("Mal sehen, ob bei dir alles zweimal hintereinander sitzt!")]))}“`,()=>startTrainer(t));}
const ACT={
 heal:n=>{healAll();sfx("ok");const ex=exitTarget();if(ex)G.lastCenter={map:ex.map,x:ex.x,y:ex.y};save();say([$t("Pflegerin: „Willkommen im Lernzentrum! Ich heile deine Monster …“"),$t("„… fertig! Dein Team ist wieder fit. Komm jederzeit wieder!“")]);},
 blitz:n=>blitz(),
 shop:n=>openShop(),
 tutor:n=>{atTutor(map.ch);},
 gym:n=>atGym(map.ch),
 mama:n=>{healAll();G.lastCenter=Object.assign({},HG.START.out||{map:"datenbach",x:5,y:8});save();
  if(!G.team.length)return say([$t`Mama: „Guten Morgen, Schatz! ${esc(CO.prof)} hat angerufen. Sie wartet in ihrem Labor auf dich.“`,$t("„Das Labor ist das graue Gebäude rechts. Und vergiss nicht: Lernen klappt am besten in kleinen Schritten!“")]);
  say([$t("Mama: „Schön, dass du da bist! Ruh dich aus … So, dein Team ist wieder fit.“"),$t`„Du hast schon ${S.badges.length} Orden! Und denk dran: Wiederholen ist keine Schwäche, sondern Methode.“`]);},
 prof:n=>profTalk(),
 rival:n=>rivalBattle(n),
 liga:n=>{if(S.badges.length<NCH)return say($t`Liga-Wache: „Nur wer alle ${NCH} Orden trägt, darf zur Klausur-Liga. Du hast ${S.badges.length}.“`);
  say([$t`Liga-Wache: „Willkommen zur <b>Klausur-Liga</b>! Dich erwarten die Top Vier und der Champion – ohne Pause dazwischen.“`,$t("„Das ist eine echte Klausur-Simulation: Fragen aus allen Kapiteln, keine Tipps und keine Erklärungen bis zum Schluss. Bestanden ab <b>85 %</b> gesamt und <b>70 %</b> in jedem Kapitel.“")],null,[[$t("Liga betreten"),()=>{healAll();finalB();}],[$t("Noch üben"),null]]);},
 codementor:n=>codeMentor(),
 codedojo:n=>codeDojo(),
 pruefturm:n=>pruefTurm(),
 turnier:n=>codeTurnier(),
 legend:n=>{const sp=n.mon;say($t`${SP[sp].n} schaut dich an. Die Luft knistert.`,()=>startWild(sp,n.lv,{legend:true}));},
 script:n=>run(n.steps)};
function giveItem(it,n){G.bag[it]=(G.bag[it]||0)+n;save();}

// ---------- Story ----------
function profTalk(){
 if(!G.team.length){return say([$t`${esc(CO.prof)}: „Da bist du ja, ${esc(CO.hero)}! Willkommen in meinem Labor.“`,(HG.FLAV&&HG.FLAV.profLearn)||"„Ich erforsche, wie Monster lernen. Stell dir vor: Sie lernen genau wie Modelle im Maschinellen Lernen – aus Beispielen.“",$t("„In jedem Kampf stellen dir Monster Fragen zu dem, was du gelernt hast. Jede richtige Antwort ist ein Treffer. Eine Frage sitzt erst, wenn du sie <b>zweimal hintereinander</b> richtig hast.“"),$t("„Auf dem Tisch liegen drei Lernbälle. Darin wartet je ein junges Monster. Schau sie dir an und wähle eins aus!“")]);}
 if(!G.flags.gear){setFlag("gear");giveItem("lernball",5);giveItem("trank",3);
  return say([$t`${esc(CO.prof)}: „Hier, nimm das: ein <b>Lerngear</b>! Damit hast du Karte, Uhr und Telefon. Du öffnest es im Start-Menü (Knopf „Start“ oder Taste Esc).“`,$t("„Und dazu <b>5 Lernbälle</b> und <b>3 Tränke</b>. Beim Fangen ist jeder Wackler des Balls eine Frage. Wer den Stoff kann, fängt alles!“"),$t`„Östlich liegt Route 1. Dort wartet die Mentorin mit deiner ersten Lektion. Danach geht es durch ${NCH} Städte mit ${NCH} Arenen – eine für jedes Kapitel von <b>${esc(CO.title)}</b>.“`,$t("„Und ganz am Ende wartet die Klausur-Liga. Wer sie schlägt, ist klausurreif. Viel Erfolg!“")]);}
 atProf();}
function chooseStarter(sp){const s=SP[sp];
 modal($t("Lernball"),$t`<div class="hgmon"><canvas id="stc" width="96" height="96"></canvas><div><h3 style="margin:0">${s.n}</h3><p>${typeBadges(s.t)}</p><p>${esc(s.dex)}</p></div></div><div class="acts"><button class="btn pri" id="sty">${esc(s.n)} wählen</button><button class="btn" id="stn">Andere ansehen</button></div>`);
 const c=$("stc").getContext("2d");c.imageSmoothingEnabled=false;HGS.drawMon(c,s,0,0,96);
 $("stn").onclick=closeM;$("sty").onclick=()=>{closeM();const m=mk(sp,5,{shiny:false});addMon(m);G.starter=sp;setFlag("starter");sfx("ach");
  const rv=HG.rivalTeam(1,sp)[0][0];
  say([$t`Du hast <b>${s.n}</b> gewählt! ${s.n} springt aus dem Ball und schaut dich neugierig an.`,$t("Plötzlich fliegt die Tür auf. Ein Junge mit roten Haaren stürmt herein."),$t`Rico: „Ich bin Rico. Und ich nehm das hier!“ Er schnappt sich <b>${SP[rv].n}</b> und rennt hinaus.`,$t`${esc(CO.prof)}: „Rico! … Na ja. Er ist ehrgeizig. Vielleicht trefft ihr euch ja noch.“`],()=>{
   if(S.badges.length&&!G.flags.migr){setFlag("migr");migrate();}else profTalk();});};}
// Spielstände aus der alten Version übernehmen
function migrate(){const b=S.badges.length,m=lead();m.lv=Math.min(60,5+b*4);m.exp=HG.expFor(m.lv);m.hp=stat(m).hp;m.moves=SP[m.sp].learn.filter(([l])=>l<=m.lv).map(x=>x[1]).filter((v,i,a)=>a.indexOf(v)===i).slice(-4);
 ["gear"].concat(HG.MIGRATE?HG.MIGRATE(b):[].concat(b>=2?["brunnen"]:[],b>=4?["turm","roam"]:[],b>=6?["leuchtturm"]:[],b>=7?["kraftwerk"]:[],b>=9?["spam"]:[],b>=11?["wald"]:[])).forEach(f=>G.flags[f]=1);
 if(G.flags.roam)legendCutSilent();
 for(let i=1;i<=Math.min(4,1+Math.floor(b/3));i++)G.flags["rico"+i]=1;
 giveItem("lernball",10);giveItem("trank",5);giveItem("superball",b>2?5:0);G.coins=0;
 const town=HG.TOWNS[Math.min(NCH,b+1)];G.towns=HG.TOWNS.slice(0,Math.min(NCH+1,b+2));
 say([$t`${esc(CO.prof)}: „Moment – du hast ja schon <b>${b} Orden</b>! Dein Lernstand bleibt natürlich erhalten.“`,$t`„Ich habe dein ${esc(SP[m.sp].n)} auf Level ${m.lv} trainiert und dir Lernbälle eingepackt. Mit dem Lerngear kannst du in jede Stadt fliegen, die du schon kennst.“`,$t`„Ich bringe dich jetzt nach <b>${HG.MAPS[town].name}</b>.“`],()=>{const t=HG.MAPS[town];warpTo(town,2,9,"r");});}
function legendCutSilent(){(HG.LEGENDS||["biasor","varianzor","rauschor"]).forEach(sp=>{G.roam[sp]={map:"route1"};seen(sp);});}
function rivalBattle(n){const k=n.rival;if(flag("rico"+k))return say($t("Rico: „Beim nächsten Mal gewinne ich!“"));
 const lines=(HG.RIVALTXT&&HG.RIVALTXT.pre)||{1:[$t("Rico: „Na, auch schon da? Mal sehen, wer von uns zuerst lernt!“")],2:["Rico: „Du schon wieder. Hast du gehört? Hier oben sollen Fehlertiere schlafen. Bias, Varianz und Rauschen. Ich fang sie alle!“"],3:["Rico: „Ich habe gehört, du hast Team Overfit zweimal geschlagen. Pah. Mich schlägst du nicht!“"],4:["Rico: „Hier endet die Siegesstraße. Und hier endet dein Weg. Ich habe so viel wiederholt wie noch nie!“"]}[k];
 say(lines,()=>startTrainer({id:"rico"+k,cls:$t("Rivale"),name:"Rico",look:"rival",team:HG.rivalTeam(k,G.starter||"steigling"),ch:k===4?NCH:map.ch||1,mix:k===4,
  post:((HG.RIVALTXT&&HG.RIVALTXT.post)||{1:$t("Was? Verloren? … Ich trainiere mehr! Wir sehen uns!"),2:"Grr. Na gut, die Fehlertiere überlasse ich dir. Vorerst.",3:$t("Du … wirst echt gut. Aber ich auch!"),4:$t("… Du hast gewonnen. Fair. Geh und schlag die Liga. Ich wiederhole derweil.")})[k],rivalFlag:"rico"+k}));}

// ---------- Kampf ----------
const parseTeam=t=>typeof t==='string'?t.split(',').map(x=>{const [a,b]=x.split(':');return [a,+b];}):t;
function teamOf(tr){return parseTeam(tr.team).map(([sp,lv])=>mk(sp,lv,{shiny:false}));}
function startTrainer(tr){
 if(!G.team.some(alive))return say($t("Deine Monster sind erschöpft. Ab ins Lernzentrum!"));S.hp=100;
 const foes=teamOf(tr);foes.forEach(f=>seen(f.sp));
 const ch=tr.ch||map.ch||1;
 startB({kind:"trainer",ch,mon:STARTER,title:SP[foes[0].sp].n,lv:foes[0].lv,hits:1,dmg:0,noRun:true,
  intro:$t`<b>${esc(tr.cls)} ${esc(tr.name)}</b> möchte kämpfen! Team: ${foes.map(()=>"●").join(" ")}`,
  hg:{foes,fi:0,tr,me:G.team.indexOf(lead()),turns:0,code:tr.code,mix:tr.mix||map.mix,pool:tr.pool},pick:pickQ});}
function startWild(sp,lv,o){o=o||{};
 if(!G.team.some(alive))return;S.hp=100;
 const m=mk(sp,lv);if(o.roam&&G.roam[sp].hp!=null)m.hp=G.roam[sp].hp;seen(sp);if(m.shiny){S.shinies=(S.shinies||0)+1;setTimeout(()=>sfx("shiny"),300);}
 const ch=map.ch||1;
 startB({kind:"wild",ch,mon:STARTER,title:SP[sp].n,lv,hits:1,dmg:0,noRun:!!o.legend,
  intro:o.legend?$t`<b>${SP[sp].n}</b> greift an! Ein legendäres Monster – fangen braucht mehr Wackler.`:o.roam?$t`${(HG.TXT&&HG.TXT.roamer)||$t("Das Fehlertier")} <b>${SP[sp].n}</b> erscheint! Es flieht schnell – beeil dich!`:$t`Ein wildes <b>${esc(SP[sp].n)}</b>${m.shiny?" ✨":""} (Lv ${lv}) erscheint!`,
  hg:{foes:[m],fi:0,wild:true,legend:o.legend,roam:o.roam,me:G.team.indexOf(lead()),turns:0,code:SP[sp].t.includes("cod"),mix:map.mix},pick:pickQ});}
function pickQ(b){const h=b.hg||{};
 if(h.code){const p=QS.filter(q=>q.code&&isL(q.l));if(p.length)return pickW(p,b.asked);}
 if(h.pool)return pickW(h.pool,b.asked);
 if(h.mix){const p=XQS.filter(q=>isL(q.l));if(p.length)return pickW(p,b.asked);}
 const ch=b.ch;const old=XQS.filter(q=>q.ch<ch&&S.st[q.id]&&(S.st[q.id].r<2||isDue(q)));
 if(old.length&&Math.random()<.25)return pickW(old,b.asked);
 let pool=lq(ch);if(!pool.length)pool=XQS.filter(q=>isL(q.l)&&q.ch<=ch);if(!pool.length)pool=XQS.filter(q=>isL(q.l));if(!pool.length)pool=chQ(1).slice(0,3);
 return pickW(pool,b.asked);}
const me=B=>G.team[B.hg.me];
const foe=B=>B.hg.foes[B.hg.fi];
function stage(s){return s>0?(2+s)/2:2/(2-s);}
function damage(att,def,mv,as,ds){const m=MV[mv],sa=SP[att.sp],sd=SP[def.sp],A=stat(att).atk*stage(as.atk||0),D=stat(def).def*stage(ds.def||0);
 const e=HG.eff(m.t,sd.t);let d=((2*att.lv/5+2)*m.p*A/D)/50+2;d*=sa.t.includes(m.t)?1.5:1;d*=e.m;d*=.85+Math.random()*.15;if(ds.shield){d*=.5;ds.shield=0;}
 return {d:Math.max(1,Math.floor(d)),e};}
function effTxt(e){return e.m>=2?$t` <b>Sehr effektiv!</b> <span class="dim">(${esc(e.why[0])})</span>`:e.m<=.5&&e.m>0?$t` Nicht sehr effektiv … <span class="dim">(${esc(e.why[0])})</span>`:"";}
// Spieler greift an (richtige Antwort)
function hgDmg(B,q){const h=B.hg;
 if(B.kind==="gym"){B.ehp--;giveExp(me(B),Math.ceil(me(B).lv*1.5));const n=h.foes.length,per=B.hits/n;h.fi=Math.min(n-1,Math.floor((B.hits-B.ehp)/per));h.shownHp=1-((B.hits-B.ehp)%per)/per;if(B.ehp<=0)h.shownHp=0;
  return $t`${esc(spName(me(B)))} setzt <b>${esc(MV[h.act&&h.act.move||me(B).moves[0]].n)}</b> ein! Treffer.`;}
 if(!h||B.kind==="turnier"||h.core){B.ehp--;return "";}
 const m=me(B),f=foe(B);let msg=[];giveExp(m,Math.ceil(m.lv*1.5),true);
 if(h.catching){h.catching.done++;sfx("tick");h.wobble=performance.now();
  if(h.catching.done>=h.catching.need){h.caught=true;B.ehp=0;const where=addMon(f);if(h.roam)delete G.roam[f.sp];if(h.legend)setFlag("caught:"+f.sp);
   return $t`Wackel … wackel … <b>Klick!</b> ${esc(SP[f.sp].n)} wurde gefangen!${where==="box"?$t(" Es ist jetzt in deiner Box (das Team ist voll)."):$t(" Es ist jetzt in deinem Team.")}`;}
  return $t`Der Ball wackelt … (${h.catching.done}/${h.catching.need})`;}
 const st=h.ms;
 if(m.st==="sleep"){m.st=null;msg.push($t`${esc(spName(m))} wacht auf!`);return msg.join(" ")+foeTurn(B,.35);}
 const mv=h.act&&h.act.move||m.moves[0],M=MV[mv];
 msg.push($t`${esc(spName(m))} setzt <b>${esc(M.n)}</b> ein!`);
 if(M.p>0){let {d,e}=damage(m,f,mv,h.ms,h.fs);if(m.st==="conf"){d=Math.ceil(d/2);m.st=null;msg.push($t("(Verwirrt: halber Schaden.)"));}
  f.hp=Math.max(0,f.hp-d);h.flash="foe";fxHit(h,"foe",M.t,e.m);msg.push(effTxt(e));if(e.m>=2&&!G.effSeen){G.effSeen=1;}
  if(M.e){applyEff(M.e,m,f,h,msg,true);}}
 else{applyEff(M.e,m,f,h,msg,false);fxBuff(h,"me",M.t);}
 if(f.hp<=0){msg.push($t`<b>${esc(SP[f.sp].n)}</b> ist besiegt!`);const ex=Math.floor(SP[f.sp].exp*f.lv/7*(h.tr?1.5:1));msg.push(giveExp(m,ex));
  G.team.forEach(o=>{if(o!==m&&alive(o))giveExp(o,Math.floor(ex*.3),true);});
  if(h.fi<h.foes.length-1){h.fi++;h.enter=performance.now();msg.push($t`${esc(h.tr.cls)} ${esc(h.tr.name)} schickt <b>${esc(SP[foe(B).sp].n)}</b> (Lv ${foe(B).lv})!`);h.fs={};}
  else B.ehp=0;return msg.join(" ");}
 return msg.join(" ")+foeTurn(B,.35);}
function applyEff(e,m,f,h,msg,afterHit){if(!e)return;
 if(e.conf&&Math.random()<e.conf&&!f.st){f.st="conf";msg.push($t`${esc(SP[f.sp].n)} ist verwirrt!`);}
 if(e.poison&&Math.random()<e.poison&&!f.st){f.st="poison";msg.push($t`${esc(SP[f.sp].n)} wurde vergiftet!`);}
 if(e.sleep&&Math.random()<e.sleep&&!f.st){f.st="sleep";msg.push($t`${esc(SP[f.sp].n)} wird müde und schläft ein!`);}
 if(e.heal){const mx=stat(m).hp,a=Math.min(mx-m.hp,Math.ceil(mx*e.heal));m.hp+=a;msg.push($t`${esc(spName(m))} heilt ${a} KP.`);}
 if(e.cure&&m.st){m.st=null;msg.push($t("Statusproblem geheilt."));}
 if(e.shield){h.ms.shield=1;msg.push($t("Ein Schild halbiert den nächsten Treffer."));}
 if(e.raise){h.ms[e.raise]=Math.min(3,(h.ms[e.raise]||0)+1);msg.push($t`${e.raise==="atk"?$t("Angriff"):$t("Verteidigung")} von ${esc(spName(m))} steigt!`);}
 if(e.lower){h.fs[e.lower]=Math.max(-3,(h.fs[e.lower]||0)-1);msg.push($t`${e.lower==="atk"?$t("Angriff"):$t("Verteidigung")} von ${esc(SP[f.sp].n)} sinkt!`);}}
// Gegner greift an
function foeTurn(B,mult){const h=B.hg,m=me(B),f=foe(B);if(!alive(f)||h.caught)return "";let msg=[];
 if(f.st==="sleep"){if(Math.random()<.5){f.st=null;msg.push($t`${esc(SP[f.sp].n)} wacht auf.`);}else return $t` ${esc(SP[f.sp].n)} schläft.`+endTurn(B);}
 const opts=f.moves.filter(x=>MV[x].p>0);const st=f.moves.filter(x=>MV[x].p===0);
 let mv=(st.length&&Math.random()<.2)?rnd(st):opts.sort((a,b)=>HG.eff(MV[b].t,SP[m.sp].t).m*MV[b].p-HG.eff(MV[a].t,SP[m.sp].t).m*MV[a].p)[Math.random()<.6?0:Math.floor(Math.random()*opts.length)]||"rempler";
 const M=MV[mv];msg.push($t`${esc(SP[f.sp].n)} setzt <b>${esc(M.n)}</b> ein!`);
 if(M.p>0){let {d,e}=damage(f,m,mv,h.fs,h.ms);d=Math.max(1,Math.floor(d*mult));if(f.st==="conf"){d=Math.ceil(d/2);f.st=null;}
  if(B.kind==="gym")d=Math.min(d,m.hp-1);
  m.hp=Math.max(0,m.hp-d);h.flash="me";fxHit(h,"me",M.t,e.m);msg.push(effTxt(e).replace("Sehr effektiv!",$t("Sehr effektiv gegen dich!")));
  if(M.e&&M.e.poison&&Math.random()<M.e.poison*.6&&!m.st){m.st="poison";msg.push($t`${esc(spName(m))} wurde vergiftet!`);}
  if(M.e&&M.e.conf&&Math.random()<M.e.conf*.6&&!m.st){m.st="conf";msg.push($t`${esc(spName(m))} ist verwirrt!`);}}
 else{fxBuff(h,"foe",M.t);if(M.e.heal){const a=Math.ceil(stat(f).hp*M.e.heal);f.hp=Math.min(stat(f).hp,f.hp+a);msg.push($t`${esc(SP[f.sp].n)} heilt sich.`);}
  else if(M.e.shield){h.fs.shield=1;msg.push($t("Es baut einen Schild auf."));}
  else if(M.e.raise){h.fs[M.e.raise]=Math.min(3,(h.fs[M.e.raise]||0)+1);msg.push($t("Seine Werte steigen."));}
  else if((M.e.conf||M.e.sleep)&&!m.st&&Math.random()<.5){m.st=M.e.sleep?"sleep":"conf";msg.push($t`${esc(spName(m))} ist ${M.e.sleep?"eingeschlafen":$t("verwirrt")}!`);}
  else msg.push($t("Es passiert nichts."));}
 return " "+msg.join(" ")+endTurn(B);}
function endTurn(B){const h=B.hg,m=me(B),f=foe(B);let msg="";
 if(m.st==="poison"&&alive(m)){const d=Math.max(1,Math.floor(stat(m).hp/8));m.hp=Math.max(B.kind==="gym"?1:0,m.hp-d);msg+=$t` ${esc(spName(m))} leidet unter dem Gift (−${d}).`;}
 if(f&&f.st==="poison"&&alive(f)){const d=Math.max(1,Math.floor(stat(f).hp/8));f.hp=Math.max(1,f.hp-d);msg+=$t` ${esc(SP[f.sp].n)} leidet unter dem Gift.`;}
 if(!alive(m)){msg+=$t` <b>${esc(spName(m))} ist erschöpft!</b>`;if(!G.team.some(alive)){S.hp=0;}else h.needSwitch=true;}
 return msg;}
function hgHurt(B,q){const h=B.hg;if(!h)return "";
 if(B.kind==="turnier"){if(B.err>=2){B.lost=true;B.ehp=0;}return "";}
 if(h.core)return "";
 const m=me(B),f=foe(B);let msg=[];
 if(B.kind==="gym"){h.act=null;return $t`${esc(spName(m))} verfehlt!`+foeTurn(B,1);}
 if(h.catching){h.catching=null;h.broke=performance.now();return $t`Oh nein! ${esc(SP[f.sp].n)} hat sich befreit!`+foeTurn(B,1);}
 if(m.st==="sleep")return $t`${esc(spName(m))} schläft weiter.`+foeTurn(B,1);
 const mv=h.act&&h.act.move||m.moves[0];
 return $t`${esc(spName(m))} setzt ${esc(MV[mv].n)} ein – aber die Antwort war falsch. Daneben!`+foeTurn(B,1);}
function giveExp(m,ex,quiet){if(!m||m.lv>=100)return "";m.exp+=ex;let out=quiet?"":$t`${esc(spName(m))} erhält ${ex} EP.`;
 while(m.lv<100&&m.exp>=HG.expFor(m.lv+1)){const before=stat(m).hp;m.lv++;m.hp+=stat(m).hp-before;sfx("ach");out+=$t` <b>${esc(spName(m))} erreicht Level ${m.lv}!</b>`;
  SP[m.sp].learn.filter(([l])=>l===m.lv).forEach(([,mv])=>{if(m.moves.includes(mv))return;if(m.moves.length<4){m.moves.push(mv);out+=$t` Es lernt ${esc(MV[mv].n)}!`;}else (G.pendLearn=G.pendLearn||[]).push([m.id,mv]);});
  const ev=SP[m.sp].evo;if(ev&&m.lv>=ev[0])(G.pendEvo=G.pendEvo||[]).includes(m.id)||(G.pendEvo=G.pendEvo||[]).push(m.id);}
 return out;}

// Kampfmenü vor jeder Frage
function menu(B,go){const h=B.hg;
 if(!h||B.kind==="turnier")return go();
 if(h.tr&&!h.introDone){h.introDone=1;h.enter=performance.now();}
 if(h.roam&&h.turns>=4&&!h.caught){G.roam[foe(B).sp].hp=foe(B).hp;qb($t`<p class="qtext">${esc(SP[foe(B).sp].n)} ist geflohen!</p><div class="acts"><button class="btn pri" id="ok">Weiter</button></div>`);$("ok").onclick=()=>endB("run");return;}
 if(h.needSwitch||!alive(me(B)))return teamMenu(B,go,true);
 if(h.catching)return go();
 h.turns++;h.act=null;
 const m=me(B),mx=stat(m).hp;
 const stTxt=s=>s==="poison"?$t(" · <b>GIF</b>"):s==="conf"?$t(" · <b>VER</b>"):s==="sleep"?$t(" · <b>SLF</b>"):"";
 qb($t`<p class="qtext">Was soll <b>${esc(spName(m))}</b> tun?${stTxt(m.st)} <span class="dim">Jede Aktion ist eine Frage.</span></p>
 <div class="opts hgm"><button class="btn pri" id="hgF">⚔ Kampf</button><button class="btn" id="hgB">🎒 Beutel</button><button class="btn" id="hgT">◉ Team</button>${h.wild&&!h.legend?$t`<button class="btn" id="hgR">↩ Flucht</button>`:B.kind==="gym"?"":$t`<button class="btn" disabled>↩ Flucht</button>`}</div>`);
 $("hgF").onclick=()=>moveMenu(B,go);$("hgB").onclick=()=>bagMenu(B,go);$("hgT").onclick=()=>teamMenu(B,go,false);if($("hgR"))$("hgR").onclick=()=>{if(h.roam)G.roam[foe(B).sp].hp=foe(B).hp;endB("run");};
 $("hgF").focus();}
function moveMenu(B,go){const h=B.hg,m=me(B),f=foe(B);
 qb($t`<p class="qtext">Attacke wählen:</p><div class="opts hgm">${m.moves.map((mv,i)=>{const M=MV[mv];return `<button class="btn mvb" data-m="${mv}" style="--tc:${TY[M.t].c}"><b>${esc(M.n)}</b><small>${TY[M.t].n}${M.p?$t` · Stärke ${M.p}`:" · Status"}</small></button>`;}).join("")}</div><div class="acts"><button class="btn" id="hgX">Zurück</button></div>`);
 document.querySelectorAll(".mvb").forEach(b=>b.onclick=()=>{h.act={move:b.dataset.m};go();});$("hgX").onclick=()=>{h.turns--;menu(B,go);};
 document.querySelector(".mvb").focus();}
function bagMenu(B,go){const h=B.hg;const items=Object.entries(G.bag).filter(([k,n])=>n>0&&(HG.ITEMS[k].heal||HG.ITEMS[k].cure||HG.ITEMS[k].revive||(HG.ITEMS[k].ball!=null&&h.wild)));
 qb($t`<p class="qtext">Beutel:</p><div class="opts hgm">${items.map(([k,n])=>`<button class="btn" data-i="${k}"><b>${HG.ITEMS[k].n}</b><small>${n}× · ${esc(HG.ITEMS[k].d)}</small></button>`).join("")||$t("<p class='dim'>Nichts Passendes im Beutel.</p>")}</div><div class="acts"><button class="btn" id="hgX">Zurück</button></div>`);
 $("hgX").onclick=()=>{h.turns--;menu(B,go);};
 document.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const k=b.dataset.i,I=HG.ITEMS[k];
  if(I.ball!=null){if(B.kind!=="wild")return;G.bag[k]--;const f=foe(B),fr=f.hp/stat(f).hp;let need=Math.ceil(fr*3)+(SP[f.sp].stage>1?1:0)+(h.legend||h.roam?2:0)-I.ball-(f.st?1:0);need=Math.max(1,Math.min(5,need));
   h.catching={need,done:0,ball:k};h.throwT=performance.now();sfx("jump");
   qb($t`<p class="qtext">Du wirfst einen <b>${I.n}</b>! ${esc(SP[f.sp].n)} ist im Ball. Er wackelt <b>${need}×</b> – für jeden Wackler beantwortest du eine Frage richtig. Eine falsche Antwort, und es befreit sich.</p><div class="acts"><button class="btn pri" id="go2">Los</button></div>`);$("go2").onclick=go;$("go2").focus();return;}
  pickTarget(B,k,I,()=>{const msg=foeTurn(B,1);bars();qb($t`<p class="qtext">${msg}</p><div class="acts"><button class="btn pri" id="ok2">Weiter</button></div>`);$("ok2").onclick=()=>{if(S.hp<=0)return resolve();menu(B,go);};$("ok2").focus();},go);});}
function pickTarget(B,k,I,after,go){const list=G.team.map((m,i)=>({m,i})).filter(({m})=>I.revive?!alive(m):alive(m));
 qb($t`<p class="qtext">${I.n} für wen?</p><div class="opts hgm">${list.map(({m,i})=>`<button class="btn" data-t="${i}"><b>${esc(spName(m))}</b><small>Lv ${m.lv} · ${hpL()} ${m.hp}/${stat(m).hp}${m.st?" · "+m.st:""}</small></button>`).join("")}</div><div class="acts"><button class="btn" id="hgX">Zurück</button></div>`);
 $("hgX").onclick=()=>{B.hg.turns--;menu(B,go);};
 document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{const m=G.team[+b.dataset.t];useItem(k,m);bars();after();});}
function useItem(k,m){const I=HG.ITEMS[k];G.bag[k]--;sfx("ok");
 if(I.heal)m.hp=Math.min(stat(m).hp,m.hp+I.heal);if(I.revive){m.hp=Math.ceil(stat(m).hp*I.revive);}if(I.cure){if(I.cure==="all"||m.st===I.cure)m.st=null;}
 if(I.candy){giveExp(m,HG.expFor(m.lv+1)-m.exp);}save();}
function teamMenu(B,go,forced){const h=B.hg;
 qb(`<p class="qtext">${forced?$t("Wer soll kämpfen?"):$t("Welches Monster einwechseln?")}${forced?"":$t(" <span class='dim'>Wechseln kostet einen Zug.</span>")}</p><div class="opts hgm">${G.team.map((m,i)=>`<button class="btn" data-t="${i}" ${!alive(m)||i===h.me?"disabled":""}><b>${esc(spName(m))}</b><small>Lv ${m.lv} · ${hpL()} ${m.hp}/${stat(m).hp}</small></button>`).join("")}</div>${forced?"":$t`<div class="acts"><button class="btn" id="hgX">Zurück</button></div>`}`);
 if($("hgX"))$("hgX").onclick=()=>{h.turns--;menu(B,go);};
 document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{h.me=+b.dataset.t;h.ms={};h.enterMe=performance.now();h.needSwitch=false;bars();
  if(forced)return menu(B,go);const msg=foeTurn(B,1);bars();qb($t`<p class="qtext">Los, <b>${esc(spName(me(B)))}</b>!${msg}</p><div class="acts"><button class="btn pri" id="ok2">Weiter</button></div>`);$("ok2").onclick=()=>{if(S.hp<=0)return resolve();menu(B,go);};$("ok2").focus();});}

// Kampfbühne
let bc=null,bg=null;
function bStart(B){
 const ar=document.querySelector("#battle .arena");if(!bc){bc=document.createElement("canvas");bc.id="hgc";ar.prepend(bc);}
 requestAnimationFrame(()=>{const r=ar.clientWidth/Math.max(1,ar.clientHeight);bc.height=300;bc.width=2*Math.max(200,Math.min(520,Math.round(150*r)));bg=bc.getContext("2d");bg.imageSmoothingEnabled=false;});bc.height=300;bc.width=480;bg=bc.getContext("2d");bg.imageSmoothingEnabled=false;
 if(!B.hg){// Kern-Kämpfe: Arena, Liga, Wiederholung, Blitzrunde
  const L=B.kind==="gym"?HG.GYM[B.ch]:null;
  if(B.kind==="gym")B.hg={foes:teamOf(L),fi:0,me:G.team.indexOf(lead()),ms:{},fs:{},shownHp:1,gymL:L,leader:CH[B.ch].leader};
  else if(B.kind==="final"){const seg=Math.ceil(B.list.length/HG.LIGA.length);B.hg={foes:HG.LIGA.map(l=>mk(l.team.split(",").slice(-1)[0].split(":")[0],+l.team.split(",").slice(-1)[0].split(":")[1])),fi:0,me:G.team.indexOf(lead()),ms:{},fs:{},seg,liga:true};}
  else if(B.kind==="review")B.hg={foes:[mk(HG.REVIEW||"wiederholem",avgLv())],fi:0,me:G.team.indexOf(lead()),ms:{},fs:{},core:true};
  else B.hg={foes:[mk(HG.BLITZMON||"schrittling",avgLv())],fi:0,me:G.team.indexOf(lead()),ms:{},fs:{},core:true};
  if(B.hg.me<0)B.hg.me=0;
 }
 const h=B.hg;h.ms=h.ms||{};h.fs=h.fs||{};h.enter=performance.now();h.enterMe=performance.now();
 if(B.kind==="gym")B.intro=$t`<b>Arenaleitung ${esc(CH[B.ch].leader)}</b> fordert dich heraus! Thema: ${esc(CH[B.ch].t)}. Jede Attacke ist eine Frage. <b>8 Treffer, höchstens 1 Fehler.</b>`;
 if(B.kind==="final"){const L=HG.LIGA[0];B.intro=$t`<b>${L.title} ${esc(L.name)}</b>: „${esc(L.say)}“<br><br>${B.list.length} Fragen in ${HG.LIGA.length} Runden (Top Vier und Champion), ${Math.max(3,Math.ceil(30/NCH))} pro Kapitel. Bestanden ab <b>85 %</b> gesamt und <b>70 %</b> in jedem Kapitel.`;}
 document.body.classList.add("hgb");
}
function bBars(B){const h=B.hg;if(!h)return;const m=me(B)||lead(),f=foe(B);
 $("en").textContent=h.liga?`${HG.LIGA[h.fi].title} ${HG.LIGA[h.fi].name}`:h.gymL?`${CH[B.ch].leader}: ${SP[f.sp].n}`:SP[f.sp].n+(f.shiny?" ✨":"");
 $("el").textContent=h.liga?`${SP[f.sp].n} · Lv ${f.lv}`:`Lv ${f.lv}${f.st?" · "+{poison:"GIF",conf:"VER",sleep:"SLF"}[f.st]:""}${h.wild&&G.dex.caught[f.sp]?$t(" · ◓ gefangen"):""}`;
 let fp=h.gymL?h.shownHp*100:h.liga||h.core?Math.max(0,B.ehp/B.hits*100):f.hp/stat(f).hp*100;$("eh").style.width=fp+"%";$("eh").className=fp<25?"low":fp<55?"mid":"";
 $("pn").textContent=spName(m);{let x=$("px");if(!x){const d=document.createElement("div");d.className="xp";d.innerHTML='<i id="px"></i>';document.querySelector(".info.p").appendChild(d);x=$("px");}const a=HG.expFor(m.lv),b=HG.expFor(m.lv+1);x.parentNode.style.display=h.liga||h.core?"none":"";x.style.width=Math.max(0,Math.min(100,(m.exp-a)/(b-a)*100))+"%";}const mp=m.hp/stat(m).hp*100;$("ph").style.width=mp+"%";$("ph").className=mp<25?"low":mp<55?"mid":"";
 $("pl").textContent=B.kind==="gym"?$t`Lv ${m.lv} · ${hpL()} ${m.hp}/${stat(m).hp} · Fehler ${B.err}/${B.maxErr}`:B.kind==="final"?$t`Frage ${Math.min(B.list.length,B.ans.length+(B.cur?1:0))}/${B.list.length}`:`Lv ${m.lv} · ${hpL()} ${m.hp}/${stat(m).hp}${m.st?" · "+{poison:"GIF",conf:"VER",sleep:"SLF"}[m.st]:""}`;}
function bTod(){return map.env==="out"?tod():"tag";}
function bFrame(dt,tm){if(!B||!B.hg||!bg)return;const h=B.hg,W=bc.width/2,Hh=150,now=performance.now(),FX=Math.round(W*.62),PX=Math.round(W*.1);
 bg.setTransform(2,0,0,2,0,0);bg.imageSmoothingEnabled=false;
 // Bildschirmwackeln bei Treffern
 const sk=h.shake&&now-h.shake.t<260?(1-(now-h.shake.t)/260)*h.shake.a:0;if(sk)bg.translate((Math.random()-.5)*sk,(Math.random()-.5)*sk);
 const kind=B.kind==="gym"?"gym":B.kind==="final"?"liga":map.env==="cave"?"cave":map.env==="in"?"indoor":"grass";
 HGS.battleScene(bg,W,Hh,kind,bTod(),now);
 const f=foe(B),m=me(B)||lead();h.parts=h.parts||[];
 const hitA=(who)=>h.hitT&&h.hitT.on===who&&now-h.hitT.t<420?1-(now-h.hitT.t)/420:0;
 const lunge=(who)=>h.atkT&&h.atkT.by===who&&now-h.atkT.t<300?Math.sin((now-h.atkT.t)/300*Math.PI):0;
 // Gegner
 const fe=Math.min(1,(now-(h.enter||0))/450),fx=FX+(1-fe)*120-lunge("foe")*10,fy=14+lunge("foe")*6;
 if(h.tr&&!h.introDone||h.gymL&&!B.cur&&B.ehp===B.hits||h.liga&&!B.cur&&!B.ans.length){const L=h.tr?look(h.tr.look):h.gymL?h.gymL.look:HG.LIGA[h.fi].look;
  bg.fillStyle="rgba(0,0,0,.22)";bg.beginPath();bg.ellipse(FX+44,72,16,4,0,0,7);bg.fill();bg.save();bg.translate(FX+20,10);bg.scale(3,3);HGS.person(bg,0,0,"d",0,look(L));bg.restore();}
 else if(f){const caughtA=h.catching||h.caught;
  if(caughtA){const t=(now-(h.wobble||h.throwT||0));const w=t<500?Math.sin(t/40)*.35*(1-t/500):0;bg.save();bg.translate(FX+32,62);bg.rotate(w);
   bg.fillStyle="rgba(0,0,0,.25)";bg.beginPath();bg.ellipse(0,9,9,2.5,0,0,7);bg.fill();
   const gb=bg.createRadialGradient(-3,-4,1,0,0,10);gb.addColorStop(0,"#7fb2ff");gb.addColorStop(1,"#1f4fb0");bg.fillStyle=gb;bg.beginPath();bg.arc(0,0,9,Math.PI,0);bg.fill();
   const gw=bg.createRadialGradient(-3,2,1,0,0,10);gw.addColorStop(0,"#fff");gw.addColorStop(1,"#c8c4b8");bg.fillStyle=gw;bg.beginPath();bg.arc(0,0,9,0,Math.PI);bg.fill();
   bg.fillStyle="#1a1424";bg.fillRect(-9,-1.2,18,2.4);bg.beginPath();bg.arc(0,0,3.2,0,7);bg.fill();bg.fillStyle=h.caught?"#ffe68a":"#fff";bg.beginPath();bg.arc(0,0,2,0,7);bg.fill();
   bg.strokeStyle="#1a1424";bg.lineWidth=1;bg.beginPath();bg.arc(0,0,9,0,7);bg.stroke();bg.fillStyle="rgba(255,255,255,.7)";bg.fillRect(-5,-6,2,2);bg.restore();
   if(h.caught&&!h.caughtFx){h.caughtFx=1;HGS.sparkle(h.parts,FX+32,52,"#ffe68a");}}
  else{const faint=!alive(f)&&B.ehp<=0;const ha=hitA("foe");
   const b=Math.sin(now/420)*1.2,sq=1+Math.sin(now/520)*.025,fin=fe<1?fe:1;
   bg.fillStyle=`rgba(20,30,20,${.28*fin})`;bg.beginPath();bg.ellipse(FX+33,74,22,5,0,0,7);bg.fill();
   if(!(ha&&now%120<60))HGS.drawMon(bg,SP[f.sp],fx,fy+b+(faint?20:0),64,{shiny:f.shiny,alpha:faint?Math.max(0,.6-(now-(h.faintT||(h.faintT=now)))/900):1,sq,tint:ha?"brightness(1.9) saturate(.4)":fe<1?`brightness(${1+(1-fe)*2})`:null});
   if(f.shiny&&fe<1&&!h.shinyFx){h.shinyFx=1;HGS.sparkle(h.parts,FX+32,40,"#ffe68a");}}}
 // Spieler-Monster (Rücken)
 const me_=Math.min(1,(now-(h.enterMe||0))/450),mx=PX-6-(1-me_)*120+lunge("me")*14,my_=55-lunge("me")*6;
 if(m){const ha=hitA("me");bg.fillStyle="rgba(20,30,20,.3)";bg.beginPath();bg.ellipse(PX+44,147,30,6,0,0,7);bg.fill();
  if(!(ha&&now%120<60))HGS.drawMon(bg,SP[m.sp],mx,my_+Math.sin(now/500),96,{back:true,shiny:m.shiny,alpha:alive(m)?1:.3,sq:1+Math.sin(now/560+1)*.02,tint:ha?"brightness(1.9) saturate(.4)":null});}
 // Partikel
 HGS.drawFx(bg,h.parts,Math.min(50,dt||16));
 // Treffer-Blitz über allem
 if(h.hitT&&h.hitT.big&&now-h.hitT.t<140){bg.fillStyle=`rgba(255,255,255,${.35*(1-(now-h.hitT.t)/140)})`;bg.fillRect(-10,-10,W+20,Hh+20);}
 bg.setTransform(1,0,0,1,0,0);
}
function fxHit(h,on,type,mult){if(!h)return;const now=performance.now(),W=bc?bc.width/2:240,col=(HG.TYPES[type]&&HG.TYPES[type].c)||"#fff";h.parts=h.parts||[];
 h.atkT={by:on==="foe"?"me":"foe",t:now};h.hitT={on,t:now+160,big:mult>=2};h.shake={t:now+160,a:mult>=2?6:3};
 setTimeout(()=>{const cx=on==="foe"?Math.round(W*.62)+32:Math.round(W*.1)+42,cy=on==="foe"?46:108;HGS.burst(h.parts,cx,cy,col,mult>=2?22:12,mult>=2);if(mult>=2)HGS.burst(h.parts,cx,cy,"#fff",8,false);},160);}
function fxBuff(h,on,type){if(!h)return;const W=bc?bc.width/2:240,col=(HG.TYPES[type]&&HG.TYPES[type].c)||"#fff";h.parts=h.parts||[];
 HGS.sparkle(h.parts,on==="foe"?Math.round(W*.62)+32:Math.round(W*.1)+42,on==="foe"?50:110,col);}
function bHit(who,B){if(B&&B.hg&&(B.kind==="review"||B.kind==="final"||B.kind==="blitz"||B.hg.core||B.kind==="gym")){const h=B.hg;if(who==="foe"){const m=me(B)||lead(),mv=h.act&&h.act.move&&MV[h.act.move];fxHit(h,"foe",mv?mv.t:m?SP[m.sp].t[0]:"dat",1);}else if(who==="hero"&&B.kind!=="gym"){const f=foe(B);fxHit(h,"me",f?SP[f.sp].t[0]:"dat",1);}}}
function winTxt(B,txt){const h=B.hg;if(!h)return txt;
 if(B.kind==="turnier")return B.lost?"Zwei Fehler – das Turnier ist für dich vorbei. Lies die Code-Lektionen nochmal und komm wieder!":turnierWin();
 if(h.caught)return $t`Gefangen! <b>${esc(SP[foe(B).sp].n)}</b> gehört jetzt zu dir. Im Dex steht jetzt mehr über es.`;
 if(h.tr){const pay=Math.max(...h.foes.map(f=>f.lv))*25;S.coins=(S.coins||0)+pay;return $t`${esc(h.tr.cls)} ${esc(h.tr.name)}: „${esc(h.tr.post||$t("Du hast gewonnen!"))}“ Du erhältst <b>${pay} 🪙</b>.`;}
 if(h.wild)return $t`${esc(SP[foe(B).sp].n)} ist besiegt! ${mLine(B.ch)}`;
 return txt;}
function loseTxt(B){const lost=Math.floor((S.coins||0)*.1);S.coins=(S.coins||0)-lost;return $t`Dein Team ist erschöpft! Du eilst zum letzten Lernzentrum${lost?$t` und verlierst ${lost} 🪙`:""}.`;}
function bEnd(res,kind,ch){document.body.classList.remove("hgb");const h=lastB;lastB=null;
 if(G.team.every(m=>!alive(m)))healAll();
 if(h&&h.tr&&res==="win"){if(h.tr.rivalFlag)setFlag(h.tr.rivalFlag);else if(h.tr.id&&HG.TR[h.tr.id])setFlag("tr:"+h.tr.id);
  if(h.tr.onWin){const f=h.tr.onWin;setTimeout(f,50);}
  if(h.tr.win)setTimeout(()=>run(h.tr.win),50);}
 if(kind==="gym"&&res==="win"){setFlag("badge"+ch);}
 if(kind==="final"&&res==="win"&&!G.flags.champ){setFlag("champ");healAll();setTimeout(()=>say([$t`${esc(HG.LIGA[HG.LIGA.length-1].name)}: „Glückwunsch! Du bist der neue <b>Champion der Klausur-Liga</b>. Und viel wichtiger: Du bist klausurreif.“`,$t`${esc(CO.prof)} kommt herein: „Ich bin so stolz! Du hast nicht auswendig gelernt, sondern verstanden. Das nennt man Generalisierung.“`,(HG.TXT&&HG.TXT.champEnd)||"„Übrigens: Nördlich von Datenbach ist jetzt der <b>Generalisierungsgipfel</b> offen. Und der Prüfungsturm in Metrik-Markt hält dich frisch, bis zur echten Klausur.“"]),400);}
 if(h&&h.tr&&h.tr.onEnd)setTimeout(()=>h.tr.onEnd(res),50);
 setTimeout(postBattle,80);save();}
let lastB=null;
function postBattle(){
 if(busy())return setTimeout(postBattle,300);
 const ev=(G.pendEvo||[]).shift();if(ev){const m=G.team.concat(G.box).find(x=>x.id===ev);if(m&&SP[m.sp].evo&&m.lv>=SP[m.sp].evo[0])return evolve(m,()=>setTimeout(postBattle,100));return postBattle();}
 const pl=(G.pendLearn||[]).shift();if(pl){const m=G.team.concat(G.box).find(x=>x.id===pl[0]);if(m&&!m.moves.includes(pl[1])){const mv=MV[pl[1]];
  return say([$t`${esc(spName(m))} möchte <b>${esc(mv.n)}</b> lernen (${TY[mv.t].n}${mv.p?$t(", Stärke ")+mv.p:", Status"}). Es kennt schon vier Attacken.`,$t("Welche soll es vergessen?")],null,m.moves.map((x,i)=>[MV[x].n,()=>{m.moves[i]=pl[1];sfx("ach");say($t`${esc(spName(m))} hat ${esc(MV[x].n)} vergessen und ${esc(mv.n)} gelernt!`,()=>setTimeout(postBattle,100));}]).concat([[$t("Nicht lernen"),()=>setTimeout(postBattle,100)]]));}return postBattle();}
 save();}
function evolve(m,done){const from=SP[m.sp],to=SP[from.evo[1]];busyScript=true;let t0=performance.now();sfx("shiny");
 anim.push(tm=>{const e=performance.now()-t0;R(0,0,cv.width,cv.height,"rgba(10,10,20,.85)");const sw=e<2600?(Math.floor(e/Math.max(60,300-e/10))%2):1;
  HGS.drawMon(cx,sw?to:from,cv.width/2-40,cv.height/2-50,80,{shiny:m.shiny,white:e<2600&&e>400});
  if(e>3000){busyScript=false;return false;}return true;});
 say($t`Nanu? <b>${esc(from.n)}</b> entwickelt sich!`,()=>{setTimeout(()=>{const before=stat(m).hp;m.sp=to.id;m.hp+=stat(m).hp-before;caught(to.id);save();say($t`Glückwunsch! Dein ${esc(from.n)} wurde zu <b>${esc(to.n)}</b>!`,done);},2400);});}

// ---------- Liga-Runden ----------
function finalNext(B,next){const h=B.hg;if(!h||!h.liga)return false;const k=B.ans.length;
 if(k%h.seg===0&&k<B.list.length){const i=Math.min(HG.LIGA.length-1,k/h.seg);if(i===h.fi)return false;const prev=HG.LIGA[h.fi];h.fi=i;h.enter=performance.now();const L=HG.LIGA[i];
  qb($t`<p class="qtext">${esc(prev.title)} ${esc(prev.name)} nickt und tritt zur Seite. <span class="dim">(Die Auswertung gibt es erst am Ende.)</span><br><br><b>${esc(L.title)} ${esc(L.name)}</b>: „${esc(L.say)}“</p><div class="acts"><button class="btn pri" id="nx">Weiter</button></div>`);$("nx").onclick=next;$("nx").focus();bars();return true;}
 return false;}

// ---------- Werkstatt, Turm, Turnier ----------
function codeMentor(){const ch=map.ch,ls=codeLes(ch),ex=codeFor(ch);
 const nx=ls.find(l=>!isL(l.id));
 if(nx)return say([`Code-Mentor: „Hier lernst du die Werkzeuge für <b>${esc(ex?ex.title:"die Programmierübungen")}</b>: ${esc(nx.title)}.“`,"„Code-Fragen zählen nicht zur Klausur, aber sie bereiten dich auf die Übungen vor. Die bewerteten Übungsaufgaben selbst löse ich dir nicht – die machst du am Computer hinten, mit Tipps und Tests.“"],null,[["Code-Lektion lesen",()=>openLesson(nx.id,()=>{if(!isL(nx.id))S.learned.push(nx.id);save();hud();codeMentorAfter();})],[$t("Später"),null]]);
 codeMentorAfter();}
function codeMentorAfter(){
 if(!G.flags.pythonix){setFlag("pythonix");const m=mk("pythonix",Math.max(8,avgLv()-2));const w=addMon(m);sfx("ach");
  return say(["Code-Mentor: „Gut gemacht! Weil du dich ans Programmieren traust, bekommst du das hier:“",`Du erhältst <b>Pythonix</b> (Lv ${m.lv}), ein Monster vom Typ Code!${w==="box"?" Es ist in deiner Box.":""}`,"„Code-Monster und Programmierer-Trainer fragen dich Code-Fragen. Der Programmierer hier im Raum trainiert jederzeit mit dir.“"]);}
 const ex=codeFor(map.ch),d=ex?ex.tasks.filter(tDone).length:0;
 say(`Code-Mentor: „Übe mit dem Programmierer hier oder gegen Programmierer-Trainer auf den Routen.${ex?` Deine echte Übung (<b>${esc(ex.title)}</b>, ${d}/${ex.tasks.length} Aufgaben) findest du an den Computern hinten.`:""}“`);}
function codeDojo(){const pool=QS.filter(q=>q.code&&isL(q.l));if(!pool.length)return say("Programmierer: „Lies erst eine Code-Lektion beim Code-Mentor. Dann zeig ich dir, was du kannst!“");
 say("Programmierer: „Code-Training! Meine Monster fragen nur Code. Bereit?“",null,[[$t("Los"),()=>startTrainer({cls:"Programmierer",name:"Dojo",look:"nerd",team:[["bugsy",avgLv()],["pythonix",avgLv()]],code:1,ch:map.ch,post:"Sauber programmiert!"})],[$t("Später"),null]]);}
function pruefTurm(){if(S.badges.length<2)return say($t("Turmwächterin: „Der Prüfungsturm öffnet ab 2 Orden. Komm später wieder!“"));
 const pool=XQS.filter(q=>isL(q.l)&&S.st[q.id]&&(S.st[q.id].r<2||isDue(q)));const all=XQS.filter(q=>isL(q.l));
 say([$t`Turmwächterin: „Willkommen im Prüfungsturm! Runde um Runde, ohne Heilen dazwischen. Gefragt wird zuerst, was bei dir <b>fällig</b> ist oder <b>wackelt</b> (gerade ${pool.length} Fragen), sonst alles Gelernte.“`,$t`„Deine beste Serie: <b>${G.best||0}</b> Runden.“`],null,[["Antreten",()=>{G.streak=0;turmRound();}],[$t("Später"),null]]);}
function turmRound(){const pool=XQS.filter(q=>isL(q.l)&&S.st[q.id]&&(S.st[q.id].r<2||isDue(q)));const all=XQS.filter(q=>isL(q.l));const p=pool.length>=3?pool:all;
 const sps=Object.keys(SP).filter(k=>!SP[k].legend&&!SP[k].hidden);const lv=avgLv()+Math.min(10,G.streak);
 startTrainer({cls:$t("Prüfling"),name:$t`Runde ${G.streak+1}`,look:rnd(["nerd","lass","youngster","scientist","hiker"]),team:[[rnd(sps),lv],[rnd(sps),lv]],pool:p,ch:1,post:$t("Runde geschafft!"),
  onEnd:res=>{if(res==="win"){G.streak++;G.best=Math.max(G.best||0,G.streak);const c=10*G.streak;S.coins+=c;if(G.streak%5===0)giveItem("sonderbonbon",1);save();
   say($t`Turmwächterin: „Runde ${G.streak} geschafft! +${c} 🪙${G.streak%5===0?$t(" und ein Sonderbonbon"):""}. Weiter?“`,null,[[$t("Nächste Runde"),()=>turmRound()],[$t("Aufhören"),()=>{healAll();say($t`Serie beendet: <b>${G.streak}</b> Runden.`);}]]);}
   else{G.streak=0;save();}}});
 if(B&&B.hg)B.hg.pool=p;}
function codeTurnier(){const pool=QS.filter(q=>q.code&&isL(q.l));
 if(!pool.length)return say("Turnierleiter: „Willkommen beim Code-Turnier! Lies zuerst eine Code-Lektion in einer Code-Werkstatt (die erste gibt es in Quadratstadt). Dann bist du startklar.“");
 say(["Turnierleiter: „Willkommen beim <b>Code-Turnier</b>! Fünf Code-Fragen. Bei zwei Fehlern ist Schluss.“",`„Es kommen nur Fragen aus deinen ${new Set(pool.map(q=>q.l)).size} gelesenen Code-Lektionen.“`],null,[["Antreten",()=>{
  startB({kind:"turnier",ch:0,mon:STARTER,title:"Code-Turnier",lv:avgLv(),hits:5,dmg:0,intro:"Das Code-Turnier beginnt! Lies den Code genau.",hg:{foes:[mk("bugsy",avgLv())],fi:0,me:G.team.indexOf(lead()),ms:{},fs:{},core:true},pick:b=>pickW(pool,b.asked)});}],[$t("Später"),null]]);}
function turnierWin(){let t="Alle fünf geschafft – Turniersieg!";S.coins+=100;t+=" +100 🪙.";
 if(!G.flags.bugsy){G.flags.bugsy=1;const m=mk("bugsy",Math.max(10,avgLv()));const w=addMon(m);t+=` Als Preis bekommst du <b>Bugsy</b> (Lv ${m.lv})${w==="box"?" in deine Box":""}!`;}else{giveItem("superball",2);t+=" Dazu 2 Superbälle.";}return t;}

// ---------- Menüs ----------
function typeBadges(t){return t.map(x=>`<span class="tyb" style="background:${TY[x].c}">${TY[x].n}</span>`).join(" ");}
function openStart(){if(B)return;
 modal($t("Start"),$t`<div class="hgstart">
 <button class="btn" data-o="team">◉ Team <small>${G.team.length}/6</small></button>
 <button class="btn" data-o="dex">📖 Dex <small>${Object.keys(G.dex.caught).length} gefangen</small></button>
 <button class="btn" data-o="bag">🎒 Beutel</button>
 <button class="btn" data-o="gear">📟 Lerngear</button>
 <button class="btn" data-o="les">📚 Lernbuch</button>
 <button class="btn" data-o="prog">📈 Fortschritt</button>
 <button class="btn" data-o="ach">🏆 Erfolge & Laden</button>
 <button class="btn" data-o="badge">🎖 Orden <small>${S.badges.length}/${NCH}</small></button></div>
 <p class="dim">${esc(CO.hero)} · 🪙 ${S.coins||0} · ${({morgen:$t("Morgen"),tag:$t("Tag"),abend:$t("Abend"),nacht:$t("Nacht")})[tod()]} · ${esc(map.name||"")}</p>`);
 document.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>({team:openTeam,dex:openHDex,bag:openBagHG,gear:openGear,les:()=>openDex(Math.min(NCH,Math.max(1,map.ch||1))),prog:openProg,ach:openBag,badge:openBadges})[b.dataset.o]());}
function monCard(m,i,box){const s=SP[m.sp],mx=stat(m).hp,nx=HG.expFor(m.lv+1),cur=HG.expFor(m.lv);
 return $t`<div class="hgcard"><canvas class="mc" data-sp="${m.sp}" data-sh="${m.shiny?1:0}" width="64" height="64"></canvas><div class="hginfo"><b>${esc(spName(m))}</b>${m.shiny?" ✨":""} <span class="dim">Lv ${m.lv}</span><br>${typeBadges(s.t)}
 <div class="bar sm"><i style="width:${m.hp/mx*100}%;background:${m.hp/mx<.25?"var(--bad)":m.hp/mx<.55?"#e8b04a":"var(--ok)"}"></i></div><small>${hpL()} ${m.hp}/${mx}${m.st?" · "+{poison:$t("vergiftet"),conf:$t("verwirrt"),sleep:$t("schläft")}[m.st]:""} · EP bis Lv ${m.lv+1}: ${Math.max(0,nx-m.exp)}</small>
 <div class="mvs">${m.moves.map(x=>`<span style="border-color:${TY[MV[x].t].c}">${esc(MV[x].n)}</span>`).join("")}</div></div>
 <div class="hgact">${box?$t`<button class="btn" data-w="${i}">Ins Team</button>`:`${i>0?$t`<button class="btn" data-f="${i}">Nach vorn</button>`:""}${G.bag.sonderbonbon>0?$t`<button class="btn" data-c="${i}">Bonbon</button>`:""}`}</div></div>`;}
function drawCards(){document.querySelectorAll("canvas.mc").forEach(c=>{const g=c.getContext("2d");g.imageSmoothingEnabled=false;HGS.drawMon(g,SP[c.dataset.sp],0,0,64,{shiny:c.dataset.sh==="1"});});}
function openTeam(){modal("Team",G.team.map((m,i)=>monCard(m,i)).join("")||$t("<p>Noch kein Monster.</p>"));drawCards();
 document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{const i=+b.dataset.f;const m=G.team.splice(i,1)[0];G.team.unshift(m);save();openTeam();});
 document.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const m=G.team[+b.dataset.c];useItem("sonderbonbon",m);closeM();postBattle();});}
function openPC(){modal($t("Box (Computer)"),$t`<p class="dim">Im Team: ${G.team.length}/6. In der Box: ${G.box.length}.</p><h3>Team</h3>${G.team.map((m,i)=>monCard(m,i).replace(/<div class="hgact">[\s\S]*<\/div><\/div>$/,`<div class="hgact">${G.team.length>1?$t`<button class="btn" data-d="${i}">In die Box</button>`:""}</div></div>`)).join("")}<h3>Box</h3>${G.box.map((m,i)=>monCard(m,i,true)).join("")||"<p class='dim'>Leer.</p>"}`);drawCards();
 document.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const m=G.team.splice(+b.dataset.d,1)[0];G.box.push(m);save();openPC();});
 document.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{if(G.team.length>=6)return toast($t("Das Team ist voll (6)."));const m=G.box.splice(+b.dataset.w,1)[0];m.hp=stat(m).hp;m.st=null;G.team.push(m);save();openPC();});}
function fundorte(sp){const l=[];Object.values(HG.MAPS).forEach(m=>(m.enc||[]).forEach(e=>{if(e[0]===sp)l.push(`${m.name}${e[4]?$t(" (nachts)"):""}`);}));return [...new Set(l)];}
function openHDex(sel){const ids=Object.keys(SP).filter(k=>!SP[k].hidden);const sc=ids.filter(k=>G.dex.seen[k]).length,cc=ids.filter(k=>G.dex.caught[k]).length;
 modal("Dex",$t`<p class="dim">Gesehen ${sc} · Gefangen ${cc} · ${ids.length} Arten insgesamt</p><div class="dexgrid">${ids.map((k,i)=>{const s=G.dex.seen[k],c=G.dex.caught[k];return `<button class="dexc${c?" got":""}" data-s="${k}" ${s?"":"disabled"}><canvas class="mc2" data-sp="${k}" data-hid="${s?0:1}" width="40" height="40"></canvas><small>${String(i+1).padStart(3,"0")} ${s?esc(SP[k].n):"???"}</small></button>`;}).join("")}</div><div id="dexd"></div>
 <details><summary>Typen-Tabelle</summary><div class="tytab">${HG.EFF.map(e=>`<div>${typeBadges([e[0]])} → ${typeBadges([e[1]])} <b>${e[2]===2?"×2":"×½"}</b> <span class="dim">${esc(e[3])}</span></div>`).join("")}</div></details>`);
 document.querySelectorAll("canvas.mc2").forEach(c=>{const g=c.getContext("2d");g.imageSmoothingEnabled=false;HGS.drawMon(g,SP[c.dataset.sp],0,0,40,{alpha:c.dataset.hid==="1"?.08:1});});
 const show=k=>{const s=SP[k],c=G.dex.caught[k];$("dexd").innerHTML=$t`<div class="hgmon"><canvas id="dxc" width="96" height="96"></canvas><div><h3 style="margin:0">${esc(s.n)} ${c?"◓":""}</h3><p>${typeBadges(s.t)}${s.evo?$t` · entwickelt sich ab Lv ${s.evo[0]} zu ${G.dex.seen[s.evo[1]]?esc(SP[s.evo[1]].n):"???"}`:""}</p><p>${c?esc(s.dex):$t("Fang es, um mehr zu erfahren.")}</p><p class="dim">Fundorte: ${fundorte(k).join(", ")||(s.legend?$t("besonderer Ort"):"unbekannt")}</p></div></div>`;
  const g=$("dxc").getContext("2d");g.imageSmoothingEnabled=false;HGS.drawMon(g,s,0,0,96);$("dexd").scrollIntoView({block:"nearest"});};
 document.querySelectorAll(".dexc").forEach(b=>b.onclick=()=>show(b.dataset.s));if(sel)show(sel);}
function openBagHG(){const items=Object.entries(G.bag).filter(([k,n])=>n>0);
 modal($t("Beutel"),`<p class="dim">🪙 ${S.coins||0}</p>${items.map(([k,n])=>{const I=HG.ITEMS[k];const usable=I.heal||I.cure||I.revive||I.candy||I.rope;return `<div class="srow"><div><b>${I.n}</b> ×${n}<br><span class="dim">${esc(I.d)}</span></div><div></div>${usable?$t`<button class="btn" data-u="${k}">Benutzen</button>`:"<span></span>"}</div>`;}).join("")||$t("<p>Der Beutel ist leer.</p>")}`);
 document.querySelectorAll("[data-u]").forEach(b=>b.onclick=()=>{const k=b.dataset.u,I=HG.ITEMS[k];
  if(I.rope){if(map.env==="out")return toast($t("Das Fluchtseil hilft nur in Höhlen und Gebäuden."));G.bag[k]--;closeM();const c=G.lastCenter;return warpTo(c.map,c.x,c.y,"d");}
  const list=G.team.map((m,i)=>({m,i})).filter(({m})=>I.revive?!alive(m):I.candy?true:alive(m));
  modal(I.n+$t(" für …"),list.map(({m,i})=>`<button class="btn" style="display:block;width:100%;margin:4px 0" data-t="${i}">${esc(spName(m))} · Lv ${m.lv} · ${hpL()} ${m.hp}/${stat(m).hp}</button>`).join(""));
  document.querySelectorAll("[data-t]").forEach(x=>x.onclick=()=>{useItem(k,G.team[+x.dataset.t]);closeM();if(I.candy)postBattle();else openBagHG();});});}
function openShop(){const lv=S.badges.length;const stock=HG.SHOPS.filter(([b])=>b<=lv).flatMap(([,l])=>l);
 modal($t("Lernmarkt"),$t`<p class="dim">🪙 ${S.coins||0} · Mehr Angebot mit mehr Orden.</p>${stock.map(k=>{const I=HG.ITEMS[k];return $t`<div class="srow"><div><b>${I.n}</b> <span class="dim">(${G.bag[k]||0} im Beutel)</span><br><span class="dim">${esc(I.d)}</span></div><div class="num">${I.p} 🪙</div><button class="btn" data-b="${k}">Kaufen</button></div>`;}).join("")}`);
 document.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{const I=HG.ITEMS[b.dataset.b];if((S.coins||0)<I.p){toast($t("Nicht genug Münzen – Trainer besiegen und Fragen beantworten bringt welche!"));sfx("bad");return;}S.coins-=I.p;giveItem(b.dataset.b,1);sfx("coin");openShop();});}
function openBadges(){modal($t("Orden"),`<div class="badges">${CH.slice(1).map(c=>`<div class="bdg${S.badges.includes(c.n)?" on":""}"><span style="background:${S.badges.includes(c.n)?c.mon.col:"#ccc"}">${c.n}</span><small>${esc(c.leader)}<br>${esc(c.t)}</small></div>`).join("")}</div>`);}
function openGear(){const can=S.badges.length>=2;const t=tod();
 modal($t("Lerngear"),$t`<div class="gear"><div class="mk"><b>🕒 ${new Date().toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}</b> · ${({morgen:$t("Morgen"),tag:$t("Tag"),abend:$t("Abend"),nacht:$t("Nacht")})[t]} – ${t==="nacht"||t==="abend"?$t("manche Monster zeigen sich nur jetzt!"):$t("nachts erscheinen andere Monster.")}</div>
 <h3>🗺 Karte ${can?$t("– Fliegen"):$t("(Fliegen ab 2 Orden)")}</h3><div class="towns">${HG.TOWNS.map(id=>{const k=G.towns.includes(id);return `<button class="btn" data-fly="${id}" ${k&&can&&!B?"":"disabled"}>${k?esc(HG.MAPS[id].name):"???"}</button>`;}).join("")}</div>
 <h3>📞 Telefon</h3><div class="towns"><button class="btn" data-ph="mama">Mama</button><button class="btn" data-ph="prof">${esc(CO.prof)}</button><button class="btn" data-ph="rep">Repetitorin (Wiederholung)</button><button class="btn" data-ph="rico">Rico</button></div>
 ${G.flags.roam?`<h3>📡 ${(HG.TXT&&HG.TXT.roamers)||$t("Fehlertiere")}</h3><p class="dim">${Object.entries(G.roam).filter(([k])=>!G.dex.caught[k]).map(([k,v])=>`${SP[k].n}: ${HG.MAPS[v.map].name}`).join(" · ")||$t("Alle gefangen!")}</p>`:""}</div>`);
 document.querySelectorAll("[data-fly]").forEach(b=>b.onclick=()=>{const id=b.dataset.fly,m=HG.MAPS[id];closeM();let x=2,y=9;const c=(m.buildings||[]).find(b=>b.kind==="center"||b.kind==="home");if(c){x=c.dx;y=c.y+c.h;}sfx("jump");warpTo(id,x,y,"d");});
 document.querySelectorAll("[data-ph]").forEach(b=>b.onclick=()=>{closeM();const k=b.dataset.ph;
  if(k==="mama")return say([$t("Mama: „Hallo Schatz! Ich hoffe, du isst genug. Und denk dran: lieber jeden Tag ein bisschen als alles am Abend vorher!“")]);
  if(k==="prof")return atProf();if(k==="rep")return review();
  const nx=Math.min(NCH,S.badges.length+1);say($t`Rico: „Was willst du? … Na gut, ein Tipp: In der nächsten Arena geht es um <b>${esc(CH[nx].t)}</b>. ${rnd([$t("Ich habe alles zweimal wiederholt."),$t("Die Lektionen bei der Tutorin sind echt gut, sag's keinem."),$t("Ich bin dir sowieso voraus!")])}“`);});}

// ---------- Schleife ----------
let npcT=0;
function frame(dt,tm){
 if(!map)return;
 if(P.mv){P.t+=dt/150;if(P.t>=1){P.t=1;P.mv=0;P.jump=0;if(trail[0])trail[0].mv=0;onStep();}}
 else if(!busy()&&!busyScript&&held.length){tryMove(held[held.length-1]);}
 // NPCs schlendern
 npcT+=dt;if(npcT>1200){npcT=0;(map.npcs||[]).forEach(n=>{if(!n.wander||!visible(n))return;const s=npcState[map.id+":"+n.id];if(Math.random()<.5)return;const d=rnd("udlr".split(""));s.dir=d;const [dx,dy]=DIRS[d];const nx=s.x+dx,ny=s.y+dy;
  if(Math.abs(nx-n.x)<=2&&Math.abs(ny-n.y)<=2&&passable(nx,ny,d)&&!(nx===P.x&&ny===P.y)){s.fx=s.x;s.fy=s.y;s.x=nx;s.y=ny;s.mv=1;s.t=0;}});}
 (map.npcs||[]).forEach(n=>{const s=npcState[map.id+":"+n.id];if(s&&s.mv){s.t=(s.t||0)+dt/180;if(s.t>=1){s.mv=0;}}});
 draw(tm);}

function fit(){const sc=document.querySelector(".screen");if(!sc)return;const w=sc.clientWidth,h=sc.clientHeight;if(!w||!h)return;
 const ts=Math.max(26,Math.min(46,Math.min(w,h)/12));let cw=Math.min(640,Math.round(w/ts*16)),ch=Math.min(420,Math.round(h/ts*16));
 if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;cx.imageSmoothingEnabled=false;}VW=Math.ceil(cw/T);VH=Math.ceil(ch/T);}
addEventListener("resize",()=>{fit();if(map)draw(performance.now());});
function init(){fit();setTimeout(fit,50);
 if(!S.m.hg){S.m.hg={map:HG.START.map,x:HG.START.x,y:HG.START.y,dir:"d",team:[],box:[],bag:{},flags:{},dex:{seen:{},caught:{}},visited:[],towns:[],ret:{},taken:{},roam:{},lastCenter:{map:HG.START.map,x:HG.START.x,y:HG.START.y},best:0,streak:0,isNew:1};}
 G=S.m.hg;S.intro=true;
 const id=HG.MAPS[G.map]?G.map:HG.START.map;load(id,G.x,G.y,G.dir,true);
 const bb=$("bBag");if(bb){bb.textContent=$t("Start");bb.onclick=openStart;}
}
function welcome(){
 if(G.isNew){delete G.isNew;save();
  const old=S.badges.length||S.learned.length;
  return say(old?[`Willkommen zurück, ${esc(CO.hero)}! Das Spiel ist jetzt ein großes Monster-Abenteuer mit Städten, Routen, Fangen, Team, Rivale und Story.`,"Dein Lernstand – Lektionen, gemeisterte Fragen, Orden und Code-Werkstatt – bleibt komplett erhalten.","Hol dir zuerst im Labor dein Partner-Monster. Mama ist unten in der Küche."]:
   [$t`${esc(CO.hero)}! Aufwachen!`,$t`Heute ist der große Tag: ${esc(CO.prof)} will dir ein Monster anvertrauen.`,$t("Steuerung: Pfeiltasten oder Steuerkreuz zum Laufen, <b>A</b> (Leertaste/Enter) zum Sprechen, <b>Start</b> (Esc) für das Menü mit Team, Dex, Beutel und Lerngear.")]);}
 banner(map.name||"");}
function respawn(){healAll();if(B&&B.hg&&B.hg.pool&&B.hg.tr)return;const c=G.lastCenter||{map:HG.START.map,x:HG.START.x,y:HG.START.y};load(c.map,c.x,c.y,"d");}
return {id:"hg",W:{tutor:$t("Die Tutorin"),healName:$t("Lernzentrum"),practice:$t("im hohen Gras"),go:$t("Kämpfen"),run:$t("Fliehen"),attack:$t("Antworten"),hitTxt:$t("Richtig!"),missTxt:$t("Falsch!"),
  practiceIntro:$t("fragen dich die Monster im hohen Gras genau dazu"),afterLesson:$t("Im hohen Gras und gegen Trainer fragen dich die Monster jetzt genau dazu")},
 hudHead:()=>{if(!G||!G.team.length)return $t`<span>Noch kein Monster</span>`;const m=lead();return `<span>${esc(spName(m))} Lv ${m.lv}</span><span>${hpL()} ${m.hp}/${stat(m).hp}</span>`;},
 init,welcome,frame,curCh:()=>map&&map.ch&&(map.isRoute||HG.TOWNS.includes(map.id))?map.ch:0,
 setSpawn:()=>{},respawn,reset:()=>{S.m.hg=null;init();},stop:()=>{held.length=0;},
 A:A_,Bk:()=>{if(!busyScript&&!P.mv)openStart();},
 bStart:B=>{bStart(B);lastB=B.hg;},bBars,bFrame,bHit,bEnd,menu,dmg:hgDmg,hurt:hgHurt,winTxt,loseTxt,finalNext,
 track:()=>B?(B.kind==="blitz"?"blitz":B.kind==="final"?"final":"battle"):map&&map.env==="cave"?"zelda":map&&map.isRoute?"mario":map&&map.kind==="liga"?"kart":"rpg",
 _dbg:()=>({G,P,map,npcState,load,startWild,startTrainer,warpTo,mk,fxHit,fxBuff})};
})();
boot();

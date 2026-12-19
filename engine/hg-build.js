// ===== Bausteine für Welten im Monster-RPG-Modus (Städte, Routen, Höhlen, Innenräume) =====
// Wird von jedem HG-Kurs nach seiner hg-data.js geladen. Kursspezifisches (Story, Karten) steht in courses/<kurs>/hg-world.js.
HG.MAPS={};HG.TR={};
const _r=(n,c)=>Array.from({length:n},()=>c);
function _grid(w,h,c){return Array.from({length:h},()=>Array(w).fill(c));}
function _put(G,x,y,c){if(G[y]&&x>=0&&x<G[0].length)G[y][x]=c;}
function _rect(G,x1,y1,x2,y2,c){for(let y=y1;y<=y2;y++)for(let x=x1;x<=x2;x++)_put(G,x,y,c);}
function _map(id,o){const m=Object.assign({id,npcs:[],warps:{},signs:{},items:[],gates:[],trig:[],edges:{},buildings:[],env:"out",bg:"grass"},o);
 if(o.G){m.rows=o.G.map(r=>r.join(""));delete m.G;}m.w=m.rows[0].length;m.h=m.rows.length;HG.MAPS[id]=m;return m;}
const _seed=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return ()=>{h=(h*1103515245+12345)|0;return ((h>>>8)&0xffff)/65536;};};
// Trainer: [Klasse, Name, Look, "art:lv,art:lv", optionen]
function _tr(id,cls,name,look,team,o){HG.TR[id]=Object.assign({id,cls,name,look,team:team.split(",").map(s=>{const [a,b]=s.split(":");return [a,+b];})},o||{});return id;}

// ---------- Innenräume ----------
const ROOMS={
 center:["xxxxxxxxxxxxx","xxxxHwwwHxxxx","wwwwcccccwwPw","wwwwwwwwwwwww","wtwwwwwwwwwtw","wtwwwwwwwwwtw","wwwwwwwwwwwww","pwwwwwmwwwwwp"],
 markt:["xxxxxxxxxx","xKKxxxxKKx","wwwwwwwwww","ccwwwwKwKw","wcwwwwKwKw","wwwwwwwwww","pwwwwwwwwp","wwwwmwwwww"],
 hoersaal:["xxxxxxxxxxxx","xxxbbbbbbxxx","wwwwwwwwwwww","wwwwwwwwwwww","wtwtwtwtwtww","wwwwwwwwwwww","wtwtwtwtwtww","pwwwwwwwwwwp","wwwwwmwwwwww"],
 arena:["xxxxxxxxxxxxx","xxxxxxxxxxxxx","ggggggggggggg","ggggggggggggg","g|ggggggggg|g","ggggggggggggg","qqqqqqqqqqqqq","ggggggggggggg","ggggggggggggg","ggggggggggggg","qqqqqqqqqqqqq","ggggggggggggg","ggggggggggggg","g|ggggggggg|g","ggggggmgggggg"],
 werkstatt:["xxxxxxxxxx","xPPxxxxPPx","wwwwwwwwww","wttwwwwttw","wwwwwwwwww","wwwwwwwwww","pwwwwwwwwp","wwwwmwwwww"],
 house:["xxxxxxxxx","xKKxxxxpx","wwwwwwwww","wwtwwwwww","wwtwwwkkw","wwwwwwkkw","wwwwmwwww"],
 lab:["xxxxxxxxxxxxx","xKKKxxxxPPPxx","wwwwwwwwwwwww","wwwwwtttwwwww","wwwwwwwwwwwww","Kwwwwwwwwwwwp","Kwwwwwwwwwwwp","wwwwwwwwwwwww","wwwwwwmwwwwww"],
 home:["xxxxxxxxxx","xKKxxxxpPx","wwwwwwwwww","wwttwwwwww","wwttwwkkww","wwwwwwkkww","pwwwwwwwwp","wwwwwwmwww"],
 liga:["xxxxxxxxxxxxx","xxxxxxxxxxxxx","kkkkkkkkkkkkk","kkkkkkkkkkkkk","k|kkkkkkkkk|k","kkkkkkkkkkkkk","kkkkkkkkkkkkk","k|kkkkkkkkk|k","kkkkkkkkkkkkk","kkkkkkmkkkkkk"],
 turm:["xxxxxxxxxxxx","xxKKxxxxKKxx","wwwwwwwwwwww","wwwwwwwwwwww","wwwwkkkkwwww","wwwwkkkkwwww","wwwwwwwwwwww","pwwwwmwwwwwp"]};
function _room(id,kind,o){return _map(id,Object.assign({rows:ROOMS[kind].slice(),env:"in",bg:kind==="arena"?"gym":kind==="liga"?"liga":"indoor",kind},o));}

// ---------- Städte ----------
function town(id,o){
 const W=30,H=20,G=_grid(W,H,o.ground||"."),R=_seed(id);
 const mir=o.mirror!=null?o.mirror:R()<.5,X=(x,w)=>mir?W-x-w:x,XD=dx=>mir?W-1-dx:dx;
 _rect(G,0,0,W-1,1,"T");_rect(G,0,H-2,W-1,H-1,"T");_rect(G,0,0,0,H-1,"T");_rect(G,W-1,0,W-1,H-1,"T");
 _rect(G,0,9,W-1,10,"=");if(!o.west)_rect(G,0,9,0,10,"T");if(!o.east)_rect(G,W-1,9,W-1,10,"T");
 const B=[];const bld=(x,y,w,h,kind,dx,extra)=>{x=X(x,w);dx=XD(dx);B.push(Object.assign({x,y,w,h,kind,dx},extra||{}));_rect(G,x,y,x+w-1,y+h-1,"B");_put(G,dx,y+h-1,"D");for(let yy=y+h;yy<9;yy++)_put(G,dx,yy,"=");};
 let kinds=["center","markt","hoersaal","house"];if(o.shuffle!==false)kinds=kinds.sort(()=>R()-.5);
 const slots=[[2,3,5,5,4],[9,4,4,4,10],[15,3,5,5,17],[21,4,4,4,22]];
 slots.forEach(([x,y,w,h,dx],k)=>{const kd=kinds[k];bld(x,y,w,h,kd,dx,{roof:kd==="center"?"#d0504a":kd==="markt"?"#3d7fd0":kd==="hoersaal"?"#7a5ac0":o.roof});});
 // untere Reihe
 _rect(G,X(2,22),17,X(2,22)+21,17,"=");_rect(G,XD(12),11,XD(12),17,"=");
 const low=o.low||[["arena",3,12,7,5,6],[o.code?"werkstatt":"house",15,13,4,4,16],["house",20,13,4,4,21]];
 low.forEach(([k,x,y,w,h,dx])=>{x=X(x,w);dx=XD(dx);B.push({x,y,w,h,kind:k,dx,roof:k==="arena"?o.arenaRoof:k==="werkstatt"?"#3a3a48":k==="turm"?"#8a5a12":o.roof,sym:k==="arena"?String(o.ch):undefined,emb:o.arenaRoof});_rect(G,x,y,x+w-1,y+h-1,"B");_put(G,dx,y+h-1,"D");});
 // Park mit eigenem Merkmal je Stadt (rechts bzw. links)
 const px1=mir?1:25,px2=mir?4:28;
 const park=o.park||"grove";
 if(park==="pond"){_rect(G,px1,3,px2,6,"~");_rect(G,px1,12,px2,15,"f");}
 if(park==="grove"){for(let y=2;y<=7;y++)for(let x=px1;x<=px2;x++)if(R()<.55)G[y][x]="T";for(let y=12;y<=16;y++)for(let x=px1;x<=px2;x++)if(R()<.4)G[y][x]="T";}
 if(park==="garden"){_rect(G,px1,3,px2,7,"f");_rect(G,px1,3,px2,3,"h");_rect(G,px1,12,px2,16,"f");_put(G,px1+1,14,"l");}
 if(park==="rocks"){for(let y=2;y<=16;y++)for(let x=px1;x<=px2;x++)if(y!==9&&y!==10&&R()<.35)G[y][x]="R";}
 if(park==="beach"){_rect(G,px1,2,px2,7,"z");_rect(G,px1,12,px2,16,"z");_rect(G,1,18,W-2,18,"~");_rect(G,0,19,W-1,19,"~");}
 if(park==="fence"){_rect(G,px1,3,px2,3,"F");_rect(G,px1,7,px2,7,"F");_rect(G,px1,4,px2,6,",");_rect(G,px1,12,px2,16,"f");}
 if(park==="stone"){_rect(G,px1,3,px2,7,"=");_put(G,px1+1,4,"R");_put(G,px2-1,6,"R");_rect(G,px1,12,px2,16,"=");_put(G,px1+1,14,"l");_put(G,px2-1,14,"l");}
 // Deko
 for(let i=0;i<12;i++){const x=1+Math.floor(R()*(W-2)),y=2+Math.floor(R()*15);if(G[y][x]===(o.ground||".")&&y!==8&&y!==11)G[y][x]=R()<.6?"f":"h";}
 [[3,8],[W-4,8],[3,11],[W-4,11]].forEach(([x,y])=>{if(G[y][x]===(o.ground||"."))G[y][x]="l";});
 _put(G,1,8,"s");
 if(o.deco)o.deco(G);
 const m=_map(id,{G,name:o.name,ch:o.ch,music:"rpg",buildings:B,signs:{"1,8":o.sign||o.name},moor:o.moor});
 B.forEach((b,i)=>{const rid=id+"-"+b.kind+(b.kind==="house"?i:"");b.to=rid;
  if(!HG.MAPS[rid]){const r=_room(rid,b.kind,{name:o.name+(b.kind==="center"?$t(" · Lernzentrum"):b.kind==="markt"?$t(" · Lernmarkt"):b.kind==="hoersaal"?$t(" · Hörsaal"):b.kind==="arena"?$t(" · Arena"):b.kind==="werkstatt"?" · Code-Werkstatt":""),ch:o.ch});
   r.exitTo={map:id,x:b.dx,y:b.y+b.h};_furnish(r,b.kind,o,i);}});
 if(o.west)m.edges.w={to:o.west};if(o.east)m.edges.e={to:o.east};
 return m;
}
// Standard-Bewohner der Innenräume
function _furnish(r,kind,o,i){
 const ch=o.ch;
 if(kind==="center"){r.npcs.push({id:"nurse",x:6,y:1,look:"nurse",dir:"d",act:"heal"});r.npcs.push({id:"blitz",x:2,y:5,look:"lass",dir:"r",act:"blitz",name:"Blitz-Trainerin"});
  r.npcs.push({id:"tip",x:10,y:5,look:"youngster",dir:"l",say:o.tips&&o.tips[0]||$t("Im Lernzentrum werden deine Monster kostenlos geheilt. Am Computer rechts kommst du an deine Box.")});r.pc=[11,2];}
 if(kind==="markt"){r.npcs.push({id:"clerk",x:0,y:4,look:"clerk",dir:"r",act:"shop"});r.npcs.push({id:"kunde",x:6,y:5,look:"mom",dir:"u",say:o.tips&&o.tips[1]||$t("Lernbälle sind das Wichtigste! Jeder Wackler ist eine Frage – wer den Stoff kann, fängt alles.")});}
 if(kind==="hoersaal"){r.npcs.push({id:"tutor",x:5,y:2,look:"scientist",dir:"d",act:"tutor",name:$t("Tutorin")});
  r.npcs.push({id:"st1",x:2,y:5,look:"nerd",dir:"u",say:o.tips&&o.tips[2]||$t("Ich lese jede Lektion zweimal. Beim zweiten Mal fallen mir die Beispiele erst richtig auf.")});
  r.npcs.push({id:"st2",x:8,y:7,look:"kid",dir:"u",say:$t("Pssst! Wenn du eine Frage falsch hast, schau dir direkt die Lektion nochmal an. Der Knopf erscheint nach jedem Fehler.")});}
 if(kind==="werkstatt"){r.npcs.push({id:"cmentor",x:4,y:2,look:"coder",dir:"d",act:"codementor",name:"Code-Mentor"});r.npcs.push({id:"cdojo",x:7,y:4,look:"nerd",dir:"l",act:"codedojo",name:"Programmierer"});r.pcs=[[1,1],[2,1],[7,1],[8,1]];r.pcAct="werkstatt";}
 if(kind==="arena"){const L=HG.GYM[ch];
  r.npcs.push({id:"leader",x:6,y:2,look:L.look,dir:"d",act:"gym",name:CH[ch].leader,if:L.need});
  if(L.need)r.npcs.push({id:"note",x:6,y:3,look:"kid",dir:"d",unless:L.need,say:L.away});
  r.npcs.push({id:"guide",x:8,y:13,look:"youngster",dir:"l",say:$t`Hey, Herausforderer! Hier in der Arena von ${CH[ch].leader} geht es um <b>${CH[ch].t}</b>. Besiege die Arena-Trainer, dann gehen die Sperren auf. Die Leitung selbst verlangt <b>8 Treffer bei höchstens 1 Fehler</b> – und lässt nur rein, wer alle Fragen des Kapitels gemeistert hat.`});
  r.npcs.push(Object.assign({id:"ga",x:2,y:11,dir:"r",sight:4},{tr:_tr(r.id+"-a","Arena-Trainer",L.ta[0],L.ta[1],L.ta[2],{ch})}));
  r.npcs.push(Object.assign({id:"gb",x:10,y:7,dir:"l",sight:4},{tr:_tr(r.id+"-b","Arena-Trainerin",L.tb[0],L.tb[1],L.tb[2],{ch})}));
  r.gates.push({t:_r(13,0).map((_,x)=>[x,10]),flag:"tr:"+r.id+"-a",msg:$t("Eine Lichtsperre. Besiege den Arena-Trainer, um sie zu öffnen.")});
  r.gates.push({t:_r(13,0).map((_,x)=>[x,6]),flag:"tr:"+r.id+"-b",msg:$t("Eine Lichtsperre. Besiege die Arena-Trainerin, um sie zu öffnen.")});}
 if(kind==="house"){const d=(o.houses||[])[i%Math.max(1,(o.houses||[]).length)]||["elder",(HG.FLAV&&HG.FLAV.house)||"Ich habe einmal ein Polynom vom Grad 9 durch 10 Punkte gelegt. Es war perfekt – bis der elfte Punkt kam."];
  const nb={id:"bew",x:3,y:3,look:d[0],dir:"d",say:d[1]};if(typeof d[2]==="string")nb.act=d[2];else if(d[2])nb.give=d[2];r.npcs.push(nb);}
}

// ---------- Routen ----------
function route(id,o){
 const W=o.w||42,H=18,G=_grid(W,H,"."),R=_seed(id+"r");
 _rect(G,0,0,W-1,1,"T");_rect(G,0,H-2,W-1,H-1,"T");
 for(let x=0;x<W;x++){if(R()<.5)G[2][x]="T";if(R()<.5)G[H-3][x]="T";}
 // Weg mit Kurven, Anfang und Ende auf Zeile 9/10
 let y=9;const path=[];
 for(let x=0;x<W;x++){if(x>4&&x<W-6&&x%7===0){const ny=Math.max(4,Math.min(H-6,y+(R()<.5?-3:3)));const s=Math.sign(ny-y);while(y!==ny){path.push([x,y],[x+1,y],[x,y+1],[x+1,y+1]);y+=s;}}
  if(x>=W-6&&y!==9){const s=Math.sign(9-y);while(y!==9){path.push([x,y],[x+1,y],[x,y+1],[x+1,y+1]);y+=s;}}
  path.push([x,y],[x,y+1]);}
 const onPath=new Set(path.map(p=>p+""));
 // Gras-Felder
 const gr=o.grass||",";
 for(let i=0;i<(o.patches||7);i++){const pw=3+Math.floor(R()*5),ph=2+Math.floor(R()*3),px=4+Math.floor(R()*(W-pw-8)),py=3+Math.floor(R()*(H-ph-6));_rect(G,px,py,px+pw-1,py+ph-1,gr);}
 // Bäume, Felsen, Deko
 for(let i=0;i<(o.trees||26);i++){const x=1+Math.floor(R()*(W-2)),yy=3+Math.floor(R()*(H-6));if(G[yy][x]===".")G[yy][x]=o.tree||"T";}
 for(let i=0;i<10;i++){const x=1+Math.floor(R()*(W-2)),yy=3+Math.floor(R()*(H-6));if(G[yy][x]===".")G[yy][x]=o.deco||"f";}
 path.forEach(([x,yy])=>{G[yy][x]=o.path||"=";});
 // eine Grasquerung, die man nicht umgehen kann
 const cx=Math.floor(W*.45);path.filter(([x])=>x>=cx&&x<cx+3).forEach(([x,yy])=>{G[yy][x]=gr;});
 if(o.water){o.water.forEach(([x1,y1,x2,y2])=>{for(let yy=y1;yy<=y2;yy++)for(let x=x1;x<=x2;x++)if(!onPath.has(x+","+yy))G[yy][x]="~";});}
 if(o.ledges)o.ledges.forEach(([x1,x2,yy])=>{for(let x=x1;x<=x2;x++)if(!onPath.has(x+","+yy)&&G[yy][x]!=="~")G[yy][x]="^";});
 _put(G,2,7,"s");_put(G,3,7,".");_put(G,3,8,".");
 const m=_map(id,Object.assign({G,ch:o.ch,enc:o.enc,rate:o.rate||.12,music:"rpg"},o.map||{}));
 m.name=o.name;m.signs["2,7"]=o.sign;m.edges.w={to:o.west};m.edges.e={to:o.east};m.isRoute=true;
 // Mentorin am Eingang
 m.npcs.push({id:"mentor",x:3,y:7,look:"scientist",dir:"d",act:"tutor",name:$t("Mentorin")});
 // Trainer entlang des Wegs
 const xs=(o.trainers||[]).map((t,i)=>Math.floor(W*(.2+.65*i/Math.max(1,(o.trainers.length-1)||1))));
 (o.trainers||[]).forEach((t,i)=>{let x=Math.min(W-4,Math.max(6,xs[i]));const col=path.filter(p=>p[0]===x).map(p=>p[1]);const top_=Math.min(...col),bot=Math.max(...col);
  const above=i%2===0,ty=above?top_-1:bot+1;G[ty][x]=".";m.rows[ty]=G[ty].join("");
  m.npcs.push({id:"t"+i,x,y:ty,dir:above?"d":"u",sight:4,tr:t});});
 (o.items||[]).forEach((it,i)=>{const p=path[Math.floor(path.length*(.3+.5*i/Math.max(1,o.items.length)))];const x=p[0],yy=Math.max(3,Math.min(H-4,p[1]>9?p[1]+2:p[1]-2));if(G[yy]&&G[yy][x]){G[yy][x]=".";m.rows[yy]=G[yy].join("");m.items.push({x,y:yy,item:it[0],n:it[1]||1,id:id+"-i"+i});}});
 m.rows=G.map(r=>r.join(""));
 return m;
}
// Höhle als Route
function cave(id,o){
 const W=o.w||36,H=18,G=_grid(W,H,"X"),R=_seed(id+"c");
 let y=9;for(let x=0;x<W;x++){if(x%6===3&&x<W-6){y=Math.max(4,Math.min(13,y+(R()<.5?-2:2)));}_rect(G,x,y-1,x+1,y+2,":");}
 _rect(G,0,9,3,10,":");_rect(G,W-4,9,W-1,10,":");for(let yy=Math.min(y,9);yy<=Math.max(y,9)+1;yy++)_rect(G,W-6,yy,W-5,yy,":");
 for(let i=0;i<14;i++){const cx=3+Math.floor(R()*(W-6)),cy=3+Math.floor(R()*(H-6)),w=2+Math.floor(R()*4),h=2+Math.floor(R()*3);_rect(G,cx,cy,cx+w,cy+h,":");}
 for(let i=0;i<9;i++){const x=2+Math.floor(R()*(W-4)),yy=3+Math.floor(R()*(H-6));if(G[yy][x]===":"&&G[yy][x-1]===":"&&G[yy][x+1]===":")G[yy][x]="o";}
 _rect(G,0,9,W-1,10,":");
 const m=_map(id,Object.assign({G,env:"cave",bg:"cave",ch:o.ch,enc:o.enc,rate:o.rate||.07,music:"zelda",name:o.name,dark:o.dark},o.map||{}));
 m.edges.w={to:o.west};m.edges.e={to:o.east};m.isRoute=true;m.caveEnc=true;
 m.npcs.push({id:"mentor",x:3,y:8,look:"hiker",dir:"d",act:"tutor",name:"Mentor"});
 (o.trainers||[]).forEach((t,i)=>{const x=Math.floor(W*(.25+.6*i/Math.max(1,o.trainers.length-1)));let ty=8;for(let yy=3;yy<H-3;yy++)if(G[yy][x]===":"&&G[yy+1][x]===":"&&G[yy+2]&&G[yy+2][x]===":"){ty=yy;break;}
  m.npcs.push({id:"t"+i,x,y:ty,dir:"d",sight:5,tr:t});});
 (o.items||[]).forEach((it,i)=>{for(let k=0;k<200;k++){const x=4+Math.floor(R()*(W-8)),yy=3+Math.floor(R()*(H-6));if(m.rows[yy][x]===":"&&!(yy===9||yy===10)){m.items.push({x,y:yy,item:it[0],n:it[1]||1,id:id+"-i"+i});break;}}});
 return m;
}

function addExtra(tid,b){const m=HG.MAPS[tid],G=m.rows.map(r=>r.split(""));const old=m.buildings.find(o=>o.kind==="house"&&o.x===21);
 if(old){_rect(G,old.x,old.y,old.x+old.w-1,old.y+old.h-1,".");m.buildings.splice(m.buildings.indexOf(old),1);}
 _rect(G,b.x,b.y,b.x+b.w-1,b.y+b.h-1,"B");_put(G,b.dx,b.y+b.h-1,"D");for(let y=b.y+b.h;y<9;y++)_put(G,b.dx,y,"=");m.buildings.push(b);m.rows=G.map(r=>r.join(""));}
// Wachen an den Stadtausgängen: nur mit dem Orden der Stadt weiter
function townGuards(ids){ids.forEach((id,i)=>{const ch=i+1;const txt=(HG.TXT&&HG.TXT.guard)?HG.TXT.guard(ch):$t`Wache: „Weiter geht es erst mit dem Orden dieser Stadt. Die Arena von ${CH[ch].leader} prüft <b>${CH[ch].t}</b>.“`;
 HG.MAPS[id].npcs.push({id:"wache",x:28,y:9,look:{hair:"#3a2a22",top:"#2b2f4a",bottom:"#2b2f4a",hat:"#2b2f4a",hatMark:"#f2c230"},dir:"l",unless:"badge"+ch,name:$t("Wache"),say:txt});
 HG.MAPS[id].gates.push({t:[[28,10]],flag:"badge"+ch,msg:txt});});}

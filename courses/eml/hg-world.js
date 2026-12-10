// ===== EML-Monster-RPG: Welt, Story, Trainer =====
// Kacheln: . Gras  , hohes Gras  = Weg  T Baum  ~ Wasser  f Blumen  h Hecke  ^ Kante (nur runter)  F Zaun  s Schild  R Fels  l Laterne
// z Sand  X Höhlenwand  : Höhlenboden  o Felsbrocken  C Höhleneingang  Y Brunnen  n Moorboden  N Moorgras  u Pfütze
// innen: w Holzboden  x Wand  K Regal  P Computer  H Heilgerät  c Theke  t Tisch  p Pflanze  k Teppich  m Ausgang  S Treppe  b Tafel  g Arenaboden  | Statue  q Sperre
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
  if(!HG.MAPS[rid]){const r=_room(rid,b.kind,{name:o.name+(b.kind==="center"?" · Lernzentrum":b.kind==="markt"?" · Lernmarkt":b.kind==="hoersaal"?" · Hörsaal":b.kind==="arena"?" · Arena":b.kind==="werkstatt"?" · Code-Werkstatt":""),ch:o.ch});
   r.exitTo={map:id,x:b.dx,y:b.y+b.h};_furnish(r,b.kind,o,i);}});
 if(o.west)m.edges.w={to:o.west};if(o.east)m.edges.e={to:o.east};
 return m;
}
// Standard-Bewohner der Innenräume
function _furnish(r,kind,o,i){
 const ch=o.ch;
 if(kind==="center"){r.npcs.push({id:"nurse",x:6,y:1,look:"nurse",dir:"d",act:"heal"});r.npcs.push({id:"blitz",x:2,y:5,look:"lass",dir:"r",act:"blitz",name:"Blitz-Trainerin"});
  r.npcs.push({id:"tip",x:10,y:5,look:"youngster",dir:"l",say:o.tips&&o.tips[0]||"Im Lernzentrum werden deine Monster kostenlos geheilt. Am Computer rechts kommst du an deine Box."});r.pc=[11,2];}
 if(kind==="markt"){r.npcs.push({id:"clerk",x:0,y:4,look:"clerk",dir:"r",act:"shop"});r.npcs.push({id:"kunde",x:6,y:5,look:"mom",dir:"u",say:o.tips&&o.tips[1]||"Lernbälle sind das Wichtigste! Jeder Wackler ist eine Frage – wer den Stoff kann, fängt alles."});}
 if(kind==="hoersaal"){r.npcs.push({id:"tutor",x:5,y:2,look:"scientist",dir:"d",act:"tutor",name:"Tutorin"});
  r.npcs.push({id:"st1",x:2,y:5,look:"nerd",dir:"u",say:o.tips&&o.tips[2]||"Ich lese jede Lektion zweimal. Beim zweiten Mal fallen mir die Beispiele erst richtig auf."});
  r.npcs.push({id:"st2",x:8,y:7,look:"kid",dir:"u",say:"Pssst! Wenn du eine Frage falsch hast, schau dir direkt die Lektion nochmal an. Der Knopf erscheint nach jedem Fehler."});}
 if(kind==="werkstatt"){r.npcs.push({id:"cmentor",x:4,y:2,look:"coder",dir:"d",act:"codementor",name:"Code-Mentor"});r.npcs.push({id:"cdojo",x:7,y:4,look:"nerd",dir:"l",act:"codedojo",name:"Programmierer"});r.pcs=[[1,1],[2,1],[7,1],[8,1]];r.pcAct="werkstatt";}
 if(kind==="arena"){const L=HG.GYM[ch];
  r.npcs.push({id:"leader",x:6,y:2,look:L.look,dir:"d",act:"gym",name:CH[ch].leader,if:L.need});
  if(L.need)r.npcs.push({id:"note",x:6,y:3,look:"kid",dir:"d",unless:L.need,say:L.away});
  r.npcs.push({id:"guide",x:8,y:13,look:"youngster",dir:"l",say:`Hey, Herausforderer! Hier in der Arena von ${CH[ch].leader} geht es um <b>${CH[ch].t}</b>. Besiege die Arena-Trainer, dann gehen die Sperren auf. Die Leitung selbst verlangt <b>8 Treffer bei höchstens 1 Fehler</b> – und lässt nur rein, wer alle Fragen des Kapitels gemeistert hat.`});
  r.npcs.push(Object.assign({id:"ga",x:2,y:11,dir:"r",sight:4},{tr:_tr(r.id+"-a","Arena-Trainer",L.ta[0],L.ta[1],L.ta[2],{ch})}));
  r.npcs.push(Object.assign({id:"gb",x:10,y:7,dir:"l",sight:4},{tr:_tr(r.id+"-b","Arena-Trainerin",L.tb[0],L.tb[1],L.tb[2],{ch})}));
  r.gates.push({t:_r(13,0).map((_,x)=>[x,10]),flag:"tr:"+r.id+"-a",msg:"Eine Lichtsperre. Besiege den Arena-Trainer, um sie zu öffnen."});
  r.gates.push({t:_r(13,0).map((_,x)=>[x,6]),flag:"tr:"+r.id+"-b",msg:"Eine Lichtsperre. Besiege die Arena-Trainerin, um sie zu öffnen."});}
 if(kind==="house"){const d=(o.houses||[])[i%Math.max(1,(o.houses||[]).length)]||["elder","Ich habe einmal ein Polynom vom Grad 9 durch 10 Punkte gelegt. Es war perfekt – bis der elfte Punkt kam."];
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
 m.npcs.push({id:"mentor",x:3,y:7,look:"scientist",dir:"d",act:"tutor",name:"Mentorin"});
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

// ---------- Arenen ----------
HG.GYM={
 1:{look:{hair:"#f2c230",hairStyle:1,top:"#e07b1f",bottom:"#5a4a32"},team:"bitti:8,induktente:9,induktaurus:11",ta:["Lena","lass","induktente:7"],tb:["Tom","youngster","bitti:7,bitti:8"]},
 2:{look:{hair:"#1f5c99",hairStyle:2,top:"#3d8fd6",bottom:"#26304a"},team:"residuu:12,punktwolk:13,residuon:15",ta:["Sven","nerd","residuu:11"],tb:["Mia","lass","punktwolk:11,residuu:12"],need:"brunnen",away:"Ein Zettel: „Bin am Residuenbrunnen. Da stimmt etwas nicht! – Kai“"},
 3:{look:{hair:"#b8541b",hairStyle:1,top:"#f08a3c",bottom:"#3a3a48"},team:"polynomop:15,basisol:16,polynomax:18",ta:["Jan","youngster","polynomop:14"],tb:["Ida","lass","basisol:14,polynomop:15"]},
 4:{look:{hair:"#3a3a48",glasses:true,top:"#b8457c",bottom:"#2a2a30"},team:"overfittel:18,validiss:19,overfittan:22",ta:["Nox","grunt","overfittel:17"],tb:["Vera","scientist","validiss:17,overfittel:18"],need:"turm",away:"Ein Zettel: „Ich bin im Validierungsturm. Irgendetwas regt sich dort. – Val“"},
 5:{look:{hair:"#1a6e5e",hairStyle:1,top:"#2fae94",bottom:"#26304a"},team:"ridgel:22,lambdrache:23,lambdragon:26",ta:["Ben","hiker","ridgel:21"],tb:["Lia","lass","lambdrache:21,ridgel:22"]},
 6:{look:{hair:"#6e3b1f",top:"#b0683e",bottom:"#5a4a32",hat:"#8a5a12"},team:"medianix:25,ausreissox:26,huberus:30",ta:["Kurt","hiker","ausreissox:24"],tb:["Ole","youngster","medianix:24,ausreissox:25"],need:"leuchtturm",away:"Ein Zettel: „Bin oben im Leuchtturm, das Licht flackert. – Hubert“"},
 7:{look:{hair:"#8f231c",hairStyle:2,top:"#e04a3f",bottom:"#2a2a30"},team:"schrittling:29,gradientor:30,momentix:33",ta:["Eva","lass","schrittling:28"],tb:["Max","nerd","gradientor:28,schrittling:29"],need:"kraftwerk",away:"Die Arena ist abgeschlossen. Man hört Lärm aus dem Kraftwerk."},
 8:{look:{hair:"#16808c",hairStyle:4,top:"#33c1d1",bottom:"#26304a"},team:"skalarie:32,nachbarlin:33,nachbarion:36",ta:["Pia","lass","skalarie:31"],tb:["Leo","youngster","nachbarlin:31,skalarie:32"]},
 9:{look:{hair:"#2f3c99",hairStyle:1,top:"#5b6ee0",bottom:"#1d1a26"},team:"spamsel:35,bayesel:36,bayesonne:39",ta:["Ron","nerd","spamsel:34"],tb:["Ada","scientist","bayesel:34,spamsel:35"],need:"spam",away:"Ein Zettel: „Die Spam-Zentrale hat die ganze Stadt im Griff. – Bea“"},
 10:{look:{hair:"#8a5a12",hairStyle:1,top:"#e8b04a",bottom:"#3a3a48",glasses:true},team:"praezisa:38,konfusius:39,konfusor:42",ta:["Tim","youngster","konfusius:37"],tb:["Zoe","lass","praezisa:37,konfusius:38"]},
 11:{look:{hair:"#2f5e1c",hairStyle:1,top:"#5fa83c",bottom:"#5a4a32"},team:"baggix:41,splitzweig:42,ginkgor:44,waldox:45",ta:["Finn","hiker","splitzweig:40"],tb:["Rosa","lass","baggix:40,splitzweig:41"],need:"wald",away:"Ein Zettel: „Bin im Zufallswald. Team Overfit ist dort! – Rana“"}};
Object.values(HG.GYM).forEach(g=>{g.ta=[g.ta[0],g.ta[1],g.ta[2]];g.tb=[g.tb[0],g.tb[1],g.tb[2]];});
// Klausur-Liga (= Klausur-Simulation in fünf Runden)
HG.LIGA=[
 {name:"Anna Lyse",title:"Top Vier",look:{hair:"#3d8fd6",hairStyle:1,top:"#f4f1ea",bottom:"#3d8fd6",glasses:true},team:"bytex:52,residuon:53,normalgon:55",say:"Willkommen in der Klausur-Liga. Ich prüfe, ob deine Grundlagen sitzen. Hier gibt es keine Erklärungen – erst am Ende."},
 {name:"Theo Rem",title:"Top Vier",look:{hair:"#6b2fb0",hairStyle:2,top:"#2a2236",bottom:"#2a2236"},team:"polynomax:53,overfittan:54,lambdragon:56",say:"Overfitting, Regularisierung, Bias und Varianz. Mal sehen, ob du generalisierst."},
 {name:"Grada Ent",title:"Top Vier",look:{hair:"#e04a3f",hairStyle:4,top:"#2a2a30",bottom:"#e04a3f"},team:"huberus:54,momentix:55,konvergon:57",say:"Ich mag es steil. Robust und konvergent – so muss Wissen sein."},
 {name:"Nora Bayes",title:"Top Vier",look:{hair:"#2f3c99",hairStyle:1,top:"#5b6ee0",bottom:"#1d1a26"},team:"nachbarion:55,bayesonne:56,konfusor:58",say:"Die letzte der Top Vier. Nachbarn, Wahrscheinlichkeiten, Metriken. Deine Posterior auf den Sieg?"},
 {name:"Klara Klausur",title:"Champion",look:{hair:"#1d1a26",hairStyle:1,top:"#f2c230",bottom:"#1d1a26",coat:true},team:"waldox:58,sklearnadon:58,ginkgor:59,klausurion:62",say:"Ich bin Klara Klausur, Champion der Liga. Ich stelle Fragen aus allem, was du gelernt hast."}];

// ---------- Datenbach ----------
(()=>{const W=26,H=20,G=_grid(W,H,".");
 _rect(G,0,0,W-1,1,"T");_rect(G,0,H-2,W-1,H-1,"T");_rect(G,0,0,0,H-1,"T");_rect(G,W-1,0,W-1,H-1,"T");
 _rect(G,0,9,W-1,10,"=");_rect(G,0,9,0,10,"T");_rect(G,12,0,13,8,"=");_rect(G,12,0,13,1,"T");
 _rect(G,3,13,8,16,"~");_rect(G,16,12,23,16,"f");_rect(G,16,14,23,14,"h");
 const B=[{x:3,y:4,w:5,h:4,kind:"home",dx:5,roof:"#d0584a"},{x:15,y:3,w:7,h:5,kind:"lab",dx:18,roof:"#7a808c"},{x:21,y:11,w:4,h:3,kind:"house",dx:22,roof:"#5fa83c"}];
 B.forEach(b=>{_rect(G,b.x,b.y,b.x+b.w-1,b.y+b.h-1,"B");_put(G,b.dx,b.y+b.h-1,"D");for(let y=b.y+b.h;y<9;y++)_put(G,b.dx,y,"=");});
 _put(G,22,14,"=");_put(G,22,15,"=");_rect(G,22,15,22,16,"=");
 _put(G,10,8,"s");[[2,8],[11,11],[23,8]].forEach(([x,y])=>_put(G,x,y,"l"));
 const m=_map("datenbach",{G,name:"Datenbach",ch:1,music:"rpg",buildings:B,signs:{"10,8":"Datenbach – das Dorf, in dem jede Funktion mit einer Annahme beginnt."}});
 m.edges.e={to:"route1"};m.edges.n={to:"gipfel"};
 m.gates.push({t:[[12,2],[13,2]],flag:"won",msg:"Ein Wachposten: „Der Generalisierungsgipfel ist nur für Champions der Klausur-Liga.“"});
 m.npcs.push({id:"kind",x:9,y:12,look:"kid",dir:"r",wander:1,say:"Professorin Varianz sagt, Monster lernen genauso wie Modelle: aus Beispielen!"});
 m.trig.push({x:24,y:9,w:2,h:2,unless:"starter",steps:[["say","Mama ruft: „Halt! Ohne Monster gehst du nicht ins hohe Gras. Geh erst ins Labor zu Professorin Varianz!“"],["pwalk","l"]]});
 const home=_room("datenbach-home","home",{name:"Zuhause"});home.exitTo={map:"datenbach",x:5,y:8};
 home.npcs.push({id:"mama",x:3,y:2,look:"mom",dir:"d",act:"mama",name:"Mama"});
 const lab=_room("datenbach-lab","lab",{name:"Labor von Professorin Varianz"});lab.exitTo={map:"datenbach",x:18,y:8};
 lab.npcs.push({id:"prof",x:6,y:2,look:"prof",dir:"d",act:"prof",name:COURSE.prof});
 lab.npcs.push({id:"assi",x:10,y:6,look:"scientist",dir:"l",say:"Ich bin die Assistentin. Wusstest du, dass Monster nach jedem richtigen Treffer ein bisschen Erfahrung sammeln? Wer viel lernt, wird stark."});
 lab.npcs.push({id:"rico",x:9,y:3,look:"rival",dir:"l",name:"Rico",if:"rico_lab",unless:"starter"});
 lab.balls=[[5,3,"steigling"],[6,3,"funkelgrad"],[7,3,"knospling"]];
 const house=_room("datenbach-house2","house",{name:"Nachbarhaus"});house.exitTo={map:"datenbach",x:22,y:14};
 house.npcs.push({id:"opa",x:3,y:3,look:"elder",dir:"d",say:"Früher haben wir Spam-Regeln von Hand geschrieben: „Wenn ‚Lotto‘ drinsteht, ist es Spam.“ Heute lernt die Maschine aus Beispielen. Das nennt man Induktion."});
 B[2].to="datenbach-house2";B[0].to="datenbach-home";B[1].to="datenbach-lab";
})();
// Generalisierungsgipfel (nach der Liga)
(()=>{const G=_grid(16,14,".");_rect(G,0,0,15,0,"T");_rect(G,0,0,0,13,"T");_rect(G,15,0,15,13,"T");_rect(G,0,13,15,13,"T");_rect(G,7,13,8,13,"=");_rect(G,7,1,8,12,"=");
 for(let i=0;i<20;i++){const x=1+(i*7)%14,y=1+(i*5)%12;if(G[y][x]===".")G[y][x]=i%3?"R":"f";}
 const m=_map("gipfel",{G,name:"Generalisierungsgipfel",ch:11,music:"zelda"});m.edges.s={to:"datenbach"};
 m.npcs.push({id:"generalis",x:7,y:3,mon:"generalis",dir:"d",act:"legend",lv:60,unless:"caught:generalis"});})();

// ---------- Routen und Städte ----------
const T_=(...a)=>_tr(...a);
route("route1",{ch:1,name:"Route 1 · Induktionswiese",sign:"Route 1 · Induktionswiese – Thema: Was ist ML?",west:"datenbach",east:"induktia",w:40,
 enc:[["bitti",2,4,40],["induktente",2,4,40],["rauschi",3,4,20,"nacht"]],
 trainers:[T_("r1a","Schüler","Ole","youngster","bitti:3"),T_("r1b","Studentin","Pia","lass","induktente:3,bitti:4")],items:[["trank",2],["lernball",3]]});
route("route2",{ch:2,name:"Route 2 · Quadratsee",sign:"Route 2 · Quadratsee – Thema: Lineare Regression",west:"induktia",east:"quadratstadt",w:44,water:[[14,3,24,6],[26,12,34,15]],
 enc:[["residuu",5,8,45],["punktwolk",5,7,30],["bitti",5,7,15],["induktente",6,8,10]],
 trainers:[T_("r2a","Angler","Hugo","hiker","residuu:6,residuu:6"),T_("r2b","Nerd","Lars","nerd","punktwolk:7"),T_("r2c","Programmiererin","Ines","coder","bugsy:7",{code:1})],items:[["superball",1],["trank",2]]});
route("route3",{ch:3,name:"Route 3 · Polynomwald",sign:"Route 3 · Polynomwald – Thema: Basisfunktionen",west:"quadratstadt",east:"polynomhain",w:44,trees:70,patches:9,
 enc:[["polynomop",9,12,45],["basisol",9,11,30],["bugsy",9,11,10],["rauschi",10,12,15,"nacht"]],
 trainers:[T_("r3a","Wanderer","Udo","hiker","polynomop:10"),T_("r3b","Schülerin","Kim","lass","basisol:10,polynomop:11"),T_("r3c","Rüpel","Rüpel","grunt","rauschi:11,polynomop:11",{pre:"Team Overfit sammelt alle Trainingsdaten des Waldes! Wir lernen sie auswendig – dann sind wir unschlagbar!",post:"Grr … Auswendiglernen hilft auf neuen Daten nicht? Ach was!"})],items:[["klartee",1],["lernball",3]]});
route("route4",{ch:4,name:"Route 4 · Validierungstal",sign:"Route 4 · Validierungstal – Thema: Overfitting & Kreuzvalidierung",west:"polynomhain",east:"valdorf",w:44,ledges:[[6,12,13],[18,26,5],[30,36,13]],
 enc:[["overfittel",13,16,30,"nacht"],["validiss",13,15,35],["polynomop",13,15,20],["rauschi",13,16,15]],
 trainers:[T_("r4a","Forscherin","Dora","scientist","validiss:14"),T_("r4b","Schüler","Fritz","youngster","polynomop:14,rauschi:14"),T_("r4c","Nerd","Gerd","nerd","overfittel:15")],items:[["supertrank",1],["superball",2]]});
cave("route5",{ch:5,name:"Route 5 · Lambda-Höhle",west:"valdorf",east:"lambdaburg",w:38,
 enc:[["ridgel",17,20,40],["lambdrache",17,19,30],["bugsy",17,19,10],["overfittel",18,20,20]],
 trainers:[T_("r5a","Wanderer","Bernd","hiker","ridgel:18,ridgel:18"),T_("r5b","Rüpel","Rüpel","grunt","overfittel:19",{pre:"In dieser Höhle ist λ = 0. Hier wird nichts bestraft, hier wird gelernt, bis der Trainingsfehler 0 ist!",post:"Was? Mein Testfehler explodiert?"}),T_("r5c","Programmierer","Otto","coder","bugsy:18,pythonix:19",{code:1})],items:[["fluchtseil",1],["supertrank",1],["hyperball",1]]});
route("route6",{ch:6,name:"Route 6 · Ausreißerküste",sign:"Route 6 · Ausreißerküste – Thema: Robuste Regression",west:"lambdaburg",east:"ausreisserhafen",w:44,water:[[0,13,43,15]],deco:"z",
 enc:[["ausreissox",21,24,40],["medianix",21,23,35],["residuu",22,24,25]],
 trainers:[T_("r6a","Wanderer","Hannes","hiker","ausreissox:22"),T_("r6b","Schwimmerin","Marie","lass","residuu:22,medianix:23"),T_("r6c","Forscher","Klaus","scientist","medianix:23,ausreissox:23")],items:[["beleber",1],["trank",3]]});
route("route7",{ch:7,name:"Route 7 · Gradientenhang",sign:"Route 7 · Gradientenhang – Thema: Optimierung",west:"ausreisserhafen",east:"gradientenau",w:46,ledges:[[5,11,6],[14,22,12],[26,33,5],[36,42,12]],
 enc:[["schrittling",25,28,40],["gradientor",25,27,30],["funkelgrad",25,26,5],["ausreissox",25,27,25]],
 trainers:[T_("r7a","Bergsteigerin","Gina","hiker","schrittling:26"),T_("r7b","Nerd","Paul","nerd","gradientor:26,schrittling:27"),T_("r7c","Programmiererin","Sara","coder","numpyrex:27",{code:1})],items:[["hyperball",1],["supertrank",2]]});
route("route8",{ch:8,name:"Route 8 · Nachbarschaftsweg",sign:"Route 8 · Nachbarschaftsweg – Thema: k-nächste Nachbarn",west:"gradientenau",east:"nachbarschaftsdorf",w:42,tree:"h",trees:34,
 enc:[["nachbarlin",28,31,45],["skalarie",28,30,35],["steigling",28,29,5],["praezisa",29,31,15]],
 trainers:[T_("r8a","Schülerin","Nele","lass","nachbarlin:29"),T_("r8b","Schüler","Jonas","youngster","skalarie:29,nachbarlin:30"),T_("r8c","Forscherin","Uta","scientist","skalarie:31")],items:[["superball",3],["beleber",1]]});
route("route9",{ch:9,name:"Route 9 · Bayes-Moor",sign:"Route 9 · Bayes-Moor – Thema: Naive Bayes",west:"nachbarschaftsdorf",east:"bayesburg",w:44,grass:"N",path:"=",deco:"u",map:{moor:1},
 enc:[["bayesel",31,34,35,"nacht"],["spamsel",31,33,40],["rauschi",31,34,25]],
 trainers:[T_("r9a","Rüpel","Rüpel","grunt","spamsel:32,spamsel:32",{pre:"Gewinn! Lotto! Gratis! Unsere Spam-Mails erreichen jeden – außer Naive-Bayes-Filter …",post:"Laplace-Glättung? Davon stand nichts in unseren Trainingsdaten!"}),T_("r9b","Forscher","Bodo","scientist","bayesel:33"),T_("r9c","Programmierer","Ali","coder","bugsy:32,numpyrex:33",{code:1})],items:[["hypertrank",1],["klartee",2]]});
route("route10",{ch:10,name:"Route 10 · Metrikallee",sign:"Route 10 · Metrikallee – Thema: Evaluationsmetriken",west:"bayesburg",east:"metrikmarkt",w:42,deco:"l",
 enc:[["konfusius",35,38,40],["praezisa",35,37,35],["validiss",36,38,25]],
 trainers:[T_("r10a","Studentin","Lotte","lass","praezisa:36"),T_("r10b","Forscherin","Edith","scientist","konfusius:36,validiss:37"),T_("r10c","Nerd","Rolf","nerd","konfusius:37,praezisa:37")],items:[["hyperball",2],["sonderbonbon",1]]});
route("route11",{ch:11,name:"Route 11 · Zufallswald",sign:"Route 11 · Zufallswald – Thema: Entscheidungsbäume & Random Forests",west:"metrikmarkt",east:"waldheim",w:46,trees:90,patches:10,
 enc:[["splitzweig",39,42,40],["baggix",39,41,40],["bugsy",39,41,10],["bayesel",40,42,10,"nacht"]],
 trainers:[T_("r11a","Rüpel","Rüpel","grunt","overfittan:40",{pre:"Der Boss lässt Overfitus den ganzen Wald auswendig lernen. Dann gibt es keinen Zufall mehr!",post:"Ohne Zufall kein Random Forest … das hat der Boss nicht bedacht."}),T_("r11b","Wanderin","Gerda","hiker","splitzweig:40,baggix:41"),T_("r11c","Programmierer","Nils","coder","sklearnadon:41",{code:1})],items:[["hyperball",2],["sonderbonbon",1]]});
cave("route12",{ch:11,name:"Siegesstraße",west:"waldheim",east:"plateau",w:42,mix:1,
 enc:[["waldox",44,47,15],["huberus",44,46,15],["konfusor",44,46,15],["lambdragon",44,46,15],["nachbarion",44,46,15],["bayesonne",44,47,10,"nacht"],["overfittan",44,46,15]],
 trainers:[T_("r12a","Ass-Trainer","Igor","hiker","huberus:46,lambdragon:47"),T_("r12b","Ass-Trainerin","Selma","scientist","konfusor:47,bayesonne:47"),T_("r12c","Ass-Programmierer","Hacki","coder","sklearnadon:47,numpyrex:46",{code:1})],items:[["hypertrank",2],["beleber",2],["sonderbonbon",1]]});

town("induktia",{name:"Induktia",ch:1,park:"garden",west:"route1",east:"route2",roof:"#e07b1f",arenaRoof:"#f2c230",
 tips:["Wilde Monster fragen dich nur, was du schon gelernt hast. Und ab und zu wiederholen sie Fragen, die noch wackeln!","Lernbälle sind das Wichtigste! Jeder Wackler ist eine Frage – wer den Stoff kann, fängt alles.","Induktion: aus vielen Einzelfällen eine Regel. Deduktion: aus einer Regel den Einzelfall."],
 houses:[["elder","Die Ente wird den ganzen Sommer gefüttert und schließt: „Der Bauer ist mein Freund.“ Dann kommt Weihnachten. Merke: Induktive Schlüsse sind nie sicher.",["lernball",5]],["kid","Ohne Annahmen kann man nichts lernen. Durch drei Punkte passen unendlich viele Kurven!"]]});
town("quadratstadt",{name:"Quadratstadt",ch:2,park:"pond",west:"route2",east:"route3",roof:"#3d8fd6",arenaRoof:"#1f5c99",code:1,
 tips:["Mit Achsenabschnitt summieren sich die Residuen einer KQ-Geraden immer zu 0.","Die Code-Werkstatt ist neu in der Stadt. Dort lernst du Python für deine Programmierübungen.","Die Normalgleichung XᵀXw = Xᵀy liefert alle Gewichte auf einmal."],
 houses:[["mom","Mein Sohn misst bei jedem Spaziergang die Steigung zwischen zwei Punkten. Er sagt, das ist Σ(x−x̄)(y−ȳ) durch Σ(x−x̄)²."],["hiker","Am Brunnen im Süden war gestern Licht. Und Leute in schwarzen Uniformen mit einem roten O …"]]});
town("polynomhain",{name:"Polynomhain",ch:3,park:"grove",west:"route3",east:"route4",roof:"#f08a3c",arenaRoof:"#b8541b",
 tips:["Lineare Regression mit x² und x³ als Merkmalen ist immer noch linear – linear in den Gewichten!","Im Haus rechts unten findet das Code-Turnier statt. Wer Code lesen kann, gewinnt Preise.","Je höher der Grad, desto kleiner der Trainingsfehler. Aber der Testfehler …"],
 houses:[["coder","Willkommen beim Code-Turnier!","turnier"],["elder","Basisfunktionen sind wie Brillen: Mit der richtigen Brille sieht eine Kurve aus wie eine Gerade."]]});
town("valdorf",{name:"Valdorf",ch:4,park:"fence",mirror:false,shuffle:false,west:"route4",east:"route5",roof:"#b8457c",arenaRoof:"#b8457c",code:1,
 tips:["Testdaten nur EINMAL ganz am Ende benutzen! Sonst schummelt man unbemerkt.","Im Norden steht der Validierungsturm. Er ist sehr alt. Manche sagen, drei Fehlertiere schlafen dort.","k-fache Kreuzvalidierung: Jeder Teil ist genau einmal Validierung."],
 houses:[["scientist","Underfitting: Trainings- und Validierungsfehler sind beide hoch. Overfitting: Training klein, Validierung groß."],["kid","Ich habe meinen Hund auf 10 Fotos trainiert. Jetzt erkennt er nur noch diese 10 Fotos."]]});
town("lambdaburg",{name:"Lambdaburg",ch:5,park:"rocks",west:"route5",east:"route6",roof:"#2fae94",arenaRoof:"#1a6e5e",
 tips:["λ = 0 heißt: keine Regularisierung. Sehr großes λ: alle Gewichte fast 0.","Ridge addiert λ auf die Diagonale von XᵀX. Darum ist die Matrix dann immer invertierbar.","Bias ist der systematische Fehler, Varianz die Empfindlichkeit gegenüber den Trainingsdaten."],
 houses:[["elder","Früher sind hier drei Fehlertiere durchgezogen: Bias, Varianz und Rauschen. Das Rauschen kann man nie loswerden.",["supertrank",2]],["lass","λ wählt man nicht nach Gefühl, sondern per Kreuzvalidierung!"]]});
town("ausreisserhafen",{name:"Ausreißerhafen",ch:6,park:"beach",ground:"z",mirror:false,shuffle:false,west:"route6",east:"route7",roof:"#b0683e",arenaRoof:"#6e3b1f",code:1,
 tips:["Ein einziger Ausreißer zieht die KQ-Gerade weit weg. Der Betrag (ℓ1) wächst nur linear und ist robuster.","Der Huber-Loss ist nahe 0 quadratisch und weit weg linear. Das Beste aus beiden Welten.","Im Osten steht der Leuchtturm. Hubert, der Arenaleiter, ist oft dort oben."],
 houses:[["hiker","Der Median bleibt stehen, auch wenn ein Wert riesig wird. Der Mittelwert läuft weg."],["mom","Mein Mann sagt, quadratischer Verlust ist wie Klatsch: Große Fehler werden riesig aufgebauscht."]]});
town("gradientenau",{name:"Gradientenau",ch:7,park:"stone",mirror:false,shuffle:false,west:"route7",east:"route8",roof:"#e04a3f",arenaRoof:"#8f231c",
 tips:["Gradientenabstieg: w ← w − η·∇L(w). η heißt Schrittweite oder Lernrate.","Zu große Schritte springen über das Minimum. Zu kleine Schritte dauern ewig.","Bei einer konvexen Funktion ist jedes lokale Minimum auch global."],
 houses:[["scientist","Feature Scaling hilft auch dem Gradientenabstieg: Runde Täler sind leichter als lange, schmale Schluchten.",["hyperball",1]],["kid","Das Kraftwerk im Norden summt komisch. Und da laufen Leute mit roten O's rein!"]]});
town("nachbarschaftsdorf",{name:"Nachbarschaftsdorf",ch:8,park:"fence",west:"route8",east:"route9",roof:"#33c1d1",arenaRoof:"#16808c",code:1,
 tips:["KNN merkt sich einfach alle Trainingsdaten. Gelernt wird erst bei der Vorhersage.","k = 1: sehr zackige Grenze. Großes k: glatte Grenze.","Ohne Skalierung entscheidet bei KNN das Merkmal mit den größten Zahlen."],
 houses:[["mom","Wenn ich nicht weiß, was ich kochen soll, frage ich die fünf nächsten Nachbarn und koche, was die Mehrheit kocht."],["elder","Bei KNN-Regression nimmt man den Mittelwert der Nachbarn statt der Mehrheit."]]});
town("bayesburg",{name:"Bayesburg",ch:9,park:"pond",moor:1,mirror:false,shuffle:false,west:"route9",east:"route10",roof:"#5b6ee0",arenaRoof:"#2f3c99",
 tips:["Naive Bayes nimmt an, dass alle Wörter unabhängig sind, gegeben die Klasse. Naiv, aber wirksam!","Ein nie gesehenes Wort hätte Wahrscheinlichkeit 0. Laplace-Smoothing addiert 1 zu jeder Zählung.","Statt viele kleine Wahrscheinlichkeiten zu multiplizieren, addiert man ihre Logarithmen."],
 houses:[["lass","Seit Team Overfit hier ist, bekomme ich 100 Spam-Mails am Tag. Lotto, Gewinn, gratis …"],["scientist","P(Spam | Wörter) ∝ P(Spam) · Π P(Wort | Spam). Die Konstante P(Wörter) braucht man zum Vergleichen gar nicht."]]});
town("metrikmarkt",{name:"Metrik-Markt",ch:10,park:"stone",mirror:false,west:"route10",east:"route11",roof:"#e8b04a",arenaRoof:"#8a5a12",code:1,
 low:[["arena",3,12,7,5,6],["werkstatt",15,13,4,4,16],["turm",20,12,5,5,22]],
 tips:["Accuracy täuscht bei unbalancierten Klassen. Sagt ein Modell immer „kein Spam“, hat es bei 99 % Nicht-Spam 99 % Accuracy.","Precision: Von allen Alarmen, wie viele waren echt? Recall: Von allen echten Fällen, wie viele wurden gefunden?","Der Prüfungsturm rechts unten stellt dir genau die Fragen, die gerade fällig sind. Perfekt zum Wiederholen!"],
 houses:[["scientist","F1 ist das harmonische Mittel aus Precision und Recall."]]});
town("waldheim",{name:"Waldheim",ch:11,park:"grove",mirror:false,shuffle:false,west:"route11",east:"route12",roof:"#5fa83c",arenaRoof:"#2f5e1c",code:1,
 tips:["Ein Entscheidungsbaum wählt jeden Split so, dass die Gini-Unreinheit der Kinder möglichst klein ist.","Bagging: viele Bäume auf Bootstrap-Stichproben trainieren und abstimmen lassen.","Random Forest: Zusätzlich darf jeder Split nur zufällig gewählte Merkmale anschauen."],
 houses:[["elder","Ein einzelner tiefer Baum overfittet. Hundert verschiedene tiefe Bäume zusammen nicht."],["kid","Hinter der Stadt beginnt die Siegesstraße. Danach kommt die Klausur-Liga!"]]});
// Klausurplateau
(()=>{const W=20,H=16,G=_grid(W,H,".");_rect(G,0,0,W-1,0,"T");_rect(G,0,H-1,W-1,H-1,"T");_rect(G,W-1,0,W-1,H-1,"T");_rect(G,0,0,0,H-1,"T");_rect(G,0,9,0,10,"=");
 _rect(G,0,9,12,10,"=");_rect(G,10,3,10,8,"=");
 const B=[{x:7,y:1,w:7,h:5,kind:"liga",dx:10,roof:"#3b3f4a",sym:"★",emb:"#f2c230"},{x:2,y:3,w:5,h:5,kind:"center",dx:4,roof:"#d0504a"}];
 B.forEach(b=>{_rect(G,b.x,b.y,b.x+b.w-1,b.y+b.h-1,"B");_put(G,b.dx,b.y+b.h-1,"D");for(let y=b.y+b.h;y<9;y++)_put(G,b.dx,y,"=");});
 _rect(G,13,11,18,14,"f");
 const m=_map("plateau",{G,name:"Klausurplateau",ch:11,music:"rpg",buildings:B});m.edges.w={to:"route12"};
 B[0].to="plateau-liga";B[1].to="plateau-center";
 const c=_room("plateau-center","center",{name:"Klausurplateau · Lernzentrum",ch:11});c.exitTo={map:"plateau",x:4,y:8};_furnish(c,"center",{ch:11,tips:["Letzte Chance zum Heilen und Wiederholen vor der Liga!"]},0);
 const l=_room("plateau-liga","liga",{name:"Klausur-Liga",ch:11});l.exitTo={map:"plateau",x:10,y:6};
 l.npcs.push({id:"liga",x:6,y:2,look:{hair:"#1d1a26",top:"#3b3f4a",bottom:"#1d1a26",hat:"#f2c230"},dir:"d",act:"liga",name:"Liga-Wache"});})();

// ---------- Spezialorte ----------
// Residuenbrunnen (Quadratstadt)
(()=>{const G=_grid(16,12,"X");_rect(G,1,2,14,10,":");_rect(G,5,4,10,6,"~");_rect(G,7,10,8,11,":");
 const m=_map("brunnen",{G,name:"Residuenbrunnen",env:"cave",bg:"cave",ch:2,music:"zelda"});m.exitTo={map:"quadratstadt",x:23,y:15};m.exitAt=[[7,11],[8,11]];
 m.npcs.push({id:"g1",x:3,y:8,dir:"r",sight:4,tr:_tr("brunnen1","Rüpel","Rüpel","grunt","rauschi:9,residuu:9",{ch:2,pre:"Hier unten zählen wir die Residuen! Und zwar nur auf den Trainingsdaten. Hehe.",post:"Mist! Die Arenaleitung ist uns auf den Fersen!"})});
 m.npcs.push({id:"g2",x:12,y:7,dir:"l",sight:4,tr:_tr("brunnen2","Rüpel","Rüpelin","grunt","punktwolk:10,rauschi:10",{ch:2,pre:"Wir brauchen alle Datenpunkte! Mit genug Gewichten passt die Kurve durch jeden!",post:"Durch jeden … und daneben überall falsch. Hmpf."})});
 m.npcs.push({id:"g3",x:7,y:3,dir:"d",sight:3,tr:_tr("brunnen3","Rüpel-Chef","Proton","grunt","rauschi:11,residuu:11,punktwolk:12",{ch:2,pre:"Ich bin Proton von Team Overfit! Unser Boss Dr. Memorix will ein Modell, das ALLES auswendig kann!",post:"Na schön, wir ziehen ab. Aber Team Overfit kommt wieder!",win:[["flag","brunnen"],["say","Proton flieht aus dem Brunnen. Kai Quadrat kommt herein: „Danke! Die Residuu sind gerettet. Komm in meine Arena, wenn du so weit bist!“"],["hide","g1"],["hide","g2"],["hide","g3"]]})});
 m.npcs.push({id:"kai",x:9,y:10,look:HG.GYM[2].look,dir:"u",name:"Kai Quadrat",unless:"brunnen",say:"Team Overfit stiehlt die Residuu! Ich halte hier die Stellung. Kannst du sie vertreiben?"});})();
// Validierungsturm (Valdorf)
(()=>{const G=_grid(14,14,"w");_rect(G,0,0,13,1,"x");_rect(G,0,0,0,13,"K");_rect(G,13,0,13,13,"K");_rect(G,4,5,9,8,"k");_put(G,6,13,"m");_put(G,12,2,"S");
 const m=_map("turm1",{G,name:"Validierungsturm",env:"in",bg:"indoor",ch:4,music:"zelda"});m.exitTo={map:"valdorf",x:12,y:4};
 m.npcs.push({id:"rico",x:6,y:9,look:"rival",dir:"d",name:"Rico",unless:"rico2",act:"rival",rival:2});
 m.npcs.push({id:"m1",x:3,y:3,look:"scientist",dir:"r",sight:4,tr:_tr("turm1a","Mönchin","Theda","scientist","validiss:15,overfittel:15",{ch:4,pre:"Dieser Turm teilt alles in Training und Validierung. So hat man es hier schon immer gemacht."})});
 m.warps["12,2"]={to:"turm2",x:11,y:2,dir:"l"};
 const G2=_grid(14,12,"w");_rect(G2,0,0,13,1,"x");_rect(G2,0,0,0,11,"K");_rect(G2,13,0,13,11,"K");_put(G2,12,2,"S");_rect(G2,4,4,9,7,"k");
 const t2=_map("turm2",{G:G2,name:"Validierungsturm · Spitze",env:"in",bg:"indoor",ch:4,music:"zelda"});t2.warps["12,2"]={to:"turm1",x:11,y:2,dir:"l"};
 t2.npcs.push({id:"val",x:6,y:3,look:HG.GYM[4].look,dir:"d",name:"Val Idator",act:"script",unless:"turm",steps:[["say",["Val Idator: „Du bist gekommen! Spürst du das? Hier oben haben drei Fehlertiere geschlafen.“","„Bias, Varianz und Rauschen. Jeder Vorhersagefehler besteht aus diesen dreien.“"]],["legends"],["say",["Drei Schatten springen auf und verschwinden in alle Richtungen!","Val Idator: „Sie sind erwacht und ziehen jetzt durch die Routen. Wer sie fangen will, braucht viel Wissen – und Geduld.“","„Komm in meine Arena. Ich warte dort auf dich.“"]],["flag","turm"],["flag","roam"],["hide","val"]]});})();
// Leuchtturm (Ausreißerhafen)
(()=>{const G=_grid(12,12,"w");_rect(G,0,0,11,1,"x");_rect(G,0,0,0,11,"x");_rect(G,11,0,11,11,"x");_put(G,5,11,"m");_put(G,9,2,"S");_rect(G,3,5,8,5,"t");
 const m=_map("leucht1",{G,name:"Leuchtturm",env:"in",bg:"indoor",ch:6,music:"zelda"});m.exitTo={map:"ausreisserhafen",x:24,y:11};m.warps["9,2"]={to:"leucht2",x:8,y:2,dir:"l"};
 m.npcs.push({id:"s1",x:2,y:3,dir:"r",sight:5,tr:_tr("leucht1a","Seemann","Knut","hiker","ausreissox:23,medianix:23",{ch:6,pre:"Ahoi! Hier oben weht ein robuster Wind."})});
 m.npcs.push({id:"s2",x:9,y:8,dir:"l",sight:5,tr:_tr("leucht1b","Seefrau","Wiebke","lass","medianix:24",{ch:6})});
 const G2=_grid(12,10,"w");_rect(G2,0,0,11,1,"x");_rect(G2,0,0,0,9,"x");_rect(G2,11,0,11,9,"x");_put(G2,9,2,"S");_rect(G2,4,4,7,6,"k");
 const t=_map("leucht2",{G:G2,name:"Leuchtturm · Laterne",env:"in",bg:"indoor",ch:6,music:"zelda"});t.warps["9,2"]={to:"leucht1",x:8,y:2,dir:"l"};
 t.npcs.push({id:"hub",x:5,y:3,look:HG.GYM[6].look,dir:"d",name:"Hubert Robust",act:"script",unless:"leuchtturm",steps:[["say",["Hubert Robust: „Ah, Besuch! Die Laterne flackert, weil ein einziger Ausreißer im Messsignal alles durcheinanderbringt.“","„Mit quadratischem Verlust zieht er das Licht hin und her. Ich stelle auf Huber-Loss um …“","„So! Jetzt bleibt es ruhig. Robust eben. Danke, dass du hochgekommen bist. Wir sehen uns in der Arena!“"]],["flag","leuchtturm"],["hide","hub"]]});})();
// Gradienten-Kraftwerk (Gradientenau)
(()=>{const G=_grid(16,14,"w");_rect(G,0,0,15,1,"x");_rect(G,0,0,0,13,"P");_rect(G,15,0,15,13,"P");_put(G,7,13,"m");_put(G,14,2,"S");_rect(G,3,4,12,4,"c");_rect(G,3,9,12,9,"c");_put(G,7,4,"w");_put(G,8,9,"w");
 const m=_map("kraft1",{G,name:"Gradienten-Kraftwerk",env:"in",bg:"indoor",ch:7,music:"zelda"});m.exitTo={map:"gradientenau",x:12,y:4};m.warps["14,2"]={to:"kraft2",x:13,y:2,dir:"l"};
 m.npcs.push({id:"g1",x:2,y:11,dir:"r",sight:6,unless:"kraftwerk",tr:_tr("kraft1a","Rüpel","Rüpel","grunt","schrittling:27,overfittel:27",{ch:7,pre:"Wir drehen die Lernrate auf Maximum! Dann sind wir schneller fertig als alle anderen!",post:"Divergiert … warum divergiert alles?"})});
 m.npcs.push({id:"g2",x:13,y:7,dir:"l",sight:6,unless:"kraftwerk",tr:_tr("kraft1b","Rüpel","Rüpelin","grunt","gradientor:28",{ch:7,pre:"Konvexität? Brauchen wir nicht! Wir bleiben einfach im erstbesten lokalen Minimum stehen."})});
 m.npcs.push({id:"g3",x:4,y:6,dir:"d",sight:3,unless:"kraftwerk",tr:_tr("kraft1c","Rüpel","Rüpel","grunt","overfittel:28,rauschi:28",{ch:7})});
 const G2=_grid(14,12,"w");_rect(G2,0,0,13,1,"x");_rect(G2,0,0,0,11,"P");_rect(G2,13,0,13,11,"P");_put(G2,13,2,"S");_rect(G2,3,5,10,5,"c");_put(G2,6,5,"w");
 const t=_map("kraft2",{G:G2,name:"Gradienten-Kraftwerk · Leitstand",env:"in",bg:"indoor",ch:7,music:"zelda"});t.warps["13,2"]={to:"kraft1",x:13,y:2,dir:"l"};
 t.npcs.push({id:"adm",x:6,y:7,dir:"d",sight:4,unless:"kraftwerk",look:{hair:"#ef7fb1",hairStyle:1,top:"#2a2a30",bottom:"#2a2a30",logo:"#e04a3f"},tr:_tr("kraft2a","Vorstand","Vera Rianz","grunt","overfittel:29,polynomax:30",{ch:7,pre:"Ich bin Vera Rianz, Vorstand von Team Overfit. Meine Modelle reagieren auf jede Kleinigkeit in den Trainingsdaten. Ist das nicht wunderbar sensibel?",post:"Hohe Varianz … vielleicht doch ein Problem."})});
 t.npcs.push({id:"boss",x:6,y:3,dir:"d",look:"boss",name:"Dr. Memorix",unless:"kraftwerk",tr:_tr("memorix1","Boss","Dr. Memorix","boss","overfittan:30,polynomax:31,rauschi:30",{ch:7,pre:"Ah, der Störenfried. Ich bin Dr. Memorix. Mein Ziel: ein Modell mit Trainingsfehler null für ALLES. Dieses Kraftwerk liefert mir die Rechenleistung!",post:"Hmpf. Ein Trainingsfehler von null nützt wohl nichts, wenn man nicht generalisiert … Wir sehen uns wieder!",win:[["flag","kraftwerk"],["say","Dr. Memorix und Team Overfit ziehen ab. Grady Abstieg stürmt herein: „Das Kraftwerk läuft wieder! Ich danke dir. Die Arena ist offen!“"],["hide","boss"],["hide","adm"]]})});})();
// Spam-Zentrale (Bayesburg)
(()=>{const G=_grid(16,14,"w");_rect(G,0,0,15,1,"x");_rect(G,0,0,0,13,"K");_rect(G,15,0,15,13,"K");_put(G,7,13,"m");_put(G,14,2,"S");_rect(G,2,5,6,5,"P");_rect(G,9,9,13,9,"P");
 const m=_map("spam1",{G,name:"Spam-Zentrale",env:"in",bg:"indoor",ch:9,music:"zelda"});m.exitTo={map:"bayesburg",x:24,y:11};m.warps["14,2"]={to:"spam2",x:13,y:2,dir:"l"};
 m.npcs.push({id:"rico",x:7,y:10,look:"rival",dir:"u",name:"Rico",unless:"spam",say:"Rico: „Du auch hier? Pah. Ich räume unten auf, du nimmst oben. Und glaub nicht, dass ich dir helfe!“"});
 m.npcs.push({id:"g1",x:2,y:8,dir:"r",sight:6,unless:"spam",tr:_tr("spam1a","Rüpel","Rüpel","grunt","spamsel:33,spamsel:34",{ch:9,pre:"Unsere Mails bestehen nur aus Wörtern, die nie in normalen Mails vorkommen. Ohne Smoothing ist P = 0!"})});
 m.npcs.push({id:"g2",x:13,y:4,dir:"l",sight:6,unless:"spam",tr:_tr("spam1b","Rüpel","Rüpelin","grunt","bayesel:34,rauschi:34",{ch:9})});
 const G2=_grid(14,12,"w");_rect(G2,0,0,13,1,"x");_rect(G2,0,0,0,11,"K");_rect(G2,13,0,13,11,"K");_put(G2,13,2,"S");_rect(G2,4,6,9,6,"P");
 const t=_map("spam2",{G:G2,name:"Spam-Zentrale · Chefbüro",env:"in",bg:"indoor",ch:9,music:"zelda"});t.warps["13,2"]={to:"spam1",x:13,y:2,dir:"l"};
 t.npcs.push({id:"adm",x:3,y:8,dir:"r",sight:5,unless:"spam",look:{hair:"#5b6ee0",hairStyle:2,top:"#2a2a30",bottom:"#2a2a30",logo:"#e04a3f"},tr:_tr("spam2a","Vorstand","Bas Bias","grunt","spamsel:35,overfittan:36",{ch:9,pre:"Ich bin Bas Bias. Meine Annahmen sind so stark, dass mich keine Daten mehr umstimmen!",post:"Zu viel Bias … underfittet. Na toll."})});
 t.npcs.push({id:"boss",x:6,y:3,dir:"d",look:"boss",name:"Dr. Memorix",unless:"spam",tr:_tr("memorix2","Boss","Dr. Memorix","boss","overfittan:37,bayesel:36,polynomax:37",{ch:9,pre:"Schon wieder du! Mit dieser Spam-Zentrale lernen meine Modelle jede E-Mail der Region auswendig!",post:"Unglaublich … Dann bleibt nur noch der Zufallswald. Dort lasse ich Overfitus alles auswendig lernen!",win:[["flag","spam"],["say","Dr. Memorix flieht. Bea Yes, die Arenaleiterin, kommt herein: „Die Spam-Flut ist vorbei! Danke! Meine Arena ist wieder offen.“"],["hide","boss"],["hide","adm"]]})});})();
// Lichtung im Zufallswald (von Waldheim aus)
(()=>{const G=_grid(16,14,".");_rect(G,0,0,15,1,"T");_rect(G,0,0,0,13,"T");_rect(G,15,0,15,13,"T");_rect(G,0,12,15,13,"T");_rect(G,7,12,8,13,"=");_rect(G,7,4,8,11,"=");
 for(let i=0;i<16;i++){const x=1+(i*5)%14,y=2+(i*3)%9;if(G[y][x]===".")G[y][x]=i%4?"T":"f";}_rect(G,6,3,9,5,".");
 const m=_map("lichtung",{G,name:"Zufallswald · Lichtung",ch:11,music:"zelda"});m.exitTo={map:"waldheim",x:12,y:3};m.exitAt=[[7,13],[8,13]];
 m.npcs.push({id:"boss",x:7,y:4,dir:"d",look:"boss",name:"Dr. Memorix",unless:"wald",tr:_tr("memorix3","Boss","Dr. Memorix","boss","overfittan:42,polynomax:42,bayesonne:43,overfitus:45",{ch:11,pre:"Zu spät! Overfitus hat den halben Wald auswendig gelernt. Jeder Baum, jedes Blatt – Trainingsfehler null!",post:"Nein … Overfitus kennt jedes Blatt, aber keinen neuen Baum. Auswendiglernen ist kein Verstehen. Ich … gebe auf.",win:[["flag","wald"],["say",["Dr. Memorix: „Team Overfit löst sich auf. Vielleicht sollte ich mich mit Kreuzvalidierung beschäftigen …“","Er verschwindet zwischen den Bäumen. Zurück bleibt Overfitus – verwirrt und frei."]],["hide","boss"],["show","overfitus"]]})});
 m.npcs.push({id:"overfitus",x:7,y:3,mon:"overfitus",dir:"d",act:"legend",lv:45,if:"wald",unless:"caught:overfitus"});})();
// Prüfungsturm (Metrik-Markt)
(()=>{const r=_room("metrikmarkt-turm","turm",{name:"Prüfungsturm",ch:10});r.exitTo={map:"metrikmarkt",x:22,y:17};
 r.npcs.push({id:"pt",x:5,y:2,look:{hair:"#3a3a48",top:"#e8b04a",bottom:"#3a3a48",hat:"#3a3a48"},dir:"d",act:"pruefturm",name:"Turmwächterin"});
 r.npcs.push({id:"pt2",x:9,y:5,look:"scientist",dir:"l",say:"Im Prüfungsturm kämpfst du Runde um Runde. Gefragt wird, was bei dir gerade fällig ist oder noch wackelt. Spaced Repetition, nur spannender!"});})();
// Spezialgebäude in den Städten (ersetzen das Haus oben rechts)
function addExtra(tid,b){const m=HG.MAPS[tid],G=m.rows.map(r=>r.split(""));const old=m.buildings.find(o=>o.kind==="house"&&o.x===21);
 if(old){_rect(G,old.x,old.y,old.x+old.w-1,old.y+old.h-1,".");m.buildings.splice(m.buildings.indexOf(old),1);}
 _rect(G,b.x,b.y,b.x+b.w-1,b.y+b.h-1,"B");_put(G,b.dx,b.y+b.h-1,"D");for(let y=b.y+b.h;y<9;y++)_put(G,b.dx,y,"=");m.buildings.push(b);m.rows=G.map(r=>r.join(""));}
addExtra("valdorf",{x:21,y:1,w:4,h:7,kind:"tower",dx:22,roof:"#6b4ab0",to:"turm1",label:"Validierungsturm"});
addExtra("gradientenau",{x:20,y:3,w:5,h:5,kind:"kraftwerk",dx:22,roof:"#5a606c",to:"kraft1",label:"Gradienten-Kraftwerk"});
addExtra("ausreisserhafen",{x:21,y:2,w:4,h:6,kind:"lighthouse",dx:22,roof:"#d23b33",to:"leucht1",label:"Leuchtturm"});
addExtra("bayesburg",{x:21,y:4,w:4,h:4,kind:"house",dx:22,roof:"#2a2236",to:"spam1",label:"Spam-Zentrale"});
// Brunnen in Quadratstadt
(()=>{const m=HG.MAPS.quadratstadt,G=m.rows.map(r=>r.split(""));const wx=m.buildings.some(b=>b.x>20&&b.y>10)?2:27;_put(G,wx,12,"Y");_put(G,wx,11,"s");_put(G,wx,13,".");m.rows=G.map(r=>r.join(""));m.warps[wx+",12"]={to:"brunnen",x:7,y:10,dir:"u"};m.signs[wx+",11"]="Der Residuenbrunnen.";})();
// Waldheim: Weg zur Lichtung im Norden
(()=>{const m=HG.MAPS.waldheim,G=m.rows.map(r=>r.split(""));_rect(G,13,0,13,8,"=");m.rows=G.map(r=>r.join(""));m.edges.n={to:"lichtung"};
 HG.MAPS.lichtung.edges.s={to:"waldheim"};delete HG.MAPS.lichtung.exitTo;})();

// ---------- Rivale ----------
HG.RIVAL={1:{lv:6,map:"route1"},2:{lv:17},3:{lv:33},4:{lv:48}};
HG.rivalTeam=(n,starter)=>{const opp={steigling:"funkelgrad",funkelgrad:"knospling",knospling:"steigling"}[starter]||"funkelgrad";
 const evo={steigling:["steigling","regressor","normalgon"],funkelgrad:["funkelgrad","gradiator","konvergon"],knospling:["knospling","splittel","forestor"]}[opp];
 const L=HG.RIVAL[n].lv;return n===1?[[evo[0],L]]:n===2?[["bitti",L-2],["polynomop",L-1],[evo[1],L]]:n===3?[["bytex",L-2],["lambdrache",L-1],["overfittan",L-1],[evo[1],L+1]]:[["bytex",L-2],["lambdragon",L-1],["overfittan",L-1],["momentix",L-1],[evo[2],L+1]];};
// Rico wartet am Ende von Route 1 und in Nachbarschaftsdorf und auf der Siegesstraße
HG.MAPS.route1.npcs.push({id:"rico",x:36,y:9,look:"rival",dir:"l",name:"Rico",unless:"rico1",act:"rival",rival:1});
HG.MAPS.route1.trig.push({x:33,y:9,w:2,h:2,unless:"rico1",steps:[["rival",1]]});
HG.MAPS.nachbarschaftsdorf.npcs.push({id:"rico",x:4,y:9,look:"rival",dir:"l",name:"Rico",unless:"rico3",act:"rival",rival:3});
HG.MAPS.nachbarschaftsdorf.trig.push({x:2,y:9,w:2,h:2,unless:"rico3",steps:[["rival",3]]});
HG.MAPS.route12.npcs.push({id:"rico",x:37,y:9,look:"rival",dir:"l",name:"Rico",unless:"rico4",act:"rival",rival:4});
HG.MAPS.route12.trig.push({x:34,y:9,w:2,h:2,unless:"rico4",steps:[["rival",4]]});
// Wachen an den Stadtausgängen: nur mit Orden weiter
["induktia","quadratstadt","polynomhain","valdorf","lambdaburg","ausreisserhafen","gradientenau","nachbarschaftsdorf","bayesburg","metrikmarkt","waldheim"].forEach((id,i)=>{const ch=i+1;
 HG.MAPS[id].npcs.push({id:"wache",x:28,y:9,look:{hair:"#3a2a22",top:"#2b2f4a",bottom:"#2b2f4a",hat:"#2b2f4a",hatMark:"#f2c230"},dir:"l",unless:"badge"+ch,name:"Wache",
  say:`Wache: „Weiter geht es erst mit dem Orden dieser Stadt. Die Arena von ${CH[ch].leader} prüft <b>${CH[ch].t}</b>.“`});
 HG.MAPS[id].gates.push({t:[[28,10]],flag:"badge"+ch,msg:`Wache: „Weiter geht es erst mit dem Orden dieser Stadt. Die Arena von ${CH[ch].leader} prüft <b>${CH[ch].t}</b>.“`});});
HG.START={map:"datenbach-home",x:5,y:5,dir:"d"};
HG.TOWNS=["datenbach","induktia","quadratstadt","polynomhain","valdorf","lambdaburg","ausreisserhafen","gradientenau","nachbarschaftsdorf","bayesburg","metrikmarkt","waldheim","plateau"];

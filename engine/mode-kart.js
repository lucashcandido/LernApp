// ===== Spielmodus „Kart-Rennen“ (Prinzip der Fun-Racer-Klassiker): Cups pro Kapitel, Trainings- und Pokalrennen =====
window.MODE=(()=>{
const cv=$("cv"),cx=cv.getContext("2d");cx.imageSmoothingEnabled=false;
const R=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(x,y,w,h);};
// Menüpunkte: Garage (Stadt) + ein Cup pro Kapitel + Finale
const items=[];
items.push({k:"garage",t:"Garage",sub:CO.town});
for(let c=1;c<=NCH;c++)items.push({k:"cup",ch:c,t:CH[c].zone,sub:CH[c].t});
items.push({k:"final",t:"Finale",sub:"Klausur-Simulation"});
let sel=0,act=0,scroll=0;
const unlocked=i=>{const it=items[i];if(it.k==="garage")return true;if(it.k==="final")return S.badges.length>=NCH||true;return it.ch===1||S.badges.includes(it.ch-1);};
const actsOf=it=>it.k==="garage"?[["Professor",atProf],["Zeitrennen (Blitzrunde)",blitz],["Wiederholung",review],["Werkstatt (heilen)",atHeal],["Zuhause",atHome]]
 :it.k==="final"?[["Zur Startlinie",()=>atTutor(ARENA)],["Finale starten",atFinal]]
 :[["Boxengasse (Lektion)",()=>atTutor(it.ch)],["Trainingsrennen",()=>practice(it.ch)],["Pokalrennen",()=>atGym(it.ch)],["Lernbuch",()=>openDex(it.ch)]];
let keyLock=0;
function kartSprite(c,X,Y,col,s=1,lean=0){const r=(x,y,w,h,cc)=>{c.fillStyle=cc;c.fillRect(X+x*s,Y+y*s,w*s,h*s);};
 r(1,10,14,4,"#222");r(0,11,3,4,"#111");r(13,11,3,4,"#111");r(2,6,12,6,col);r(4,7,8,3,"rgba(255,255,255,.35)");
 r(5,1+lean,6,5,"#f5c99b");r(4,0+lean,8,3,col);r(6,3+lean,1,1,"#222");r(9,3+lean,1,1,"#222");r(6,12,4,1,"#f2c230");}
function track(tm,off){// Pseudo-3D-Straße
 const hz=58;const g=cx.createLinearGradient(0,0,0,hz);g.addColorStop(0,"#ff9a5c");g.addColorStop(1,"#ffd6a0");cx.fillStyle=g;cx.fillRect(0,0,240,hz);
 for(let i=0;i<4;i++){cx.fillStyle="#7a8fb0";cx.beginPath();cx.moveTo(i*80-20,hz);cx.lineTo(i*80+20,hz-22-i%2*10);cx.lineTo(i*80+60,hz);cx.fill();}
 for(let y=hz;y<176;y++){const p=(y-hz)/(176-hz),w=20+p*230,band=Math.floor((1/(p+.05))*6+off)%2;
  R(0,y,240,1,band?"#4fae4a":"#3f9a3c");R(120-w/2-6*p,y,w+12*p,1,band?"#e8e8e8":"#d23b33");R(120-w/2,y,w,1,band?"#6b6b74":"#62626b");if(band&&p>.1)R(119,y,2,1,"#f2f2f2");}
}
function drawMenu(tm){
 track(tm,tm/300);
 R(0,0,240,14,"rgba(0,0,0,.55)");cx.fillStyle="#fff";cx.font='7px "Press Start 2P",monospace';cx.textAlign="center";cx.textBaseline="middle";cx.fillText("CUP WÄHLEN",120,7.5);
 const it=items[sel],ok=unlocked(sel);
 // Karte des gewählten Cups
 R(36,22,168,58,"rgba(10,12,30,.8)");R(36,22,168,2,it.k==="cup"?CH[it.ch].mon.col:"#f2c230");
 cx.fillStyle="#fff";cx.font='8px "Press Start 2P",monospace';cx.fillText(it.k==="cup"?`CUP ${it.ch}`:it.t.toUpperCase(),120,33);
 cx.font='6px "Press Start 2P",monospace';cx.fillStyle="#cfe0ff";cx.fillText(it.k==="cup"?it.t:it.sub,120,45);
 if(it.k==="cup"){const [m,k]=mastery(it.ch);cx.fillStyle=S.badges.includes(it.ch)?"#f2c230":"#9fb";cx.fillText(S.badges.includes(it.ch)?"POKAL ✓":`${m}/${k} SITZEN · ${lesOf(it.ch).filter(l=>isL(l.id)).length}/${lesOf(it.ch).length} LEKT.`,120,57);}
 if(it.k==="final"){cx.fillStyle="#f2c230";cx.fillText(`${S.badges.length}/${NCH} POKALE`,120,57);}
 if(!ok){cx.fillStyle="#ff8a8a";cx.fillText("GESPERRT – VORHERIGEN POKAL HOLEN",120,70);}
 cx.fillStyle="#fff";cx.fillText(`◀ ${sel+1}/${items.length} ▶`,120,74);
 // Aktionen
 if(ok){const a=actsOf(it);a.forEach(([lab],i)=>{const Y=92+i*18;R(40,Y,160,15,i===act?"#f2c230":"rgba(10,12,30,.75)");cx.fillStyle=i===act?"#1b1c1f":"#fff";cx.fillText(lab.toUpperCase(),120,Y+8);});}
 kartSprite(cx,112,156,heroCol("#2f8f5b"),1,Math.round(Math.sin(tm/150)));
}
// Rennen im Kampfbildschirm
let race=null;
function raceDraw(tm){const c=$("rc");if(!c)return;const g=c.getContext("2d");g.imageSmoothingEnabled=false;
 const Wd=c.width,Hh=c.height,hz=Hh*.35;const sky=g.createLinearGradient(0,0,0,hz);sky.addColorStop(0,"#5aa8f0");sky.addColorStop(1,"#cfe8ff");g.fillStyle=sky;g.fillRect(0,0,Wd,hz);
 race.off+=race.speed;for(let y=Math.floor(hz);y<Hh;y++){const p=(y-hz)/(Hh-hz),w=Wd*.12+p*Wd*1.1,band=Math.floor((1/(p+.05))*5+race.off)%2;
  g.fillStyle=band?"#58b552":"#47a043";g.fillRect(0,y,Wd,1);g.fillStyle=band?"#eee":"#d23b33";g.fillRect(Wd/2-w/2-8*p,y,w+16*p,1);g.fillStyle=band?"#6b6b74":"#5f5f68";g.fillRect(Wd/2-w/2,y,w,1);}
 // Item-Boxen auf der Strecke
 const bp=((race.off*.08)%1);for(let k=-1;k<=1;k++){const p=bp,y=hz+(Hh-hz)*p*p,sz=4+p*26,x=Wd/2+k*Wd*.28*p-sz/2;if(p>.05){g.fillStyle=`hsl(${(tm/5+k*90)%360},85%,60%)`;g.fillRect(x,y-sz,sz,sz);g.fillStyle="#fff";g.font=`bold ${Math.round(sz*.7)}px Nunito,sans-serif`;g.textAlign="center";g.fillText("?",x+sz/2,y-sz*.2);g.textAlign="left";}}
 // Fahrer nach Fortschritt
 const all=[{p:race.me,col:heroCol("#2f8f5b"),me:true}].concat(race.rivals.map((r,i)=>({p:r,col:["#d23b33","#3d8fd6","#e8b04a"][i]})));
 const lead=Math.max(...all.map(a=>a.p));
 all.sort((a,b)=>a.p-b.p).forEach((a,i)=>{const d=lead-a.p,dy=a.me?0:(race.me-a.p);const y=Hh*.88-Math.max(-.3,Math.min(.55,dy*1.6))*Hh*.6,s=Math.max(1.4,4*(1-(Hh*.88-y)/(Hh*.7)));
  const x=Wd/2+(a.me?0:(i%2?-1:1)*Wd*.14*(s/4))-8*s+(a.me?race.wob:0);if(y<hz-4)return;kartSprite(g,x,y-14*s,a.col,s,a.me&&race.spin>0?1:0);});
 if(race.spin>0)race.spin--;if(race.boost>0){race.boost--;race.speed=.55;}else race.speed=.22;race.wob=race.spin>0?Math.sin(race.spin)*10:0;
 const pos=1+race.rivals.filter(r=>r>race.me).length;g.fillStyle="rgba(0,0,0,.5)";g.fillRect(8,8,90,30);g.fillStyle="#fff";g.font='bold 22px Nunito,sans-serif';g.fillText(`Platz ${pos}/4`,16,31);
 const lap=Math.min(3,1+Math.floor(race.me*3));g.fillStyle="rgba(0,0,0,.5)";g.fillRect(Wd-112,8,104,30);g.fillStyle="#fff";g.fillText(`Runde ${lap}/3`,Wd-104,31);
 if(race.item&&race.itemT>0){race.itemT--;g.fillStyle="rgba(0,0,0,.6)";g.fillRect(Wd/2-90,46,180,34);g.fillStyle="#f2c230";g.font='bold 20px Nunito,sans-serif';g.textAlign="center";g.fillText(race.item,Wd/2,70);g.textAlign="left";}
 if(race.shield){g.strokeStyle="rgba(120,200,255,.8)";g.lineWidth=3;g.beginPath();g.arc(Wd/2,Hh*.8,34,0,7);g.stroke();}
}
return {id:"kart",
 W:{tutor:"Die Renningenieurin",rep:"Die Trainerin",healName:"Die Werkstatt",badge:"Pokal",badges:"Pokale",badgeOne:"den Pokal",
  practice:"im Trainingsrennen",practiceIntro:"fragt dich das Trainingsrennen genau dazu ab",afterLesson:"Im Trainingsrennen kommen jetzt genau diese Fragen",
  gymOf:c=>"das Pokalrennen gegen "+c.leader,worldIntro:"Für jedes Kapitel gibt es einen Cup.",
  practiceRules:"Im Rennen bringt jede richtige Antwort einen Turbo, jede falsche einen Dreher. Jede dritte richtige Antwort in Folge holt dir eine Item-Box (Turbo, Schild oder Blitz). Es kommen nur Fragen zu dem, was du schon gelernt hast.",
  gymRules:"Das Pokalrennen öffnet erst, wenn jede Frage des Cups sitzt: 8 Treffer, höchstens 1 Fehler. Der Pokal schaltet den nächsten Cup frei.",
  controls:"←/→ wählt den Cup, ↑/↓ die Aktion, A startet. In der Garage gibt es das Zeitrennen (Blitzrunde).",finalIntro:"Im Finale fährst du die Klausur-Simulation:",
  go:"Start!",run:"Boxengasse",attack:"Gas!",hitTxt:"Turbo! Richtig.",missTxt:"Dreher!",hpName:"Reifen",
  winWild:B=>"Zieleinlauf!",gymTitle:c=>c.leader,gymIntro:c=>"Pokalrennen gegen <b>"+esc(c.leader)+"</b> – Ampel auf Grün!",
  wildIntro:c=>"Trainingsrennen im <b>"+esc(c.zone)+"</b>. Drei Runden, drei Gegner.",unlockTxt:"Der nächste Cup ist freigeschaltet.",loseTxt:"Die Reifen sind platt … zurück in die Garage."},
 init(){sel=Math.min(items.length-1,S.m.sel||0);act=0;},
 welcome(){banner(items[sel].k==="cup"?`Cup ${items[sel].ch}: ${items[sel].t}`:items[sel].t);},
 curCh(){const it=items[sel];return it.k==="cup"?it.ch:0;},
 setSpawn(){},respawn(){},reset(){sel=0;act=0;S.m={};},stop(){held.length=0;},
 A(){if(!unlocked(sel))return say(`Gesperrt. Hol zuerst den Pokal im Cup ${items[sel].ch-1} (${esc(CH[items[sel].ch-1].t)}).`);const it=items[sel];
  if(it.k==="cup"&&enterChapter(it.ch))return;actsOf(it)[act][1]();},
 frame(dt,tm){if(!busy()&&held.length){if(keyLock<=0){const d=held[held.length-1];
   if(d==="r"){sel=(sel+1)%items.length;act=0;}if(d==="l"){sel=(sel-1+items.length)%items.length;act=0;}
   const n=actsOf(items[sel]).length;if(d==="d")act=(act+1)%n;if(d==="u")act=(act-1+n)%n;S.m.sel=sel;keyLock=180;if(d==="l"||d==="r")banner(items[sel].k==="cup"?`Cup ${items[sel].ch}: ${items[sel].t}`:items[sel].t);}keyLock-=dt;}else keyLock=0;
  drawMenu(tm);},
 bStart(B){const a=$("battle").querySelector(".arena");a.className="arena race";
  a.innerHTML=`<canvas id="rc" width="480" height="300"></canvas><div class="rival" id="me"><canvas width="200" height="200" id="ce"></canvas></div><div id="mp"></div>${INFO}`;
  drawMon($("ce"),B.kind==="final"?BOSS:B.mon,false);
  race={me:0,rivals:[0,0,0],off:0,speed:.22,boost:0,spin:0,wob:0};},
 bFrame(dt,tm){if(race)raceDraw(tm);},
 bHit(who,B){const step=1/Math.min(B.hits,40);const lvl=B.kind==="gym"?1:.8;let slow=1;
  if(who==="foe"&&B.kind!=="final"&&((B.combo||0)+1)%3===0){const it=["🚀 Turbo-Pilz!","🛡️ Schild!","⚡ Blitz!"][Math.floor(Math.random()*3)];race.item=it;race.itemT=90;sfx("combo");
   if(it.includes("Turbo")){race.me+=step*.6;race.boost=90;}if(it.includes("Schild"))race.shield=true;if(it.includes("Blitz"))slow=.3;}
  if(who==="foe"||who==="step"){race.me+=step;race.boost=Math.max(race.boost,40);}
  else if(race.shield){race.shield=false;race.item="🛡️ Schild hält!";race.itemT=60;}
  else{race.spin=30;race.me=Math.max(0,race.me-step*.3);}
  race.rivals=race.rivals.map((r,i)=>r+step*lvl*slow*(.55+Math.random()*.5+i*.05));anim($("me"));},
 bWin(){if(race)race.me=Math.max(race.me,...race.rivals)+.05;},
 bEnd(){race=null;save();}
};})();
boot();

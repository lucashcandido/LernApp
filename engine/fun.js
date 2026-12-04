// ===== Spielspaß für alle Modi: Sound, Münzen, Combos, Erfolge, Tagesaufgabe, Laden, Blitzrunde, Monster-Varianten =====
// Ändert nichts an den Lernregeln: Münzen und Erfolge sind Belohnung, keine Abkürzung.
S.coins=S.coins||0;S.ach=S.ach||[];S.bestCombo=S.bestCombo||0;S.cos=S.cos||{owned:[],col:null};S.blitzBest=S.blitzBest||0;S.correctTotal=S.correctTotal||0;S.shinies=S.shinies||0;
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
// Tagesserie und Tagesaufgabe
(()=>{const t=today();S.days=S.days||{last:null,streak:0};
 if(S.days.last!==t){const y=new Date(Date.now()-864e5);const ys=y.getFullYear()+"-"+String(y.getMonth()+1).padStart(2,"0")+"-"+String(y.getDate()).padStart(2,"0");
  S.days.streak=S.days.last===ys?S.days.streak+1:1;S.days.last=t;}
 if(!S.daily||S.daily.d!==t){const goals=[["correct",15,"Beantworte heute 15 Fragen richtig"],["combo",5,"Schaffe heute eine 5er-Combo"],["free",2,"Beantworte heute 2 Eingabe- oder Freitextfragen richtig"],["due",5,"Wiederhole heute 5 Fragen bei der Wiederholung (oder sonstwo) richtig"]];
  const g=goals[(new Date().getDate())%goals.length];S.daily={d:t,k:g[0],goal:g[1],txt:g[2],n:0,done:false};}})();

// ---------- Sound (Chiptune über WebAudio, kein Download) ----------
let AC=null;
function sfx(name){if(S.mute)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();}catch(e){return;}
 const seq={ok:[[660,.06],[880,.06],[1320,.1]],bad:[[220,.12],[160,.18]],coin:[[988,.05],[1319,.12]],jump:[[300,.04],[520,.08]],win:[[523,.08],[659,.08],[784,.08],[1047,.22]],lose:[[392,.12],[330,.12],[262,.25]],combo:[[784,.05],[988,.05],[1175,.05],[1568,.12]],ach:[[659,.07],[784,.07],[988,.07],[1319,.07],[1568,.2]],start:[[392,.06],[523,.06],[659,.1]],tick:[[1200,.02]],shiny:[[1568,.05],[1976,.05],[2349,.05],[1976,.05],[2349,.15]]}[name];
 if(!seq)return;let t=AC.currentTime;seq.forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=name==="bad"||name==="lose"?"sawtooth":"square";o.frequency.value=f;g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02);t+=d*.9;});}

// ---------- Schwebende Texte ----------
function pop(text,cls){const host=B?document.querySelector("#battle .arena"):$("world");if(!host)return;const el=document.createElement("div");el.className="pop "+(cls||"");el.textContent=text;host.appendChild(el);setTimeout(()=>el.remove(),1300);}
let toastT;function toast(html){let t=$("toast");if(!t){t=document.createElement("div");t.id="toast";document.body.appendChild(t);}t.innerHTML=html;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("show"),3200);}

// ---------- Münzen, Combo, Tagesaufgabe ----------
function coins(n){if(!n)return;S.coins+=n;pop("+"+n+" 🪙","coin");sfx("coin");hud();}
function funCorrect(q){
 if(!B)return;B.combo=(B.combo||0)+1;S.correctTotal++;
 let c=1+Math.floor(B.combo/3);if(B.shiny)c*=2;coins(c);
 if(B.combo>=3){pop(B.combo+"er-Combo!","combo");if(B.combo%5===0)sfx("combo");}
 if(B.combo>S.bestCombo)S.bestCombo=B.combo;
 const d=S.daily;if(!d.done){if(d.k==="correct")d.n++;if(d.k==="combo")d.n=Math.max(d.n,B.combo);if(d.k==="free"&&(q.t==="x"||q.t==="o"))d.n++;if(d.k==="due"&&(B.kind==="review"||isDue(q)))d.n++;
  if(d.n>=d.goal){d.done=true;S.coins+=50;setTimeout(()=>{toast(`<b>Tagesaufgabe geschafft!</b> ${esc(d.txt)} · +50 🪙`);sfx("ach");},500);}}
 checkAch();}
function funWrong(){if(B&&B.combo>=3)pop("Combo weg","bad");if(B)B.combo=0;}

// ---------- Erfolge ----------
const ACH=[
 ["first","Erste Schritte","Die erste Frage richtig beantwortet",()=>S.correctTotal>=1],
 ["les1","Wissbegierig","Die erste Lektion gelernt",()=>S.learned.length>=1],
 ["c5","Im Fluss","5er-Combo",()=>S.bestCombo>=5],
 ["c10","Unaufhaltsam","10er-Combo",()=>S.bestCombo>=10],
 ["c20","Legende","20er-Combo",()=>S.bestCombo>=20],
 ["r50","Fleißig","50 richtige Antworten",()=>S.correctTotal>=50],
 ["r250","Ausdauernd","250 richtige Antworten",()=>S.correctTotal>=250],
 ["b1","Erster Sieg","Den ersten Boss besiegt",()=>S.badges.length>=1],
 ["half","Halbzeit","Die Hälfte aller Kapitel abgeschlossen",()=>S.badges.length>=Math.ceil(NCH/2)],
 ["all","Alles gemeistert","Alle Kapitel abgeschlossen",()=>S.badges.length>=NCH],
 ["sim","Klausurreif","Die Klausur-Simulation bestanden",()=>S.won],
 ["shiny","Glückspilz","Ein goldenes Monster getroffen",()=>S.shinies>=1],
 ["blitz10","Blitzmerker","10 richtige in einer Blitzrunde",()=>S.blitzBest>=10],
 ["days3","Dranbleiben","3 Tage in Folge gelernt",()=>S.days.streak>=3],
 ["days7","Gewohnheit","7 Tage in Folge gelernt",()=>S.days.streak>=7],
 ["rich","Sparfuchs","500 Münzen gesammelt",()=>S.coins>=500]];
function checkAch(){ACH.forEach(([id,t,d,f])=>{if(!S.ach.includes(id)&&f()){S.ach.push(id);S.coins+=25;setTimeout(()=>{toast(`<b>🏆 Erfolg: ${esc(t)}</b><br>${esc(d)} · +25 🪙`);sfx("ach");},300);}});}

// ---------- Monster-Varianten und goldene Monster ----------
const VAR_PRE=["Mini-","Wilder ","Ur-","Kleiner ","Riesen-"];const SHAPES=["blob","duck","spike","ghost","dragon"];
function foeVariant(c){const h=(c.n*7+Math.floor(Math.random()*3));const k=h%3;let m=Object.assign({},c.mon);
 if(k===1)m=Object.assign(m,{name:VAR_PRE[c.n%VAR_PRE.length]+c.mon.name,shape:SHAPES[(SHAPES.indexOf(c.mon.shape)+1+c.n)%SHAPES.length]});
 if(k===2)m=Object.assign(m,{name:VAR_PRE[(c.n+2)%VAR_PRE.length]+c.mon.name,col:c.mon.col2,col2:c.mon.col});
 if(Math.random()<1/12){m=Object.assign(m,{name:"Goldenes "+c.mon.name,col:"#f2c230",col2:"#b8860b",shiny:true});}
 return m;}

// ---------- Blitzrunde: 60 Sekunden, so viele richtige wie möglich ----------
let blitzT=null;
function blitz(){
 const top=Math.min(NCH,S.badges.length+1);const pool=QS.filter(q=>q.ch<=top&&isL(q.l)&&q.t!=="o");
 if(pool.length<4)return say("Für die Blitzrunde brauchst du erst ein paar gelernte Lektionen.");
 say([`<b>Blitzrunde!</b> 60 Sekunden, so viele richtige Antworten wie möglich. Pro richtige Antwort gibt es 3 🪙, Combos zählen extra.`,`Dein Rekord: <b>${S.blitzBest}</b>. Es kommen nur Fragen aus Lektionen, die du schon gelernt hast. Falsche Antworten kosten Zeit (−5 s).`],null,[["Los!",()=>startBlitz(pool)],["Später",null]]);}
function startBlitz(pool){
 startB({kind:"blitz",ch:0,mon:{name:"Blitzling",shape:"spike",col:"#f2c230",col2:"#b8541b",sym:"⚡"},title:"Blitzling",lv:lvl(),hits:999,dmg:0,intro:"Bereit? Die Zeit läuft ab dem ersten Klick.",pick:b=>pickW(pool,b.asked)});
 B.tEnd=0;B.right=0;B.wrong=0;const go=$("go");go.onclick=()=>{B.tEnd=Date.now()+60000;sfx("start");blitzTick();nextQ();};}
function blitzTick(){clearInterval(blitzT);blitzT=setInterval(()=>{if(!B||B.kind!=="blitz"){clearInterval(blitzT);return;}const left=Math.max(0,Math.ceil((B.tEnd-Date.now())/1000));
 $("pl").textContent=`⏱ ${left} s · ✓ ${B.right}`;$("eh").style.width=Math.min(100,left/60*100)+"%";if(left<=5&&left>0)sfx("tick");if(left<=0){clearInterval(blitzT);blitzEnd();}},250);}
function blitzAnswer(ok,q){
 if(ok){B.right++;MODE.bHit&&MODE.bHit("foe",B);sfx("ok");funCorrect(q);coins(2);}else{B.wrong++;MODE.bHit&&MODE.bHit("hero",B);sfx("bad");funWrong();B.tEnd-=5000;pop("−5 s","bad");}
 $("fb").innerHTML=ok?`<div class="feed ok"><strong>Richtig!</strong></div>`:`<div class="feed bad"><strong>Falsch – richtig: ${esc(rightTxt(q))}</strong></div>`;
 setTimeout(()=>{if(B&&B.kind==="blitz"&&Date.now()<B.tEnd)nextQ();},ok?450:1600);}
function blitzEnd(){const r=B.right;const rec=r>S.blitzBest;if(rec)S.blitzBest=r;save();checkAch();sfx(rec?"win":"start");
 qb(`<p class="qtext"><b>Zeit um!</b> ${r} richtig, ${B.wrong} falsch.${rec?" <b>Neuer Rekord!</b>":` Rekord: ${S.blitzBest}.`}</p><div class="acts"><button class="btn pri" id="ok">Weiter</button></div>`);$("ok").onclick=()=>endB("win");$("ok").focus();}

// ---------- Beutel: Münzen, Tagesaufgabe, Erfolge, Laden ----------
const SHOP=[["potion","Heiltrank","Füllt deine Lebenspunkte sofort auf.",20,false],
 ["c_red","Farbe: Feuerrot","Neue Farbe für deine Spielfigur.",60,"#d23b33"],["c_gold","Farbe: Gold","Neue Farbe für deine Spielfigur.",120,"#e8b04a"],
 ["c_mint","Farbe: Minze","Neue Farbe für deine Spielfigur.",60,"#2fae94"],["c_night","Farbe: Mitternacht","Neue Farbe für deine Spielfigur.",80,"#2b2f4a"],["c_pink","Farbe: Pink","Neue Farbe für deine Spielfigur.",80,"#ef7fb1"]];
const heroCol=def=>S.cos&&S.cos.col||def;
function openBag(){
 const d=S.daily;
 const shop=SHOP.map(([id,n,dsc,p,col])=>{const own=S.cos.owned.includes(id),on=S.cos.col===col&&col;
  return `<div class="srow"><div><b>${col?`<span class="sw" style="background:${col}"></span>`:"🧪 "}${esc(n)}</b><br><span class="dim">${esc(dsc)}</span></div><div class="num">${col&&own?"":p+" 🪙"}</div><button class="btn" data-buy="${id}">${col?(own?(on?"Aktiv":"Anziehen"):"Kaufen"):"Kaufen"}</button></div>`;}).join("");
 modal("Beutel",`<div class="mk"><b>🪙 ${S.coins} Münzen</b> · 🔥 ${S.days.streak} Tag${S.days.streak===1?"":"e"} in Folge · beste Combo ${S.bestCombo} · Blitzrunden-Rekord ${S.blitzBest}</div>
 <h3 style="margin:14px 0 4px">Tagesaufgabe</h3><div class="row"><div>${esc(d.txt)}${d.done?" ✓":""}</div><div class="bar"><i style="width:${Math.min(100,d.n/d.goal*100)}%"></i></div><div class="num">${Math.min(d.n,d.goal)}/${d.goal}</div></div><p class="dim">Belohnung: 50 🪙. Jeden Tag eine neue.</p>
 <h3 style="margin:14px 0 4px">Laden</h3>${shop}${S.cos.col?`<div class="acts"><button class="btn" id="colReset">Standardfarbe</button></div>`:""}
 <h3 style="margin:14px 0 4px">Erfolge (${S.ach.length}/${ACH.length})</h3><div class="achs">${ACH.map(([id,t,dsc])=>`<div class="ach${S.ach.includes(id)?" on":""}"><b>${S.ach.includes(id)?"🏆":"🔒"} ${esc(t)}</b><span>${esc(dsc)}</span></div>`).join("")}</div>
 <div class="acts"><button class="btn" id="muteB">${S.mute?"🔇 Ton ist aus – einschalten":"🔊 Ton ausschalten"}</button></div>`);
 document.querySelectorAll("[data-buy]").forEach(b=>b.onclick=()=>{const it=SHOP.find(x=>x[0]===b.dataset.buy);const [id,n,,p,col]=it;
  if(col&&S.cos.owned.includes(id)){S.cos.col=col;save();openBag();return;}
  if(S.coins<p){toast("Nicht genug Münzen – beantworte noch ein paar Fragen!");sfx("bad");return;}
  S.coins-=p;sfx("coin");if(id==="potion"){S.hp=100;hud();toast("Lebenspunkte voll!");}else{S.cos.owned.push(id);S.cos.col=col;toast(`${esc(n)} gekauft!`);}save();openBag();});
 if($("colReset"))$("colReset").onclick=()=>{S.cos.col=null;save();openBag();};
 $("muteB").onclick=()=>{S.mute=!S.mute;save();openBag();};
}
// Knopf „Beutel“ ins Gerät einbauen
(()=>{const m=document.querySelector(".pad .menu");if(m&&!$("bBag")){const b=document.createElement("button");b.className="pill";b.id="bBag";b.textContent="Beutel";b.onclick=openBag;m.insertBefore(b,$("bMenu"));}})();

// ===== Grafik für den Monster-RPG-Modus „HG“: prozedurale Monster, Figuren, Kacheln, Gebäude =====
// Alles wird zur Laufzeit gezeichnet. Die Monster entstehen aus einem Startwert: Jede Art sieht gleich aus, Entwicklungen behalten Farbe und Merkmale.
const HGS=(()=>{
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const hex=c=>{c=c.replace("#","");if(c.length===3)c=c.split("").map(x=>x+x).join("");return [0,2,4].map(i=>parseInt(c.slice(i,i+2),16));};
const toHex=a=>"#"+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("");
const sh=(c,f)=>{const a=hex(c);return toHex(f>=0?a.map(v=>v+(255-v)*f):a.map(v=>v*(1+f)));};
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return toHex(A.map((v,i)=>v+(B[i]-v)*t));};
function hue(c,deg){const [r,g,b]=hex(c).map(v=>v/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0,l=(mx+mn)/2;
 if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6;}
 h=(h+deg/360+1)%1;const f=(p,q,t)=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p;};
 if(!s)return toHex([l,l,l].map(v=>v*255));const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;return toHex([f(p,q,h+1/3),f(p,q,h),f(p,q,h-1/3)].map(v=>v*255));}

// ---------- Monster ----------
const N=32,cache={};
function grid(sp,back){
 const R=rng(sp.seed),s=[.6,.8,1][(sp.stage||1)-1],G=new Uint8Array(N*N),by=30;
 const set=(x,y,v,only)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=N||y>=N)return;const i=y*N+x;if(only&&!G[i])return;G[i]=v;};
 const ell=(cx,cy,rx,ry,v=1,only)=>{for(let y=Math.floor(cy-ry-1);y<=cy+ry+1;y++)for(let x=Math.floor(cx-rx-1);x<=cx+rx+1;x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<=1)set(x,y,v,only);}};
 const tri=(ax,ay,bx,b2,cx_,cy_,v=1)=>{const minx=Math.floor(Math.min(ax,bx,cx_)),maxx=Math.ceil(Math.max(ax,bx,cx_)),miny=Math.floor(Math.min(ay,b2,cy_)),maxy=Math.ceil(Math.max(ay,b2,cy_));
  const sg=(px,py,x1,y1,x2,y2)=>(px-x2)*(y1-y2)-(x1-x2)*(py-y2);
  for(let y=miny;y<=maxy;y++)for(let x=minx;x<=maxx;x++){const px=x+.5,py=y+.5,d1=sg(px,py,ax,ay,bx,b2),d2=sg(px,py,bx,b2,cx_,cy_),d3=sg(px,py,cx_,cy_,ax,ay);if(!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0)))set(x,y,v);}};
 const pair=(f)=>{f(1);f(-1);};
 // Körper je Bauplan
 let head={x:16,y:by-10*s,rx:7*s,ry:6*s},eyeY,eyeDx,body;
 const jit=k=>1+(R()-.5)*k;
 switch(sp.body){
  case "blob":body={x:16,y:by-9*s*jit(.15),rx:10*s*jit(.15),ry:9*s};ell(body.x,body.y,body.rx,body.ry);pair(d=>ell(16+d*6*s,by-1,2.6*s,1.8*s,1));head={x:16,y:body.y-2*s,rx:body.rx,ry:body.ry};break;
  case "biped":pair(d=>ell(16+d*3.8*s,by-2.5*s,2.3*s,3*s));body={x:16,y:by-8*s,rx:6.5*s*jit(.2),ry:6.5*s};ell(body.x,body.y,body.rx,body.ry);
   pair(d=>ell(16+d*(body.rx+1.5*s),by-9*s,2*s,3.6*s));head={x:16,y:by-17*s,rx:6.5*s*jit(.15),ry:5.6*s};ell(head.x,head.y,head.rx,head.ry);break;
  case "quad":pair(d=>{ell(16+d*8*s,by-2.5*s,2.3*s,3*s);ell(16+d*3.5*s,by-2*s,2.3*s,3*s);});body={x:16,y:by-8*s,rx:11*s*jit(.12),ry:6*s};ell(body.x,body.y,body.rx,body.ry);
   head={x:16,y:by-13.5*s,rx:6*s*jit(.15),ry:5.2*s};ell(head.x,head.y,head.rx,head.ry);break;
  case "bird":body={x:16,y:by-9*s,rx:7*s,ry:8*s*jit(.12)};pair(d=>ell(16+d*9.5*s,by-11*s,3.6*s,6.5*s));ell(body.x,body.y,body.rx,body.ry);
   pair(d=>ell(16+d*3*s,by-.8*s,1.6*s,1.4*s,3));head={x:16,y:by-17.5*s,rx:5.6*s,ry:5*s};ell(head.x,head.y,head.rx,head.ry);break;
  case "serpent":ell(16,by-2.6*s,10.5*s,3.2*s);ell(16,by-7*s,8*s,3.2*s);ell(16,by-11.5*s,4.5*s,4*s);body={x:16,y:by-7*s,rx:8*s,ry:5*s};
   head={x:16,y:by-17*s,rx:6.2*s*jit(.15),ry:4.6*s};ell(head.x,head.y,head.rx,head.ry);break;
  default:/* floater */body={x:16,y:by-13*s,rx:9*s*jit(.12),ry:9*s};ell(body.x,body.y,body.rx,body.ry);
   for(let i=-3;i<=3;i++)ell(16+i*2.6*s,by-4.5*s,1.7*s,(2.4+(i&1))*s);pair(d=>ell(16+d*(body.rx+1.2*s),by-13*s,2*s,3*s));head={x:16,y:body.y-1*s,rx:body.rx,ry:body.ry};
 }
 eyeY=head.y-(sp.body==="blob"||sp.body==="floater"?2*s:.5*s);eyeDx=Math.max(2.2,head.rx*.45);
 // Merkmale (gleich für die ganze Entwicklungslinie, mehr pro Stufe)
 const F=rng(sp.line||sp.seed),ear=Math.floor(F()*5),pat=Math.floor(F()*4),spikes=F()<.45,eye=Math.floor(F()*3),crest=F()<.5,mouth=Math.floor(F()*3);
 const top=head.y-head.ry;
 if(ear===1)pair(d=>tri(16+d*(head.rx*.35),top+2,16+d*(head.rx*.95),top+2,16+d*head.rx*.8,top-4*s-(sp.stage>1?2*s:0),1));
 if(ear===2)pair(d=>ell(16+d*head.rx*.7,top+.5,2.3*s,2.3*s,1));
 if(ear===3)pair(d=>tri(16+d*head.rx*.3,top+2,16+d*head.rx*.6,top+2,16+d*(head.rx*.6+2*s),top-3*s-(sp.stage-1)*2*s,3));
 if(ear===4)pair(d=>{for(let i=0;i<4*s+2;i++)set(16+d*(head.rx*.35+i*.35),top-i,3);ell(16+d*(head.rx*.35+(4*s+2)*.35),top-(4*s+2),1.4,1.4,2);});
 if(crest&&sp.stage>=2)tri(16-2*s,top+2,16+2*s,top+2,16,top-4*s-(sp.stage-2)*2*s,2);
 if(spikes)pair(d=>{for(let k=0;k<sp.stage+1;k++){const yy=body.y-body.ry*.6+k*3*s;tri(16+d*(body.rx-1),yy,16+d*(body.rx-1),yy+2.5*s,16+d*(body.rx+2.2*s),yy+1,1);}});
 if(sp.stage>=3&&sp.body!=="floater")pair(d=>tri(16+d*head.rx*.9,head.y,16+d*(head.rx+2.5*s),head.y-3*s,16+d*head.rx*.6,head.y-head.ry*.6,2));
 // Muster
 if(!back&&pat===0)ell(body.x,body.y+body.ry*.25,body.rx*.55,body.ry*.55,2,true);
 if(pat===1)for(let y=Math.floor(body.y-body.ry);y<body.y+body.ry;y+=3)for(let x=0;x<N;x++)if(G[y*N+x]===1&&Math.abs(x+.5-16)>1)set(x,y,2,true);
 if(pat===2){const P=rng((sp.line||sp.seed)+5);for(let i=0;i<3+sp.stage;i++){const ox=P()*body.rx*.8,oy=(P()-.5)*body.ry*1.2;pair(d=>ell(16+d*ox,body.y+oy,1.2*s+.4,1.2*s+.4,2,true));}}
 if(pat===3)for(let x=0;x<N;x++)for(let y=Math.floor(eyeY-1.5*s);y<=eyeY+1.2*s;y++)if(G[y*N+x]===1)set(x,y,2,true);
 if(sp.body==="bird"&&!back)tri(16-1.6*s,head.y+1*s,16+1.6*s,head.y+1*s,16,head.y+3.6*s,4);
 return {G,eyeY,eyeDx,eye,mouth,s,head};
}
function sprite(sp,back,shiny){
 const k=sp.seed+"|"+(sp.stage||1)+"|"+(back?1:0)+"|"+(shiny?1:0);if(cache[k])return cache[k];
 const {G,eyeY,eyeDx,eye,mouth,s}=grid(sp,back),c=document.createElement("canvas");c.width=c.height=N;const g=c.getContext("2d");
 let col=sp.col,col2=sp.col2;if(shiny){col=hue(col,150);col2=hue(col2,150);}
 const ol=mix(col,"#1a1424",.72),dark="#2a2433",beak="#f2b234";
 const at=(x,y)=>x<0||y<0||x>=N||y>=N?0:G[y*N+x];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const v=at(x,y);
  if(!v){if(at(x-1,y)||at(x+1,y)||at(x,y-1)||at(x,y+1)){g.fillStyle=ol;g.fillRect(x,y,1,1);}continue;}
  let base=v===2?col2:v===3?dark:v===4?beak:col;
  let f=(y/N-.55)*-.35;if(!at(x,y-1))f+=.28;else if(!at(x,y-2))f+=.1;if(!at(x,y+1)||!at(x+1,y))f-=.2;if(x>16&&!at(x+2,y))f-=.08;if(back)f-=.08;
  g.fillStyle=sh(base,Math.max(-.5,Math.min(.5,f)));g.fillRect(x,y,1,1);}
 if(!back){const ey=Math.round(eyeY);
  [-1,1].forEach(d=>{const ex=Math.round(16+d*eyeDx)-(d<0?1:0);
   if(eye===0){g.fillStyle="#fff";g.fillRect(ex-1,ey-1,3,3);g.fillStyle="#141018";g.fillRect(ex+(d<0?0:0),ey-1,2,3);g.fillStyle="#fff";g.fillRect(ex+(d<0?0:1),ey-1,1,1);}
   else if(eye===1){g.fillStyle="#141018";g.fillRect(ex-1,ey,3,1);g.fillRect(ex,ey-1,1,2);g.fillStyle=ol;g.fillRect(ex-1+(d<0?0:1),ey-2,2,1);}
   else{g.fillStyle="#fff";g.fillRect(ex-1,ey-1,2,2);g.fillStyle="#141018";g.fillRect(ex,ey,1,1);}});
  const my=Math.round(eyeY+2.6*s+1);g.fillStyle="#3a1e28";
  if(mouth===0)g.fillRect(15,my,2,1);else if(mouth===1){g.fillRect(14,my,4,1);g.fillStyle="#fff";g.fillRect(14,my+1,1,1);g.fillRect(17,my+1,1,1);}else{g.fillRect(15,my,2,1);g.fillRect(14,my-1,1,1);g.fillRect(17,my-1,1,1);}
  g.fillStyle="rgba(255,140,160,.55)";[-1,1].forEach(d=>g.fillRect(Math.round(16+d*(eyeDx+1.6))-(d<0?1:0),Math.round(eyeY+1.5),2,1));}
 cache[k]=c;return c;
}
function drawMon(ctx,sp,x,y,size,o={}){const c=sprite(sp,o.back,o.shiny);ctx.save();ctx.imageSmoothingEnabled=false;if(o.flip){ctx.translate(x+size,y);ctx.scale(-1,1);x=0;y=0;}
 if(o.alpha!=null)ctx.globalAlpha=o.alpha;if(o.white){ctx.filter="brightness(0) invert(1)";}ctx.drawImage(c,x,y,size,size);ctx.restore();}

// ---------- Figuren (16 × 20 Pixel) ----------
function person(g,X,Y,dir,frame,L){
 const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(X+x,Y+y,w,h);};
 const skin=L.skin||"#f5c9a0",hair=L.hair||"#5a3a22",top=L.top||"#3d6fd6",bot=L.bottom||"#2b2f4a",shoe=L.shoes||"#3a2a22",ol="#1c1822";
 R(3,18,10,2,"rgba(0,0,0,.22)");
 const st=frame%2===1,lf=st?1:0,rf=st?0:1;
 // Beine
 if(dir==="d"||dir==="u"){R(5,14,2,3+lf,bot);R(9,14,2,3+rf,bot);R(5,17+lf,2,1,shoe);R(9,17+rf,2,1,shoe);}
 else{R(6,14,2,3,bot);R(8,14,2,3,bot);if(st){R(5,16,2,2,shoe);R(9,17,2,1,shoe);}else{R(6,17,4,1,shoe);}}
 // Rumpf
 R(4,9,8,6,top);R(4,14,8,1,sh(top,-.25));
 if(L.coat){R(4,9,8,6,"#f4f4f0");R(7,9,2,5,top);R(4,14,8,1,"#cfcfc8");}
 if(L.logo&&dir!=="u"){R(7,10,2,2,L.logo);}
 // Arme
 const arm=L.coat?"#f4f4f0":sh(top,-.12);
 if(dir==="d"||dir==="u"){R(2,9,2,5,arm);R(12,9,2,5,arm);R(2,13,2,1,skin);R(12,13,2,1,skin);}
 else{const ax=dir==="l"?7:7;R(ax,10+(st?1:0),2,4,arm);R(ax,13+(st?1:0),2,1,skin);}
 if(L.bag&&dir!=="d"){R(dir==="u"?4:dir==="l"?10:2,9,4,5,L.bag);}
 if(L.bag&&dir==="d"){R(3,9,1,5,sh(L.bag,-.2));R(12,9,1,5,sh(L.bag,-.2));}
 // Kopf
 R(4,2,8,7,skin);R(3,4,1,3,skin);R(12,4,1,3,skin);
 const hs=L.hairStyle||0;
 if(dir==="u"){R(3,1,10,7,hair);if(hs===1)R(3,8,10,3,hair);}
 else{
  R(3,1,10,3,hair);
  if(dir==="d"){R(3,4,1,2,hair);R(12,4,1,2,hair);if(hs===2){R(4,0,2,1,hair);R(7,0,2,1,hair);R(10,0,2,1,hair);}if(hs===1){R(2,4,2,6,hair);R(12,4,2,6,hair);}if(hs===4)R(6,-1,4,2,hair);
   R(5,5,1,2,ol);R(10,5,1,2,ol);if(L.glasses){R(4,5,3,1,"#222");R(9,5,3,1,"#222");}R(7,7,2,1,sh(skin,-.2));}
  else{const f=dir==="l";R(f?9:3,2,4,5,hair);if(hs===1)R(f?10:2,4,4,6,hair);R(f?5:10,5,1,2,ol);if(L.glasses)R(f?4:9,5,3,1,"#222");R(f?3:12,6,1,1,sh(skin,-.2));}
 }
 if(L.hat){R(3,0,10,3,L.hat);R(3,2,10,1,sh(L.hat,-.25));if(dir==="d")R(4,3,8,1,sh(L.hat,-.35));else if(dir==="l")R(0,2,5,1,sh(L.hat,-.2));else if(dir==="r")R(11,2,5,1,sh(L.hat,-.2));if(L.hatMark&&dir!=="u")R(7,0,2,2,L.hatMark);}
}
// Beispiel-Looks
const LOOK={
 hero:{hair:"#2a1d18",hat:"#d33a32",hatMark:"#fff",top:"#2f6bd6",bottom:"#26304a",bag:"#e8b04a"},
 rival:{hair:"#b8241c",hairStyle:2,top:"#2b2b33",bottom:"#3a3a48"},
 prof:{hair:"#cfcfd6",hairStyle:1,coat:true,top:"#5b6ee0",bottom:"#3a3a48",glasses:true},
 nurse:{hair:"#ef7fb1",hairStyle:4,top:"#ffffff",bottom:"#ef7fb1"},
 clerk:{hair:"#3a2a22",top:"#3d8fd6",bottom:"#26304a",hat:"#3d8fd6"},
 grunt:{hair:"#222",hat:"#222",top:"#2a2a30",bottom:"#2a2a30",logo:"#e04a3f",hatMark:"#e04a3f"},
 boss:{hair:"#6b2fb0",hairStyle:2,top:"#1d1a26",bottom:"#1d1a26",logo:"#f2c230",coat:false},
 nerd:{hair:"#4a3520",glasses:true,top:"#5fa83c",bottom:"#3a3a48",bag:"#7a7f87"},
 hiker:{hair:"#5a3a22",hat:"#8a5a12",top:"#b0683e",bottom:"#5a4a32",bag:"#6e3b1f"},
 lass:{hair:"#e8b04a",hairStyle:1,top:"#ef7fb1",bottom:"#5b6ee0"},
 youngster:{hair:"#3a2a22",hat:"#f2c230",top:"#e04a3f",bottom:"#3d8fd6"},
 scientist:{hair:"#3a3a48",coat:true,top:"#2fae94",bottom:"#3a3a48",glasses:true},
 coder:{hair:"#1d1a26",hairStyle:1,top:"#1d1a26",bottom:"#3a3a48",glasses:true,logo:"#f2c230"},
 elder:{hair:"#e8e8ee",top:"#8a5a12",bottom:"#5a4a32"},
 mom:{hair:"#8a3a22",hairStyle:1,top:"#f2c230",bottom:"#b0683e"},
 kid:{hair:"#f2c230",top:"#33c1d1",bottom:"#2b2f4a"}};

// ---------- Kacheln ----------
const PAL={grass:"#8fd27e",grass2:"#7bc46b",tall:"#4fa448",tall2:"#3b8a37",path:"#ead9a6",path2:"#d8c38a",water:"#5aa8e8",water2:"#a8d8f8",tree:"#2f7d3a",tree2:"#4aa04a",trunk:"#7a4a24",
 sand:"#f2e2a8",cave:"#8a6e52",cave2:"#6e5640",cavef:"#b89a78",wood:"#d9a86a",wood2:"#c08a50",wall:"#f2ead6",wall2:"#d8ccb0",floor:"#e9e2cf"};
function tile(g,t,X,Y,x,y,tm,env){
 const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(X+a,Y+b,w,h);};const T=16,v=(x*73+y*151)%7;
 const grass=()=>{R(0,0,T,T,PAL.grass);if(v===1){R(3,4,1,2,PAL.grass2);R(4,3,1,1,PAL.grass2);}if(v===3){R(11,10,1,2,PAL.grass2);R(12,9,1,1,PAL.grass2);}if(v===5){R(6,12,1,1,PAL.grass2);}};
 switch(t){
 case ".":grass();break;
 case ",":{R(0,0,T,T,PAL.tall);const sw=Math.sin(tm/420+x*.7+y)*.8;for(let i=0;i<4;i++){const bx=1+i*4,b2=i%2?2:8;g.fillStyle=PAL.tall2;g.fillRect(X+bx+Math.round(sw),Y+b2,1,6);g.fillRect(X+bx+2+Math.round(sw),Y+b2,1,6);g.fillStyle="#6cc260";g.fillRect(X+bx+1+Math.round(sw),Y+b2-1,1,6);}break;}
 case "=":R(0,0,T,T,PAL.path);if(v===2)R(4,9,2,1,PAL.path2);if(v===4)R(11,4,2,1,PAL.path2);if(v===6)R(8,13,1,1,PAL.path2);break;
 case "z":R(0,0,T,T,PAL.sand);if(v%3===0)R(5,6,1,1,"#d8c38a");break;
 case "~":{R(0,0,T,T,PAL.water);const o=Math.floor(tm/350+x+y*2)%6;R(2+o,4,5,1,PAL.water2);R(9-o/2,11,4,1,PAL.water2);break;}
 case "f":{grass();const b=Math.floor(tm/500+x)%2;R(3,4+b,3,3,v%2?"#f75a6a":"#fff5f5");R(4,5+b,1,1,"#f2c230");R(10,9-b,3,3,v%2?"#fff5f5":"#f2c230");R(11,10-b,1,1,"#e07b1f");break;}
 case "T":{grass();R(6,11,4,5,PAL.trunk);R(6,11,1,5,sh(PAL.trunk,-.25));g.fillStyle=sh(PAL.tree,-.25);g.beginPath();g.arc(X+8,Y+7,8,0,7);g.fill();g.fillStyle=PAL.tree;g.beginPath();g.arc(X+8,Y+6.5,7,0,7);g.fill();g.fillStyle=PAL.tree2;g.beginPath();g.arc(X+6,Y+4.5,3.6,0,7);g.fill();g.beginPath();g.arc(X+11,Y+7,2.4,0,7);g.fill();R(5,2,2,1,"#7cc86a");break;}
 case "h":{grass();R(1,3,14,12,"#3d8a3a");R(1,3,14,2,"#5aa850");for(let i=0;i<4;i++)R(2+i*4,6+(i%2)*3,2,2,"#2f6e2f");R(1,14,14,1,"#2a5a28");break;}
 case "^":{grass();R(0,11,T,3,"#5f9e4f");R(0,14,T,2,"#477a3b");for(let i=0;i<T;i+=4)R(i,11,2,1,"#a6dc92");break;}
 case "F":{grass();R(1,4,2,11,"#b08050");R(13,4,2,11,"#b08050");R(0,6,T,2,"#d8a86a");R(0,11,T,2,"#d8a86a");R(1,4,2,1,"#e8c08a");R(13,4,2,1,"#e8c08a");break;}
 case "s":{grass();R(7,9,2,6,"#7a4a24");R(2,2,12,8,"#8a5a32");R(3,3,10,6,"#d9a86a");R(4,5,8,1,"#8a5a32");R(4,7,6,1,"#8a5a32");break;}
 case "R":{grass();g.fillStyle="#6e6a78";g.beginPath();g.ellipse(X+8,Y+10,7,5.5,0,0,7);g.fill();g.fillStyle="#9a96a6";g.beginPath();g.ellipse(X+7,Y+8.5,5,3.6,0,0,7);g.fill();R(5,6,3,1,"#c4c0cc");break;}
 case "l":{grass();R(7,4,2,11,"#3a3a48");R(5,1,6,4,"#3a3a48");R(6,2,4,2,tm&&env&&env.night?"#ffe68a":"#e8e4d0");break;}
 case "X":{R(0,0,T,T,PAL.cave2);R(0,0,T,4,PAL.cave);R(2+v,6,4,2,sh(PAL.cave2,-.2));R(9,10+v%3,5,2,sh(PAL.cave2,-.2));R(0,15,T,1,"#3e3024");break;}
 case ":":{R(0,0,T,T,PAL.cavef);if(v===1)R(4,5,2,2,sh(PAL.cavef,-.15));if(v===4)R(10,11,3,1,sh(PAL.cavef,-.15));break;}
 case "o":{R(0,0,T,T,env&&env.cave?PAL.cavef:PAL.grass);g.fillStyle="#7a6a5a";g.beginPath();g.arc(X+8,Y+9,7,0,7);g.fill();g.fillStyle="#a89884";g.beginPath();g.arc(X+6.5,Y+7,3.5,0,7);g.fill();break;}
 case "C":{R(0,0,T,T,PAL.cave2);g.fillStyle="#140f0a";g.beginPath();g.ellipse(X+8,Y+16,7,13,0,Math.PI,0);g.fill();break;}
 case "w":R(0,0,T,T,PAL.wood);R(0,7,T,1,PAL.wood2);R(0,15,T,1,PAL.wood2);R((y%2)*8+3,0,1,7,PAL.wood2);R(((y%2)*8+11)%16,8,1,7,PAL.wood2);break;
 case "g":R(0,0,T,T,(x+y)%2?"#cfd6e4":"#e4e9f2");R(0,0,T,1,"rgba(255,255,255,.4)");break;
 case "k":R(0,0,T,T,"#c84a4a");R(0,0,T,1,"#e06a6a");R(0,15,T,1,"#a03838");break;
 case "m":R(0,0,T,T,PAL.floor);R(1,4,14,10,"#c84a4a");R(2,5,12,8,"#e06a6a");break;
 case "x":R(0,0,T,T,PAL.wall);R(0,12,T,4,PAL.wall2);R(0,15,T,1,"#b0a488");if(v%3===0)R(3,3,10,6,"#bfe3f2"),R(3,3,10,1,"#fff"),R(8,3,1,6,"#9ac");break;
 case "K":R(0,0,T,T,"#7a4a24");for(let i=0;i<3;i++){R(1,1+i*5,14,4,"#5a3416");for(let j=0;j<5;j++)R(2+j*3,2+i*5,2,3,["#e04a3f","#3d8fd6","#f2c230","#2fae94","#ef7fb1"][(j+i+x)%5]);}break;
 case "P":R(0,0,T,T,PAL.floor);R(2,1,12,13,"#9aa0ac");R(3,2,10,7,"#2a3a5a");R(4,3,8,5,(Math.floor(tm/600)%2)?"#5ac8f0":"#3aa0d0");R(3,10,10,2,"#7a808c");break;
 case "H":R(0,0,T,T,PAL.floor);R(1,4,14,11,"#e8e4dc");R(1,4,14,2,"#fff");for(let i=0;i<3;i++){R(2+i*4,7,3,3,"#e04a3f");R(3+i*4,7,1,1,"#ffb0b0");}R(1,13,14,2,"#b0a488");break;
 case "c":R(0,0,T,T,"#b0683e");R(0,0,T,4,"#e8c08a");R(0,15,T,1,"#6e3b1f");break;
 case "t":R(0,0,T,T,PAL.floor);R(1,3,14,9,"#a8703a");R(1,3,14,2,"#c08a50");R(2,12,2,4,"#7a4a24");R(12,12,2,4,"#7a4a24");break;
 case "p":R(0,0,T,T,PAL.floor);R(4,9,8,6,"#b0683e");g.fillStyle="#3d8a2a";g.beginPath();g.arc(X+8,Y+6,5.5,0,7);g.fill();R(5,4,2,2,"#5aa850");break;
 case "S":R(0,0,T,T,"#b0a488");for(let i=0;i<4;i++)R(0,i*4,T,2,"#8a7e64");break;
 case "|":R(0,0,T,T,(x+y)%2?"#cfd6e4":"#e4e9f2");R(4,11,8,5,"#7a808c");R(5,2,6,10,"#b8bcc8");R(6,3,4,3,"#f2c230");break;
 case "q":R(0,0,T,T,(x+y)%2?"#cfd6e4":"#e4e9f2");{const a=.5+.5*Math.sin(tm/150);R(0,6,T,4,`rgba(240,80,90,${.5+a*.4})`);R(0,7,T,2,"#fff");}break;
 case "b":R(0,0,T,T,PAL.wall);R(0,2,T,10,"#2f5a3a");R(0,2,T,1,"#8a5a32");R(0,11,T,1,"#8a5a32");if(v%2)R(3,5,7,1,"#e8f0e8"),R(4,8,5,1,"#e8f0e8");else R(2,6,9,1,"#e8f0e8");break;
 case "Y":{grass();g.fillStyle="#8a8a96";g.beginPath();g.arc(X+8,Y+8,7.5,0,7);g.fill();g.fillStyle="#2a2a33";g.beginPath();g.arc(X+8,Y+8,5,0,7);g.fill();R(4,3,8,1,"#b8b8c4");break;}
 case "n":{R(0,0,T,T,"#6a8a5a");if(v%2)R(3,4,1,4,"#4a6a3a"),R(10,9,1,4,"#4a6a3a");break;}
 case "N":{R(0,0,T,T,"#3e5a34");const sw=Math.sin(tm/500+x*.6+y)*.8;for(let i=0;i<4;i++){g.fillStyle="#2a4224";g.fillRect(X+1+i*4+Math.round(sw),Y+(i%2?2:8),2,6);}g.fillStyle="#5a7a4a";g.fillRect(X+3,Y+12,2,1);break;}
 case "u":{R(0,0,T,T,"#5a6a4a");R(2,3,12,9,"#4a6a8a");R(3,4,10,7,"#6a8aaa");break;}
 case "B":case "D":grass();break;
 default:grass();
 }
}
// ---------- Gebäude ----------
function building(g,b,X,Y,tm,night){
 const T=16,W=b.w*T,H=b.h*T,R=(a,c,w,h,col)=>{g.fillStyle=col;g.fillRect(X+a,Y+c,w,h);};
 const roofH=Math.round(H*(b.kind==="tower"||b.kind==="lighthouse"?.25:.48)),roof=b.roof||"#d0584a";
 R(2,H-2,W,3,"rgba(0,0,0,.2)");
 // Wände
 const wall=b.kind==="lighthouse"?"#f4f4f0":b.kind==="kraftwerk"?"#9aa0ac":b.kind==="liga"?"#3a3446":"#f4ecd8";
 R(0,roofH-2,W,H-roofH+2,wall);R(0,H-3,W,3,sh(wall,-.2));
 if(b.kind==="lighthouse")for(let y=roofH;y<H;y+=12)R(0,y,W,5,"#d23b33");
 // Dach
 R(-2,0,W+4,roofH,roof);for(let y=3;y<roofH-2;y+=4)R(-2,y,W+4,1,sh(roof,-.18));R(-2,0,W+4,2,sh(roof,.25));R(-2,roofH-2,W+4,2,sh(roof,-.35));
 // Fenster
 const wy=roofH+4,rows=Math.max(1,Math.floor((H-roofH-8)/14));
 for(let r=0;r<rows;r++)for(let i=0;i<b.w;i++){const wx=(b.x+i);if(wx===b.dx&&r===rows-1)continue;if(b.kind==="arena"||b.kind==="liga")continue;
  const lit=night&&((i*7+r*3+b.x)%3!==0);R(i*T+4,wy+r*14,8,7,lit?"#ffe68a":"#8fcff0");R(i*T+4,wy+r*14,8,1,lit?"#fff6c0":"#d6f0ff");R(i*T+7,wy+r*14,1,7,sh(wall,-.3));}
 // Tür
 const dX=(b.dx-b.x)*T;R(dX+3,H-13,10,13,"#6a4426");R(dX+3,H-13,10,2,"#4a2c16");R(dX+10,H-7,1,1,"#f2c230");
 // Schilder
 const sign=(txt,bg,fg)=>{const sx=dX-2,sy=roofH-1;R(sx+1,sy,16,9,bg);R(sx+1,sy,16,1,sh(bg,.3));g.fillStyle=fg;g.font='bold 7px "Press Start 2P",monospace';g.textAlign="center";g.textBaseline="middle";g.fillText(txt,X+sx+9,Y+sy+5);g.textAlign="left";g.textBaseline="alphabetic";};
 if(b.kind==="center")sign("+","#e04a3f","#fff");
 if(b.kind==="markt")sign("M","#3d8fd6","#fff");
 if(b.kind==="hoersaal")sign("L","#6b4ab0","#fff");
 if(b.kind==="werkstatt")sign("py","#f2c230","#2a2a30");
 if(b.kind==="lab")sign("P","#7a808c","#fff");
 if(b.kind==="arena"||b.kind==="liga"){const cx_=W/2;g.fillStyle="#fff";g.beginPath();g.arc(X+cx_,Y+roofH-6,8,0,7);g.fill();g.fillStyle=b.emb||roof;g.beginPath();g.arc(X+cx_,Y+roofH-6,6,0,7);g.fill();
  g.fillStyle="#fff";g.font='bold 7px "Press Start 2P",monospace';g.textAlign="center";g.textBaseline="middle";g.fillText(b.sym||"★",X+cx_,Y+roofH-5.5);g.textAlign="left";g.textBaseline="alphabetic";
  for(let i=0;i<b.w;i++)if(b.x+i!==b.dx){R(i*T+3,roofH+6,10,H-roofH-12,sh(wall,-.08));R(i*T+5,roofH+8,6,4,night?"#ffe68a":"#bfe3f2");}}
 if(b.kind==="kraftwerk"){R(W-12,-10,8,12,"#7a808c");R(W-11,-14,6,4,"#5a606c");g.fillStyle="#f2c230";g.font='bold 9px monospace';g.fillText("⚡",X+W/2-4,Y+roofH-3);}
 if(b.kind==="tower"){R(W/2-3,-8,6,8,roof);R(W/2-1,-12,2,4,"#f2c230");}
 if(b.kind==="lighthouse"){R(W/2-6,-6,12,8,"#3a3a48");const on=Math.floor(tm/400)%2;R(W/2-4,-4,8,4,on?"#ffe68a":"#a89060");}
}
// ---------- Kampfhintergrund ----------
function battleBg(g,W,H,kind,night){
 const sky=kind==="cave"?["#3a2e26","#5a4636"]:kind==="indoor"?["#e8e2d0","#d8ccb0"]:kind==="gym"?["#cfd6e4","#aab4c8"]:kind==="liga"?["#2a2236","#4a3a5a"]:night?["#1d2a4a","#3a4a7a"]:["#9fd6f5","#e2f4fb"];
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,sky[0]);gr.addColorStop(1,sky[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
 const ground=kind==="cave"?"#8a6e52":kind==="indoor"?"#d9a86a":kind==="gym"?"#e4e9f2":kind==="liga"?"#5a4a6a":kind==="water"?"#5aa8e8":night?"#4a7a4a":"#8fd27e";
 g.fillStyle=ground;g.fillRect(0,H*.55,W,H*.45);
 g.fillStyle=sh(ground,-.12);for(let i=0;i<12;i++)g.fillRect((i*97)%W,H*.6+(i*37)%Math.round(H*.35),18,3);
 if(kind==="grass"&&!night){g.fillStyle="#fff";[[.15,.12],[.6,.2],[.85,.08]].forEach(([a,b])=>{g.beginPath();g.ellipse(W*a,H*b,26,8,0,0,7);g.fill();});}
 if(night&&kind!=="cave"&&kind!=="indoor"&&kind!=="gym"){g.fillStyle="#fff";for(let i=0;i<30;i++)g.fillRect((i*131)%W,(i*53)%Math.round(H*.5),1,1);}
 const plat=(x,y,rx,ry)=>{g.fillStyle=sh(ground,-.22);g.beginPath();g.ellipse(x,y+3,rx,ry,0,0,7);g.fill();g.fillStyle=sh(ground,.15);g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();};
 plat(W*.72,H*.47,W*.17,H*.07);plat(W*.27,H*.88,W*.2,H*.08);
}
return {sprite,drawMon,person,LOOK,tile,building,battleBg,sh,mix,hue,rng};
})();

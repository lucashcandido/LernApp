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
const cache={};
// Monster-Sprites: Form wird in 32er-Koordinaten beschrieben und in K-facher Auflösung gerastert (K=2 → 64×64).
// Jedes Pixel kennt seine Oberflächennormale (Ellipsen = Kugeln) und sein Bauteil → Licht, Schattenwurf, Innenlinien.
function grid(sp,back,K){
 const N=32*K,R=rng(sp.seed),s=[.6,.8,1][(sp.stage||1)-1],G=new Uint8Array(N*N),NX=new Float32Array(N*N),NY=new Float32Array(N*N),PID=new Uint16Array(N*N),by=30;let pid=10,under=false;
 const put=(i,v,nx,ny,only)=>{if(only){if(!G[i])return;G[i]=v;return;}if(under){if(G[i])return;G[i]=v;NX[i]=nx;NY[i]=ny;PID[i]=1;return;}G[i]=v;NX[i]=nx;NY[i]=ny;PID[i]=pid;};
 const set=(x,y,v,only)=>{pid++;for(let j=0;j<K;j++)for(let k=0;k<K;k++){const X=Math.round(x*K)+k,Y=Math.round(y*K)+j;if(X<0||Y<0||X>=N||Y>=N)continue;put(Y*N+X,v,0,-.3,only);}};
 const ell=(cx,cy,rx,ry,v=1,only)=>{if(!only)pid++;const CX=cx*K,CY=cy*K,RX=rx*K,RY=ry*K;
  for(let y=Math.floor(CY-RY-1);y<=CY+RY+1;y++)for(let x=Math.floor(CX-RX-1);x<=CX+RX+1;x++){if(x<0||y<0||x>=N||y>=N)continue;const dx=(x+.5-CX)/RX,dy=(y+.5-CY)/RY;if(dx*dx+dy*dy<=1)put(y*N+x,v,dx*.92,dy*.92,only);}};
 const tri=(ax,ay,bx,b2,cx_,cy_,v=1)=>{pid++;ax*=K;ay*=K;bx*=K;b2*=K;cx_*=K;cy_*=K;const mx=(ax+bx+cx_)/3,my=(ay+b2+cy_)/3,sz=Math.max(Math.abs(ax-mx),Math.abs(bx-mx),Math.abs(cx_-mx),Math.abs(ay-my),Math.abs(b2-my),Math.abs(cy_-my),1);
  const minx=Math.floor(Math.min(ax,bx,cx_)),maxx=Math.ceil(Math.max(ax,bx,cx_)),miny=Math.floor(Math.min(ay,b2,cy_)),maxy=Math.ceil(Math.max(ay,b2,cy_));
  const sg=(px,py,x1,y1,x2,y2)=>(px-x2)*(y1-y2)-(x1-x2)*(py-y2);
  for(let y=miny;y<=maxy;y++)for(let x=minx;x<=maxx;x++){if(x<0||y<0||x>=N||y>=N)continue;const px=x+.5,py=y+.5,d1=sg(px,py,ax,ay,bx,b2),d2=sg(px,py,bx,b2,cx_,cy_),d3=sg(px,py,cx_,cy_,ax,ay);
   if(!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0)))put(y*N+x,v,(px-mx)/sz*.6,(py-my)/sz*.6-.15);}};
 const pair=(f)=>{f(1);f(-1);};
 let head={x:16,y:by-10*s,rx:7*s,ry:6*s},eyeY,eyeDx,body;
 const jit=k=>1+(R()-.5)*k;
 switch(sp.body){
  case "blob":body={x:16,y:by-9*s*jit(.15),rx:10*s*jit(.15),ry:9*s};pair(d=>ell(16+d*6*s,by-1,2.6*s,1.8*s,1));ell(body.x,body.y,body.rx,body.ry);head={x:16,y:body.y-2*s,rx:body.rx,ry:body.ry};break;
  case "biped":pair(d=>ell(16+d*3.8*s,by-2.5*s,2.3*s,3*s));body={x:16,y:by-8*s,rx:6.5*s*jit(.2),ry:6.5*s};ell(body.x,body.y,body.rx,body.ry);
   pair(d=>ell(16+d*(body.rx+1.5*s),by-9*s,2*s,3.6*s));head={x:16,y:by-17*s,rx:6.5*s*jit(.15),ry:5.6*s};ell(head.x,head.y,head.rx,head.ry);break;
  case "quad":pair(d=>ell(16+d*8*s,by-2.5*s,2.3*s,3*s));body={x:16,y:by-8*s,rx:11*s*jit(.12),ry:6*s};ell(body.x,body.y,body.rx,body.ry);pair(d=>ell(16+d*3.5*s,by-2*s,2.3*s,3*s));
   head={x:16,y:by-13.5*s,rx:6*s*jit(.15),ry:5.2*s};ell(head.x,head.y,head.rx,head.ry);break;
  case "bird":body={x:16,y:by-9*s,rx:7*s,ry:8*s*jit(.12)};pair(d=>ell(16+d*9.5*s,by-11*s,3.6*s,6.5*s));ell(body.x,body.y,body.rx,body.ry);
   pair(d=>ell(16+d*3*s,by-.8*s,1.6*s,1.4*s,4));head={x:16,y:by-17.5*s,rx:5.6*s,ry:5*s};ell(head.x,head.y,head.rx,head.ry);break;
  case "serpent":ell(16,by-2.6*s,10.5*s,3.2*s);ell(16,by-7*s,8*s,3.2*s);ell(16,by-11.5*s,4.5*s,4*s);body={x:16,y:by-7*s,rx:8*s,ry:5*s};
   head={x:16,y:by-17*s,rx:6.2*s*jit(.15),ry:4.6*s};ell(head.x,head.y,head.rx,head.ry);break;
  default:/* floater */body={x:16,y:by-13*s,rx:9*s*jit(.12),ry:9*s};for(let i=-3;i<=3;i++)ell(16+i*2.6*s,by-4.5*s,1.7*s,(2.4+(i&1))*s);ell(body.x,body.y,body.rx,body.ry);
   pair(d=>ell(16+d*(body.rx+1.2*s),by-13*s,2*s,3*s));head={x:16,y:body.y-1*s,rx:body.rx,ry:body.ry};
 }
 eyeY=head.y-(sp.body==="blob"||sp.body==="floater"?2*s:.5*s);eyeDx=Math.max(2.2,head.rx*.45);
 const F=rng(sp.line||sp.seed),ear=Math.floor(F()*5),pat=Math.floor(F()*4),spikes=F()<.45,eye=Math.floor(F()*3),crest=F()<.5,mouth=Math.floor(F()*3);
 const top=head.y-head.ry;
 if(ear===1)pair(d=>tri(16+d*(head.rx*.35),top+2,16+d*(head.rx*.95),top+2,16+d*head.rx*.8,top-4*s-(sp.stage>1?2*s:0),1));
 if(ear===2)pair(d=>ell(16+d*head.rx*.7,top+.5,2.3*s,2.3*s,1));
 if(ear===3)pair(d=>tri(16+d*head.rx*.3,top+2,16+d*head.rx*.6,top+2,16+d*(head.rx*.6+2*s),top-3*s-(sp.stage-1)*2*s,3));
 if(ear===4)pair(d=>{const n=Math.round(4*s+2);for(let i=0;i<n*K;i++){const t=i/K;ell(16+d*(head.rx*.35+t*.35),top-t,.55,.55,3);}ell(16+d*(head.rx*.35+(4*s+2)*.35),top-(4*s+2),1.4,1.4,2);});
 // Schwanz (hinter dem Körper, je Linie gleich)
 const tail=sp.body==="floater"||sp.body==="serpent"?0:Math.floor(F()*4);
 if(tail){under=true;const n=4+sp.stage*2;let tx=16+body.rx*.55,ty=body.y+body.ry*.35;
  for(let i=0;i<n;i++){const t=i/n,r=(2.2-1.2*t)*s+.3;tx=Math.min(29.5-r,tx+(1.15-t*(tail===1?1.9:.7))*s);ty-=(.15+t*(tail===1?1.5:1.05))*s;ell(tx,ty,r,r,i>n-3&&tail!==1?2:1);}
  if(tail===2)tri(tx-2*s,ty+1*s,tx+2.4*s,ty-.4*s,tx+.6*s,ty-4.2*s,2);
  if(tail===3){ell(tx,ty-1.2*s,2.2*s,3*s,4);ell(tx,ty-.6*s,1.2*s,1.8*s,2);}
  under=false;}
 // Krallen an den Füßen
 if(!back&&(sp.body==="biped"||sp.body==="quad"))pair(d=>{const fx=sp.body==="biped"?16+d*3.8*s:16+d*3.5*s,fy=by-.6*s;for(let j=-1;j<=1;j++)ell(fx+j*.9*s,fy,.35*s+.2,.55*s+.2,3);});
 if(crest&&sp.stage>=2)tri(16-2*s,top+2,16+2*s,top+2,16,top-4*s-(sp.stage-2)*2*s,2);
 if(spikes)pair(d=>{for(let k=0;k<sp.stage+1;k++){const yy=body.y-body.ry*.6+k*3*s;tri(16+d*(body.rx-1),yy,16+d*(body.rx-1),yy+2.5*s,16+d*(body.rx+2.2*s),yy+1,1);}});
 if(sp.stage>=3&&sp.body!=="floater")pair(d=>tri(16+d*head.rx*.9,head.y,16+d*(head.rx+2.5*s),head.y-3*s,16+d*head.rx*.6,head.y-head.ry*.6,2));
 // Muster (färben nur, Normale bleibt)
 if(!back&&pat===0)ell(body.x,body.y+body.ry*.25,body.rx*.55,body.ry*.55,2,true);
 if(pat===1)for(let Y=Math.floor((body.y-body.ry)*K);Y<(body.y+body.ry)*K;Y++){if(Math.floor(Y/K)%3!==Math.floor(body.y-body.ry)%3)continue;for(let X=0;X<N;X++){const i=Y*N+X;if(Y>=0&&Y<N&&G[i]===1&&Math.abs((X+.5)/K-16)>1)G[i]=2;}}
 if(pat===2){const P=rng((sp.line||sp.seed)+5);for(let i=0;i<3+sp.stage;i++){const ox=P()*body.rx*.8,oy=(P()-.5)*body.ry*1.2;pair(d=>ell(16+d*ox,body.y+oy,1.2*s+.4,1.2*s+.4,2,true));}}
 if(pat===3)for(let Y=Math.floor((eyeY-1.5*s)*K);Y<=(eyeY+1.2*s)*K;Y++)for(let X=0;X<N;X++){const i=Y*N+X;if(Y>=0&&Y<N&&G[i]===1)G[i]=2;}
 if(sp.body==="bird"&&!back)tri(16-1.6*s,head.y+1*s,16+1.6*s,head.y+1*s,16,head.y+3.6*s,4);
 return {G,NX,NY,PID,N,eyeY,eyeDx,eye,mouth,s,head};
}
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v/16-.47);
const LX=-.5,LY=-.72,LZ=.48;// Licht von oben links vorn
function ramp(base){// 6 Töne mit Farbverschiebung: Schatten kühl, Lichter warm
 return [mix(base,"#1c1238",.62),mix(base,"#2b2350",.42),mix(base,"#3a3060",.2),base,mix(base,"#fff4d6",.26),mix(base,"#fffbea",.58)];}
function sprite(sp,back,shiny,K=2){
 const k=sp.seed+"|"+(sp.stage||1)+"|"+(back?1:0)+"|"+(shiny?1:0)+"|"+K;if(cache[k])return cache[k];
 const {G,NX,NY,PID,N,eyeY,eyeDx,eye,mouth,s,head}=grid(sp,back,K),c=document.createElement("canvas");c.width=c.height=N;const g=c.getContext("2d");
 let col=sp.col,col2=sp.col2;if(shiny){col=hue(col,150);col2=hue(col2,150);}
 const ramps={1:ramp(col),2:ramp(col2),3:ramp("#3a3448"),4:ramp("#f2b234")};
 const img=g.createImageData(N,N),D=img.data;
 const at=(x,y)=>x<0||y<0||x>=N||y>=N?0:G[y*N+x],pd=(x,y)=>x<0||y<0||x>=N||y>=N?0:PID[y*N+x];
 const px=(x,y,hexc,a=255)=>{const i=(y*N+x)*4,h=hex(hexc);D[i]=h[0];D[i+1]=h[1];D[i+2]=h[2];D[i+3]=a;};
 const OL="#160e20";
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,v=G[i];
  if(!v){// Außenkontur: oben/links etwas heller (selektive Kontur)
   let nb=0,dir=0;if(at(x+1,y)){nb=at(x+1,y);dir=1;}else if(at(x,y+1)){nb=at(x,y+1);dir=1;}else if(at(x-1,y)){nb=at(x-1,y);}else if(at(x,y-1)){nb=at(x,y-1);}
   if(nb){const b=ramps[nb][3];px(x,y,mix(b,OL,dir?.62:.8));}continue;}
  let nx=NX[i],ny=NY[i];const nz=Math.sqrt(Math.max(.05,1-nx*nx-ny*ny));
  let l=(nx*LX+ny*LY+nz*LZ)*.9+.18;if(back)l-=.08;
  // Schattenwurf: liegt ein späteres Bauteil direkt darüber, fällt Schatten
  const me=PID[i];for(let d=1;d<=2*K;d++){const q=pd(x,y-d);if(q>me&&at(x,y-d)){l-=.32-d*.04;break;}}
  l+=BAYER[(y&3)*4+(x&3)]*.05;
  let t=l<.08?0:l<.28?1:l<.5?2:l<.78?3:l<.95?4:5;
  // Glanzpunkt nur klein
  if(t===5&&(nx*LX+ny*LY)<.42)t=4;
  // Innenlinie: Nachbar gehört zu einem darüberliegenden Bauteil
  const q=[pd(x+1,y),pd(x-1,y),pd(x,y+1),pd(x,y-1)];let inner=false;for(let j=0;j<4;j++)if(q[j]>me+0&&q[j]!==me&&[at(x+1,y),at(x-1,y),at(x,y+1),at(x,y-1)][j]){inner=true;break;}
  const r=ramps[v]||ramps[1];
  px(x,y,inner?mix(r[Math.max(0,t-1)],OL,.55):r[t]);}
 g.putImageData(img,0,0);
 if(!back){const ey=eyeY*K;
  const E=(x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();};
  g.save();if(K===1){g.imageSmoothingEnabled=false;}
  const iris=["#2f6ee0","#d8483a","#2aa060","#8a4ae0","#e09a20","#1aa0b0"][Math.abs(sp.lineSeed||sp.seed)%6],irisD=mix(iris,"#120a1a",.5);
  [-1,1].forEach(d=>{const ex=(16+d*eyeDx)*K,r=Math.max(1.8,Math.min(4,head.rx*.27))*K/2*1.15;
   if(K===1){// kleine Variante: klare Pixel
    const X=Math.round(ex)-(d<0?1:0),Y=Math.round(ey);
    if(eye===1){g.fillStyle="#141018";g.fillRect(X-1,Y,3,1);g.fillRect(X,Y-1,1,1);}
    else{g.fillStyle="#fff";g.fillRect(X-1,Y-1,3,3);g.fillStyle="#141018";g.fillRect(X,Y-1,2,3);g.fillStyle="#fff";g.fillRect(X+(d<0?0:1),Y-1,1,1);}return;}
   if(eye===1){// fröhliche Bögen
    g.strokeStyle="#1a1020";g.lineWidth=K*.9;g.lineCap="round";g.beginPath();g.arc(ex,ey+r*.35,r*.9,Math.PI*1.12,Math.PI*1.88);g.stroke();return;}
   if(eye===2){// entschlossen: schmal, mit Braue
    E(ex,ey,r*.72,r*1.05,"#1a1020");E(ex,ey+r*.15,r*.5,r*.78,irisD);E(ex-r*.18,ey-r*.35,r*.22,r*.26,"#fff");
    g.strokeStyle="#1a1020";g.lineWidth=K*.8;g.lineCap="round";g.beginPath();g.moveTo(ex-d*r*1.1,ey-r*1.55);g.lineTo(ex+d*r*.7,ey-r*1.15);g.stroke();return;}
   // große runde Augen mit Iris und zwei Glanzlichtern
   E(ex,ey,r*1.12+.6,r*1.32+.6,"#1a1020");E(ex,ey,r*1.02,r*1.22,"#ffffff");
   E(ex+d*r*.12,ey+r*.18,r*.78,r*.98,irisD);E(ex+d*r*.12,ey+r*.3,r*.6,r*.66,iris);E(ex+d*r*.12,ey+r*.2,r*.36,r*.5,"#120a1a");
   E(ex-r*.3,ey-r*.38,r*.32,r*.32,"#fff");E(ex+r*.35,ey+r*.55,r*.14,r*.14,"rgba(255,255,255,.85)");});
  if(K>1){const my=(eyeY+2.6*s+1)*K,mc="#3a1424";g.lineCap="round";g.lineJoin="round";
   if(mouth===0){g.strokeStyle=mc;g.lineWidth=K*.8;g.beginPath();g.moveTo(16*K-K*1.6,my);g.quadraticCurveTo(16*K-K*.8,my+K*.9,16*K,my);g.quadraticCurveTo(16*K+K*.8,my+K*.9,16*K+K*1.6,my);g.stroke();}
   else if(mouth===1){g.fillStyle=mc;g.beginPath();g.moveTo(16*K-K*2.2,my-K*.3);g.quadraticCurveTo(16*K,my+K*3.2,16*K+K*2.2,my-K*.3);g.closePath();g.fill();
    g.fillStyle="#e86a7a";g.beginPath();g.ellipse(16*K,my+K*1.25,K*1.1,K*.6,0,0,7);g.fill();g.fillStyle="#fff";g.fillRect(16*K-K*1.7,my-K*.25,K*.7,K*.7);g.fillRect(16*K+K*1,my-K*.25,K*.7,K*.7);}
   else{g.strokeStyle=mc;g.lineWidth=K*.8;g.beginPath();g.moveTo(16*K-K*1.8,my-K*.5);g.quadraticCurveTo(16*K-K*.9,my+K*.8,16*K,my);g.quadraticCurveTo(16*K+K*.9,my+K*.8,16*K+K*1.8,my-K*.5);g.stroke();}
   g.fillStyle="rgba(255,120,150,.42)";[-1,1].forEach(d=>{g.beginPath();g.ellipse((16+d*(eyeDx+1.9))*K,(eyeY+1.9)*K,K*1.3,K*.7,0,0,7);g.fill();});}
  else{const my=Math.round(eyeY+2.6*s+1);g.fillStyle="#3a1e28";g.fillRect(15,my,2,1);}
  g.restore();}
 cache[k]=c;return c;
}
function drawMon(ctx,sp,x,y,size,o={}){const K=size>48?2:1,c=sprite(sp,o.back,o.shiny,K);ctx.save();ctx.imageSmoothingEnabled=false;
 if(o.flip){ctx.translate(x+size,y);ctx.scale(-1,1);x=0;y=0;}
 if(o.sq){const sq=o.sq;ctx.translate(x+size/2,y+size);ctx.scale(1/Math.sqrt(sq),sq);ctx.translate(-(x+size/2),-(y+size));}
 if(o.alpha!=null)ctx.globalAlpha=o.alpha;if(o.white){ctx.filter="brightness(0) invert(1)";}if(o.tint){ctx.filter=o.tint;}
 ctx.drawImage(c,x,y,size,size);ctx.restore();}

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
 const tall=b.kind==="tower"||b.kind==="lighthouse",roofH=Math.round(H*(tall?.25:.48)),roof=b.roof||"#d0584a",OL="#1e1a24";
 const wall=b.kind==="lighthouse"?"#f4f4f0":b.kind==="kraftwerk"?"#9aa0ac":b.kind==="liga"?"#3a3446":b.kind==="arena"?"#e8e2d4":"#f4ecd8";
 // Wandkörper mit Kontur, Verlauf, Verschalung, Ecken, Sockel
 R(-1,roofH-3,W+2,H-roofH+4,OL);
 const wg=g.createLinearGradient(0,Y+roofH,0,Y+H);wg.addColorStop(0,sh(wall,.08));wg.addColorStop(1,sh(wall,-.1));g.fillStyle=wg;g.fillRect(X,Y+roofH-2,W,H-roofH+2);
 for(let y=roofH+3;y<H-4;y+=4)R(0,y,W,1,sh(wall,-.06));
 R(0,roofH-2,2,H-roofH+2,sh(wall,.14));R(W-3,roofH-2,3,H-roofH+2,sh(wall,-.16));
 R(0,H-4,W,4,sh(wall,-.32));for(let x=2;x<W;x+=6)R(x,H-4,1,4,sh(wall,-.42));R(0,H-4,W,1,sh(wall,-.2));
 if(b.kind==="lighthouse")for(let y=roofH;y<H-4;y+=12){R(0,y,W,5,"#d23b33");R(0,y,W,1,"#e86a5a");}
 // Dach: Überstand, Schindeln, First, Traufe, Schattenkante
 R(-4,-1,W+8,roofH+2,OL);
 const rg=g.createLinearGradient(0,Y,0,Y+roofH);rg.addColorStop(0,sh(roof,.12));rg.addColorStop(1,sh(roof,-.12));g.fillStyle=rg;g.fillRect(X-3,Y,W+6,roofH);
 for(let r=0,y=3;y<roofH-3;y+=4,r++){R(-3,y,W+6,1,sh(roof,-.28));for(let x=-3+(r%2)*4;x<W+3;x+=8)R(x,y-3,1,3,sh(roof,-.16));R(-3,y+1,W+6,1,sh(roof,.08));}
 R(-3,0,W+6,2,sh(roof,.32));R(-3,roofH-3,W+6,3,sh(roof,-.42));R(-3,roofH-3,W+6,1,sh(roof,-.2));
 const lg=g.createLinearGradient(X,0,X+W,0);lg.addColorStop(0,"rgba(255,255,255,.12)");lg.addColorStop(1,"rgba(0,0,0,.12)");g.fillStyle=lg;g.fillRect(X-3,Y,W+6,roofH);
 R(0,roofH,W,3,"rgba(0,0,0,.16)");
 if(b.kind==="home"||b.kind==="house"||b.kind==="center"){const cx_=W-14;R(cx_-1,-8,9,10,OL);R(cx_,-7,7,9,"#a85a3a");R(cx_,-7,7,2,"#c87a5a");R(cx_+5,-7,2,9,"#8a4a2a");}
 // Fenster mit Rahmen, Glas, Spiegelung, Sims
 const wy=roofH+5,rows=Math.max(1,Math.floor((H-roofH-9)/14));
 for(let r=0;r<rows;r++)for(let i=0;i<b.w;i++){const wx=(b.x+i);if(wx===b.dx&&r===rows-1)continue;if(b.kind==="arena"||b.kind==="liga")continue;
  const lit=night&&((i*7+r*3+b.x)%3!==0),x0=i*T+3,y0=wy+r*14;
  R(x0-1,y0-1,12,10,OL);R(x0,y0,10,8,"#fdfaf2");const gl=g.createLinearGradient(X+x0,Y+y0,X+x0+8,Y+y0+7);if(lit){gl.addColorStop(0,"#fff6c0");gl.addColorStop(1,"#f8c860");}else{gl.addColorStop(0,"#c8ecfc");gl.addColorStop(1,"#5aa2dc");}
  g.fillStyle=gl;g.fillRect(X+x0+1,Y+y0+1,8,6);R(x0+5,y0+1,1,6,"#fdfaf2");R(x0+1,y0+3,8,1,"#fdfaf2");
  if(!lit){R(x0+2,y0+2,1,1,"rgba(255,255,255,.9)");R(x0+3,y0+1,1,1,"rgba(255,255,255,.6)");R(x0+7,y0+5,1,1,"rgba(255,255,255,.5)");}
  R(x0-1,y0+8,12,2,sh(wall,-.3));R(x0-1,y0+8,12,1,sh(wall,.1));
  if((b.kind==="home"||b.kind==="house")&&((i+b.x)%2===0)&&r===rows-1){R(x0,y0+10,10,2,"#7a4a24");[1,4,7].forEach(k=>{R(x0+k,y0+9,2,1,["#f75a6a","#f2c230","#ef7fb1"][(k+i)%3]);});}}
 // Tür mit Rahmen, Füllungen, Stufe, ggf. Vordach
 const dX=(b.dx-b.x)*T;R(dX+2,H-15,12,15,OL);const dg=g.createLinearGradient(0,Y+H-14,0,Y+H);dg.addColorStop(0,"#8a5a32");dg.addColorStop(1,"#5a3416");g.fillStyle=dg;g.fillRect(X+dX+3,Y+H-14,10,14);
 R(dX+4,H-12,3,4,"#6a4020");R(dX+9,H-12,3,4,"#6a4020");R(dX+4,H-6,3,4,"#6a4020");R(dX+9,H-6,3,4,"#6a4020");R(dX+11,H-8,1,2,"#f2c230");R(dX+3,H-14,10,1,"#a87448");
 R(dX+1,H-1,14,1,"#b8b0a0");
 if(b.kind==="center"||b.kind==="markt"){const aw=b.kind==="center"?"#e04a3f":"#3d8fd6";for(let k=0;k<16;k+=4){R(dX+k,H-19,4,3,k%8?"#fff":aw);}R(dX,H-16,16,1,"rgba(0,0,0,.25)");}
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
// ---------- Oberwelt v2: vorgerenderte Karte mit Bodentexturen, Kanten, Schatten, Objekten und Lichtquellen ----------
const H32=(x,y,k=0)=>{let h=(x*374761393+y*668265263+k*2246822519)|0;h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967296;};
const texC={};
function tex(key,f){if(texC[key])return texC[key];const c=document.createElement("canvas");c.width=c.height=16;f(c.getContext("2d"));return texC[key]=c;}
function noiseFill(g,cols,seed,w=16,h=16,ox=0,oy=0){for(let y=0;y<h;y++)for(let x=0;x<w;x++){const r=(H32(x>>1,y>>1,seed)*.7+H32(x,y,seed+1)*.3);g.fillStyle=cols[r<.62?0:r<.84?1:r<.95?2:3];g.fillRect(x,y,1,1);}}
const GP={g:["#8cd068","#88cb64","#92d46e","#7fc25c"],gd:"#5e9e46",gl:"#b4e88a",t:["#4f9e3a","#468f34"],p:["#ead5a0","#e6cf98","#eedaa8","#dcc48a"],z:["#f3e3ac","#ead8a0","#f8ecc4","#dcc690"],
 w:["#4a94de","#3f86d0","#5aa6ea"],cf:["#b8986e","#ad8c64","#c4a47a","#9a7c56"],cw:["#7a5e44","#6e5440","#86684c"]};
function grassTex(v){return tex("g"+v,g=>{noiseFill(g,GP.g,v*17);const R=rng(v*31+7);for(let i=0;i<3+v%3;i++){const x=Math.floor(R()*14)+1,y=Math.floor(R()*13)+2;g.fillStyle=GP.gd;g.fillRect(x,y,1,2);g.fillRect(x+1,y-1,1,2);g.fillStyle=GP.gl;g.fillRect(x+1,y-1,1,1);}
 if(v===5){g.fillStyle="#f4f0e0";g.fillRect(4,10,1,1);g.fillStyle="#f2c230";g.fillRect(11,5,1,1);}if(v===6){g.fillStyle="#b8b4a8";g.fillRect(9,12,2,1);g.fillStyle="#d8d4c8";g.fillRect(9,11,1,1);}});}
const GROUNDISH=new Set([".",",","f","T","h","^","F","s","R","l","Y","B","D","N","n","u"]);
function groundTile(g,t,X,Y,x,y,nb,env){
 const v=Math.floor(H32(x,y,3)*7),D=(img)=>g.drawImage(img,X,Y);
 const fringe=(col,dark,test)=>{// Grasüberhang auf angrenzende Pfad/Sand-Kacheln
  [[0,-1],[0,1],[-1,0],[1,0]].forEach(([dx,dy])=>{const n=nb(x+dx,y+dy);if(!test(n))return;for(let i=0;i<16;i++){const d=1+Math.floor(H32(x*16+i,y*16+dx*7+dy*3,9)*2.4);
   for(let k=0;k<d;k++){const px=dx?(dx<0?k:15-k):i,py=dy?(dy<0?k:15-k):i;g.fillStyle=k===d-1?dark:col;g.fillRect(X+px,Y+py,1,1);}}});};
 const isG=n=>GROUNDISH.has(n);
 switch(t){
  case "=":D(tex("p"+v,gg=>{noiseFill(gg,GP.p,40+v);const R=rng(v+90);for(let i=0;i<2;i++){const x=Math.floor(R()*13)+1,y=Math.floor(R()*13)+1;gg.fillStyle="#b89c66";gg.fillRect(x,y,2,1);gg.fillStyle="#fff4d4";gg.fillRect(x,y-1,1,1);}}));fringe(GP.g[0],GP.gd,isG);break;
  case "z":D(tex("z"+v,gg=>{noiseFill(gg,GP.z,60+v);if(v%3===0){gg.fillStyle="#f4c4b0";gg.fillRect(5,6,2,1);}}));fringe(GP.g[0],GP.gd,isG);break;
  case "~":{const tw=(gg)=>{const gr=gg.createLinearGradient(0,0,0,16);gr.addColorStop(0,GP.w[2]);gr.addColorStop(1,GP.w[1]);gg.fillStyle=gr;gg.fillRect(0,0,16,16);};D(tex("w",tw));
   const n=[nb(x,y-1),nb(x,y+1),nb(x-1,y),nb(x+1,y)].map(q=>q!=="~"&&q!==undefined);
   if(n[0]){g.fillStyle="rgba(20,50,90,.35)";g.fillRect(X,Y,16,3);g.fillStyle="#3a6a3a";g.fillRect(X,Y,16,1);}
   if(n[2]){g.fillStyle="rgba(20,50,90,.25)";g.fillRect(X,Y,2,16);}if(n[3]){g.fillStyle="rgba(20,50,90,.25)";g.fillRect(X+14,Y,2,16);}
   if(n[1]){g.fillStyle="#d8ecf8";g.fillRect(X,Y+15,16,1);}break;}
  case ":":D(tex("cf"+v,gg=>{noiseFill(gg,GP.cf,70+v);if(v%2){gg.fillStyle="#7a6048";gg.fillRect(4,9,2,1);gg.fillStyle="#d4b48a";gg.fillRect(4,8,1,1);}}));break;
  case "X":D(tex("cw"+v,gg=>{noiseFill(gg,GP.cw,80+v);gg.fillStyle="#9a7c5a";gg.fillRect(0,0,16,2);gg.fillStyle="#86684c";gg.fillRect(0,2,16,1);const R=rng(v+3);for(let i=0;i<3;i++){const x=Math.floor(R()*12),y=4+Math.floor(R()*9);gg.fillStyle="#5a4230";gg.fillRect(x,y,4,1);gg.fillStyle="#9a7c5a";gg.fillRect(x,y-1,3,1);}gg.fillStyle="#3e3024";gg.fillRect(0,15,16,1);}));
   if(nb(x,y+1)===":"){g.fillStyle="rgba(0,0,0,.25)";g.fillRect(X,Y+14,16,2);}break;
  case "w":D(tex("wd"+(y%2),gg=>{const gr=gg.createLinearGradient(0,0,0,8);gr.addColorStop(0,"#e2b47a");gr.addColorStop(1,"#cf9c62");gg.fillStyle=gr;gg.fillRect(0,0,16,8);gg.fillRect(0,8,16,8);
   const g2=gg.createLinearGradient(0,8,0,16);g2.addColorStop(0,"#e2b47a");g2.addColorStop(1,"#cf9c62");gg.fillStyle=g2;gg.fillRect(0,8,16,8);gg.fillStyle="#a8743c";gg.fillRect(0,7,16,1);gg.fillRect(0,15,16,1);
   gg.fillStyle="#f0c890";gg.fillRect(0,0,16,1);gg.fillRect(0,8,16,1);const o=(y%2)*8;gg.fillStyle="#a8743c";gg.fillRect((o+3)%16,0,1,7);gg.fillRect((o+11)%16,8,1,7);gg.fillStyle="rgba(120,70,30,.25)";gg.fillRect((o+7)%16,3,3,1);gg.fillRect((o+1)%16,11,4,1);}));break;
  case "x":D(tex("wall",gg=>{const gr=gg.createLinearGradient(0,0,0,12);gr.addColorStop(0,"#fbf4e2");gr.addColorStop(1,"#ece0c4");gg.fillStyle=gr;gg.fillRect(0,0,16,12);for(let i=0;i<16;i+=4){gg.fillStyle="rgba(200,180,140,.3)";gg.fillRect(i,0,1,12);}
   gg.fillStyle="#c8b48c";gg.fillRect(0,12,16,3);gg.fillStyle="#e2d2a8";gg.fillRect(0,12,16,1);gg.fillStyle="#9a8660";gg.fillRect(0,15,16,1);}));
   if(H32(x,y,5)<.34){g.fillStyle="#fff";g.fillRect(X+2,Y+2,12,8);const gr=g.createLinearGradient(X+3,Y+3,X+13,Y+9);gr.addColorStop(0,"#bfe6fa");gr.addColorStop(1,"#7cc0ec");g.fillStyle=gr;g.fillRect(X+3,Y+3,10,6);g.fillStyle="rgba(255,255,255,.7)";g.fillRect(X+4,Y+4,2,1);g.fillRect(X+4,Y+5,1,1);g.fillStyle="#fff";g.fillRect(X+7,Y+3,1,6);g.fillStyle="#d8c8a0";g.fillRect(X+2,Y+10,12,1);}break;
  case "k":{const n=[nb(x,y-1)==="k",nb(x,y+1)==="k",nb(x-1,y)==="k",nb(x+1,y)==="k"];g.fillStyle="#c84a4a";g.fillRect(X,Y,16,16);g.fillStyle="#d85a5a";for(let i=0;i<16;i+=4)for(let j=0;j<16;j+=4)if(((i+j)/4)%2===0)g.fillRect(X+i+1,Y+j+1,2,2);
   g.fillStyle="#f2c230";if(!n[0])g.fillRect(X,Y+1,16,1);if(!n[1])g.fillRect(X,Y+14,16,1);if(!n[2])g.fillRect(X+1,Y,1,16);if(!n[3])g.fillRect(X+14,Y,1,16);
   g.fillStyle="#8a2a2a";if(!n[0])g.fillRect(X,Y,16,1);if(!n[1])g.fillRect(X,Y+15,16,1);if(!n[2])g.fillRect(X,Y,1,16);if(!n[3])g.fillRect(X+15,Y,1,16);break;}
  case "g":{g.fillStyle=(x+y)%2?"#d4dbe8":"#e8edf5";g.fillRect(X,Y,16,16);g.fillStyle="rgba(255,255,255,.55)";g.fillRect(X,Y,16,1);g.fillRect(X,Y,1,16);g.fillStyle="rgba(120,130,160,.25)";g.fillRect(X,Y+15,16,1);g.fillRect(X+15,Y,1,16);
   if((x+y)%2===0){g.fillStyle="rgba(255,255,255,.35)";g.fillRect(X+3,Y+3,3,1);}break;}
  case "n":D(tex("n"+v,gg=>{noiseFill(gg,["#6a8a5a","#62824f","#749664","#56764a"],110+v);}));break;
  case "u":D(tex("n"+v,gg=>{noiseFill(gg,["#6a8a5a","#62824f","#749664","#56764a"],110+v);}));g.fillStyle="#3e5a6a";g.beginPath();g.ellipse(X+8,Y+8,7,5,0,0,7);g.fill();g.fillStyle="#6a8aaa";g.beginPath();g.ellipse(X+8,Y+7.5,6,4,0,0,7);g.fill();g.fillStyle="rgba(255,255,255,.5)";g.fillRect(X+5,Y+6,3,1);break;
  case ",":D(tex("tg"+v,gg=>noiseFill(gg,["#4a9636","#468f33","#52a03c","#3e8530"],130+v)));break;
  case "N":D(tex("n"+v,gg=>noiseFill(gg,["#4a6a3e","#46643a","#527444","#3e5a34"],150+v)));break;
  default:
   if(GROUNDISH.has(t)||t==="."){const gr=nb(x,y)==="N"?null:1;if(t==="n"||t==="N")D(tex("n"+v,gg=>noiseFill(gg,["#6a8a5a","#62824f","#749664","#56764a"],110+v)));else if(env&&env.cave&&t==="o")D(tex("cf"+v,gg=>noiseFill(gg,GP.cf,70+v)));else D(grassTex(v));}
   else tile(g,t,X,Y,x,y,0,env);// alte Innenraum-Kacheln
 }}
// Schattenwurf (Licht von oben links → Schatten nach rechts unten)
function shadowTile(g,t,X,Y){g.fillStyle="rgba(10,40,20,.22)";
 if(t==="T"){g.beginPath();g.ellipse(X+10,Y+15,8,3.5,0,0,7);g.fill();}
 else if(t==="R"||t==="o"){g.beginPath();g.ellipse(X+9.5,Y+14.5,7,2.5,0,0,7);g.fill();}
 else if(t==="h"){g.fillRect(X+2,Y+14,15,3);}
 else if(t==="F"||t==="s"||t==="l"){g.fillRect(X+3,Y+14,10,2);}}
function objTile(g,t,X,Y,x,y,env){const v=H32(x,y,7);
 const circ=(cx,cy,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(X+cx,Y+cy,r,0,7);g.fill();};
 switch(t){
  case "T":{// Baum: Stamm + Kronenhaufen mit Kontur und drei Lichtstufen, ragt oben über die Kachel hinaus
   const ol="#173d22",dk="#2a6e36",md="#3f9448",lt="#62b956",hi="#98dc78";const sx=v<.5?0:1;
   g.fillStyle=ol;g.fillRect(X+5,Y+10,6,6);g.fillStyle="#7a4a24";g.fillRect(X+6,Y+10,4,5);g.fillStyle="#9a6434";g.fillRect(X+6,Y+10,1,5);g.fillStyle="#5a3416";g.fillRect(X+9,Y+10,1,5);
   const blobs=[[8,5,8],[4+sx,7,5],[12-sx,7,5],[8,2,6]];blobs.forEach(([a,b,r])=>circ(a,b,r+1,ol));blobs.forEach(([a,b,r])=>circ(a,b,r,dk));
   [[7,4,6.2],[4.5+sx,6,3.8],[11,5.5,3.8],[7.5,1.5,4.6]].forEach(([a,b,r])=>circ(a,b,r,md));[[6,2.5,3.6],[4.5,5,2.2],[10,3,2.4]].forEach(([a,b,r])=>circ(a,b,r,lt));
   g.fillStyle=hi;g.fillRect(X+5,Y-1,2,1);g.fillRect(X+4,Y,1,1);g.fillRect(X+9,Y+1,2,1);
   g.fillStyle="rgba(10,40,20,.25)";g.fillRect(X+3,Y+9,10,1);break;}
  case "h":{const ol="#173d22";g.fillStyle=ol;g.fillRect(X,Y+3,16,12);g.fillStyle="#2f7a34";g.fillRect(X,Y+4,16,10);
   for(let i=0;i<4;i++){circ(2+i*4,6,3.2,"#3f9448");circ(1.5+i*4,5.2,1.8,"#62b956");}g.fillStyle="#24602a";g.fillRect(X,Y+12,16,2);g.fillStyle=ol;g.fillRect(X,Y+14,16,1);break;}
  case "R":{g.fillStyle="#2e2a36";g.beginPath();g.ellipse(X+8,Y+10,7.6,6,0,0,7);g.fill();const gr=g.createRadialGradient(X+6,Y+7,1,X+8,Y+10,8);gr.addColorStop(0,"#c4c0cc");gr.addColorStop(.5,"#8e8a9a");gr.addColorStop(1,"#5e5a6a");
   g.fillStyle=gr;g.beginPath();g.ellipse(X+8,Y+10,6.6,5,0,0,7);g.fill();g.fillStyle="#e4e0ec";g.fillRect(X+5,Y+7,2,1);g.fillStyle="#5e5a6a";g.fillRect(X+9,Y+11,3,1);break;}
  case "o":{g.fillStyle="#2e2418";g.beginPath();g.arc(X+8,Y+9,7.6,0,7);g.fill();const gr=g.createRadialGradient(X+6,Y+6,1,X+8,Y+9,8);gr.addColorStop(0,"#c8b498");gr.addColorStop(.6,"#8a7660");gr.addColorStop(1,"#5a4a3a");g.fillStyle=gr;g.beginPath();g.arc(X+8,Y+9,6.6,0,7);g.fill();
   g.fillStyle="#4a3a2a";g.fillRect(X+8,Y+6,1,4);g.fillRect(X+9,Y+9,2,1);break;}
  case "F":{const ol="#4a2a14",post=(a)=>{g.fillStyle=ol;g.fillRect(X+a-1,Y+3,4,12);g.fillStyle="#c08a50";g.fillRect(X+a,Y+4,2,10);g.fillStyle="#e8c08a";g.fillRect(X+a,Y+4,1,10);};
   g.fillStyle=ol;g.fillRect(X,Y+5,16,4);g.fillRect(X,Y+10,16,4);g.fillStyle="#d8a86a";g.fillRect(X,Y+6,16,2);g.fillRect(X,Y+11,16,2);g.fillStyle="#f0c890";g.fillRect(X,Y+6,16,1);g.fillRect(X,Y+11,16,1);post(1);post(13);break;}
  case "s":{const ol="#3a2210";g.fillStyle=ol;g.fillRect(X+6,Y+8,4,8);g.fillStyle="#7a4a24";g.fillRect(X+7,Y+8,2,7);g.fillStyle=ol;g.fillRect(X+1,Y+1,14,10);g.fillStyle="#b07848";g.fillRect(X+2,Y+2,12,8);g.fillStyle="#e2b47a";g.fillRect(X+3,Y+3,10,6);
   g.fillStyle="#f4d4a0";g.fillRect(X+3,Y+3,10,1);g.fillStyle="#8a5a32";g.fillRect(X+4,Y+5,8,1);g.fillRect(X+4,Y+7,6,1);break;}
  case "l":{const on=env&&env.night;g.fillStyle="#1d1a26";g.fillRect(X+6,Y+3,4,13);g.fillStyle="#4a4a5a";g.fillRect(X+7,Y+4,2,11);g.fillStyle="#6a6a7a";g.fillRect(X+7,Y+4,1,11);g.fillStyle="#1d1a26";g.fillRect(X+4,Y-2,8,6);g.fillRect(X+6,Y+14,4,2);
   g.fillStyle=on?"#ffe68a":"#e8e4d0";g.fillRect(X+5,Y-1,6,4);g.fillStyle=on?"#fffbe0":"#fff";g.fillRect(X+5,Y-1,2,1);g.fillStyle="#3a3a48";g.fillRect(X+4,Y-3,8,1);break;}
  case "Y":{g.fillStyle="#2a2a33";g.beginPath();g.arc(X+8,Y+9,7.6,0,7);g.fill();g.fillStyle="#9a9aa8";g.beginPath();g.arc(X+8,Y+9,6.8,0,7);g.fill();g.fillStyle="#c8c8d4";g.beginPath();g.arc(X+7.5,Y+8.5,6,Math.PI,Math.PI*1.8);g.fill();
   g.fillStyle="#141420";g.beginPath();g.arc(X+8,Y+9,4.4,0,7);g.fill();g.fillStyle="#2a4a6a";g.beginPath();g.arc(X+8,Y+10,3,0,7);g.fill();g.fillStyle="#7a4a24";g.fillRect(X+1,Y,2,8);g.fillRect(X+13,Y,2,8);g.fillRect(X+1,Y,14,2);break;}
  case "^":{g.fillStyle="#3e7a34";g.fillRect(X,Y+10,16,4);g.fillStyle="#7ab35a";g.fillRect(X,Y+9,16,2);g.fillStyle="#a8dc88";for(let i=0;i<16;i+=3)g.fillRect(X+i,Y+9,2,1);g.fillStyle="#2a5a24";g.fillRect(X,Y+13,16,1);g.fillStyle="rgba(10,40,20,.3)";g.fillRect(X,Y+14,16,2);break;}
 }}
const OBJ=new Set(["T","h","R","o","F","s","l","Y","^"]);
const ANIM=new Set([",","~","f","q","P","N","l"]);
function animTile(g,t,X,Y,x,y,tm,env,nb){
 switch(t){
  case ",":case "N":{const dark=t==="N";const base=dark?["#3e5a34","#2a4224","#5a7a4a","#6a8a5a"]:["#4f9e3a","#2f6e2a","#6cc04e","#a8e07e"];
   for(let r=0;r<2;r++){const yy=Y+2+r*7;for(let i=0;i<4;i++){const bx=X+(r?2:0)+i*4,sw=Math.round(Math.sin(tm/380+x*.8+y*.5+i*.6+r)*.9);
    g.fillStyle=base[1];g.beginPath();g.moveTo(bx,yy+7);g.lineTo(bx+1+sw,yy);g.lineTo(bx+2,yy+3);g.lineTo(bx+3+sw,yy+1);g.lineTo(bx+4,yy+7);g.fill();
    g.fillStyle=base[0];g.beginPath();g.moveTo(bx+.6,yy+7);g.lineTo(bx+1.2+sw,yy+1.5);g.lineTo(bx+2,yy+4);g.lineTo(bx+3+sw,yy+2.4);g.lineTo(bx+3.4,yy+7);g.fill();
    g.fillStyle=base[2];g.fillRect(bx+1+sw,yy+1,1,2);g.fillStyle=base[3];g.fillRect(bx+1+sw,yy,1,1);}}break;}
  case "~":{const ph=tm/900;g.fillStyle="rgba(255,255,255,.55)";for(let i=0;i<2;i++){const yy=4+i*7,o=Math.round(((Math.sin(ph+x*.9+y*1.7+i*2)+1)/2)*7);g.fillRect(X+2+o,Y+yy,5,1);g.fillRect(X+3+o,Y+yy-1,2,1);}
   if(Math.sin(tm/260+x*3.1+y*5.3)>.93){g.fillStyle="#fff";g.fillRect(X+((x*5+y*3)%12)+2,Y+((x*7+y)%10)+3,1,1);}
   if(nb(x,y-1)!=="~"&&nb(x,y-1)!==undefined){const f=Math.sin(tm/500+x)*.5+.5;g.fillStyle=`rgba(232,246,255,${.5+f*.4})`;g.fillRect(X,Y+1+Math.round(f),16,1);}break;}
  case "f":{const b=Math.round(Math.sin(tm/600+x*1.3)*.6);const v=H32(x,y,2);const fl=(a,c,col,cen)=>{g.fillStyle="#2f6e2a";g.fillRect(X+a,Y+c+2,1,3);g.fillStyle=col;g.fillRect(X+a-1,Y+c+b,3,1);g.fillRect(X+a,Y+c-1+b,1,3);g.fillStyle=cen;g.fillRect(X+a,Y+c+b,1,1);};
   fl(4,4,v<.5?"#f75a6a":"#fff5f5","#f2c230");fl(11,9,v<.5?"#fff5f5":"#f2c230","#e07b1f");fl(9,3,v<.3?"#b07af0":"#ff9ac0","#fff");break;}
  case "l":objTile(g,"l",X,Y,x,y,env);break;
  default:tile(g,t,X,Y,x,y,tm,env);}}
function buildMapLayer(map,night,cave){
 const W=map.w,H=map.h,c=document.createElement("canvas");c.width=W*16;c.height=H*16;const g=c.getContext("2d");g.imageSmoothingEnabled=false;
 const at=(x,y)=>x<0||y<0||x>=W||y>=H?undefined:(map.moor&&map.rows[y][x]==="."?"n":map.rows[y][x]);
 const env={night,cave},lights=[],anim=[];
 const BASE=new Set([".","=","z",":","n","w","g"]);
 const under=(x,y,t)=>{if(t==="o"&&cave)return ":";if(t==="f"||t==="B"||t==="D")return ".";for(const [dx,dy] of [[-1,0],[1,0],[0,1],[0,-1]]){const n=at(x+dx,y+dy);if(BASE.has(n))return n==="="?".":n;}return ".";};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=at(x,y);groundTile(g,OBJ.has(t)||t==="B"||t==="D"||t==="f"?under(x,y,t):t,x*16,y*16,x,y,at,env);if(ANIM.has(t))anim.push([x,y,t]);if(t==="l")lights.push([x*16+8,y*16,28,"#ffd88a"]);}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)shadowTile(g,at(x,y),x*16,y*16);
 (map.buildings||[]).forEach(b=>{g.fillStyle="rgba(10,30,20,.2)";g.beginPath();g.moveTo(b.x*16+b.w*16,b.y*16+8);g.lineTo(b.x*16+b.w*16+7,b.y*16+14);g.lineTo(b.x*16+b.w*16+7,b.y*16+b.h*16+5);g.lineTo(b.x*16+5,b.y*16+b.h*16+5);g.lineTo(b.x*16,b.y*16+b.h*16);g.lineTo(b.x*16+b.w*16,b.y*16+b.h*16);g.fill();});
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=at(x,y);if(OBJ.has(t)&&!(t==="l"))objTile(g,t,x*16,y*16,x,y,env);}
 (map.buildings||[]).forEach(b=>{building(g,b,b.x*16,b.y*16,0,night);if(night){const T=16,roofH=Math.round(b.h*T*(b.kind==="tower"||b.kind==="lighthouse"?.25:.48));for(let i=0;i<b.w;i++)if((i*7+b.x)%3!==0&&b.kind!=="arena"&&b.kind!=="liga"&&b.x+i!==b.dx)lights.push([b.x*16+i*16+8,b.y*16+roofH+9,11,"#ffe08a"]);lights.push([b.dx*16+8,b.y*16+b.h*16-4,18,"#ffd070"]);}});
 return {c,lights,anim,night,id:map.id,at};}
// Figuren mit Kontur (Sprite-Cache)
const pCache={};
function personC(g,X,Y,dir,frame,L){const k=JSON.stringify(L)+dir+frame;let c=pCache[k];
 if(!c){c=document.createElement("canvas");c.width=18;c.height=22;const q=c.getContext("2d");person(q,1,1,dir,frame,L);const id=q.getImageData(0,0,18,22),d=id.data,o=new Uint8ClampedArray(d);
  const A=(x,y)=>x<0||y<0||x>=18||y>=22?0:d[(y*18+x)*4+3];
  for(let y=0;y<22;y++)for(let x=0;x<18;x++){const i=(y*18+x)*4;if(d[i+3])continue;if(A(x-1,y)||A(x+1,y)||A(x,y-1)||A(x,y+1)){o[i]=26;o[i+1]=20;o[i+2]=36;o[i+3]=255;}}
  // dezente Schattierung rechts
  for(let y=0;y<22;y++)for(let x=1;x<18;x++){const i=(y*18+x)*4;if(d[i+3]&&!A(x+1,y)&&o[i]!==26){o[i]*=.78;o[i+1]*=.78;o[i+2]*=.82;}}
  q.putImageData(new ImageData(o,18,22),0,0);pCache[k]=c;}
 g.drawImage(c,X-1,Y-1);}
// Licht-Nachbearbeitung: Tageszeit, Lichtquellen, Vignette
function lightPass(g,W,H,tod,lights,ox,oy,env,hero,tm){
 if(env==="out"){
  if(tod==="nacht"){g.save();g.globalCompositeOperation="multiply";g.fillStyle="#4a5a9a";g.fillRect(0,0,W,H);g.restore();}
  else if(tod==="abend"){g.save();g.globalCompositeOperation="multiply";const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,"#f0a878");gr.addColorStop(1,"#e8c0a0");g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore();g.fillStyle="rgba(255,160,90,.06)";g.fillRect(0,0,W,H);}
  else if(tod==="morgen"){g.fillStyle="rgba(255,236,200,.08)";g.fillRect(0,0,W,H);}
  else{const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,"rgba(255,250,220,.10)");gr.addColorStop(1,"rgba(255,250,220,0)");g.fillStyle=gr;g.fillRect(0,0,W,H);}
  if(tod==="nacht"||tod==="abend"){g.save();g.globalCompositeOperation="lighter";const k=tod==="nacht"?1:.45;
   lights.forEach(([x,y,r,c])=>{const X=x-ox,Y=y-oy;if(X<-r||Y<-r||X>W+r||Y>H+r)return;const f=1+Math.sin(tm/300+x)*.04;const gr=g.createRadialGradient(X,Y,0,X,Y,r*f);gr.addColorStop(0,c+(tod==="nacht"?"aa":"55"));gr.addColorStop(1,c+"00");g.fillStyle=gr;g.globalAlpha=k;g.fillRect(X-r,Y-r,r*2,r*2);});
   if(tod==="nacht"&&hero){const gr=g.createRadialGradient(hero[0],hero[1],0,hero[0],hero[1],40);gr.addColorStop(0,"rgba(120,140,200,.25)");gr.addColorStop(1,"rgba(120,140,200,0)");g.fillStyle=gr;g.fillRect(hero[0]-40,hero[1]-40,80,80);}
   g.restore();}}
 const vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.45,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,env==="in"?"rgba(30,20,10,.18)":"rgba(10,20,30,.22)");g.fillStyle=vg;g.fillRect(0,0,W,H);}
// ---------- Kampfbühne (logische Koordinaten, wird 2× gezeichnet) ----------
const bgCache={};
function hills(g,W,H,y0,amp,seed,c1,c2){const R=rng(seed);g.beginPath();g.moveTo(0,H);g.lineTo(0,y0);const n=7;let pts=[];for(let i=0;i<=n;i++)pts.push([W*i/n,y0-amp*(.35+R()*.65)]);
 for(let i=0;i<n;i++){const [x1,y1]=pts[i],[x2,y2]=pts[i+1];g.quadraticCurveTo(x1+(x2-x1)/2,Math.min(y1,y2)-amp*.25,x2,y2);}g.lineTo(W,H);g.closePath();const gr=g.createLinearGradient(0,y0-amp,0,y0+amp*.6);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fill();}
function clumps(g,W,y,seed,col,n,r){const R=rng(seed);for(let i=0;i<n;i++){const x=R()*W,rr=r*(.6+R()*.6);g.fillStyle=col;g.beginPath();g.arc(x,y,rr,Math.PI,0);g.fill();g.beginPath();g.arc(x+rr*.8,y,rr*.7,Math.PI,0);g.fill();}}
function platform(g,x,y,rx,ry,kind,top,side){
 // Dicke (Erdkante), Oberfläche, Rand-Licht, Büschel
 g.fillStyle="rgba(0,0,0,.18)";g.beginPath();g.ellipse(x+rx*.05,y+ry*.9,rx*1.04,ry*1.05,0,0,7);g.fill();
 g.fillStyle=side;g.beginPath();g.ellipse(x,y+ry*.45,rx,ry,0,0,7);g.fill();
 const gr=g.createRadialGradient(x-rx*.25,y-ry*.4,rx*.1,x,y,rx*1.05);gr.addColorStop(0,sh(top,.22));gr.addColorStop(.7,top);gr.addColorStop(1,sh(top,-.18));
 g.fillStyle=gr;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();
 g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=1;g.beginPath();g.ellipse(x,y,rx*.96,ry*.9,0,Math.PI*1.05,Math.PI*1.75);g.stroke();
 if(kind==="grass"){const R=rng(Math.round(x*7+y));g.strokeStyle=sh(top,-.16);g.lineWidth=.6;for(let i=0;i<14;i++){const a=R()*Math.PI*2,rr=Math.sqrt(R())*.9,px=x+Math.cos(a)*rx*rr,py=y+Math.sin(a)*ry*rr;g.beginPath();g.moveTo(px,py);g.lineTo(px-1,py-2.5);g.moveTo(px,py);g.lineTo(px+1.2,py-2.2);g.stroke();}}
 if(kind==="gym"){g.strokeStyle="rgba(255,255,255,.7)";g.lineWidth=1.2;g.beginPath();g.ellipse(x,y,rx*.7,ry*.62,0,0,7);g.stroke();g.beginPath();g.moveTo(x-rx*.95,y);g.lineTo(x+rx*.95,y);g.stroke();}
 if(kind==="liga"){g.strokeStyle="#f2c230";g.lineWidth=1.2;g.beginPath();g.ellipse(x,y,rx*.82,ry*.74,0,0,7);g.stroke();g.strokeStyle="rgba(242,194,48,.45)";g.beginPath();g.ellipse(x,y,rx*.55,ry*.48,0,0,7);g.stroke();}
 if(kind==="cave"){const R=rng(Math.round(x+y*3));g.fillStyle=sh(top,-.25);for(let i=0;i<9;i++){const a=R()*7,rr=Math.sqrt(R())*.85;g.beginPath();g.ellipse(x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr,2.5,1.2,0,0,7);g.fill();}}
 if(kind==="indoor"){g.strokeStyle="rgba(255,255,255,.5)";g.lineWidth=1;g.beginPath();g.ellipse(x,y,rx*.8,ry*.72,0,0,7);g.stroke();}}
function sceneStatic(W,H,kind,tod){
 const k=[W,H,kind,tod].join("|");if(bgCache[k])return bgCache[k];
 const c=document.createElement("canvas");c.width=W*2;c.height=H*2;const g=c.getContext("2d");g.scale(2,2);
 const night=tod==="nacht",eve=tod==="abend";
 const outdoor=kind==="grass"||kind==="water";
 if(outdoor){
  const sky=night?["#0b1430","#22306a","#3b4a8a"]:eve?["#3b4a9a","#e07a5a","#f6c27a"]:["#4aa8f0","#8fd0f8","#d8f2fc"];
  let gr=g.createLinearGradient(0,0,0,H*.62);gr.addColorStop(0,sky[0]);gr.addColorStop(.6,sky[1]);gr.addColorStop(1,sky[2]);g.fillStyle=gr;g.fillRect(0,0,W,H);
  // Sonne / Mond
  const sx=W*.86,sy=H*.16;const sg=g.createRadialGradient(sx,sy,2,sx,sy,night?26:46);sg.addColorStop(0,night?"rgba(240,240,255,.95)":"rgba(255,255,230,.95)");sg.addColorStop(.25,night?"rgba(220,230,255,.35)":"rgba(255,245,200,.45)");sg.addColorStop(1,"rgba(255,255,255,0)");
  g.fillStyle=sg;g.fillRect(0,0,W,H*.6);if(night){const mg=g.createRadialGradient(sx-2,sy-2,1,sx,sy,6.5);mg.addColorStop(0,"#fffef4");mg.addColorStop(1,"#d8d6c8");g.fillStyle=mg;g.beginPath();g.arc(sx,sy,6,0,7);g.fill();g.fillStyle="rgba(150,150,140,.35)";[[-2,1,1.4],[2,-1.5,1],[1.5,2.5,.8]].forEach(([a,b,r])=>{g.beginPath();g.arc(sx+a,sy+b,r,0,7);g.fill();});}
  const hz=night?["#2a3a6a","#3a4c7c"]:eve?["#9a7aa0","#b88a9a"]:["#9cc8e2","#b6dcea"];
  hills(g,W,H*.62,H*.4,H*.14,11,hz[0],hz[1]);
  hills(g,W,H*.62,H*.5,H*.1,23,night?"#2c4a4a":eve?"#6a7a5a":"#6fae6a",night?"#23403c":eve?"#5a6a4a":"#5c9e5a");
  clumps(g,W,H*.565,31,night?"#1e3a30":eve?"#4a5a3a":"#3f8a48",14,5);
  gr=g.createLinearGradient(0,H*.55,0,H);const gc=night?["#2f5a3c","#244a30"]:eve?["#8ab06a","#6a9a52"]:["#a6dc82","#7cc463"];gr.addColorStop(0,gc[0]);gr.addColorStop(1,gc[1]);g.fillStyle=gr;g.fillRect(0,H*.555,W,H);
  g.fillStyle="rgba(255,255,255,.08)";for(let i=0;i<7;i++){const y=H*.6+i*i*1.6;g.fillRect(0,y,W,.8+i*.25);}
  platform(g,W*.72,H*.5,W*.17,H*.075,"grass",night?"#4a8a58":"#9edc7a",night?"#3a2a20":"#9a6a3a");
  platform(g,W*.26,H*.9,W*.22,H*.09,"grass",night?"#4a8a58":"#9edc7a",night?"#3a2a20":"#9a6a3a");}
 else if(kind==="cave"){
  let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,"#140e12");gr.addColorStop(.55,"#3a2a26");gr.addColorStop(1,"#5a4232");g.fillStyle=gr;g.fillRect(0,0,W,H);
  const R=rng(7);g.fillStyle="#0c0809";for(let i=0;i<14;i++){const x=R()*W,w=6+R()*14,h=10+R()*26;g.beginPath();g.moveTo(x-w/2,0);g.lineTo(x+w/2,0);g.lineTo(x,h);g.fill();}
  hills(g,W,H*.62,H*.5,H*.12,5,"#2a1e1a","#3a2a22");
  for(let i=0;i<6;i++){const x=R()*W,y=H*.35+R()*H*.25,c=["#5ae0f0","#b07af0","#7af0a0"][i%3];const cg=g.createRadialGradient(x,y,0,x,y,16);cg.addColorStop(0,c+"88");cg.addColorStop(1,c+"00");g.fillStyle=cg;g.fillRect(x-16,y-16,32,32);
   g.fillStyle=c;g.beginPath();g.moveTo(x,y-6);g.lineTo(x+2.5,y);g.lineTo(x,y+3);g.lineTo(x-2.5,y);g.fill();g.fillStyle="#fff";g.fillRect(x-.5,y-4,1,2);}
  gr=g.createLinearGradient(0,H*.55,0,H);gr.addColorStop(0,"#5a4434");gr.addColorStop(1,"#3e2e24");g.fillStyle=gr;g.fillRect(0,H*.57,W,H);
  platform(g,W*.72,H*.5,W*.17,H*.075,"cave","#8a7058","#3a2a20");platform(g,W*.26,H*.9,W*.22,H*.09,"cave","#8a7058","#3a2a20");}
 else if(kind==="indoor"){
  let gr=g.createLinearGradient(0,0,0,H*.55);gr.addColorStop(0,"#d8cfb8");gr.addColorStop(1,"#efe8d6");g.fillStyle=gr;g.fillRect(0,0,W,H*.56);
  for(let x=10;x<W;x+=46){g.fillStyle="#c9bfa4";g.fillRect(x,H*.1,30,H*.34);g.fillStyle="#9fd6f5";g.fillRect(x+3,H*.13,24,H*.22);g.fillStyle="rgba(255,255,255,.5)";g.fillRect(x+3,H*.13,24,2);g.fillStyle="#b8ad90";g.fillRect(x+14,H*.13,1.5,H*.22);}
  g.fillStyle="#a89a7c";g.fillRect(0,H*.5,W,H*.06);
  gr=g.createLinearGradient(0,H*.56,0,H);gr.addColorStop(0,"#c8945a");gr.addColorStop(1,"#a8743c");g.fillStyle=gr;g.fillRect(0,H*.56,W,H);
  g.strokeStyle="rgba(90,50,20,.35)";g.lineWidth=.8;for(let i=-8;i<=8;i++){g.beginPath();g.moveTo(W/2+i*20,H*.56);g.lineTo(W/2+i*60,H);g.stroke();}
  for(let i=0;i<6;i++){const y=H*.56+i*i*2.2;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
  platform(g,W*.72,H*.5,W*.17,H*.075,"indoor","#d0584a","#7a2a22");platform(g,W*.26,H*.9,W*.22,H*.09,"indoor","#d0584a","#7a2a22");}
 else if(kind==="gym"){
  let gr=g.createLinearGradient(0,0,0,H*.55);gr.addColorStop(0,"#1e2436");gr.addColorStop(1,"#3a4462");g.fillStyle=gr;g.fillRect(0,0,W,H*.56);
  const ban=["#e04a3f","#3d8fd6","#f2c230","#2fae94"];for(let i=0;i<5;i++){const x=W*(.1+i*.2);g.fillStyle=ban[i%4];g.beginPath();g.moveTo(x-8,H*.05);g.lineTo(x+8,H*.05);g.lineTo(x+8,H*.3);g.lineTo(x,H*.36);g.lineTo(x-8,H*.3);g.fill();g.fillStyle="rgba(255,255,255,.25)";g.fillRect(x-8,H*.05,3,H*.25);}
  g.fillStyle="#141a28";g.fillRect(0,H*.46,W,H*.1);for(let x=0;x<W;x+=6){g.fillStyle=`hsl(${(x*7)%360},40%,${30+(x%12)}%)`;g.fillRect(x,H*.47,4,3);g.fillRect(x+2,H*.505,4,3);}
  gr=g.createLinearGradient(0,H*.56,0,H);gr.addColorStop(0,"#c8d0e0");gr.addColorStop(1,"#e8ecf4");g.fillStyle=gr;g.fillRect(0,H*.56,W,H);
  g.strokeStyle="rgba(120,130,160,.35)";g.lineWidth=.8;for(let i=-8;i<=8;i++){g.beginPath();g.moveTo(W/2+i*22,H*.56);g.lineTo(W/2+i*70,H);g.stroke();}
  g.strokeStyle="rgba(224,74,63,.55)";g.lineWidth=2;g.beginPath();g.ellipse(W/2,H*.75,W*.42,H*.16,0,0,7);g.stroke();
  platform(g,W*.72,H*.5,W*.17,H*.075,"gym","#f4f6fa","#7a849a");platform(g,W*.26,H*.9,W*.22,H*.09,"gym","#f4f6fa","#7a849a");}
 else {// liga
  let gr=g.createLinearGradient(0,0,0,H*.6);gr.addColorStop(0,"#0e0a18");gr.addColorStop(1,"#3a2452");g.fillStyle=gr;g.fillRect(0,0,W,H*.6);
  for(let i=0;i<6;i++){const x=W*(i+.5)/6;gr=g.createLinearGradient(x-8,0,x+8,0);gr.addColorStop(0,"#2a1e3a");gr.addColorStop(.5,"#6a5488");gr.addColorStop(1,"#2a1e3a");g.fillStyle=gr;g.fillRect(x-8,H*.05,16,H*.52);g.fillStyle="#f2c230";g.fillRect(x-9,H*.05,18,2);g.fillRect(x-9,H*.55,18,2);}
  gr=g.createLinearGradient(0,H*.57,0,H);gr.addColorStop(0,"#4a3a62");gr.addColorStop(1,"#2a1e3a");g.fillStyle=gr;g.fillRect(0,H*.57,W,H);
  g.strokeStyle="rgba(242,194,48,.25)";g.lineWidth=.8;for(let i=-8;i<=8;i++){g.beginPath();g.moveTo(W/2+i*22,H*.57);g.lineTo(W/2+i*70,H);g.stroke();}
  platform(g,W*.72,H*.5,W*.17,H*.075,"liga","#7a6a9a","#2a1e3a");platform(g,W*.26,H*.9,W*.22,H*.09,"liga","#7a6a9a","#2a1e3a");}
 bgCache[k]=c;return c;}
function battleScene(g,W,H,kind,tod,tm){
 g.drawImage(sceneStatic(W,H,kind,tod),0,0,W,H);
 const night=tod==="nacht";
 if((kind==="grass"||kind==="water")&&!night){g.fillStyle="rgba(255,255,255,.85)";[[.12,.12,1],[.5,.2,.7],[.8,.07,.9],[1.1,.27,.6]].forEach(([a,b,sz],i)=>{const x=((a*W+tm*(.004+i*.0015))%(W+90))-45,y=H*b;
  g.beginPath();g.ellipse(x,y,22*sz,6*sz,0,0,7);g.ellipse(x+10*sz,y-4*sz,12*sz,6*sz,0,0,7);g.ellipse(x-9*sz,y-2*sz,10*sz,5*sz,0,0,7);g.fill();});}
 if(night&&kind==="grass"){for(let i=0;i<40;i++){const tw=.4+.6*Math.abs(Math.sin(tm/700+i*1.7));g.fillStyle=`rgba(255,255,240,${tw})`;g.fillRect((i*131)%W,(i*53)%Math.round(H*.45),i%5?1:1.5,i%5?1:1.5);}}
 if(kind==="gym"||kind==="liga"){g.save();g.globalCompositeOperation="lighter";[.22,.78].forEach((a,i)=>{const x=W*a+Math.sin(tm/1400+i*2)*W*.08;const lg=g.createLinearGradient(x,0,x,H);lg.addColorStop(0,kind==="liga"?"rgba(242,194,48,.22)":"rgba(255,255,255,.18)");lg.addColorStop(1,"rgba(255,255,255,0)");
  g.fillStyle=lg;g.beginPath();g.moveTo(x-6,0);g.lineTo(x+6,0);g.lineTo(x+40,H);g.lineTo(x-40,H);g.fill();});g.restore();}
 if(kind==="cave"){for(let i=0;i<10;i++){const x=(i*97+tm*.01)%W,y=H*.2+((i*53+tm*.006)%(H*.6));g.fillStyle=`rgba(160,230,255,${.25+.25*Math.sin(tm/500+i)})`;g.fillRect(x,y,1,1);}}}
// Partikel-Effekte im Kampf
function burst(list,cx,cy,col,n,big){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(big?1.6:1.1)*(.5+Math.random());list.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.4,life:1,col,r:1+Math.random()*(big?2.4:1.6),kind:"p"});}
 list.push({x:cx,y:cy,life:1,col,r:4,kind:"ring",big});}
function sparkle(list,cx,cy,col){for(let i=0;i<14;i++)list.push({x:cx+(Math.random()-.5)*30,y:cy+10+Math.random()*16,vx:0,vy:-.35-Math.random()*.4,life:1,col,r:1+Math.random()*1.4,kind:"s",ph:Math.random()*6});}
function drawFx(g,list,dt){for(const p of list){p.life-=dt/(p.kind==="ring"?420:p.kind==="s"?1100:650);if(p.life<=0)continue;
  if(p.kind==="ring"){const r=p.r+(1-p.life)*(p.big?34:24);g.strokeStyle=p.col;g.globalAlpha=p.life;g.lineWidth=2*p.life+.5;g.beginPath();g.arc(p.x,p.y,r,0,7);g.stroke();g.globalAlpha=1;continue;}
  p.x+=p.vx*dt/16;p.y+=p.vy*dt/16;if(p.kind==="p")p.vy+=.03*dt/16;
  g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;if(p.kind==="s"){const r=p.r*(1+.5*Math.sin(p.ph+p.life*12));g.fillRect(p.x-r,p.y-.5,r*2,1);g.fillRect(p.x-.5,p.y-r,1,r*2);}else{g.beginPath();g.arc(p.x,p.y,p.r*p.life+.3,0,7);g.fill();g.fillStyle="#fff";g.globalAlpha*=.7;g.fillRect(p.x-.5,p.y-.5,1,1);}g.globalAlpha=1;}
 for(let i=list.length-1;i>=0;i--)if(list[i].life<=0)list.splice(i,1);}
function battleBg(g,W,H,kind,night){battleScene(g,W,H,kind,night?"nacht":"tag",performance.now());}
return {sprite,drawMon,person,personC,LOOK,tile,building,buildMapLayer,animTile,lightPass,battleBg,battleScene,burst,sparkle,drawFx,sh,mix,hue,rng};
})();

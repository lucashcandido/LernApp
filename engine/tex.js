// ===== Formeln in LaTeX-Schrift: erkennt Mathe im Text (Unicode-Schreibweise) und setzt sie mit KaTeX =====
// Inhalte bleiben unverändert lesbar; ohne KaTeX (offline) passiert einfach nichts.
(function(){
const SUP={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁺":"+","⁻":"-","⁼":"=","⁽":"(","⁾":")","ⁿ":"n","ⁱ":"i","ᵀ":"T","ˣ":"x","ʸ":"y","ᵏ":"k","ᵈ":"d","ᵐ":"m","ᵖ":"p","ᵗ":"t","ᵃ":"a","ᵇ":"b","ᶜ":"c","ᵉ":"e","ʲ":"j","ʳ":"r","ˢ":"s","ᵘ":"u","ᵛ":"v","ʷ":"w","ᶻ":"z","*":"*"};
const SUB={"₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","₊":"+","₋":"-","₌":"=","₍":"(","₎":")","ₙ":"n","ᵢ":"i","ⱼ":"j","ₖ":"k","ₓ":"x","ₐ":"a","ₑ":"e","ₒ":"o","ₘ":"m","ₜ":"t","ₚ":"p","ₛ":"s","ᵣ":"r","ₕ":"h","ₗ":"l","ᵤ":"u","ᵥ":"v"};
delete SUP["*"];
const SYM={"·":"\\cdot ","×":"\\times ","−":"-","≈":"\\approx ","≤":"\\le ","≥":"\\ge ","≠":"\\neq ","≡":"\\equiv ","∇":"\\nabla ","∑":"\\sum ","Σ":"\\Sigma ","∏":"\\prod ","∞":"\\infty ","∈":"\\in ","∉":"\\notin ",
 "⇒":"\\Rightarrow ","⇔":"\\Leftrightarrow ","→":"\\to ","←":"\\leftarrow ","↦":"\\mapsto ","∧":"\\land ","∨":"\\lor ","¬":"\\lnot ","⊕":"\\oplus ","∂":"\\partial ","∫":"\\int ","‖":"\\|","…":"\\ldots ","⋯":"\\cdots ",
 "∪":"\\cup ","⋃":"\\bigcup ","⋂":"\\bigcap ","∩":"\\cap ","⊂":"\\subset ","⊆":"\\subseteq ","⊃":"\\supset ","⊇":"\\supseteq ","∅":"\\emptyset ","∖":"\\setminus ","∀":"\\forall ","∃":"\\exists ","⊢":"\\vdash ","⊨":"\\models ","⋈":"\\bowtie ",
 "⌊":"\\lfloor ","⌋":"\\rfloor ","⌈":"\\lceil ","⌉":"\\rceil ","ℓ":"\\ell ","ℝ":"\\mathbb{R}","ℕ":"\\mathbb{N}","ℤ":"\\mathbb{Z}","ℙ":"\\mathbb{P}","𝔼":"\\mathbb{E}","ℚ":"\\mathbb{Q}","±":"\\pm ","∓":"\\mp ","′":"'","°":"^\\circ ",
 "%":"\\%","#":"\\#","&":"\\&","$":"\\$","~":"\\sim ","∼":"\\sim ","∝":"\\propto ","⊥":"\\perp ","⊤":"\\top ","∘":"\\circ ","½":"\\tfrac12 ","¼":"\\tfrac14 ","¾":"\\tfrac34 ","⅓":"\\tfrac13 ","{":"\\{","}":"\\}","\\":"\\backslash ",
 "α":"\\alpha ","β":"\\beta ","γ":"\\gamma ","δ":"\\delta ","ε":"\\varepsilon ","ϵ":"\\epsilon ","ζ":"\\zeta ","η":"\\eta ","θ":"\\theta ","ϑ":"\\vartheta ","ι":"\\iota ","κ":"\\kappa ","λ":"\\lambda ","μ":"\\mu ","ν":"\\nu ","ξ":"\\xi ","π":"\\pi ","ρ":"\\rho ","σ":"\\sigma ","τ":"\\tau ","φ":"\\varphi ","ϕ":"\\phi ","χ":"\\chi ","ψ":"\\psi ","ω":"\\omega ",
 "Γ":"\\Gamma ","Δ":"\\Delta ","Θ":"\\Theta ","Λ":"\\Lambda ","Ξ":"\\Xi ","Π":"\\Pi ","Φ":"\\Phi ","Ψ":"\\Psi ","Ω":"\\Omega "};
const PRE={"ŷ":"\\hat{y}","ŝ":"\\hat{s}","ȳ":"\\bar{y}","ā":"\\bar{a}","ē":"\\bar{e}","ī":"\\bar{i}","ō":"\\bar{o}","ū":"\\bar{u}"};
const PUA={};
const ACC={"\u0302":"\\hat","\u0304":"\\bar","\u0305":"\\bar","\u0303":"\\tilde","\u0307":"\\dot","\u20D7":"\\vec"};
const FN=new Set(["ln","log","lg","ld","sin","cos","tan","exp","max","min","argmin","argmax","arg","det","sgn","sign","rank","mod","lim","sup","inf","Var","Cov","Corr","tr","diag","gcd","ggT","kgV"]);
const OPN=new Set(["Var","Cov","Corr","argmin","argmax","sgn","sign","rank","diag","tr","ld","ggT","kgV"]);
const STRONGC=/[\u{1D400}-\u{1D7FF}]|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼ⁿⁱᵀ₀₁₂₃₄₅₆₇₈₉₊₋ₙᵢⱼₖₓ\u0302\u0304\u0305\u0303\u0307ŷȳ∇∑Σ∏√‖∞∂∫∈∉⇒⇔∧∨¬⊕≈≤≥≠≡∪∩⊂⊆⊃⊇∅∖∀∃⊢⊨⋈⌊⌋⌈⌉ℓℝℕℤℙ𝔼±∝α-ωΓΔΘΛΞΠΦΨΩ½⅓¼¾]|[A-Za-z0-9)\]]_[A-Za-z0-9{]|[A-Za-z0-9)]\^[A-Za-z0-9{(-]/u;
const OPS=new Set(["=","+","−","-","·","×","/","<",">","≈","≤","≥","≠","≡","⇒","⇔","∧","∨","∈","∉","⊕","∪","∩","⊆","⊂","∖","⋈","|","~","∼","∝","±","→","↦","*","…","⋯"]);
const STRONGOP=new Set(["=","≈","≤","≥","≠","≡","⇒","⇔","∈","∉","⊕","∧","∨","∪","∩","⊆","⊂","∖","⋈","±","∝","↦"]);
const STOP_DE=new Set("vs ab am an da du ei er es im in ja je ob oh so um wo zu Lv KP EP HP km cm mm kg ms ns Hz".split(" "));
const STOP_EN=new Set("vs a A I am an as at be by do go he if in is it me my no of oh on or so to up us we ok Lv HP EP km cm mm kg ms ns Hz".split(" "));
function en(){return typeof langEN==="function"&&langEN();}

// --- Unicode-Mathe → LaTeX ---
function astral(ch){const c=ch.codePointAt(0),A=x=>String.fromCharCode(65+x),a=x=>String.fromCharCode(97+x);
 const R=[[0x1D49C,"mathcal",1],[0x1D4D0,"mathcal",1],[0x1D504,"mathfrak",1],[0x1D56C,"mathfrak",1],[0x1D538,"mathbb",1],[0x1D400,"mathbf",1],[0x1D434,"mathit",1]];
 for(const [b,cmd] of R){if(c>=b&&c<b+26)return "\\"+cmd+"{"+A(c-b)+"}";if(c>=b+26&&c<b+52)return "\\"+(cmd==="mathcal"?"mathit":cmd)+"{"+a(c-b-26)+"}";}
 return "\\text{?}";}
function toTex(s){
 s=s.replace(/[\u{1D400}-\u{1D7FF}]/gu,ch=>{const k=String.fromCharCode(0xE000+Object.keys(PUA).length);PUA[k]=astral(ch);return k;});
 let o="",i=0;const n=s.length;
 const atomEnd=[]; // Startpositionen der Atome in o, für Akzente
 const push=t=>{atomEnd.push(o.length);o+=t;};
 while(i<n){const c=s[i];
  if(SUP[c]!==undefined){let g="";while(i<n&&SUP[s[i]]!==undefined)g+=SUP[s[i++]];o+="^{"+g+"}";continue;}
  if(SUB[c]!==undefined){let g="";while(i<n&&SUB[s[i]]!==undefined)g+=SUB[s[i++]];o+="_{"+g+"}";continue;}
  if(ACC[c]){const st=atomEnd.length?atomEnd[atomEnd.length-1]:0;o=o.slice(0,st)+ACC[c]+"{"+o.slice(st)+"}";i++;continue;}
  if(PRE[c]){push(PRE[c]);i++;continue;}
  if(PUA[c]){push(PUA[c]);i++;continue;}
  if((c==="_"||c==="^")&&i+1<n){i++;
   if(s[i]==="{"){let d=1,j=i+1;while(j<n&&d){if(s[j]==="{")d++;else if(s[j]==="}")d--;j++;}o+=c+"{"+toTex(s.slice(i+1,j-1))+"}";i=j;continue;}
   let j=i;while(j<n&&/[A-Za-z0-9]/.test(s[j])&&(c==="_"||j===i||/[0-9]/.test(s[j])))j++;if(j===i&&(s[j]==="-"||s[j]==="−")){j++;while(j<n&&/[0-9]/.test(s[j]))j++;}
   if(j===i){o+="\\"+(c==="_"?"_":"wedge ");continue;}
   o+=c+"{"+toTex(s.slice(i,j))+"}";i=j;continue;}
  if(c==="√"){i++;if(s[i]==="("){let d=1,j=i+1;while(j<n&&d){if(s[j]==="(")d++;else if(s[j]===")")d--;j++;}push("\\sqrt{"+toTex(s.slice(i+1,j-1))+"}");i=j;}
   else{let j=i;while(j<n&&/[A-Za-z0-9.,]/.test(s[j])&&!(/[.,]/.test(s[j])&&!/[0-9]/.test(s[j+1]||"")))j++;push("\\sqrt{"+toTex(s.slice(i,j))+"}");i=j;}continue;}
  if(/[0-9]/.test(c)){let j=i;while(j<n&&(/[0-9]/.test(s[j])||(/[.,]/.test(s[j])&&/[0-9]/.test(s[j+1]||"")&&/[0-9]/.test(s[j-1]))))j++;push(s.slice(i,j).replace(/,/g,"{,}"));i=j;continue;}
  if(/[A-Za-z]/.test(c)){let j=i;while(j<n&&/[A-Za-z]/.test(s[j]))j++;const w=s.slice(i,j);
   if(FN.has(w))push(OPN.has(w)?"\\operatorname{"+w+"}":"\\"+(w==="ld"||w==="lg"?"log":w)+" ");
   else for(const ch of w)push(ch);
   i=j;continue;}
  if(c==="Σ"&&/[_^]/.test(s[i+1]||"")){push("\\sum ");i++;continue;}
  if(SYM[c]!==undefined){push(SYM[c]);i++;continue;}
  if(c===" "){o+=" ";i++;continue;}
  if(/[()[\]=+\-<>|/*!,.;:'?]/.test(c)){push(c);i++;continue;}
  if(c==="„"||c==="“"||c==="”"||c==="\""){i++;continue;}
  push("\\text{"+c+"}");i++;}
 return o.replace(/(\{,\})/g,"{,}");
}

// --- Wörter klassifizieren ---
function strip(w){return w.replace(/^[„“"'(\[]+/,"").replace(/[.,;:!?“”"')\]]+$/,"");}
function kind(raw,next,prev,first){
 const w=strip(raw);if(!w)return OPS.has(raw)?"op":"text";
 if(raw.length===1&&OPS.has(raw))return STRONGOP.has(raw)?"sop":"op";
 if(OPS.has(w))return STRONGOP.has(w)?"sop":"op";
 if(/^[–—]$/.test(raw)||first&&/^[A-Za-z0-9]\)$/.test(raw))return "text";
 if(/^[0-9]+[a-zäöü]$/.test(w))return "text";
 if(/[A-Za-z]{2,}_[A-Za-z]{2,}|_.*_/.test(w)&&!/_\{/.test(w))return "text";
 if(/[äöüÄÖÜß]/.test(w)&&!/[ŷȳ]/.test(w))return "text";
 if(/[A-Za-zÄÖÜäöüß]{3,}/.test(w)&&!FN.has(w.replace(/[^A-Za-z]/g,""))){
  // lange Wörter nur, wenn sie eindeutig Mathe sind (z. B. „XᵀXw“, „σ_{A=1}(R)“) und keine Klartext-Silben haben
  if(STRONGC.test(w)&&!/[A-Za-z]{4,}/.test(w.replace(/_\{[^}]*\}|\\[a-z]+/g,"")))return "strong";
  if(/^(argmin|argmax|Var|Cov|Corr)[(_]/.test(w))return "strong";
  return "text";}
 if(STRONGC.test(w)||/[=<>≈≤≥]/.test(w))return "strong";
 if(/^[A-Za-z]{1,2}[(\[]/.test(w)&&/[)\]]/.test(raw)||/^[A-Za-z][(\[][A-Za-z0-9]/.test(w))return "strong";
 if(/^[0-9.,/]+%?$/.test(w)&&/[0-9]/.test(w))return "num";
 const S=en()?STOP_EN:STOP_DE;
 if(S.has(w))return "text";
 if(/^[A-Z]{2}[0-9]*$/.test(w))return "text";
 if(/^[A-Za-z]{1,2}[0-9]*$/.test(w)||/^[A-Za-z][0-9]*'$/.test(w)){
  // Abkürzungen „z. B.“, „d. h.“, „u. a.“
  if(/^[A-Za-z]\.$/.test(raw)&&(next&&/^[A-Za-zÄÖÜäöü]{1,2}\.,?$/.test(next)||prev&&/^[A-Za-zÄÖÜäöü]{1,2}\.$/.test(prev)))return "text";
  if(/^[A-Za-z]{2}\.$/.test(raw)&&!/^[a-z][A-Z]|^[A-Z][a-z]$/.test(w)&&prev&&/^[A-Za-z]\.$/.test(prev))return "text";
  if(en()&&w.length===2&&/^[a-z]{2}$/.test(w))return "var2";
  if(w.length===2&&/^[A-Z][a-z]$/.test(w))return "var2";
  return "var";}
 if(FN.has(w))return "fn";
 return "text";
}

// Text in Stücke zerlegen: [{t:"text"}|{m:"latex",src}]
function scan(txt){
 // Wörter mit Positionen; geschweifte Klammern nach _ / ^ bleiben zusammen
 const W=[];let i=0;const n=txt.length;
 while(i<n){while(i<n&&/\s/.test(txt[i]))i++;if(i>=n)break;const st=i;let d=0;
  while(i<n&&(d>0||!/\s/.test(txt[i]))){if(txt[i]==="{")d++;else if(txt[i]==="}")d=Math.max(0,d-1);i++;}
  W.push({s:st,e:i,w:txt.slice(st,i)});}
 W.forEach((x,k)=>x.k=kind(x.w,W[k+1]&&W[k+1].w,W[k-1]&&W[k-1].w,k===0));
 const runs=[];let k=0;
 while(k<W.length){if(W[k].k==="text"){k++;continue;}
  let j=k;while(j<W.length&&W[j].k!=="text"){j++;
   // Satzende innerhalb der Kette beendet die Formel
   if(/[.;:!?]$/.test(W[j-1].w)&&j<W.length&&/^[A-ZÄÖÜ]/.test(W[j]?W[j].w:""))break;}
  let a=k,b=j-1;
  while(a<=b&&(W[a].k==="op"))a++;while(b>=a&&(W[b].k==="op"||W[b].k==="sop"&&b>a))b--;
  if(a<=b){const ks=W.slice(a,b+1).map(x=>x.k);const nv=ks.filter(x=>x==="var"||x==="num"||x==="var2").length;const strong=ks.includes("strong")||ks.includes("sop")&&nv>=1||ks.includes("fn")&&ks.length>1;
   const lone=ks.length===1&&(ks[0]==="var")&&!en();
   const op=ks.includes("op")&&nv>=2;
   if(strong||lone||op)runs.push([W[a].s,W[b].e]);}
  k=j;}
 const out=[];let p=0;
 for(let [s,e] of runs){let seg=txt.slice(s,e);
  // Satzzeichen und Anführungszeichen außen lassen
  let lead=(seg.match(/^[„“"']+/)||[""])[0];seg=seg.slice(lead.length);s+=lead.length;
  let m=seg.match(/[.,;:!?“”"']+$/);if(m&&!/[0-9][.,]$/.test(seg.slice(0,-m[0].length+1)||"")){}
  let tail=(seg.match(/[.,;:!?“”"']+$/)||[""])[0];if(tail&&/\.\.\.$/.test(seg))tail="";seg=seg.slice(0,seg.length-tail.length);e-=tail.length;
  const op=(seg.match(/\(/g)||[]).length,cl=(seg.match(/\)/g)||[]).length;
  if(op>cl&&seg[0]==="("){seg=seg.slice(1);s++;}
  if(cl>op&&seg.endsWith(")")){seg=seg.slice(0,-1);e--;}
  if(!seg.trim())continue;
  if(s>p)out.push({t:txt.slice(p,s)});out.push({m:toTex(seg),src:seg});p=e;}
 if(p<n)out.push({t:txt.slice(p)});
 return out;
}

const SKIP="code,pre,textarea,input,script,style,canvas,svg,.katex,.tx,.cm-editor,.notex,kbd";
function texify(root){
 if(!window.katex||!root)return;
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest(SKIP))return NodeFilter.FILTER_REJECT;return /\S/.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});
 const nodes=[];let n;while((n=tw.nextNode()))nodes.push(n);
 for(const node of nodes){const parts=scan(node.nodeValue);if(!parts.some(x=>x.m!==undefined))continue;
  const f=document.createDocumentFragment();
  for(const x of parts){if(x.t!==undefined){f.appendChild(document.createTextNode(x.t));continue;}
   const sp=document.createElement("span");sp.className="tx";sp.title=x.src;
   try{katex.render(x.m,sp,{throwOnError:true,strict:"ignore",output:"html"});}catch(e){sp.textContent=x.src;sp.className="tx txerr";}
   f.appendChild(sp);}
  node.parentNode.replaceChild(f,node);}
}
let pend=new Set(),raf=0;
function queue(el){pend.add(el);if(!raf)raf=requestAnimationFrame(()=>{raf=0;const l=[...pend];pend.clear();l.forEach(texify);});}
function init(){if(!window.katex)return;
 ["qbox","mb","dtext","dch"].forEach(id=>{const el=document.getElementById(id);if(!el)return;
  new MutationObserver(()=>queue(el)).observe(el,{childList:true,subtree:true,characterData:true});queue(el);});}
window.TEX={toTex,scan,texify};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

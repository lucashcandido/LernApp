
// ===== Code-Werkstatt: Programmierübungen 2 und 3 =====
const WSX = [
 {id:"u2",title:"Übung 2: Least-Squares-Regression",ch:2,needs:"2b",nb:"least-squares.ipynb",pkgs:[],forbid:["polyfit","sklearn","scipy"],tasks:["u2a","u2b","u2c"]},
 {id:"u3",title:"Übung 3: Polynomregression & Kreuzvalidierung",ch:4,needs:"4c",nb:"polynomial_regression.ipynb",pkgs:[],forbid:["polyfit","sklearn","scipy"],tasks:["u3a","u3b","u3c","u3d","u3e","u3f"]}
];
const WT = {
u2a:{name:"Aufwärmen: zentrieren",fn:"zentrieren",hints:["Den Mittelwert eines Arrays bekommst du mit np.mean(v).","Ein Array minus eine Zahl zieht diese Zahl von jedem Eintrag ab. Du brauchst keine Schleife.","Die ganze Funktion ist eine Zeile: Gib v minus den Mittelwert von v zurück."],teach:`
<p class="tag">Aufwärmen · nicht im Notebook, aber du brauchst es gleich</p>
<h3>Ziel</h3><p>Schreibe eine Funktion <code>zentrieren(v)</code>, die von jedem Eintrag den Mittelwert abzieht.</p><div class="ex">zentrieren([1, 2, 3]) → [−1, 0, 1], denn der Mittelwert ist 2.</div><p>Das ist genau die Spalte „x − x̄“ aus dem Rechenschema in Lektion 2b.</p>
<h3>Python in 60 Sekunden</h3><p>Eine Funktion beginnt mit <code>def</code>, danach kommen Name, Parameter und ein Doppelpunkt. Alles, was <b>eingerückt</b> (4 Leerzeichen) darunter steht, gehört zur Funktion. Mit <code>return</code> gibst du das Ergebnis zurück.</p><pre>def verdoppeln(v):
    return 2 * v</pre><p>Zeilen mit <code>#</code> sind Kommentare. Der Text in <code>"""…"""</code> ist eine Beschreibung (Docstring). Beides ändert nichts am Programm.</p>
<h3>numpy-Arrays</h3><p><code>import numpy as np</code> lädt die Bibliothek numpy unter dem Kurznamen <code>np</code>. Ein Array ist eine Liste von Zahlen, mit der man <b>elementweise</b> rechnen kann:</p><pre>v = np.array([1., 2., 3.])
v - 2        # array([-1., 0., 1.])
v * v        # array([1., 4., 9.])
np.mean(v)   # 2.0  (Mittelwert)
np.sum(v)    # 6.0  (Summe)</pre><p>Du brauchst also keine Schleife über die Einträge.</p>
<h3>So probierst du</h3><p>Mit <b>Ausführen</b> läuft dein Code, und alles, was du mit <code>print(...)</code> ausgibst, erscheint unten. Mit <b>Testen</b> prüft das Spiel deine Funktion, auch an einem echten Datensatz aus Übung 2.</p>`},
u2b:{name:"Aufwärmen: steigung",fn:"steigung",hints:["Berechne zuerst die beiden zentrierten Arrays: zentrieren(x) und zentrieren(y). Deine Funktion aus Aufgabe 1 steht hier zur Verfügung.","Der Zähler ist die Summe der elementweisen Produkte der beiden zentrierten Arrays (np.sum von a * b).","Der Nenner funktioniert genauso, nur mit dem zentrierten x mal sich selbst. Gib Zähler / Nenner zurück."],teach:`
<p class="tag">Aufwärmen</p>
<h3>Ziel</h3><p>Schreibe <code>steigung(x, y)</code> für die optimale Steigung aus Lektion 2b:</p><div class="f">w = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)²</div>
<h3>Vom Rechenschema zum Code</h3><table class="t"><tr><th>Tabelle</th><th>numpy</th></tr><tr><td>Spalte x − x̄</td><td>ein zentriertes Array</td></tr><tr><td>Spalte (x−x̄)(y−ȳ)</td><td>zwei Arrays mit <code>*</code> multiplizieren (elementweise)</td></tr><tr><td>Summenzeile</td><td><code>np.sum(...)</code></td></tr></table>
<div class="ex">x = [1, 2, 3], y = [2, 3, 5]<br>x − x̄ = [−1, 0, 1], y − ȳ = [−4/3, −1/3, 5/3]<br>Produkte = [4/3, 0, 5/3], Summe = 3 · Quadrate von x − x̄ = [1, 0, 1], Summe = 2<br>w = 3/2 = 1,5</div>
<h3>Hilfsvariablen</h3><p>Zwischenergebnisse speicherst du mit <code>=</code> in Variablen, z. B. <code>a = np.sum(v)</code>. Das macht den Code lesbar.</p><p class="dim">Wenn du mit print() Zwischenwerte ausgibst, siehst du sie unter „Ausgabe“.</p>`},
u2c:{name:"regression(x, y)",fn:"regression",nb:true,hints:["Die Steigung hast du schon: steigung(x, y). Es fehlt der Achsenabschnitt b. Lektion 2b, Schritt 1, sagt dir, wie er von w abhängt.","b = ȳ − w · x̄. Die Mittelwerte bekommst du mit np.mean.","Die Rückgabe ist ein Array mit zwei Einträgen, die Steigung zuerst. Ein Array aus einzelnen Zahlen baust du mit np.array([…, …])."],teach:`
<p class="tag">Notebook least-squares.ipynb · Funktion regression</p>
<h3>Ziel</h3><p>Das ist die Funktion aus deinem Notebook, mit unveränderter Signatur. Sie soll ein Array <b>[Steigung, Achsenabschnitt]</b> zurückgeben, die Steigung zuerst (so steht es im Docstring).</p>
<h3>Was die Typ-Angaben bedeuten</h3><p><code>x: Float[NDArray, " n"]</code> heißt nur: x ist ein Array mit n Kommazahlen. <code>-&gt; Float[NDArray, " 2"]</code> heißt: Zurück kommt ein Array mit 2 Zahlen. Das sind Hinweise für Menschen, Python prüft sie nicht.</p>
<h3>Mathe (Lektion 2b)</h3><div class="f">w = Σ(x−x̄)(y−ȳ) / Σ(x−x̄)²  ·  b = ȳ − w·x̄</div><p>Den ersten Teil hast du schon als <code>steigung</code>.</p>
<h3>Werkzeug</h3><pre>np.array([3.0, 7.0])   # Array aus zwei einzelnen Zahlen</pre>
<h3>Zweiter Weg (Lektion 2c)</h3><p>Man kann auch die Normalgleichung lösen: Eine Spalte mit Einsen anhängen (<code>np.column_stack([x, np.ones(len(x))])</code>), dann <code>np.linalg.solve(X.T @ X, X.T @ y)</code>. Beide Wege bestehen die Tests.</p>
<h3>Fürs Moodle-Quiz</h3><p class="dim">Wenn du <code>steigung</code> oder <code>zentrieren</code> benutzt, müssen diese Funktionen mit ins Quiz kopiert werden. Du kannst die Rechnung auch direkt in <code>regression</code> schreiben. Getestet wird an <b>allen vier Datensätzen</b> aus der Übung, danach siehst du die Plots.</p>`},
u3a:{name:"Aufwärmen: design_matrix",fn:"design_matrix",hints:["range(n, -1, -1) liefert die Zahlen n, n−1, …, 0. Das sind genau die Exponenten, die du brauchst.","Eine Liste von Spalten baust du mit einer List Comprehension: [X**k for k in …]. X**k potenziert jeden Eintrag.","np.column_stack(liste) setzt die Arrays der Liste als Spalten nebeneinander."],teach:`
<p class="tag">Aufwärmen · Grundlage für polynomial_regression</p>
<h3>Ziel</h3><p>Baue die Designmatrix aus Lektion 3a. Zeile i ist φ(xᵢ) = (xᵢⁿ, …, xᵢ², xᵢ, 1), mit dem <b>höchsten Exponenten zuerst</b>, weil das Notebook die Gewichte so anordnet.</p><div class="ex">X = [1, 2, 3], n = 2:<br>[[1, 1, 1],<br> [4, 2, 1],<br> [9, 3, 1]]</div>
<h3>Werkzeuge</h3><pre>X ** 3                     # jeden Eintrag hoch 3
list(range(3, -1, -1))     # [3, 2, 1, 0]
[k * 10 for k in [1, 2]]   # [10, 20]  (List Comprehension)
np.column_stack([a, b])    # a und b als Spalten nebeneinander</pre><p><code>range(start, stop, schritt)</code> zählt von start bis <i>vor</i> stop. Für 0 als letzte Zahl muss stop also −1 sein.</p><p class="dim">np.vander(X, n+1) macht genau das. Es ist erlaubt, aber schreib es einmal selbst, dann verstehst du, was passiert.</p>`},
u3b:{name:"polynomial_regression(X, y, n)",fn:"polynomial_regression",nb:true,hints:["Erzeuge zuerst die Designmatrix A für Grad n (deine Funktion aus der letzten Aufgabe).","Die Normalgleichung lautet AᵀA · w = Aᵀy. In numpy ist Aᵀ einfach A.T, und das Matrixprodukt schreibst du mit @.","np.linalg.solve(M, v) löst M · w = v nach w auf. Setze die linke und die rechte Seite der Normalgleichung ein."],teach:`
<p class="tag">Notebook polynomial_regression.ipynb</p>
<h3>Ziel</h3><p>Berechne die n + 1 Gewichte eines Polynoms vom Grad n nach der Methode der kleinsten Quadrate, höchster Exponent zuerst.</p>
<h3>Mathe (Lektion 2c + 3a)</h3><p>Polynomregression ist lineare Regression auf der Designmatrix A. Also gilt die Normalgleichung:</p><div class="f">AᵀA · w = Aᵀy</div>
<h3>Werkzeuge</h3><pre>A.T                    # transponierte Matrix
A @ B                  # Matrixprodukt (auch Matrix @ Vektor)
np.linalg.solve(M, v)  # löst M · w = v nach w</pre><p>Man löst das System, statt die Inverse auszurechnen. Das ist genauer und schneller.</p>
<div class="ex">Kontrolle: x = −1, 0, 1, 2 mit y = 2, 1, 2, 5 und n = 2 ergibt w = [1, 0, 1], also x² + 1.</div>
<p class="dim">np.polyfit ist hier gesperrt, denn das wäre genau die Aufgabe. np.linalg.lstsq ist erlaubt. Fürs Moodle-Quiz: design_matrix mitkopieren oder np.vander verwenden.</p>`},
u3c:{name:"mse_loss(y, y_hat)",fn:"mse_loss",nb:true,hints:["Fehler pro Punkt: y − y_hat (elementweise).","Quadriere die Fehler mit ** 2.","Der Mittelwert davon ist das Ergebnis: np.mean(...)."],teach:`
<p class="tag">Notebook polynomial_regression.ipynb</p>
<h3>Ziel</h3><p>Der <b>mittlere quadratische Fehler</b> (mean squared error):</p><div class="f">MSE = (1/n) · Σ (yᵢ − ŷᵢ)²</div><div class="ex">y = [1, 2, 3], ŷ = [1, 2, 5]<br>Fehler: [0, 0, −2] → Quadrate: [0, 0, 4] → Mittelwert: 4/3 ≈ 1,333</div><p>Anders als in Lektion 2a steht hier kein ½, und es wird gemittelt statt summiert. Am Minimum ändert das nichts, aber der Wert ist vergleichbar, egal wie viele Punkte man hat.</p>
<h3>Werkzeuge</h3><pre>a ** 2       # jeden Eintrag quadrieren
np.mean(a)   # Mittelwert</pre>`},
u3d:{name:"poly_predict(w, x)",fn:"poly_predict",nb:true,hints:["Der Grad des Polynoms ist len(w) − 1.","Die Vorhersagen sind Designmatrix mal Gewichtsvektor.","Also design_matrix(x, Grad) @ w, oder kurz np.polyval(w, x)."],teach:`
<p class="tag">Notebook: das „TODO y_plot“ in plot()</p>
<h3>Ziel</h3><p>In <code>plot()</code> fehlt im Notebook die Zeile, die die Modellkurve berechnet. Diese Funktion macht genau das: Sie wertet das Polynom mit den Gewichten w (höchster Exponent zuerst) an den Stellen x aus.</p><div class="ex">w = [1, 0, 1] bedeutet 1·x² + 0·x + 1. An x = [0, 1, 2] ergibt das [1, 2, 5].</div>
<h3>Idee</h3><p>Die Vorhersagen für alle Punkte auf einmal sind <b>Designmatrix · w</b>, genau wie in Lektion 2c (Xw = Vektor aller Vorhersagen).</p><pre>len(w)   # Anzahl der Gewichte = Grad + 1</pre><p class="dim">Im Notebook schreibst du dann: y_plot = poly_predict(w, x_plot). Die Kurzform np.polyval(w, x_plot) ist hier erlaubt.</p>`},
u3e:{name:"kfold_crossval(X, y, n, k)",fn:"kfold_crossval",nb:true,hints:["np.array_split(np.arange(len(X)), k) gibt dir eine Liste von k Index-Blöcken, ohne Mischen. Mit einer for-Schleife gehst du sie durch.","Pro Block: eine boolesche Maske bauen (alles True, Block-Indizes False). X[maske] sind dann die Trainingsdaten, X[~maske] die Validierungsdaten. Auf den Trainingsdaten mit polynomial_regression trainieren.","Pro Block die beiden Fehler mit mse_loss und poly_predict berechnen und in zwei Listen sammeln. Am Ende den Mittelwert jeder Liste zurückgeben."],teach:`
<p class="tag">Notebook polynomial_regression.ipynb</p>
<h3>Ziel</h3><p>k-fache Kreuzvalidierung aus Lektion 4c, <b>ohne Mischen</b> (die Blöcke liegen der Reihe nach). Zurück kommen der mittlere Trainingsfehler und der mittlere Validierungsfehler.</p>
<h3>Ablauf</h3><ol><li>Indizes 0 … n−1 in k zusammenhängende Blöcke teilen.</li><li>Für jeden Block: Er ist die Validierung, der Rest ist Training.</li><li>Auf dem Training ein Polynom vom Grad n fitten.</li><li>Trainings-MSE und Validierungs-MSE merken.</li><li>Beide Listen mitteln.</li></ol>
<div class="ex">10 Punkte, k = 5 → Blöcke [0,1], [2,3], [4,5], [6,7], [8,9]. Im ersten Durchlauf validiert man auf den Punkten 0 und 1 und trainiert auf 2 bis 9.</div>
<h3>Werkzeuge</h3><pre>np.arange(5)                    # array([0, 1, 2, 3, 4])
np.array_split(np.arange(10), 5)   # Liste von 5 Blöcken
m = np.ones(10, dtype=bool)     # [True, True, ...]
m[[0, 1]] = False               # zwei Einträge auf False
X[m], X[~m]                     # Einträge mit True bzw. False
liste = []; liste.append(3.5)   # Liste füllen
for block in bloecke: ...        # Schleife</pre>
<p>Deine Funktionen <code>polynomial_regression</code>, <code>mse_loss</code> und <code>poly_predict</code> stehen hier zur Verfügung. Das <code>assert</code> aus der Vorlage bleibt drin.</p>`},
u3f:{name:"find_best_poly_model(X, y, n)",fn:"find_best_poly_model",nb:true,hints:["Gehe mit einer Schleife alle Grade von 0 bis n durch (range(n + 1)) und speichere für jeden Grad das Ergebnis von kfold_crossval im Dictionary losses_per_degree.","Jeder Eintrag ist ein Tupel (Trainingsfehler, Validierungsfehler). Entscheidend ist der Validierungsfehler, also Eintrag [1].","Suche den Grad mit dem kleinsten Validierungsfehler, mit einer Schleife oder mit min(…, key=…). Die return-Zeile der Vorlage passt schon."],teach:`
<p class="tag">Notebook polynomial_regression.ipynb</p>
<h3>Ziel</h3><p>Modellauswahl wie auf Folie 60 (Lektion 4c): Für jeden Grad 0 bis n die Kreuzvalidierung laufen lassen und den Grad mit dem <b>kleinsten Validierungsfehler</b> zurückgeben, zusammen mit seinen beiden Fehlern.</p>
<h3>Warum nicht der Trainingsfehler?</h3><p>Der sinkt mit wachsendem Grad immer (Lektion 4a) und würde stets Grad 9 wählen.</p>
<h3>Werkzeuge</h3><pre>d = {}                 # leeres Dictionary
d[3] = (0.5, 0.7)      # Eintrag für Schlüssel 3
d[3][1]                # 0.7
for g in range(4): ... # g = 0, 1, 2, 3
min(d, key=lambda g: d[g][1])   # Schlüssel mit kleinstem 2. Wert</pre><p><code>lambda g: d[g][1]</code> ist eine Mini-Funktion: „Nimm zu g den Validierungsfehler“. min vergleicht danach.</p>
<p class="dim">Nach bestandenem Test zeichnet das Spiel für alle drei Datensätze die gewählte Kurve, so wie plot() im Notebook.</p>`}
};

// ---- Python im Hintergrund (Pyodide in einem Worker) ----
let WK=null,wkReady=false,wkWait=[],wkBusy=null,wkTimer=null,wkLimit=20000;
function wkStart(){
 if(WK)return;
 const src=`importScripts("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js");
let py;const have=new Set(["numpy"]);const ready=(async()=>{py=await loadPyodide();await py.loadPackage("numpy");py.runPython(HARNESS);py.globals.get("set_data")(DATA);postMessage({ready:true});})().catch(e=>postMessage({fatal:String(e)}));
onmessage=async e=>{await ready;const req=JSON.parse(e.data);const need=(req.pkgs||[]).filter(p=>!have.has(p));
 if(need.length){postMessage({loading:need});try{await py.loadPackage(need);need.forEach(p=>have.add(p));}catch(err){postMessage({r:JSON.stringify({out:"",err:"Paket konnte nicht geladen werden: "+String(err),tests:[],plots:[],passed:false})});return;}}
 postMessage({started:true});
 try{const r=py.globals.get("harness")(e.data);postMessage({r});}catch(err){postMessage({r:JSON.stringify({out:"",err:String(err),tests:[],plots:[],passed:false})});}};`;
 const pre="const HARNESS="+JSON.stringify(HARNESS)+";const DATA="+JSON.stringify(WSDATA)+";";
 try{WK=new Worker(URL.createObjectURL(new Blob([pre+src],{type:"text/javascript"})));}catch(e){wsStatus("Python konnte nicht gestartet werden: "+e.message,true);return;}
 WK.onmessage=e=>{const d=e.data;
  if(d.ready){wkReady=true;wsStatus("Python bereit");wkWait.splice(0).forEach(f=>f());return;}
  if(d.fatal){wsStatus("Python konnte nicht geladen werden. Prüfe die Internetverbindung und lade die Seite neu. ("+d.fatal.slice(0,120)+")",true);WK=null;return;}
  if(d.loading){wsStatus("Lade "+d.loading.join(", ")+" (einmalig ca. 20 MB, dauert etwas) …");return;}
  if(d.started){wsStatus("Python bereit");clearTimeout(wkTimer);wkTimer=setTimeout(wkKill,wkLimit);return;}
  if(wkBusy){clearTimeout(wkTimer);const cb=wkBusy;wkBusy=null;cb(JSON.parse(d.r));}
 };
 wsStatus("Python wird geladen (einmalig ca. 10 MB, dauert ein paar Sekunden) …");
}
function wkKill(){if(!WK)return;WK.terminate();WK=null;wkReady=false;const c=wkBusy;wkBusy=null;c&&c({out:"",err:`Abgebrochen: Dein Code lief länger als ${wkLimit/1000} Sekunden. Vermutlich eine Endlosschleife (oder sehr viele Modelle). Python wird neu gestartet.`,tests:[],plots:[],passed:false});}
function pyRun(req,cb){
 wkStart();if(!WK)return;
 wkLimit=(req.pkgs&&req.pkgs.length)?120000:20000;
 const go=()=>{wkBusy=cb;WK.postMessage(JSON.stringify(req));};
 wkReady?go():wkWait.push(go);
}

// ---- UI ----
let WS=null;
const exOf=t=>WSX.find(x=>x.tasks.includes(t));
const tDone=t=>!!(S.done&&S.done[t]);
const exDone=id=>WSX.find(x=>x.id===id).tasks.every(tDone);
const codeFor=ch=>WSX.find(x=>x.ch===ch);
function tOpen(t){const ex=exOf(t),i=ex.tasks.indexOf(t);return i===0||tDone(ex.tasks[i-1]);}
function wsStatus(m,bad){const e=$("wst");if(e){e.textContent=m;e.className="wst"+(bad?" bad":"");}}
function openWS(exId,task){
 const ex=WSX.find(x=>x.id===exId);S.code=S.code||{};S.done=S.done||{};
 const t=task||ex.tasks.find(x=>!tDone(x))||ex.tasks[ex.tasks.length-1];WS={ex,t,hint:0};
 $("modal").querySelector(".panel").classList.add("wide");
 $("mt").textContent=ex.title;$("modal").hidden=false;
 const T=WT[t];
 $("mb").innerHTML=`<div class="tabs">${ex.tasks.map((k,i)=>`<button class="tab${k===t?" on":""}" data-t="${k}" ${tOpen(k)?"":"disabled"}>${tDone(k)?"✓ ":tOpen(k)?"":"🔒 "}${i+1}. ${esc(WT[k].name)}</button>`).join("")}</div>
 <div class="wgrid"><div class="wdesc">${T.teach}<div class="hintbox"><button class="btn" id="whint">Tipp anzeigen (0/3)</button><ol id="whl"></ol></div></div>
 <div class="wcode"><textarea id="ed" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Code-Editor"></textarea>
 <div class="acts"><button class="btn pri" id="wtest">▶ Testen</button><button class="btn" id="wrun">Ausführen</button><button class="btn" id="wreset">Vorlage</button></div>
 <p class="wst" id="wst">${wkReady?"Python bereit":"Python startet beim ersten Klick auf Testen/Ausführen"}</p>
 <div id="wres"></div></div></div>`;
 const ed=$("ed");ed.value=S.code[t]||STUBS[t];
 ed.addEventListener("input",()=>{S.code[t]=ed.value;save();});
 ed.addEventListener("keydown",e=>{
  if(e.key==="Tab"){e.preventDefault();const s=ed.selectionStart,en=ed.selectionEnd;ed.setRangeText("    ",s,en,"end");S.code[t]=ed.value;save();}
  if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();runWS("test");}
  if(e.key==="Escape"){e.stopPropagation();}
 });
 document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>openWS(exId,b.dataset.t));
 $("whint").onclick=()=>{if(WS.hint<3){$("whl").insertAdjacentHTML("beforeend",`<li>${esc(T.hints[WS.hint])}</li>`);WS.hint++;$("whint").textContent=WS.hint<3?`Nächster Tipp (${WS.hint}/3)`:"Alle Tipps angezeigt";}};
 $("wtest").onclick=()=>runWS("test");$("wrun").onclick=()=>runWS("run");
 $("wreset").onclick=()=>{const b=$("wreset");if(b.dataset.s){ed.value=STUBS[t];S.code[t]=ed.value;save();b.dataset.s="";b.textContent="Vorlage";}else{b.dataset.s=1;b.textContent="Wirklich zurücksetzen?";}};
 if(!WK)wkStart();
}
function runWS(mode){
 const {ex,t}=WS,i=ex.tasks.indexOf(t);
 const prev=(GIVEN[ex.id]?[GIVEN[ex.id]]:[]).concat(ex.tasks.slice(0,i).map(k=>S.code[k]||STUBS[k]));
 $("wres").innerHTML=`<p class="dim">${mode==="test"?"Teste":"Führe aus"} …</p>`;$("wtest").disabled=$("wrun").disabled=true;
 pyRun({code:$("ed").value,prev,tests:WTESTS[t],mode,forbid:WT[t].forbid||ex.forbid||[],pkgs:ex.pkgs||[]},r=>{
  if(!WS||WS.t!==t)return;$("wtest").disabled=$("wrun").disabled=false;
  let h="";
  if(r.err)h+=`<div class="feed bad"><strong>Fehler in deinem Code</strong><pre class="tb">${esc(r.err)}</pre><p class="dim">Lies die letzte Zeile zuerst: Sie sagt, was schiefging. Darüber steht die Zeile in deinem Code.</p></div>`;
  if(r.out)h+=`<p class="lab">Ausgabe</p><pre class="out">${esc(r.out)}</pre>`;
  if(mode==="run"&&!r.err&&!r.out)h+=`<p class="dim">Code läuft ohne Fehler. Gib Werte mit print(...) aus, um sie hier zu sehen, oder klicke auf Testen.</p>`;
  if(r.tests.length)h+=`<ul class="tests">${r.tests.map(([n,ok,m])=>`<li class="${ok?"ok":"bad"}"><b>${ok?"✓":"✗"} ${esc(n)}</b>${ok?"":`<br><span>${esc(m)}</span>`}</li>`).join("")}</ul>`;
  if(r.passed){const first=!tDone(t);S.done[t]=true;save();hud();const nx=ex.tasks[i+1];
   h+=`<div class="feed ok"><strong>${first?"Aufgabe gelöst! +30 EP":"Alle Tests bestanden."}</strong>${WT[t].nb?"Diese Funktion kannst du so ins Notebook übernehmen.":""}${nx?"":` <b>${esc(ex.title)} ist komplett!</b>`}</div>${r.plots.length?`<canvas id="wplot" width="900" height="${r.plots.length>2?560:r.plots.some(p=>p.bars||p.grid)?420:300}"></canvas>`:""}${nx?`<div class="acts"><button class="btn pri" id="wnext">Nächste Aufgabe →</button></div>`:""}`;
   if(first)S.xp+=30;}
  $("wres").innerHTML=h;
  if(r.plots.length)drawPlots($("wplot"),r.plots);
  if($("wnext"))$("wnext").onclick=()=>openWS(ex.id,ex.tasks[i+1]);
  if(r.passed)document.querySelectorAll("[data-t]").forEach(b=>{const k=b.dataset.t,j=ex.tasks.indexOf(k);b.disabled=!tOpen(k);b.textContent=(tDone(k)?"✓ ":tOpen(k)?"":"🔒 ")+(j+1)+". "+WT[k].name;});
 });
}
function drawPlots(c,P){
 const g=c.getContext("2d"),cols=P.length>2?2:P.length,rows=Math.ceil(P.length/cols),W=c.width/cols,H=c.height/rows;
 const CC=["#D81B60","#1E88E5","#0BA462"];
 g.clearRect(0,0,c.width,c.height);
 P.forEach((p,k)=>{const ox=(k%cols)*W,oy=Math.floor(k/cols)*H;
  g.fillStyle="#fbf7ec";g.fillRect(ox+4,oy+4,W-8,H-8);g.strokeStyle="#c9c1ad";g.lineWidth=1;g.strokeRect(ox+4,oy+4,W-8,H-8);
  g.font="15px Nunito,sans-serif";g.fillStyle="#1b1c1f";g.textAlign="left";g.fillText(p.t,ox+12,oy+22);
  if(p.bars){const n=p.bars.length,mx=Math.max(...p.bars.map(b=>b[1]))||1,lw=Math.min(W*.45,230),bh=(H-50)/n;
   g.font="12px Nunito,sans-serif";p.bars.forEach(([lab,v],j)=>{const y=oy+34+j*bh;g.fillStyle="#1b1c1f";g.textAlign="right";g.fillText(lab.length>34?lab.slice(0,33)+"…":lab,ox+lw,y+bh*.65);
    g.fillStyle="#0BA462";g.fillRect(ox+lw+8,y+2,(W-lw-60)*v/mx,bh-4);g.fillStyle="#1b1c1f";g.textAlign="left";g.fillText(v.toFixed(1)+" %",ox+lw+12+(W-lw-60)*v/mx,y+bh*.65);});return;}
  const lines=p.lines||(p.line?[{pts:p.line,c:"#0BA462"}]:[]),pad=30,lx=v=>p.logx?Math.log10(v):v;
  let xs=[],ys=[];(p.pts||[]).forEach(a=>{xs.push(lx(a[0]));ys.push(a[1]);});lines.forEach(L=>L.pts.forEach(a=>{xs.push(lx(a[0]));if(!p.pts)ys.push(a[1]);}));
  if(p.grid){xs.push(...p.grid.x);ys.push(...p.grid.y);}if(p.cls){p.cls.pts.forEach(a=>{xs.push(a[0]);ys.push(a[1]);});}
  let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);const dx=(x1-x0)||1,dy=(y1-y0)||1;if(!p.grid){y0-=dy*.08;y1+=dy*.08;}
  const X=v=>{const f=(lx(v)-x0)/dx;return ox+pad+(p.invx?1-f:f)*(W-2*pad);},Y=v=>oy+H-pad+6-(v-y0)/((y1-y0)||1)*(H-2*pad-10);
  g.save();g.beginPath();g.rect(ox+4,oy+30,W-8,H-34);g.clip();
  if(p.grid){const G=p.grid,sx=(G.x[1]-G.x[0])/(G.nx-1),sy=(G.y[1]-G.y[0])/(G.ny-1),cw=Math.abs(X(G.x[0]+sx)-X(G.x[0])),ch=Math.abs(Y(G.y[0]+sy)-Y(G.y[0]));g.globalAlpha=.35;
   G.z.forEach((v,q)=>{const ix=q%G.nx,iy=Math.floor(q/G.nx);g.fillStyle=CC[v%3];g.fillRect(X(G.x[0]+ix*sx)-cw/2,Y(G.y[0]+iy*sy)-ch/2,cw+1,ch+1);});g.globalAlpha=1;}
  if(p.cls)p.cls.pts.forEach((a,q)=>{g.fillStyle=CC[p.cls.y[q]%3];g.strokeStyle="#000";g.beginPath();g.arc(X(a[0]),Y(a[1]),4,0,7);g.fill();g.stroke();});
  if(p.pts){g.fillStyle="#D81B60";p.pts.forEach(([a,b])=>{g.beginPath();g.arc(X(a),Y(b),2.6,0,7);g.fill();});}
  lines.forEach(L=>{g.strokeStyle=L.c||"#0BA462";g.lineWidth=p.pts?3.5:2.5;g.beginPath();L.pts.forEach(([a,b],j)=>j?g.lineTo(X(a),Y(b)):g.moveTo(X(a),Y(b)));g.stroke();});
  g.restore();
  const named=lines.filter(L=>L.l);if(named.length&&named.length<=7){g.font="12px Nunito,sans-serif";let lx_=ox+W-14;g.textAlign="right";named.slice().reverse().forEach(L=>{const w=g.measureText(L.l).width;g.fillStyle="#1b1c1f";g.fillText(L.l,lx_,oy+H-10);g.fillStyle=L.c;g.fillRect(lx_-w-16,oy+H-19,11,11);lx_-=w+28;});}
  if(p.xl){g.font="12px Nunito,sans-serif";g.fillStyle="#5d5a52";g.textAlign="left";g.fillText(p.xl+" →",ox+12,oy+H-10);}
 });
}

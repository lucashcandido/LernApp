// ===== EML: Code-Lektionen =====
// Sie bringen die Werkzeuge aus den Programmierübungen 2–7 bei: Python, numpy, scikit-learn.
// Die Beispiele sind bewusst NICHT die bewerteten Übungsfunktionen, denn die Übungen zählen zur Klausurzulassung.
// Code-Fragen zählen nicht zur Kapitel-Meisterung und nicht zur Klausur-Simulation. Geübt werden sie in den Code-Werkstätten und gegen Programmierer-Trainer.
function codeLesson(id,ch,title,pages){LES.push({id,ch,title,pages,code:true});}
const _esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const _cq=(l,o)=>QS.push(Object.assign({ch:LES.find(x=>x.id===l).ch,l,code:true,html:true},o,{e:_esc(o.e||"")}));
const _pre=c=>`<pre class="code">${c.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</pre>`;
function cmc(l,q,code,opts,a,e){_cq(l,{t:"m",q:q+(code?_pre(code):""),opts,a,e});}
function cnum(l,q,code,ans,e,tol){_cq(l,{t:"n",q:q+(code?_pre(code):""),ans,e,tol});}
function cin(l,q,code,acc,e,ph){_cq(l,{t:"x",q:q+(code?_pre(code):""),acc,e,ph});}
function cpz(l,q,lines,extra,e,alt){_cq(l,{t:"p",q,lines,extra,e,alt});}

// ---------- Übung 2 · Kapitel 2 ----------
codeLesson("c2",2,"Code 1: Python und numpy",[
`<p>In den Programmierübungen schreibst du Python. Diese Lektion zeigt dir die Werkzeuge, die du für Übung 2 brauchst. Du musst vorher nicht programmieren können.</p><h3>Eine Funktion</h3>${_pre(`def verdoppeln(v):
    """Gibt das Doppelte zurück."""
    return 2 * v`)}<ul><li><code>def</code> startet eine Funktion, dann kommen Name, Parameter in Klammern und ein Doppelpunkt.</li><li>Alles, was mit <b>4 Leerzeichen eingerückt</b> darunter steht, gehört zur Funktion.</li><li><code>return</code> gibt das Ergebnis zurück und beendet die Funktion.</li></ul>`,
`<h3>Variablen und print</h3>${_pre(`a = 3
b = a * 2      # b ist 6
print(a + b)   # zeigt 9 an`)}<p>Mit <code>=</code> speicherst du einen Wert unter einem Namen. Alles nach <code>#</code> ist ein Kommentar und wird ignoriert.</p><div class="mk"><b>Merke</b><br><code>print(...)</code> zeigt etwas an. <code>return</code> gibt einen Wert an den Aufrufer zurück. In den Übungen wird nur geprüft, was deine Funktion mit <code>return</code> zurückgibt.</div>`,
`<h3>numpy-Arrays</h3><p><code>import numpy as np</code> lädt die Bibliothek numpy unter dem Kurznamen <code>np</code>. Ein Array ist eine Reihe von Zahlen, mit der man <b>elementweise</b> rechnet:</p>${_pre(`v = np.array([1., 2., 3.])
v + 10       # [11. 12. 13.]
v * v        # [1. 4. 9.]
v ** 2       # [1. 4. 9.]   (hoch 2)
np.sum(v)    # 6.0
np.mean(v)   # 2.0  (Mittelwert)
np.max(v)    # 3.0`)}<div class="ex">Eine Zahl und ein Array: Die Zahl wird mit <b>jedem</b> Eintrag verrechnet (Broadcasting). Zwei gleich lange Arrays: Eintrag 1 mit Eintrag 1, Eintrag 2 mit Eintrag 2 usw.</div>`,
`<h3>Von der Formel zum Code</h3><p>Viele Formeln aus der Vorlesung werden so zu einer Zeile:</p><table class="t"><tr><th>Formel</th><th>numpy</th></tr><tr><td>Σ xᵢ</td><td><code>np.sum(x)</code></td></tr><tr><td>x̄</td><td><code>np.mean(x)</code></td></tr><tr><td>Σ xᵢ·yᵢ</td><td><code>np.sum(x * y)</code></td></tr><tr><td>Σ (xᵢ − x̄)²</td><td><code>np.sum((x - np.mean(x)) ** 2)</code></td></tr></table><p>Du brauchst also keine Schleife über die Einträge. Klammern funktionieren wie in der Mathematik.</p><div class="mk"><b>Merke</b><br>Erst Zwischenergebnisse in Variablen speichern, dann kombinieren. Das macht Code lesbar und Fehler leicht findbar (mit <code>print</code>).</div>`]);
cmc("c2","Was gibt dieser Code aus?",`v = np.array([2., 4., 6.])
print(v - np.mean(v))`,["[-2.  0.  2.]","[0. 2. 4.]","0.0","[2. 4. 6.]"],0,"Der Mittelwert ist 4. Er wird von jedem Eintrag abgezogen: 2−4, 4−4, 6−4.");
cnum("c2","Welche Zahl gibt dieser Code aus?",`v = np.array([1, 2, 3])
print(np.sum(v ** 2))`,14,"Erst elementweise quadrieren: [1, 4, 9]. Die Summe ist 14.");
cnum("c2","Welche Zahl gibt dieser Code aus?",`x = np.array([1., 2., 3., 4.])
print(np.mean(x * 2))`,5,"x * 2 = [2, 4, 6, 8], Mittelwert 20/4 = 5.");
cmc("c2","Was berechnet <code>a * b</code> für zwei gleich lange numpy-Arrays?","",["Die Produkte der Einträge an gleicher Stelle (elementweise)","Das Skalarprodukt (eine einzige Zahl)","Das Matrixprodukt","Einen Fehler, man braucht eine Schleife"],0,"* ist bei numpy elementweise. Für das Skalarprodukt bräuchte man np.sum(a * b) oder a @ b.");
cin("c2","Mit welchem Schlüsselwort gibt eine Python-Funktion ihr Ergebnis an den Aufrufer zurück?","",["return"],"return beendet die Funktion und liefert den Wert. print zeigt nur etwas an.","ein Wort");
cmc("c2","Welche Zeile gehört <b>nicht</b> zur Funktion?",`def f(v):
    a = np.sum(v)
    return a
print(f(np.array([1, 2])))`,["print(f(np.array([1, 2])))","a = np.sum(v)","return a","Alle gehören dazu"],0,"Zur Funktion gehört nur, was eingerückt darunter steht. Die print-Zeile ruft die Funktion auf.");
cnum("c2","Welche Zahl gibt dieser Code aus?",`x = np.array([1., 3.])
y = np.array([2., 6.])
print(np.sum(x * y))`,20,"x * y = [2, 18], Summe 20. So berechnet man Σ xᵢ·yᵢ.");
cpz("c2","Baue eine Funktion <code>quadratsumme(v)</code>, die die Summe der Quadrate aller Einträge zurückgibt. Eine Zeile gehört nicht dazu.",["def quadratsumme(v):","    q = v ** 2","    return np.sum(q)"],["    return q"],"Erst quadrieren (elementweise), dann summieren. return q würde das ganze Array statt der Summe zurückgeben.");
cpz("c2","Baue eine Funktion <code>spannweite(v)</code>: größter minus kleinster Eintrag.",["def spannweite(v):","    groesst = np.max(v)","    kleinst = np.min(v)","    return groesst - kleinst"],["    return v - kleinst"],"Zwischenergebnisse in Variablen, dann kombinieren.",[["def spannweite(v):","    kleinst = np.min(v)","    groesst = np.max(v)","    return groesst - kleinst"]]);
cmc("c2","Was passiert hier?",`v = np.array([1., 2., 3.])
w = v + 1`,["w ist [2. 3. 4.]","w ist [1. 2. 3. 1.]","Fehler: Array plus Zahl geht nicht","w ist 7.0"],0,"Broadcasting: Die Zahl wird zu jedem Eintrag addiert.");

// ---------- Übung 3 · Kapitel 4 ----------
codeLesson("c4",4,"Code 2: Matrizen, Schleifen und Masken",[
`<p>Für Übung 3 (Polynomregression und Kreuzvalidierung) brauchst du Matrizen, Schleifen und das Auswählen von Einträgen.</p><h3>Matrizen in numpy</h3>${_pre(`A = np.array([[1, 2],
              [3, 4]])
A.T          # transponiert: [[1, 3], [2, 4]]
A @ A        # Matrixprodukt
A @ v        # Matrix mal Vektor
A[0, 1]      # Zeile 0, Spalte 1 → 2
np.column_stack([a, b])   # a und b als Spalten nebeneinander`)}<div class="mk"><b>Merke</b><br><code>*</code> ist elementweise, <code>@</code> ist das Matrixprodukt aus der Linearen Algebra. Indizes beginnen bei <b>0</b>.</div>`,
`<h3>Gleichungssysteme lösen</h3><p>Die Normalgleichung AᵀA·w = Aᵀy aus Lektion 2c ist ein lineares Gleichungssystem. numpy löst es direkt:</p>${_pre(`M = np.array([[2., 0.], [0., 4.]])
r = np.array([2., 8.])
np.linalg.solve(M, r)    # löst M · w = r → [1. 2.]`)}<p>Man rechnet nicht die Inverse aus, sondern löst das System. Das ist genauer und schneller.</p>`,
`<h3>range, Schleifen, Listen</h3>${_pre(`list(range(4))          # [0, 1, 2, 3]   (bis VOR 4)
list(range(3, -1, -1))  # [3, 2, 1, 0]   (rückwärts)
for k in range(3):
    print(k)            # 0, dann 1, dann 2
werte = []
werte.append(2.5)       # Liste füllen
[k * 10 for k in [1, 2, 3]]   # [10, 20, 30]  (List Comprehension)`)}<div class="ex"><code>range(start, stop, schritt)</code> zählt von start bis <b>vor</b> stop. Für eine 0 am Ende rückwärts muss stop also −1 sein.</div>`,
`<h3>Einträge auswählen: Masken</h3>${_pre(`x = np.array([5, 6, 7, 8])
m = np.ones(4, dtype=bool)   # [True True True True]
m[[1, 2]] = False            # [True False False True]
x[m]     # [5 8]   Einträge mit True
x[~m]    # [6 7]   ~ dreht die Maske um
np.arange(5)                 # [0 1 2 3 4]
np.array_split(np.arange(10), 3)   # 3 Blöcke: Längen 4, 3, 3`)}<p>So teilt man Daten in Trainings- und Validierungsteil, ohne Einträge zu kopieren.</p>`,
`<h3>Dictionaries und min mit key</h3>${_pre(`d = {}                    # leeres Dictionary
d[2] = (0.5, 0.9)         # Schlüssel 2 → Paar
d[3] = (0.4, 0.7)
d[3][1]                   # 0.7
min(d, key=lambda g: d[g][1])   # 3: Schlüssel mit kleinstem 2. Wert`)}<p><code>lambda g: d[g][1]</code> ist eine Mini-Funktion: „Nimm zu g den zweiten Wert.“ <code>min</code> vergleicht die Schlüssel nach diesem Wert.</p><div class="mk"><b>Merke</b><br>Modellauswahl heißt im Code oft: für jeden Kandidaten einen Fehler in einem Dictionary speichern, dann den Kandidaten mit dem kleinsten Validierungsfehler suchen.</div>`]);
cin("c4","Was gibt <code>list(range(3, -1, -1))</code> aus?","",[/^\[?\s*3\s*,\s*2\s*,\s*1\s*,\s*0\s*\]?$/],"range zählt von 3 rückwärts bis vor −1, also bis einschließlich 0.","z. B. [5, 6]");
cnum("c4","Welche Zahl gibt dieser Code aus?",`A = np.array([[1, 2],
              [3, 4]])
print(A.T[0, 1])`,3,"A.T = [[1, 3], [2, 4]]. Zeile 0, Spalte 1 ist 3.");
cmc("c4","Was gibt dieser Code aus?",`M = np.array([[1, 0],
              [0, 2]])
print(M @ np.array([3, 4]))`,["[3 8]","[3 4]","11","[[3 0] [0 8]]"],0,"Matrix mal Vektor: (1·3 + 0·4, 0·3 + 2·4) = (3, 8).");
cin("c4","Was gibt <code>[k * k for k in range(4)]</code> aus?","",[/^\[?\s*0\s*,\s*1\s*,\s*4\s*,\s*9\s*\]?$/],"k läuft über 0, 1, 2, 3. Die Quadrate sind 0, 1, 4, 9.","z. B. [1, 2]");
cmc("c4","Was gibt dieser Code aus?",`x = np.array([5, 6, 7, 8])
m = np.ones(4, dtype=bool)
m[[1, 2]] = False
print(x[~m])`,["[6 7]","[5 8]","[5 6 7 8]","[]"],0,"Die Maske ist [True, False, False, True]. ~m dreht sie um, also werden die Einträge 1 und 2 gewählt: 6 und 7.");
cnum("c4","Wie viele Einträge hat der erste Block?",`bloecke = np.array_split(np.arange(10), 3)
print(len(bloecke[0]))`,4,"10 lässt sich nicht gleichmäßig auf 3 Blöcke verteilen. array_split gibt den ersten Blöcken je einen mehr: 4, 3, 3.");
cnum("c4","Welche Zahl gibt dieser Code aus?",`d = {2: (0.5, 0.9), 3: (0.4, 0.7), 4: (0.3, 0.8)}
print(min(d, key=lambda g: d[g][1]))`,3,"Verglichen wird der zweite Wert (0.9, 0.7, 0.8). Am kleinsten ist 0.7, also Schlüssel 3.");
cmc("c4","Warum benutzt man <code>np.linalg.solve(M, r)</code> statt <code>np.linalg.inv(M) @ r</code>?","",["Es ist genauer und schneller","Die Inverse gibt es in numpy nicht","solve funktioniert auch ohne Daten","inv liefert immer falsche Ergebnisse"],0,"Beides löst das System. Direktes Lösen vermeidet aber Rundungsfehler und Aufwand der Inversen.");
cpz("c4","Baue Code, der die Quadrate von 0 bis 4 in einer Liste sammelt und ausgibt.",["werte = []","for k in range(5):","    werte.append(k ** 2)","print(werte)"],["    print(werte)"],"Erst die leere Liste, dann die Schleife mit eingerücktem append, zum Schluss (nicht eingerückt) einmal ausgeben.");
cnum("c4","Welche Zahl gibt dieser Code aus?",`M = np.array([[2., 0.], [0., 4.]])
r = np.array([2., 8.])
w = np.linalg.solve(M, r)
print(w[1])`,2,"2·w₀ = 2 → w₀ = 1 und 4·w₁ = 8 → w₁ = 2.");

// ---------- Übung 4 · Kapitel 6 ----------
codeLesson("c6",6,"Code 3: scikit-learn – fit und predict",[
`<p>Ab Übung 4 benutzt du <b>scikit-learn</b> (kurz sklearn). Darin stecken fertige ML-Modelle. Alle funktionieren nach demselben Muster.</p>${_pre(`from sklearn.linear_model import LinearRegression

modell = LinearRegression()   # 1. Modell-Objekt erzeugen
modell.fit(X, y)              # 2. trainieren
y_hat = modell.predict(X_neu) # 3. vorhersagen`)}<div class="mk"><b>Merke</b><br>Erzeugen → <code>fit(X, y)</code> → <code>predict(X)</code>. <code>fit</code> bekommt Eingaben <b>und</b> Zielwerte, <code>predict</code> nur Eingaben.</div>`,
`<h3>Hyperparameter</h3><p>Einstellungen, die man vor dem Training festlegt, übergibt man beim Erzeugen:</p>${_pre(`from sklearn.linear_model import Ridge, Lasso, HuberRegressor

r = Ridge(alpha=0.5)              # alpha = Regularisierungsstärke (λ)
r.set_params(alpha=2.0)           # später ändern
r2 = Ridge(alpha=1.0, fit_intercept=False)   # ohne Achsenabschnitt
h = HuberRegressor(epsilon=1.35)  # robuste Regression (Huber-Loss)`)}<p>λ aus der Vorlesung heißt in sklearn <b>alpha</b>. Lasso ist die ℓ1-Variante der Regularisierung.</p>`,
`<h3>Gelerntes ansehen</h3>${_pre(`modell.fit(X, y)
modell.coef_        # gelernte Gewichte w
modell.intercept_   # gelernter Achsenabschnitt b`)}<p>Attribute mit Unterstrich am Ende gibt es erst <b>nach</b> fit. Vorher existieren sie nicht.</p><h3>Viele alphas ausprobieren</h3>${_pre(`np.logspace(-2, 2, 5)   # [0.01 0.1 1. 10. 100.]
for a in np.logspace(-2, 2, 5):
    modell.set_params(alpha=a)
    ...`)}<div class="ex">logspace verteilt Werte gleichmäßig auf einer logarithmischen Skala. Für alpha ist das sinnvoll, weil 0,01 und 0,1 genauso verschieden wirken können wie 10 und 100.</div>`]);
cmc("c6","In welcher Reihenfolge benutzt man ein sklearn-Modell?","",["Erzeugen, fit(X, y), predict(X)","fit(X, y), erzeugen, predict(X)","predict(X), fit(X, y), erzeugen","Erzeugen, predict(X, y), fit(X)"],0,"Erst das Objekt mit den Hyperparametern, dann trainieren, dann vorhersagen.");
cin("c6","Wie heißt in <code>Ridge(...)</code> der Parameter für die Regularisierungsstärke λ?","",["alpha"],"In sklearn heißt λ alpha: Ridge(alpha=0.5).","ein Wort");
cmc("c6","Warum enden <code>coef_</code> und <code>intercept_</code> mit einem Unterstrich?","",["Sie existieren erst nach fit, weil sie gelernt werden","Sie sind privat und dürfen nicht gelesen werden","Das ist ein Tippfehler in sklearn","Sie gehören zu den Hyperparametern"],0,"sklearn-Konvention: Gelernte Attribute tragen am Ende einen Unterstrich.");
cpz("c6","Ordne die Zeilen: Lineares Modell importieren, trainieren und für neue Daten vorhersagen.",["from sklearn.linear_model import LinearRegression","modell = LinearRegression()","modell.fit(X, y)","y_hat = modell.predict(X_neu)"],["y_hat = modell.predict(X_neu, y)"],"predict bekommt nur Eingaben. Die Zielwerte braucht nur fit.");
cmc("c6","Was bewirkt <code>modell.set_params(alpha=2.0)</code>?","",["Es ändert den Hyperparameter alpha. Danach muss man neu fitten.","Es trainiert das Modell mit alpha = 2","Es setzt alle Gewichte auf 2","Es gibt den aktuellen Wert von alpha aus"],0,"set_params ändert nur die Einstellung. Gelernt wird erst beim nächsten fit.");
cmc("c6","Welche sklearn-Klasse passt zur robusten Regression aus Kapitel 6?","",["HuberRegressor","Ridge","KNeighborsClassifier","LinearRegression"],0,"HuberRegressor minimiert den Huber-Loss: quadratisch für kleine, linear für große Residuen.");
cmc("c6","Was bedeutet <code>fit_intercept=False</code>?","",["Das Modell lernt keinen Achsenabschnitt b","Das Modell lernt keine Gewichte","Das Modell wird nicht trainiert","Das Modell ignoriert Ausreißer"],0,"Ohne Intercept geht die Gerade durch den Ursprung, außer die Designmatrix enthält schon eine Einser-Spalte.");
cnum("c6","Welche Zahl gibt dieser Code aus?",`werte = np.logspace(-2, 2, 5)
print(werte[1])`,0.1,"logspace(-2, 2, 5) = 10⁻², 10⁻¹, 10⁰, 10¹, 10². Eintrag 1 ist 10⁻¹ = 0,1.");

// ---------- Übung 5 · Kapitel 8 ----------
codeLesson("c8",8,"Code 4: Daten aufteilen, skalieren, Pipelines",[
`<h3>Trainings- und Testdaten</h3>${_pre(`from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=0)`)}<ul><li><code>test_size=0.25</code>: 25 % der Daten werden Testdaten.</li><li><code>random_state</code> legt den Zufall fest. Mit derselben Zahl kommt jedes Mal dieselbe Aufteilung heraus.</li><li>Die Reihenfolge der Rückgabe ist wichtig: erst beide X, dann beide y.</li></ul>`,
`<h3>KNN und Genauigkeit</h3>${_pre(`from sklearn.neighbors import KNeighborsClassifier

knn = KNeighborsClassifier(n_neighbors=5)   # k = 5
knn.fit(X_train, y_train)
knn.score(X_test, y_test)   # Anteil richtig klassifizierter Punkte`)}<p>Bei Klassifikatoren gibt <code>score</code> die <b>Accuracy</b> zurück, bei Regressionsmodellen das R².</p>`,
`<h3>Skalieren</h3><p>KNN misst Abstände. Ist ein Merkmal in Euro (Werte bis 100 000) und eines in Jahren (bis 100), bestimmt das erste fast allein den Abstand. Deshalb skaliert man (Lektion 7d):</p>${_pre(`from sklearn.preprocessing import StandardScaler, MinMaxScaler
s = StandardScaler()
Z = s.fit_transform(X_train)  # jede Spalte: Mittelwert 0, Std 1
s.transform(X_test)           # Testdaten mit DENSELBEN Werten skalieren`)}<div class="ex">Spalte [1, 2, 3]: Mittelwert 2, Standardabweichung √(2/3) ≈ 0,816. Der Wert 3 wird zu (3 − 2)/0,816 ≈ 1,22.</div>`,
`<h3>Pipelines</h3><p>Eine Pipeline hängt Schritte hintereinander. Sie verhält sich wie ein einziges Modell:</p>${_pre(`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import MinMaxScaler
from sklearn.linear_model import LogisticRegression

modell = make_pipeline(MinMaxScaler(), LogisticRegression())
modell.fit(X_train, y_train)   # skaliert UND trainiert
modell.predict(X_test)         # skaliert mit den Trainingswerten, dann Vorhersage`)}<div class="mk"><b>Merke</b><br>Der Skalierer wird nur auf den Trainingsdaten gefittet. Sonst „sieht“ das Modell die Testdaten vorab. Die Pipeline erledigt das automatisch richtig, auch in der Kreuzvalidierung.</div>`]);
cin("c8","Wie heißt in <code>KNeighborsClassifier(...)</code> der Parameter für k?","",["n_neighbors"],"KNeighborsClassifier(n_neighbors=5) benutzt die 5 nächsten Nachbarn.","Parametername");
cmc("c8","Was gibt <code>knn.score(X_test, y_test)</code> bei einem Klassifikator zurück?","",["Die Accuracy (Anteil richtiger Vorhersagen)","Den mittleren quadratischen Fehler","Die Anzahl der Nachbarn","Die Vorhersagen für X_test"],0,"Für Klassifikatoren ist score die Accuracy, für Regressoren das R².");
cmc("c8","Warum skaliert man die Merkmale vor KNN?","",["Weil sonst Merkmale mit großen Zahlen die Abstände dominieren","Weil KNN sonst nicht trainiert werden kann","Damit die Labels zwischen 0 und 1 liegen","Weil KNN nur ganze Zahlen versteht"],0,"KNN arbeitet mit Abständen. Ohne Skalierung zählt fast nur das Merkmal mit den größten Werten.");
cmc("c8","In welcher Reihenfolge gibt <code>train_test_split(X, y, ...)</code> zurück?","",["X_train, X_test, y_train, y_test","X_train, y_train, X_test, y_test","X_test, X_train, y_test, y_train","y_train, y_test, X_train, X_test"],0,"Erst die beiden Teile von X, dann die beiden Teile von y.");
cnum("c8","StandardScaler auf die Spalte [1, 2, 3]. Welcher Wert ergibt sich für 3 (auf 2 Stellen)?","",1.22,"Mittelwert 2, Standardabweichung √(((−1)² + 0² + 1²)/3) = √(2/3) ≈ 0,816. (3 − 2)/0,816 ≈ 1,22.",0.01);
cmc("c8","Wozu dient <code>random_state=0</code>?","",["Der Zufall wird festgelegt, Ergebnisse sind reproduzierbar","Es schaltet den Zufall komplett ab","Es mischt die Daten nicht","Es setzt den Testanteil auf 0"],0,"Gleicher random_state, gleiche Aufteilung. So bekommst du bei jedem Lauf dieselben Zahlen.");
cpz("c8","Ordne die Zeilen: Eine Pipeline aus MinMaxScaler und Entscheidungsbaum bauen, trainieren und bewerten.",["modell = make_pipeline(MinMaxScaler(), DecisionTreeClassifier())","modell.fit(X_train, y_train)","genauigkeit = modell.score(X_test, y_test)","print(genauigkeit)"],["modell.fit(X_test, y_test)"],"Trainiert wird auf den Trainingsdaten, bewertet auf den Testdaten.");
cmc("c8","Warum ruft man für die Testdaten <code>s.transform(X_test)</code> und nicht <code>s.fit_transform(X_test)</code> auf?","",["Die Testdaten müssen mit Mittelwert und Std der Trainingsdaten skaliert werden","transform ist schneller, sonst gibt es keinen Unterschied","fit_transform gibt es nur für Trainingsdaten","Damit die Testdaten Mittelwert 0 haben"],0,"Sonst flössen Informationen aus den Testdaten in die Vorverarbeitung ein, und Train und Test wären unterschiedlich skaliert.");

// ---------- Übung 6 · Kapitel 10 ----------
codeLesson("c10",10,"Code 5: Texte, Zählen und Metriken",[
`<h3>Texte in Zahlen verwandeln</h3><p>Naive Bayes rechnet mit Wortzählungen. sklearn macht aus Texten eine Matrix: eine Zeile pro Text, eine Spalte pro Wort.</p>${_pre(`from sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer

vec = TfidfVectorizer()
X_train = vec.fit_transform(texte_train)  # Wortschatz lernen + umwandeln
X_test = vec.transform(texte_test)        # gleicher Wortschatz!
vec.get_feature_names_out()               # die Wörter (Spalten)`)}<p>TF-IDF gewichtet Wörter: häufig im Text, aber selten in allen Texten heißt wichtig. „der“, „und“ bekommen kleine Gewichte.</p>`,
`<h3>Naive Bayes trainieren</h3>${_pre(`from sklearn.naive_bayes import MultinomialNB
nb = MultinomialNB(alpha=1.0)   # alpha = Laplace-Smoothing (+1)
nb.fit(X_train, y_train)
nb.predict(X_test)`)}<p>Hier heißt das Laplace-Smoothing aus Lektion 9c <b>alpha</b>. Das ist ein anderes alpha als bei Ridge.</p>`,
`<h3>Zählen mit Vergleichen</h3><p>Ein Vergleich mit einem Array liefert ein Array aus True/False. True zählt als 1:</p>${_pre(`noten = np.array([1.3, 4.0, 2.7, 5.0])
noten <= 4.0            # [ True  True  True False]
np.sum(noten <= 4.0)    # 3  (so viele haben bestanden)

a = np.array([1, 0, 1, 1])
b = np.array([1, 1, 0, 1])
np.sum((a == 1) & (b == 1))   # 2: an beiden Stellen 1`)}<div class="mk"><b>Merke</b><br>Für Arrays verknüpft man Bedingungen mit <code>&</code> (und), <code>|</code> (oder) und <code>~</code> (nicht), jede Bedingung in Klammern. <code>and</code>/<code>or</code> funktionieren nur für einzelne Wahrheitswerte.</div>`,
`<h3>Metriken als Rechnung</h3><p>Mit gezählten Werten werden die Formeln aus Kapitel 10 einfach Code:</p>${_pre(`tp, fp, fn = 8, 2, 4
precision = tp / (tp + fp)   # 0.8
recall = tp / (tp + fn)      # 0.666...`)}<p>Achtung bei Division durch 0: Wenn es gar keine positiven Vorhersagen gibt, ist tp + fp = 0.</p>`]);
cmc("c10","Warum ruft man für die Testtexte <code>vec.transform</code> statt <code>vec.fit_transform</code> auf?","",["Damit Train und Test dieselben Spalten (denselben Wortschatz) haben","Weil transform genauer zählt","Weil fit_transform nur für Zahlen geht","Weil die Testtexte sonst gelöscht werden"],0,"fit lernt den Wortschatz. Die Testdaten müssen auf dieselben Spalten abgebildet werden, sonst passen sie nicht zum trainierten Modell.");
cnum("c10","Welche Zahl gibt dieser Code aus?",`noten = np.array([1.3, 4.0, 2.7, 5.0])
print(np.sum(noten <= 4.0))`,3,"noten <= 4.0 ist [True, True, True, False]. True zählt als 1, also 3.");
cnum("c10","Welche Zahl gibt dieser Code aus?",`a = np.array([1, 0, 1, 1])
b = np.array([1, 1, 0, 1])
print(np.sum((a == 1) & (b == 1)))`,2,"Beide sind 1 an den Stellen 0 und 3, also 2.");
cmc("c10","Warum schreibt man <code>(a == 1) & (b == 1)</code> und nicht <code>a == 1 and b == 1</code>?","",["and funktioniert nicht elementweise für Arrays","& ist nur schneller, beides geht","and gibt es in Python nicht","& zählt automatisch"],0,"and erwartet einzelne Wahrheitswerte und wirft bei Arrays einen Fehler. & verknüpft elementweise.");
cnum("c10","Welche Zahl gibt dieser Code aus?",`tp, fp = 8, 2
print(tp / (tp + fp))`,0.8,"Precision = 8/(8+2) = 0,8.");
cmc("c10","Was bedeutet <code>alpha</code> in <code>MultinomialNB(alpha=1.0)</code>?","",["Laplace-Smoothing: zu jeder Wortzählung wird 1 addiert","Die Regularisierungsstärke wie bei Ridge","Die Lernrate","Der Anteil der Testdaten"],0,"Gleicher Name, andere Bedeutung: Bei Naive Bayes ist alpha das additive Smoothing aus Lektion 9c.");
cpz("c10","Ordne die Zeilen: Texte mit Wortzählungen in Zahlen verwandeln, Naive Bayes trainieren, Testtexte vorhersagen.",["vec = CountVectorizer()","X_train = vec.fit_transform(texte_train)","X_test = vec.transform(texte_test)","nb = MultinomialNB().fit(X_train, y_train)","y_hat = nb.predict(X_test)"],["X_test = vec.fit_transform(texte_test)"],"Wortschatz nur einmal auf den Trainingstexten lernen, Testtexte nur umwandeln.");
cmc("c10","Was gibt <code>noten <= 4.0</code> für <code>noten = np.array([3.0, 4.3])</code> zurück?","",["[ True False]","1","[3.0]","True"],0,"Ein Vergleich mit einem Array ist elementweise und gibt ein Array aus True/False.");

// ---------- Übung 7 · Kapitel 11 ----------
codeLesson("c11",11,"Code 6: Bäume und Wälder in scikit-learn",[
`<h3>Entscheidungsbaum</h3>${_pre(`from sklearn.tree import DecisionTreeClassifier

baum = DecisionTreeClassifier(max_depth=3, min_samples_leaf=5,
                              criterion="gini", random_state=0)
baum.fit(X_train, y_train)
baum.score(X_test, y_test)`)}<ul><li><code>max_depth</code>: höchstens so viele Ebenen. Klein = einfacher Baum, weniger Overfitting.</li><li><code>min_samples_leaf</code>: so viele Punkte muss jedes Blatt mindestens haben (n_min aus Lektion 11c).</li><li><code>criterion</code>: Unreinheitsmaß, z. B. "gini" oder "entropy".</li></ul>`,
`<h3>Random Forest</h3>${_pre(`from sklearn.ensemble import RandomForestClassifier

wald = RandomForestClassifier(n_estimators=100, max_features="sqrt",
                              random_state=0)
wald.fit(X_train, y_train)`)}<ul><li><code>n_estimators</code>: Anzahl der Bäume.</li><li><code>max_features</code>: wie viele zufällig gewählte Merkmale bei jedem Split angeschaut werden (p aus Lektion 11e).</li></ul>`,
`<h3>Wichtige Merkmale finden</h3>${_pre(`imp = wald.feature_importances_   # eine Zahl pro Merkmal, Summe 1
np.argsort(imp)          # Indizes vom kleinsten zum größten Wert
np.argsort(imp)[::-1]    # umgedreht: vom größten zum kleinsten
v[::-1]                  # jedes Array rückwärts
v[:3]                    # die ersten 3 Einträge`)}<div class="ex">imp = [0.2, 0.5, 0.3] → argsort = [0, 2, 1] (Index 0 hat den kleinsten Wert). Umgedreht: [1, 2, 0]. Das wichtigste Merkmal hat also Index 1.</div><div class="mk"><b>Merke</b><br><code>argsort</code> sortiert nicht die Werte, sondern gibt die <b>Positionen</b> in sortierter Reihenfolge zurück.</div>`]);
cnum("c11","Welche Zahl gibt dieser Code aus?",`imp = np.array([0.2, 0.5, 0.3])
print(np.argsort(imp)[::-1][0])`,1,"argsort = [0, 2, 1], umgedreht [1, 2, 0]. Der erste Eintrag ist 1: die Position des größten Werts.");
cin("c11","Wie heißt beim RandomForestClassifier der Parameter für die Anzahl der Bäume?","",["n_estimators"],"RandomForestClassifier(n_estimators=100) baut 100 Bäume.","Parametername");
cmc("c11","Was steuert <code>max_features</code> beim Random Forest?","",["Wie viele zufällig gewählte Merkmale pro Split betrachtet werden","Wie tief jeder Baum höchstens wird","Wie viele Bäume gebaut werden","Wie viele Merkmale am Ende ausgegeben werden"],0,"Genau das unterscheidet Random Forest von reinem Bagging (Lektion 11e).");
cmc("c11","Wann gibt es <code>feature_importances_</code>?","",["Erst nach fit","Schon direkt nach dem Erzeugen","Nur bei Regressionsbäumen","Nur wenn max_depth gesetzt ist"],0,"Wie alle Attribute mit Unterstrich wird es beim Training berechnet.");
cnum("c11","Welche Zahl gibt dieser Code aus?",`v = np.array([3, 1, 2])
print(v[np.argsort(v)][0])`,1,"v[argsort(v)] sortiert v aufsteigend: [1, 2, 3]. Der erste Eintrag ist 1.");
cmc("c11","Was gibt <code>np.array([4, 5, 6])[::-1]</code> zurück?","",["[6 5 4]","[4 5 6]","[6]","[4]"],0,"[::-1] liest das Array rückwärts.");
cpz("c11","Ordne die Zeilen: einen flachen Entscheidungsbaum erzeugen, trainieren und die Test-Accuracy ausgeben.",["baum = DecisionTreeClassifier(max_depth=3)","baum.fit(X_train, y_train)","genauigkeit = baum.score(X_test, y_test)","print(genauigkeit)"],["baum.score(X_train)"],"Erzeugen, auf Trainingsdaten fitten, auf Testdaten bewerten.");
cmc("c11","Welche Einstellung macht einen einzelnen Baum am ehesten <b>weniger</b> anfällig für Overfitting?","",["max_depth=3","max_depth=None","min_samples_leaf=1","criterion=\"entropy\""],0,"Ein flacher Baum ist einfacher. max_depth=None und min_samples_leaf=1 erlauben dagegen sehr feine Aufteilungen.");

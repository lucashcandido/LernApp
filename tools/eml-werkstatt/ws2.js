
// ===== Werkstatt Übungen 4–7 (scikit-learn) =====
WSX.push(
 {id:"u4",title:"Übung 4: Regularisierung & robuste Regression",ch:6,needs:"6b",nb:"regularization.ipynb und robust_regression.ipynb",pkgs:["scikit-learn"],tasks:["u4a","u4b","u4c","u4d","u4e","u4f","u4g"]},
 {id:"u5",title:"Übung 5: kNN-Klassifikation & Feature Scaling",ch:8,needs:"8b",nb:"kNN_classification.ipynb",pkgs:["scikit-learn"],tasks:["u5a","u5b","u5c","u5d"]},
 {id:"u6",title:"Übung 6: Naive Bayes, TF-IDF & Metriken",ch:10,needs:"10b",nb:"naivebayes_classification.ipynb",pkgs:["scikit-learn"],tasks:["u6a","u6b","u6c","u6d"]},
 {id:"u7",title:"Übung 7: Entscheidungsbaum & Random Forest",ch:11,needs:"11e",nb:"randomforest.ipynb",pkgs:["scikit-learn"],tasks:["u7a","u7b","u7c"]}
);
const SKL=`<h3>scikit-learn in 60 Sekunden</h3><p>scikit-learn (kurz <b>sklearn</b>) enthält fertige ML-Modelle. Alle funktionieren nach demselben Muster:</p><pre>from sklearn.linear_model import Ridge
modell = Ridge(alpha=0.5)   # 1. Objekt erzeugen, Einstellungen als Parameter
modell.fit(X, y)            # 2. trainieren
y_hat = modell.predict(X)   # 3. vorhersagen
modell.coef_                # gelernte Gewichte (Endung _ = erst nach fit da)</pre><p>Die Einstellungen in den Klammern heißen <b>Hyperparameter</b>. Man kann sie später mit <code>modell.set_params(alpha=2.0)</code> ändern.</p>`;
Object.assign(WT,{
u4a:{name:"make_regressor(alpha)",fn:"make_regressor",nb:true,hints:["Ein L2-regularisiertes lineares Modell ist die Ridge-Regression (Lektion 5a). Die Klasse ist oben schon importiert.","Ridge nimmt die Parameter alpha, fit_intercept und random_state entgegen.","Der Kommentar verlangt: ohne Intercept (fit_intercept=False) und random_state=42. Gib das Objekt zurück."],teach:`
<p class="tag">Notebook regularization.ipynb</p>
<h3>Ziel</h3><p>Erzeuge ein <b>L2-regularisiertes</b> lineares Modell mit Stärke alpha, <b>ohne Achsenabschnitt</b> und mit <code>random_state=42</code>.</p>
${SKL}
<h3>Bezug zur Vorlesung</h3><p>Ridge minimiert ½‖Xw − y‖² + (α/2)‖w‖². Das ist dasselbe wie λ in Lektion 5a, nur heißt es in sklearn <b>alpha</b>.</p><p>Warum ohne Intercept? Das Notebook benutzt <code>np.vander(X, N=7)</code> als Designmatrix. Deren letzte Spalte besteht schon aus Einsen, der Offset steckt also bereits in w (Lektion 2c, Trick 1).</p>`},
u4b:{name:"fit_regressor / predict_regressor",fn:"predict_regressor",nb:true,hints:["Jedes sklearn-Modell hat eine Methode .fit(X, y).","fit_regressor braucht nichts zurückzugeben, das Modell wird „in place“ trainiert.","predict_regressor gibt regressor.predict(X) zurück."],teach:`
<p class="tag">Notebook regularization.ipynb · zwei kleine Funktionen</p>
<h3>Ziel</h3><p>Zwei dünne Hüllen um die sklearn-Methoden: Die eine trainiert das Modell, die andere sagt vorher.</p>
<h3>Wichtig: „in place“</h3><p><code>modell.fit(X, y)</code> verändert das Objekt selbst, danach hat es <code>coef_</code>. Deshalb hat <code>fit_regressor</code> den Rückgabetyp <code>None</code>.</p><pre>m = make_regressor(0.1)
fit_regressor(m, X, y)        # m ist jetzt trainiert
predict_regressor(m, X)       # Array mit Vorhersagen</pre>`},
u4c:{name:"kfold_crossval(regressor, X, y, k)",fn:"kfold_crossval",nb:true,hints:["Die Klasse für die Aufteilung heißt KFold (oben importiert). Sie braucht die Anzahl der Folds und soll mischen.","KFold(n_splits=k, shuffle=True, random_state=42). Der Rest der Schleife ist schon fertig.","Für die beiden Fehler: mean_squared_error(wahre Werte, Vorhersagen), einmal mit den Validierungs-, einmal mit den Trainingsdaten."],teach:`
<p class="tag">Notebook regularization.ipynb</p>
<h3>Ziel</h3><p>Dieselbe k-fache Kreuzvalidierung wie in Übung 3 (Lektion 4c), diesmal <b>gemischt</b> und mit sklearn-Werkzeugen. Die Schleife ist schon fertig, es fehlen drei Stellen.</p>
<h3>Werkzeuge</h3><pre>from sklearn.model_selection import KFold
kf = KFold(n_splits=5, shuffle=True, random_state=42)
for train_idx, val_idx in kf.split(X):   # Index-Arrays pro Fold
    ...
from sklearn.metrics import mean_squared_error
mean_squared_error(y_wahr, y_vorhersage)  # MSE wie in Übung 3</pre><p><code>shuffle=True</code> mischt die Punkte vor dem Aufteilen. <code>random_state=42</code> sorgt dafür, dass bei jedem Lauf gleich gemischt wird. Ohne festen Wert bekommst du jedes Mal andere Zahlen, und die Tests (und vermutlich Moodle) passen nicht.</p>
<p class="dim">Achtung Reihenfolge: Diese Funktion gibt <b>(Validierung, Training)</b> zurück, anders als in Übung 3.</p>`},
u4d:{name:"validation_curve(X, y, alphas)",fn:"validation_curve",hints:["Gehe mit einer Schleife durch alle alphas. Für jedes alpha: neues Modell mit make_regressor(alpha), dann kfold_crossval.","kfold_crossval gibt (val, train) zurück. Sammle beides in zwei Listen.","Am Ende beide Listen mit np.array(...) in Arrays umwandeln und zurückgeben (zuerst val, dann train)."],teach:`
<p class="tag">Notebook regularization.ipynb</p>
<h3>Ziel</h3><p>Die <b>Validierungskurve</b> aus Lektion 5b: Für jedes alpha den mittleren Validierungs- und Trainingsfehler per Kreuzvalidierung bestimmen.</p>
<h3>Wie das Notebook sie benutzt</h3><pre>alphas = np.logspace(-12, 6, num=100, base=10)   # 10⁻¹², …, 10⁶
X_design = np.vander(X, N=7)                      # Polynom Grad 6
val, train = validation_curve(X_design, y, alphas)</pre><p><code>np.logspace</code> verteilt die Werte gleichmäßig auf einer <b>logarithmischen</b> Skala, also gleich viele zwischen 10⁻⁶ und 10⁻⁵ wie zwischen 10⁵ und 10⁶.</p>
<h3>Was du sehen wirst</h3><p>Der Plot zeigt alpha von groß (links) nach klein (rechts), also von einfach nach komplex. Der Trainingsfehler fällt, der Validierungsfehler hat eine U-Form (Lektion 4a und 5c).</p><p class="dim">Die Tests benutzen 25 statt 100 alphas (10⁻⁶ bis 10⁶), damit es im Browser schnell geht.</p>`},
u4e:{name:"regularization_path(X, y, alphas)",fn:"regularization_path",hints:["Für jedes alpha: Modell erzeugen und auf ALLEN Daten trainieren (keine Kreuzvalidierung nötig).","Die gelernten Gewichte stehen nach dem Training in modell.coef_.","Sammle die coef_-Arrays in einer Liste und mach daraus mit np.array(...) eine Matrix (eine Zeile pro alpha)."],teach:`
<p class="tag">Notebook regularization.ipynb</p>
<h3>Ziel</h3><p>Der <b>Regularisierungspfad</b>: Wie verändern sich die gelernten Koeffizienten w, wenn alpha wächst? Rückgabe ist eine Matrix mit einer Zeile pro alpha und einer Spalte pro Koeffizient.</p>
<div class="ex">Erwartung aus Lektion 5a/5b: Großes alpha → starke Strafe → alle Gewichte schrumpfen gegen 0 (Shrinkage). Bei Ridge wird aber keins genau 0.</div>
<pre>m = make_regressor(1.0)
fit_regressor(m, X, y)
m.coef_            # Array mit 7 Gewichten (Grad 6 + Konstante)</pre>`},
u4f:{name:"best_regularization_parameter(…)",fn:"best_regularization_parameter",hints:["Gesucht ist die Position (der Index) des kleinsten Validierungsfehlers.","np.argmin(array) gibt genau diesen Index zurück.","Mit dem Index holst du alpha, Validierungs- und Trainingsfehler aus den drei Arrays."],teach:`
<p class="tag">Notebook regularization.ipynb</p>
<h3>Ziel</h3><p>Das beste alpha ist das mit dem <b>kleinsten Validierungsfehler</b> (Lektion 5b, Schritt 3). Zurückgegeben werden alpha, sein Validierungs- und sein Trainingsfehler.</p>
<pre>a = np.array([0.5, 0.2, 0.4])
np.argmin(a)      # 1  (Position des Minimums)
a[1]              # 0.2</pre>
<p class="dim">Nach bestandenem Test zeichnet das Spiel für beide Datensätze das Modell mit dem besten alpha, wie die letzte Zelle im Notebook.</p>`},
u4g:{name:"regressor_dict (robust)",fn:"regressor_dict",hints:["Ein Dictionary schreibt man {\"Name\": objekt, \"Name2\": objekt2}.","Die normale lineare Regression ist LinearRegression(). Das robuste Modell aus Lektion 6b gibt es in sklearn als eigene Klasse, sie ist oben importiert.","Zwei Einträge: LinearRegression() und HuberRegressor(), jeweils mit einem beliebigen Namen als Schlüssel."],teach:`
<p class="tag">Notebook robust_regression.ipynb</p>
<h3>Ziel</h3><p>Fülle das Dictionary mit <b>zwei Modellen</b>: einer normalen linearen Regression (quadratischer Verlust) und einem Modell, das <b>robust gegen Ausreißer</b> ist (Lektion 6b). Das Notebook trainiert beide auf Datensatz a (sauber) und b (mit Ausreißern) und vergleicht sie.</p>
<h3>Dictionary</h3><pre>d = {"Name A": objekt_a, "Name B": objekt_b}
d["Name A"]       # objekt_a
d.items()         # Paare (Name, Objekt)</pre>
<h3>Erwartung</h3><p>Beim normalen Modell zieht ein Ausreißer die Gerade stark weg (Abstand 10 kostet 100-mal so viel). Das robuste Modell bleibt fast gleich, weil Huber weit draußen nur linear wächst.</p>`},
u5a:{name:"kfold_crossval: Score",fn:"kfold_crossval",nb:true,hints:["Für Klassifikation misst man keinen MSE, sondern den Anteil richtiger Vorhersagen.","Diese Metrik heißt Accuracy (Lektion 10b) und ist oben aus sklearn.metrics importiert.","accuracy_score(wahre Labels, vorhergesagte Labels), einmal für Validierung und einmal für Training."],teach:`
<p class="tag">Notebook kNN_classification.ipynb</p>
<h3>Ziel</h3><p>In der fertigen Kreuzvalidierung fehlen nur die beiden Zeilen, die den <b>Score</b> pro Fold berechnen. Gesucht ist eine Metrik aus sklearn, „die du aus der Vorlesung kennst“.</p>
<h3>Was ist neu?</h3><ul><li><b>StratifiedShuffleSplit</b>: mischt und sorgt dafür, dass in jedem Fold alle Klassen im gleichen Verhältnis vorkommen („stratifiziert“). Bei 3 Iris-Arten à 50 Stück bleibt also jede Art mit einem Drittel vertreten.</li><li>Hier heißt es <b>Score</b> statt Loss: <b>größer ist besser</b>.</li></ul><pre>from sklearn.metrics import accuracy_score
accuracy_score([0, 1, 1, 2], [0, 1, 2, 2])   # 0.75</pre>`},
u5b:{name:"split_data(X, y)",fn:"split_data",hints:["sklearn hat dafür train_test_split (oben importiert).","train_test_split(X, y, test_size=…) gibt vier Arrays zurück: X_train, X_test, y_train, y_test.","Üblich sind 20–30 % Test. Mit random_state=42 ist es reproduzierbar, mit stratify=y bleiben die Klassenanteile gleich."],teach:`
<p class="tag">Notebook kNN_classification.ipynb · das TODO „Split the data“</p>
<h3>Ziel</h3><p>Teile die Daten in Trainings- und Testdaten (Lektion 4b). Im Notebook steht dieser Schritt direkt im Code. Hier ist er eine kleine Funktion, damit er getestet werden kann. Ins Notebook kopierst du nur die eine Zeile.</p>
<h3>Werkzeug</h3><pre>from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42, stratify=y)</pre><p>„Appropriate test size“: üblich sind 0,2 bis 0,3. Die Testdaten fasst du danach nur noch einmal an.</p>`},
u5c:{name:"make_knn() + HYPERPARAM_NAME",fn:"make_knn",hints:["Die kNN-Klasse für Klassifikation ist oben aus sklearn.neighbors importiert.","Erzeuge sie ohne Parameter, k wird später von find_best_classifier_hyperparam gesetzt.","Wie heißt k bei KNeighborsClassifier? Probier print(KNeighborsClassifier().get_params()) mit „Ausführen“."],teach:`
<p class="tag">Notebook kNN_classification.ipynb</p>
<h3>Ziel</h3><p>Erzeuge einen <b>kNN-Klassifikator</b> (Lektion 8a) und finde heraus, wie der Hyperparameter <b>k</b> in sklearn heißt. Die fertige Funktion <code>find_best_classifier_hyperparam</code> aus dem Notebook probiert dann k = 1 … 14 per Kreuzvalidierung durch (Lektion 8b).</p>
<h3>Tipp zum Herausfinden</h3><pre>m = KNeighborsClassifier()
print(m.get_params())     # alle Hyperparameter mit Standardwert</pre><p>Klicke dafür auf <b>Ausführen</b>, dann siehst du die Ausgabe unten.</p>
<p class="dim">Nach bestandenem Test zeichnet das Spiel die Entscheidungsflächen auf dem Test-Set, wie plot_kNN im Notebook.</p>`},
u5d:{name:"make_scaled_knn() – Pipeline",fn:"make_scaled_knn",hints:["Eine Pipeline hängt Schritte hintereinander: Pipeline([(\"name1\", schritt1), (\"name2\", schritt2)]).","Erster Schritt: StandardScaler() (skaliert jedes Merkmal auf Mittelwert 0 und Standardabweichung 1). Zweiter: der kNN-Klassifikator.","In einer Pipeline heißt ein Parameter <Schrittname>__n_neighbors, mit zwei Unterstrichen. Heißt dein kNN-Schritt „knn“, dann „knn__n_neighbors“."],teach:`
<p class="tag">Notebook kNN_classification.ipynb</p>
<h3>Ziel</h3><p>Ein Klassifikator, der <b>erst skaliert und dann kNN anwendet</b>. Warum das wichtig ist, steht in Lektion 8b: Ein Merkmal in mm statt cm dominiert sonst jeden Abstand.</p>
<h3>Pipeline</h3><pre>from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
p = Pipeline([("scaler", StandardScaler()),
              ("knn", KNeighborsClassifier())])
p.fit(X, y)            # skaliert mit Trainingsparametern, dann kNN
p.set_params(knn__n_neighbors=3)</pre><p>Die Pipeline lernt Mittelwert und Standardabweichung nur auf den Trainingsdaten und wendet sie auf die Testdaten an, genau wie in Lektion 7d gefordert.</p>
<h3>Die drei Datensätze</h3><ul><li><b>iris_original</b>: die echten Messwerte</li><li><b>iris_scaledfeatures</b>: ein Merkmal in mm statt cm</li><li><b>iris_randfeatures</b>: zusätzliche Zufallsmerkmale („undefined measure“)</li></ul><p>Im Test siehst du die Accuracy ohne und mit Skalierung nebeneinander.</p>`},
u6a:{name:"vectorize_text (TF-IDF)",fn:"vectorize_text",hints:["Der Vektorisierer heißt TfidfVectorizer und ist oben importiert.","Lerne das Vokabular nur auf den Trainingstexten: fit_transform(X_train).","Die Testtexte nur noch umwandeln mit transform(X_test), denselben Vektorisierer benutzen!"],teach:`
<p class="tag">Notebook naivebayes_classification.ipynb</p>
<h3>Ziel</h3><p>Texte in Zahlen verwandeln. In Lektion 9a haben wir Wörter gezählt. Das Notebook verwendet stattdessen <b>TF-IDF</b>:</p><ul><li><b>TF</b> (term frequency) = wie oft Wort j in Text i vorkommt / Länge von Text i</li><li><b>IDF</b> (inverse document frequency) = log(m / Anzahl Texte, die j enthalten). m = Anzahl aller Texte.</li><li>TF-IDF = TF · IDF</li></ul><div class="ex">Ein Wort, das in <i>jedem</i> Text vorkommt („the“), hat IDF = log(m/m) = 0 und zählt nicht. Ein seltenes Wort wie „lottery“ bekommt viel Gewicht.</div>
<h3>Werkzeug</h3><pre>v = TfidfVectorizer()
V_train = v.fit_transform(texte_train)  # Vokabular lernen + umwandeln
V_test  = v.transform(texte_test)       # nur umwandeln</pre><p>Wichtig: Das Vokabular kommt <b>nur aus den Trainingsdaten</b>, sonst schummelst du mit den Testdaten (Lektion 4b). Das Ergebnis ist eine dünnbesetzte Matrix (csr_matrix): fast alle Einträge sind 0, gespeichert werden nur die anderen.</p>
<p class="dim">Im Spiel: 1200 Spam/Not-spam-Mails (je max. 600 Zeichen) statt 2999, damit es im Browser schnell geht. 20newsgroups (36 MB) läuft nur im Notebook.</p>`},
u6b:{name:"fit_classifier_and_predict",fn:"fit_classifier_and_predict",hints:["Der Naive Bayes aus der Vorlesung arbeitet mit Wortzählungen bzw. -häufigkeiten: MultinomialNB (oben importiert).","Erzeuge ihn, trainiere mit .fit(V_train, y_train).","Vorhersage mit .predict(V_test); gib (classifier, y_pred) zurück."],teach:`
<p class="tag">Notebook naivebayes_classification.ipynb</p>
<h3>Ziel</h3><p>Einen Naive-Bayes-Klassifikator trainieren (Lektion 9a–9c) und die Testtexte klassifizieren. Gefordert ist „derselbe Algorithmus wie in der Vorlesung“: Wortzählungen mit Multinomial-Verteilung.</p>
<h3>Welcher NB?</h3><table class="t"><tr><th>Klasse</th><th>für</th></tr><tr><td>MultinomialNB</td><td>Zählungen / Häufigkeiten (Texte) ✓</td></tr><tr><td>GaussianNB</td><td>reellwertige, normalverteilte Merkmale</td></tr><tr><td>BernoulliNB</td><td>nur „Wort da / nicht da“</td></tr></table><p>MultinomialNB macht standardmäßig Laplace-Smoothing (alpha=1, Lektion 9c).</p>`},
u6c:{name:"calculate_confusion_matrix (nur numpy)",fn:"calculate_confusion_matrix",forbid:["sklearn"],hints:["Vergleiche elementweise: (y_true == pos_label) gibt ein Array aus True/False.","Zwei Bedingungen verknüpfst du mit & (und), z. B. (y_true == pos_label) & (y_pred == pos_label).","np.sum zählt die True-Werte. Das machst du viermal für TP, FP, FN, TN. Achte darauf, was „false positive“ heißt (Lektion 10b)."],teach:`
<p class="tag">Notebook naivebayes_classification.ipynb · ohne sklearn!</p>
<h3>Ziel</h3><p>Zähle TP, FP, FN, TN <b>nur mit numpy</b> (Lektion 10b). pos_label sagt, welche Klasse „positiv“ ist, z. B. "Spam".</p>
<table class="t"><tr><th></th><th>wahr</th><th>vorhergesagt</th></tr><tr><td>TP</td><td>positiv</td><td>positiv</td></tr><tr><td>FP</td><td>negativ</td><td>positiv</td></tr><tr><td>FN</td><td>positiv</td><td>negativ</td></tr><tr><td>TN</td><td>negativ</td><td>negativ</td></tr></table>
<h3>Werkzeuge</h3><pre>t = np.array(["Spam", "Not spam", "Spam"])
t == "Spam"                    # [True, False, True]
(t == "Spam") & (p == "Spam")  # beides gleichzeitig
np.sum([True, False, True])    # 2</pre><p class="dim">sklearn ist in dieser Aufgabe gesperrt, so verlangt es das Notebook. Rückgabe: (true_pos, false_pos, false_neg, true_neg).</p>`},
u6d:{name:"accuracy / precision / recall / f1",fn:"f1_score",forbid:["sklearn","import"],hints:["Alle vier Formeln stehen in Lektion 10b.","Accuracy = (TP + TN) / alle; Precision = TP / (TP + FP); Recall = TP / (TP + FN).","F1 = 2 · P · R / (P + R). Du darfst precision_score und recall_score in f1_score aufrufen."],teach:`
<p class="tag">Notebook naivebayes_classification.ipynb · ohne externe Bibliotheken!</p>
<h3>Ziel</h3><p>Die vier Metriken aus Lektion 10b als einfache Python-Formeln. Jede Funktion bekommt (TP, FP, FN, TN).</p>
<div class="ex">TP = 8, FP = 2, FN = 4, TN = 86 → Accuracy 0,94 · Precision 0,8 · Recall 0,667 · F1 ≈ 0,727</div>
<p>Im letzten Test wertet das Spiel den Spam-Klassifikator aus, einmal mit „Not spam“ und einmal mit „Spam“ als positiver Klasse, genau wie die letzte Zelle im Notebook. Achte auf den Recall für Spam: Die Accuracy sieht gut aus, aber der Großteil der Spam-Mails wird übersehen. Das ist das Ungleichgewicht der Klassen aus Folie 124.</p><p class="dim">Hier sind gar keine Imports erlaubt.</p>`},
u7a:{name:"make_small_tree()",fn:"make_small_tree",hints:["Die Klasse ist DecisionTreeClassifier (oben importiert).","Die Komplexität begrenzt du über die maximale Tiefe des Baums.","Zum Beispiel DecisionTreeClassifier(max_depth=2, random_state=42)."],teach:`
<p class="tag">Notebook randomforest.ipynb</p>
<h3>Ziel</h3><p>Ein <b>kleiner</b> Entscheidungsbaum (Lektion 11a/11b) für iris_2D, so klein, dass man ihn mit plot_tree übersichtlich zeichnen kann.</p>
<h3>Werkzeug</h3><pre>from sklearn.tree import DecisionTreeClassifier
DecisionTreeClassifier(max_depth=3, random_state=42)</pre><ul><li><code>max_depth</code>: wie viele Fragen höchstens hintereinander gestellt werden</li><li>Standard-Split-Kriterium ist <code>criterion="gini"</code>, der Gini-Index aus Lektion 11b</li></ul><p class="dim">Statt plot_tree zeigt das Spiel den Baum nach dem Test als Text (export_text). Im Notebook siehst du dazu gini, samples und value wie auf den Folien.</p>`},
u7b:{name:"make_dt / make_rf / HYPERPARAM_NAME",fn:"make_rf",hints:["Baum: DecisionTreeClassifier, Wald: RandomForestClassifier (beide oben importiert). Je mit random_state=42.","Beim Random Forest legt n_estimators die Anzahl der Bäume fest. Die Aufgabe verlangt mehr als 10, im Browser reichen z. B. 30.","Beide Klassen haben denselben Parameter für die maximale Tiefe. Sein Name kommt in make_small_tree schon vor."],teach:`
<p class="tag">Notebook randomforest.ipynb</p>
<h3>Ziel</h3><p>Ein Entscheidungsbaum und ein Random Forest (Lektion 11e) sollen auf dem <b>Adult</b>-Datensatz verglichen werden. Vorhergesagt wird, ob eine Person mehr als 50 000 $ verdient. Dazu wird für max_depth = 1 … 20 die <b>Validierungskurve</b> berechnet, mit der fertigen Funktion test_classifer_hyperparams aus dem Notebook.</p>
<pre>from sklearn.ensemble import RandomForestClassifier
RandomForestClassifier(n_estimators=30, random_state=42)</pre>
<h3>Was du sehen wirst</h3><ul><li>Baum: Train-Accuracy → 1 bei großer Tiefe, Validierung fällt wieder → Overfitting (Lektion 11c).</li><li>Wald: Validierung bleibt auch bei großer Tiefe hoch → Bagging senkt die Varianz (Lektion 11d).</li></ul><p class="dim">Im Spiel: 1200 statt 45 222 Personen, beim Wald nur 7 Tiefen und höchstens 25 Bäume, damit es im Browser in Sekunden läuft. Im Notebook braucht das Original bis zu 10 Minuten.</p>`},
u7c:{name:"nth_largest_features(…)",fn:"nth_largest_features",nb:true,hints:["Die Gini-Wichtigkeiten eines trainierten Random Forest stehen in classifier.feature_importances_.","np.argsort(a) gibt die Indizes, die a aufsteigend sortieren. [::-1] dreht die Reihenfolge um, [:n] nimmt die ersten n.","Mit diesen Indizes holst du die Namen (np.array(feature_names)[idx]) und die Wichtigkeiten."],teach:`
<p class="tag">Notebook randomforest.ipynb</p>
<h3>Ziel</h3><p>Welche Merkmale nutzt der Random Forest am meisten? Jedes trainierte Baum-Modell hat <code>feature_importances_</code>: Wie viel trägt jedes Merkmal insgesamt zur Senkung des Gini-Index bei (Lektion 11b), gemittelt über alle Bäume? Die Werte summieren sich zu 1.</p>
<p>Gib die <b>n wichtigsten</b> Merkmale zurück, vom wichtigsten zum unwichtigsten, als (Namen, Wichtigkeiten).</p>
<h3>Werkzeuge</h3><pre>a = np.array([0.1, 0.5, 0.3])
np.argsort(a)            # [0, 2, 1]  (Indizes aufsteigend)
np.argsort(a)[::-1]      # [1, 2, 0]  (absteigend)
np.argsort(a)[::-1][:2]  # [1, 2]
np.array(["x", "y", "z"])[[1, 2]]   # ['y', 'z']</pre><p class="dim">Nach bestandenem Test zeigt das Spiel das Balkendiagramm wie plot_feature_importance.</p>`}
});

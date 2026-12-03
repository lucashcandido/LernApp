import json, sys, numpy as np, warnings
warnings.filterwarnings("ignore")
sys.path.insert(0,"../ws"); import harness
d1=json.load(open("../ws/data.json")); d2=json.load(open("data2.json")); d1.update(d2)
ALLJS=json.dumps(d1,separators=(",",":")); open("data_all.json","w").write(ALLJS)
harness.set_data(ALLJS); D=harness.DATA
S=json.load(open("stubs2.json"));G=json.load(open("given2.json"));Rr=json.load(open("sol2.json"))
def ns_for(ex, upto):
    ns={"__name__":"__main__"}
    if ex in G: exec(G[ex],ns)
    for t in upto: exec(Rr[t],ns)
    return ns
L=lambda a: repr(np.asarray(a,dtype=float).tolist())
T={}
# ---------- Übung 4 ----------
ALPHAS="np.logspace(-6, 6, 25)"
alphas=np.logspace(-6,6,25)
ns=ns_for("u4",["u4a","u4b","u4c","u4d","u4e","u4f"])
X0=np.vander(D["reg0"][:,0],7);y0=D["reg0"][:,1];X1=np.vander(D["reg1"][:,0],7);y1=D["reg1"][:,1]
T["u4a"]='''
from sklearn.linear_model import Ridge
def t1():
    r=fn("make_regressor")(0.5)
    if not isinstance(r,Ridge): raise Fail(f"Erwartet ein Ridge-Objekt aus sklearn.linear_model, bekommen {type(r).__name__}")
    return True,""
def t2():
    r=fn("make_regressor")(0.5); return r.alpha==0.5, f"alpha soll der übergebene Wert sein (0.5), ist {r.alpha}"
def t3():
    r=fn("make_regressor")(1.0); return r.fit_intercept is False, f"fit_intercept soll False sein (ohne Achsenabschnitt), ist {r.fit_intercept}"
def t4():
    r=fn("make_regressor")(1.0); return r.random_state==42, f"random_state soll 42 sein, ist {r.random_state}"
TESTS=[("Ist ein Ridge-Regressor",t1),("alpha übernommen",t2),("ohne Intercept",t3),("random_state 42",t4)]
'''
Xs=np.array([[1.,0.],[0.,1.],[1.,1.],[2.,1.]]);ys=np.array([1.,2.,3.,4.])
m=ns["make_regressor"](0.1);m.fit(Xs,ys);p_small=m.predict(Xs)
T["u4b"]=f'''
def t1():
    X=np.array([[1.,0.],[0.,1.],[1.,1.],[2.,1.]]);y=np.array([1.,2.,3.,4.])
    m=fn("make_regressor")(0.1); r=ns["fit_regressor"](m,X,y)
    if not hasattr(m,"coef_"): raise Fail("Nach fit_regressor ist das Modell noch nicht trainiert (es hat kein coef_). Hast du .fit(X, y) aufgerufen?")
    return True,""
def t2():
    X=np.array([[1.,0.],[0.,1.],[1.,1.],[2.,1.]]);y=np.array([1.,2.,3.,4.])
    m=fn("make_regressor")(0.1); ns["fit_regressor"](m,X,y); p=fn("predict_regressor")(m,X)
    return close(p,{L(p_small)}), f"Vorhersagen erwartet {np.round(p_small,4).tolist()}, bekommen {{show(p)}}"
TESTS=[("fit_regressor trainiert",t1),("predict_regressor sagt vorher",t2)]
'''
c0=ns["kfold_crossval"](ns["make_regressor"](1e-3),X0,y0); c1=ns["kfold_crossval"](ns["make_regressor"](1.0),X1,y1,5)
T["u4c"]=f'''
def t1():
    r=fn("kfold_crossval")(ns["make_regressor"](1e-3),np.vander(D["reg0"][:,0],7),D["reg0"][:,1])
    return close(r,{c0!r},rtol=1e-3,atol=1e-8), f"regularization_dataset0, Grad 6, alpha=0.001, k=10: erwartet (val, train) = ({c0[0]:.6f}, {c0[1]:.6f}), bekommen {{show(r)}}"
def t2():
    r=fn("kfold_crossval")(ns["make_regressor"](1.0),np.vander(D["reg1"][:,0],7),D["reg1"][:,1],5)
    return close(r,{c1!r},rtol=1e-3,atol=1e-8), f"regularization_dataset1, alpha=1, k=5: erwartet ({c1[0]:.6f}, {c1[1]:.6f}), bekommen {{show(r)}}"
def t3():
    r=fn("kfold_crossval")(ns["make_regressor"](1.0),np.vander(D["reg1"][:,0],7),D["reg1"][:,1],5)
    return r[0]>=r[1], "Reihenfolge der Rückgabe: zuerst Validierungsfehler, dann Trainingsfehler (so steht es im Docstring)."
TESTS=[("dataset0, k=10",t1),("dataset1, k=5",t2),("Reihenfolge (val, train)",t3)]
'''
v0,t0=ns["validation_curve"](X0,y0,alphas);v1,t1_=ns["validation_curve"](X1,y1,alphas)
T["u4d"]=f'''
A={ALPHAS}
def t1():
    r=fn("validation_curve")(np.vander(D["reg0"][:,0],7),D["reg0"][:,1],A)
    if not (isinstance(r,tuple) and len(r)==2): raise Fail("Rückgabe soll ein Tupel (mean_val_losses, mean_train_losses) sein.")
    v=np.asarray(r[0]);return v.shape==(25,), f"Für 25 alphas erwartet 25 Validierungsfehler, Form ist {{v.shape}}"
def t2():
    v,t=fn("validation_curve")(np.vander(D["reg0"][:,0],7),D["reg0"][:,1],A)
    return close(v,{L(v0)},rtol=2e-3,atol=1e-8) and close(t,{L(t0)},rtol=2e-3,atol=1e-8), f"dataset0: Werte weichen ab. Erste drei val erwartet {np.round(v0[:3],5).tolist()}, bekommen {{show(np.asarray(v)[:3])}}"
def t3():
    v,t=fn("validation_curve")(np.vander(D["reg1"][:,0],7),D["reg1"][:,1],A)
    return close(v,{L(v1)},rtol=2e-3,atol=1e-8) and close(t,{L(t1_)},rtol=2e-3,atol=1e-8), "dataset1: Werte weichen ab."
TESTS=[("Form",t1),("regularization_dataset0",t2),("regularization_dataset1",t3)]
def PLOT():
    P=[]
    for i in range(2):
        v,t=fn("validation_curve")(np.vander(D[f"reg{{i}}"][:,0],7),D[f"reg{{i}}"][:,1],A)
        P.append({{"t":f"Validierungskurve dataset{{i}} (alpha →, log)","logx":True,"invx":True,"lines":[{{"pts":np.c_[A,v].tolist(),"c":"#1E88E5","l":"Validation"}},{{"pts":np.c_[A,t].tolist(),"c":"#D81B60","l":"Train"}}]}})
    return P
'''
C0=ns["regularization_path"](X0,y0,alphas)
mask=alphas>=1e-4
T["u4e"]=f'''
A={ALPHAS}
def t1():
    C=np.asarray(fn("regularization_path")(np.vander(D["reg0"][:,0],7),D["reg0"][:,1],A)); return C.shape==(25,7), f"Erwartet Form (25, 7): eine Zeile pro alpha, eine Spalte pro Koeffizient. Bekommen {{C.shape}}"
def t2():
    C=np.asarray(fn("regularization_path")(np.vander(D["reg0"][:,0],7),D["reg0"][:,1],A)); E=np.array({L(C0)})
    return close(C[-17:],E[-17:],rtol=2e-3,atol=1e-6), f"Koeffizienten bei alpha=1e6 erwartet {np.round(C0[-1],4).tolist()}, bekommen {{show(C[-1])}}"
def t3():
    C=np.asarray(fn("regularization_path")(np.vander(D["reg0"][:,0],7),D["reg0"][:,1],A)); n=np.abs(C).sum(1)
    return n[-1]<n[0], "Je größer alpha, desto kleiner sollten die Koeffizienten werden (Shrinkage)."
TESTS=[("Form (alphas × Koeffizienten)",t1),("Werte",t2),("Shrinkage sichtbar",t3)]
def PLOT():
    C=np.asarray(fn("regularization_path")(np.vander(D["reg0"][:,0],7),D["reg0"][:,1],A))
    cols=["#1E88E5","#D81B60","#0BA462","#E8B04A","#5b6ee0","#8a5a12","#333"]
    return [{{"t":"Regularisierungspfad dataset0 (alpha →, log)","logx":True,"invx":True,"lines":[{{"pts":np.c_[A,C[:,j]].tolist(),"c":cols[j],"l":f"w{{j}}"}} for j in range(7)]}}]
'''
b0=ns["best_regularization_parameter"](alphas,v0,t0);b1=ns["best_regularization_parameter"](alphas,v1,t1_)
T["u4f"]=f'''
A={ALPHAS}
def t1():
    r=fn("best_regularization_parameter")(np.array([1.,10.,100.]),np.array([0.5,0.2,0.4]),np.array([0.1,0.15,0.3])); return close(r,(10,0.2,0.15)), f"alphas=[1,10,100], val=[0.5,0.2,0.4], train=[0.1,0.15,0.3]: erwartet (10, 0.2, 0.15), bekommen {{show(r)}}"
def t2():
    v,t=ns["validation_curve"](np.vander(D["reg0"][:,0],7),D["reg0"][:,1],A); r=fn("best_regularization_parameter")(A,v,t)
    return close(r,{tuple(b0)!r},rtol=2e-3,atol=1e-9), f"dataset0: erwartet alpha={b0[0]:.3g}, val={b0[1]:.6f}, train={b0[2]:.6f}; bekommen {{show(r)}}"
def t3():
    v,t=ns["validation_curve"](np.vander(D["reg1"][:,0],7),D["reg1"][:,1],A); r=fn("best_regularization_parameter")(A,v,t)
    return close(r,{tuple(b1)!r},rtol=2e-3,atol=1e-9), f"dataset1: erwartet alpha={b1[0]:.3g}; bekommen {{show(r)}}"
TESTS=[("Kleines Beispiel",t1),("regularization_dataset0",t2),("regularization_dataset1",t3)]
def PLOT():
    P=[]
    for i in range(2):
        X=D[f"reg{{i}}"][:,0];y=D[f"reg{{i}}"][:,1];Xd=np.vander(X,7)
        v,t=ns["validation_curve"](Xd,y,A);a=fn("best_regularization_parameter")(A,v,t)[0]
        m=ns["make_regressor"](a);ns["fit_regressor"](m,Xd,y);xs=np.linspace(X.min(),X.max(),100)
        P.append({{"t":f"dataset{{i}}: bestes alpha = {{a:.3g}}","pts":np.c_[X,y].tolist(),"line":np.c_[xs,ns["predict_regressor"](m,np.vander(xs,7))].tolist()}})
    return P
'''
T["u4g"]='''
from sklearn.linear_model import LinearRegression, HuberRegressor
def t1():
    d=ns.get("regressor_dict")
    if not isinstance(d,dict): raise Fail("Ich finde kein Dictionary namens regressor_dict.")
    return len(d)==2, f"Das Dictionary soll genau 2 Modelle enthalten, enthält {len(d)}"
def t2():
    d=ns["regressor_dict"]; return any(isinstance(m,LinearRegression) for m in d.values()), "Es fehlt die normale lineare Regression (LinearRegression)."
def t3():
    d=ns["regressor_dict"]; return any(isinstance(m,HuberRegressor) for m in d.values()), "Es fehlt ein robustes Modell. Der Import oben verrät, welches gemeint ist."
def t4():
    d=ns["regressor_dict"];out=[]
    for a,b in (("0a","0b"),):
        for name,m in d.items():
            sl=[]
            for k in (a,b):
                X=np.vander(D["rob"+k][:,0],2);y=D["rob"+k][:,1];m.fit(X,y);sl.append(m.predict(np.array([[1.,1.]]))[0]-m.predict(np.array([[0.,1.]]))[0])
            out.append((name,type(m).__name__,abs(sl[1]-sl[0])))
    lin=[o for o in out if o[1]=="LinearRegression"][0][2];hub=[o for o in out if o[1]=="HuberRegressor"][0][2]
    print("Änderung der Steigung zwischen Datensatz 0a und 0b (mit Ausreißern):")
    for n,t,c in out: print(f"  {n:<20} {t:<18} {c:.3f}")
    return hub<lin, "Das robuste Modell sollte sich durch die Ausreißer weniger verändern als die normale Regression."
TESTS=[("Zwei Modelle",t1),("Normale Regression dabei",t2),("Robustes Modell dabei",t3),("Robust reagiert weniger auf Ausreißer",t4)]
def PLOT():
    P=[];cols=["#0BA462","#1E88E5"]
    for k,deg in (("0a",1),("0b",1),("1a",4),("1b",4)):
        X=D["rob"+k][:,0];y=D["rob"+k][:,1];xs=np.linspace(X.min(),X.max(),100);lines=[]
        for j,(name,m) in enumerate(ns["regressor_dict"].items()):
            m.fit(np.vander(X,deg+1),y);lines.append({"pts":np.c_[xs,m.predict(np.vander(xs,deg+1))].tolist(),"c":cols[j%2],"l":name})
        P.append({"t":f"robustregression_dataset{k} (Grad {deg})","pts":np.c_[X,y].tolist(),"lines":lines})
    return P
'''
# ---------- Übung 5 ----------
from sklearn.model_selection import train_test_split
ns5=ns_for("u5",["u5a","u5b","u5c","u5d"])
I=D["iris_2D"];from sklearn.neighbors import KNeighborsClassifier
kc=ns5["kfold_crossval"](KNeighborsClassifier(n_neighbors=5),I["X"],I["y"])
def fixed(n):
    d=D["iris_"+n];return train_test_split(d["X"],d["y"],test_size=0.3,random_state=42,stratify=d["y"])
Xtr,Xte,ytr,yte=fixed("2D")
bc,bk=ns5["find_best_classifier_hyperparam"](Xtr,ytr,ns5["make_knn"](),"n_neighbors",range(1,15));acc2d=float(np.mean(bc.predict(Xte)==yte))
res={}
for n in ["original","randfeatures","scaledfeatures"]:
    a,b,c,dd=fixed(n);r=[]
    for mk,hn in ((ns5["make_knn"],"n_neighbors"),(ns5["make_scaled_knn"],"knn__n_neighbors")):
        cl,k=ns5["find_best_classifier_hyperparam"](a,c,mk(),hn,range(1,15));r.append((int(k),float(np.mean(cl.predict(b)==dd))))
    res[n]=r
print("u5",kc,bk,acc2d,res)
T["u5a"]=f'''
from sklearn.neighbors import KNeighborsClassifier
def t1():
    r=fn("kfold_crossval")(KNeighborsClassifier(n_neighbors=5),D["iris_2D"]["X"],D["iris_2D"]["y"])
    return close(r,{kc!r}), f"iris_2D, kNN mit k=5: erwartet (val, train) = ({kc[0]:.4f}, {kc[1]:.4f}), bekommen {{show(r)}}"
def t2():
    r=fn("kfold_crossval")(KNeighborsClassifier(n_neighbors=1),D["iris_2D"]["X"],D["iris_2D"]["y"]); return r[1]>0.9 and r[1]<=1, f"Mit k=1 sollte der Trainings-Score fast 1 sein (jeder Punkt ist sein eigener Nachbar). Bekommen {{show(r)}}"
TESTS=[("Werte auf iris_2D",t1),("Plausibilität k=1",t2)]
'''
T["u5b"]='''
def t1():
    X=D["iris_original"]["X"];y=D["iris_original"]["y"];r=fn("split_data")(X,y)
    if not (isinstance(r,(tuple,list)) and len(r)==4): raise Fail("Rückgabe soll X_train, X_test, y_train, y_test sein (4 Werte).")
    a,b,c,d=r; return len(a)+len(b)==150 and len(c)==len(a) and len(d)==len(b), f"Trainings- und Testdaten sollen sich zu allen 150 Punkten ergänzen. Bekommen {len(a)} + {len(b)}"
def t2():
    a,b,c,d=fn("split_data")(D["iris_original"]["X"],D["iris_original"]["y"]); f=len(b)/150
    return 0.15<=f<=0.35, f"Testanteil sollte zwischen 15 % und 35 % liegen (üblich: 20–30 %), ist {f:.0%}"
def t3():
    a,b,c,d=fn("split_data")(D["iris_original"]["X"],D["iris_original"]["y"]); return not np.array_equal(np.asarray(a),np.asarray(b)), "Trainings- und Testdaten sind identisch, die Vorlage teilt noch nicht."
TESTS=[("Vier Teile, vollständig",t1),("Sinnvolle Testgröße",t2),("Wirklich geteilt",t3)]
'''
T["u5c"]=f'''
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import train_test_split
def t1():
    c=fn("make_knn")(); return isinstance(c,KNeighborsClassifier), f"Erwartet KNeighborsClassifier, bekommen {{type(c).__name__}}"
def t2():
    h=ns.get("HYPERPARAM_NAME"); c=fn("make_knn")()
    if h not in c.get_params(): raise Fail(f"'{{h}}' ist kein Parameter von KNeighborsClassifier. Schau in die Erklärung, wie k dort heißt.")
    return h=="n_neighbors", f"'{{h}}' gibt es zwar, steuert aber nicht die Anzahl der Nachbarn."
def t3():
    d=D["iris_2D"];a,b,c_,e=train_test_split(d["X"],d["y"],test_size=0.3,random_state=42,stratify=d["y"])
    cl,k=ns["find_best_classifier_hyperparam"](a,c_,fn("make_knn")(),ns["HYPERPARAM_NAME"],range(1,15)); acc=float(np.mean(cl.predict(b)==e))
    print(f"iris_2D: bestes k = {{k}}, Test-Accuracy = {{acc:.4f}}")
    return int(k)=={bk}, f"Mit festem Split (30 % Test, random_state=42) erwartet bestes k = {bk}, bekommen {{k}}"
TESTS=[("kNN-Klassifikator",t1),("Richtiger Hyperparameter-Name",t2),("Bestes k auf iris_2D",t3)]
def PLOT():
    d=D["iris_2D"];a,b,c_,e=train_test_split(d["X"],d["y"],test_size=0.3,random_state=42,stratify=d["y"])
    cl,k=ns["find_best_classifier_hyperparam"](a,c_,fn("make_knn")(),ns["HYPERPARAM_NAME"],range(1,15))
    x0,x1=d["X"][:,0].min()-.3,d["X"][:,0].max()+.3;y0,y1=d["X"][:,1].min()-.3,d["X"][:,1].max()+.3
    gx,gy=np.meshgrid(np.linspace(x0,x1,60),np.linspace(y0,y1,45));Z=cl.predict(np.c_[gx.ravel(),gy.ravel()])
    return [{{"t":f"iris_2D Test-Set, k = {{k}} (Flächen = Vorhersage)","grid":{{"x":[x0,x1],"y":[y0,y1],"nx":60,"ny":45,"z":Z.tolist()}},"cls":{{"pts":b.tolist(),"y":e.tolist()}},"xl":str(d["names"][0]),"yl":str(d["names"][1])}}]
'''
T["u5d"]=f'''
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import train_test_split
EXP={res!r}
def t1():
    c=fn("make_scaled_knn")()
    if not isinstance(c,Pipeline): raise Fail(f"Erwartet eine Pipeline, bekommen {{type(c).__name__}}")
    st=[s for _,s in c.steps]; return isinstance(st[0],StandardScaler) and isinstance(st[-1],KNeighborsClassifier), "Die Pipeline soll zuerst skalieren (StandardScaler) und dann kNN anwenden."
def t2():
    c=fn("make_scaled_knn")(); h=ns.get("HYPERPARAM_NAME_SCALED")
    try: c.set_params(**{{h:3}})
    except Exception: raise Fail(f"'{{h}}' kann man an der Pipeline nicht setzen. In einer Pipeline heißt der Parameter <Schrittname>__<Parameter>.")
    return c.steps[-1][1].n_neighbors==3, f"'{{h}}' setzt nicht die Anzahl der Nachbarn des kNN-Schritts."
def t3():
    print("Datensatz              ohne Skalierung     mit Skalierung")
    ok=True
    for n in ["original","randfeatures","scaledfeatures"]:
        d=D["iris_"+n];a,b,c_,e=train_test_split(d["X"],d["y"],test_size=0.3,random_state=42,stratify=d["y"]);r=[]
        for mk,hn in ((ns["make_knn"],ns["HYPERPARAM_NAME"]),(fn("make_scaled_knn"),ns["HYPERPARAM_NAME_SCALED"])):
            cl,k=ns["find_best_classifier_hyperparam"](a,c_,mk(),hn,range(1,15));r.append((int(k),float(np.mean(cl.predict(b)==e))))
        print(f"iris_{{n:<18}} k={{r[0][0]:>2}}, acc={{r[0][1]:.4f}}     k={{r[1][0]:>2}}, acc={{r[1][1]:.4f}}")
        ok=ok and abs(r[1][1]-EXP[n][1][1])<1e-9
    return ok, "Die Accuracy mit Skalierung weicht vom erwarteten Wert ab."
TESTS=[("Pipeline: Scaler → kNN",t1),("Hyperparameter-Name in der Pipeline",t2),("Vergleich ohne/mit Skalierung",t3)]
'''
# ---------- Übung 6 ----------
ns6=ns_for("u6",["u6a","u6b","u6c","u6d"])
SX=D["spam"]["X"];SY=D["spam"]["y"]
a,b,c,dd=train_test_split(SX,SY,train_size=0.8,random_state=42)
Vt,Ve=ns6["vectorize_text"](a,b);clf,yp=ns6["fit_classifier_and_predict"](Vt,c,Ve)
acc=float(np.mean(yp==dd));cm=ns6["calculate_confusion_matrix"](dd,yp,pos_label="Spam",neg_label="Not spam")
vs=(Vt.shape,Ve.shape,float(Vt.sum()),float(Ve.sum()))
print("u6",vs,acc,cm)
SPLIT='''from sklearn.model_selection import train_test_split
def spam_split():
    return train_test_split(D["spam"]["X"],D["spam"]["y"],train_size=0.8,random_state=42)
'''
T["u6a"]=SPLIT+f'''
import scipy.sparse as sp
def t1():
    a,b,c,d=spam_split(); r=fn("vectorize_text")(a,b)
    if not (isinstance(r,tuple) and len(r)==2): raise Fail("Rückgabe soll (V_train, V_test) sein.")
    V,W=r; return sp.issparse(V) and sp.issparse(W), f"Erwartet dünnbesetzte Matrizen (das liefert TfidfVectorizer), bekommen {{type(V).__name__}}"
def t2():
    a,b,c,d=spam_split(); V,W=fn("vectorize_text")(a,b)
    return V.shape=={vs[0]!r} and W.shape=={vs[1]!r}, f"Formen erwartet V_train {vs[0]}, V_test {vs[1]}; bekommen {{V.shape}}, {{W.shape}}. Gleiche Spaltenzahl heißt: dasselbe Vokabular, nur auf den Trainingsdaten gelernt."
def t3():
    a,b,c,d=spam_split(); V,W=fn("vectorize_text")(a,b)
    return abs(float(V.sum())-{vs[2]!r})<1e-6*{vs[2]!r} and abs(float(W.sum())-{vs[3]!r})<1e-6*{vs[3]!r}, "Die TF-IDF-Werte weichen ab. Nimm TfidfVectorizer mit Standardeinstellungen; fit_transform auf Training, nur transform auf Test."
TESTS=[("Zwei TF-IDF-Matrizen",t1),("Vokabular nur aus den Trainingsdaten",t2),("Werte",t3)]
'''
T["u6b"]=SPLIT+f'''
from sklearn.naive_bayes import MultinomialNB
def t1():
    a,b,c,d=spam_split(); V,W=ns["vectorize_text"](a,b); r=fn("fit_classifier_and_predict")(V,c,W)
    if not (isinstance(r,tuple) and len(r)==2): raise Fail("Rückgabe soll (classifier, y_pred) sein.")
    return isinstance(r[0],MultinomialNB), f"Erwartet MultinomialNB – das ist der Naive Bayes aus der Vorlesung (Wortzählungen). Bekommen {{type(r[0]).__name__}}"
def t2():
    a,b,c,d=spam_split(); V,W=ns["vectorize_text"](a,b); cl,p=fn("fit_classifier_and_predict")(V,c,W); acc=float(np.mean(np.asarray(p)==d))
    print(f"Accuracy auf der Spam-Teilmenge: {{acc:.3f}}")
    return abs(acc-{acc!r})<1e-9, f"Accuracy erwartet {acc:.4f}, bekommen {{acc:.4f}}"
TESTS=[("Naive-Bayes-Klassifikator",t1),("Vorhersagen",t2)]
'''
T["u6c"]=SPLIT+f'''
def t1():
    t=np.array(["Spam","Not spam","Spam","Not spam","Spam"]);p=np.array(["Spam","Spam","Not spam","Not spam","Spam"])
    r=fn("calculate_confusion_matrix")(t,p,pos_label="Spam",neg_label="Not spam")
    if any(x is None for x in r): raise Fail("Mindestens einer der vier Werte ist noch None.")
    return tuple(int(x) for x in r)==(2,1,1,1), f"Erwartet (TP, FP, FN, TN) = (2, 1, 1, 1), bekommen {{show(r)}}"
def t2():
    r=fn("calculate_confusion_matrix")(np.array([1,1,0,0,1,0]),np.array([1,0,0,1,1,0])); return tuple(int(x) for x in r)==(2,1,1,2), f"Standard-Labels 1/0: erwartet (2, 1, 1, 2), bekommen {{show(r)}}"
def t3():
    a,b,c,d=spam_split(); V,W=ns["vectorize_text"](a,b); cl,p=ns["fit_classifier_and_predict"](V,c,W)
    r=fn("calculate_confusion_matrix")(d,p,pos_label="Spam",neg_label="Not spam")
    tp,fp,fn_,tn=(int(x) for x in r)
    print("                 Vorhersage Spam   Vorhersage Not spam");print(f"wahr Spam        {{tp:>15}}   {{fn_:>19}}");print(f"wahr Not spam    {{fp:>15}}   {{tn:>19}}")
    return (tp,fp,fn_,tn)=={tuple(cm)!r}, f"Spam-Testset: erwartet {tuple(cm)}, bekommen {{(tp,fp,fn_,tn)}}"
TESTS=[("Kleines Beispiel mit Text-Labels",t1),("Labels 1 und 0",t2),("Spam-Testset",t3)]
'''
T["u6d"]=SPLIT+f'''
def t1():
    r=fn("accuracy_score")(8,2,4,86); return close(r,0.94), f"TP=8, FP=2, FN=4, TN=86: Accuracy erwartet 0.94, bekommen {{show(r)}}"
def t2():
    r=fn("precision_score")(8,2,4,86); return close(r,0.8), f"Precision erwartet 0.8, bekommen {{show(r)}}"
def t3():
    r=fn("recall_score")(8,2,4,86); return close(r,8/12), f"Recall erwartet 0.6667, bekommen {{show(r)}}"
def t4():
    r=fn("f1_score")(8,2,4,86); return close(r,2*0.8*(8/12)/(0.8+8/12)), f"F1 erwartet 0.7273, bekommen {{show(r)}}"
def t5():
    a,b,c,d=spam_split(); V,W=ns["vectorize_text"](a,b); cl,p=ns["fit_classifier_and_predict"](V,c,W)
    for pos,neg in (("Not spam","Spam"),("Spam","Not spam")):
        cc=ns["calculate_confusion_matrix"](d,p,pos_label=pos,neg_label=neg)
        print(f"--- {{pos}} ---  Precision {{fn('precision_score')(*cc):.3f}}  Recall {{fn('recall_score')(*cc):.3f}}  F1 {{fn('f1_score')(*cc):.3f}}")
    print(f"Accuracy {{fn('accuracy_score')(*cc):.3f}}")
    return True,""
TESTS=[("Accuracy",t1),("Precision",t2),("Recall",t3),("F1",t4),("Auswertung Spam-Testset",t5)]
'''
# ---------- Übung 7 ----------
T["u7a"]='''
from sklearn.tree import DecisionTreeClassifier, export_text
def t1():
    c=fn("make_small_tree")(); return isinstance(c,DecisionTreeClassifier), f"Erwartet DecisionTreeClassifier, bekommen {type(c).__name__}"
def t2():
    c=fn("make_small_tree")(); c.fit(D["iris_2D"]["X"],D["iris_2D"]["y"]); dep=c.get_depth()
    print(export_text(c,feature_names=[str(n) for n in D["iris_2D"]["names"]]))
    return dep<=4, f"Der Baum ist {dep} Ebenen tief – zu groß, um ihn übersichtlich zu zeichnen. Begrenze die Tiefe (z. B. 2 oder 3)."
def t3():
    c=fn("make_small_tree")(); c.fit(D["iris_2D"]["X"],D["iris_2D"]["y"]); a=float(np.mean(c.predict(D["iris_2D"]["X"])==D["iris_2D"]["y"]))
    return a>=0.7, f"Trainings-Accuracy {a:.2f} – der Baum ist zu klein, um etwas zu lernen."
TESTS=[("Entscheidungsbaum",t1),("Klein genug zum Zeichnen",t2),("Lernt trotzdem etwas",t3)]
'''
T["u7b"]='''
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.base import clone
def t1():
    a=fn("make_dt")();b=fn("make_rf")(); return isinstance(a,DecisionTreeClassifier) and isinstance(b,RandomForestClassifier), f"Erwartet DecisionTreeClassifier und RandomForestClassifier, bekommen {type(a).__name__} und {type(b).__name__}"
def t2():
    h=ns.get("HYPERPARAM_NAME"); return h=="max_depth", f"'{h}' steuert nicht die maximale Tiefe des Baums."
def t3():
    b=fn("make_rf")(); return 10<b.n_estimators<=200, f"Anzahl der Bäume (n_estimators) soll > 10 sein (laut Aufgabe) und für den Browser höchstens 200; ist {b.n_estimators}"
CUR={}
def t4():
    X=D["adult"]["X"];y=D["adult"]["y"];dep=list(range(1,21))
    v,t=ns["test_classifer_hyperparams"](X,y,fn("make_dt")(),"max_depth",dep);CUR["dt"]=(dep,v,t)
    print("Entscheidungsbaum: beste Val-Accuracy %.3f bei Tiefe %d, Train-Accuracy bei Tiefe 20: %.3f"%(v.max(),dep[int(v.argmax())],t[-1]))
    return t[-1]>v[-1]+0.05, "Bei Tiefe 20 sollte der Baum deutlich overfitten (Train ≫ Val)."
def t5():
    X=D["adult"]["X"];y=D["adult"]["y"];dep=[1,2,4,8,12,16,20];rf=clone(fn("make_rf")());rf.set_params(n_estimators=min(rf.n_estimators,25))
    v,t=ns["test_classifer_hyperparams"](X,y,rf,"max_depth",dep);CUR["rf"]=(dep,v,t)
    print("Random Forest:     beste Val-Accuracy %.3f bei Tiefe %d (für den Browser mit höchstens 25 Bäumen)"%(v.max(),dep[int(v.argmax())]))
    dv=CUR["dt"][1]; return v.max()>=dv.max()-0.01, "Der Random Forest sollte mindestens so gut validieren wie der beste einzelne Baum."
TESTS=[("Baum und Wald",t1),("Hyperparameter",t2),("Anzahl Bäume",t3),("Validierungskurve Baum",t4),("Validierungskurve Wald",t5)]
def PLOT():
    P=[]
    for k,tt in (("dt","Entscheidungsbaum"),("rf","Random Forest")):
        dep,v,t=CUR[k];P.append({"t":f"{tt}: Accuracy über max_depth","lines":[{"pts":np.c_[dep,v].tolist(),"c":"#1E88E5","l":"Validation"},{"pts":np.c_[dep,t].tolist(),"c":"#D81B60","l":"Train"}]})
    return P
'''
T["u7c"]='''
from sklearn.ensemble import RandomForestClassifier
RF={}
def model():
    if "m" not in RF: RF["m"]=RandomForestClassifier(n_estimators=30,random_state=42).fit(D["adult"]["X"],D["adult"]["y"])
    return RF["m"]
def t1():
    r=fn("nth_largest_features")(model(),[str(n) for n in D["adult"]["names"]],10)
    if not (isinstance(r,tuple) and len(r)==2): raise Fail("Rückgabe soll (Namen, Wichtigkeiten) sein.")
    n,w=r
    if n is None or w is None: raise Fail("Namen oder Wichtigkeiten sind noch None.")
    return len(n)==10 and len(w)==10, f"Erwartet je 10 Einträge, bekommen {len(n)} und {len(w)}"
def t2():
    n,w=fn("nth_largest_features")(model(),[str(x) for x in D["adult"]["names"]],10); w=np.asarray(w,dtype=float)
    return bool(np.all(np.diff(w)<=1e-15)), "Die Wichtigkeiten sollen absteigend sortiert sein (wichtigstes Merkmal zuerst)."
def t3():
    m=model();names=[str(x) for x in D["adult"]["names"]];n,w=fn("nth_largest_features")(m,names,10);fi=m.feature_importances_
    ok=all(abs(fi[names.index(str(a))]-float(b))<1e-12 for a,b in zip(n,w))
    return ok, "Name und Wichtigkeit passen nicht zusammen: Die i-te Wichtigkeit muss zum i-ten Namen gehören."
def t4():
    m=model();names=[str(x) for x in D["adult"]["names"]];n,w=fn("nth_largest_features")(m,names,10)
    return close(np.asarray(w,dtype=float),np.sort(m.feature_importances_)[::-1][:10]), "Das sind nicht die 10 größten Wichtigkeiten."
def t5():
    m=model();names=[str(x) for x in D["adult"]["names"]];n,w=fn("nth_largest_features")(m,names,3); return len(n)==3, "Der Parameter n wird nicht beachtet."
TESTS=[("10 Merkmale",t1),("Absteigend sortiert",t2),("Namen passen zu Werten",t3),("Wirklich die wichtigsten",t4),("Parameter n",t5)]
def PLOT():
    m=model();names=[str(x) for x in D["adult"]["names"]];n,w=fn("nth_largest_features")(m,names,10)
    return [{"t":"Feature Importance (Gini) – Einkommen > 50K","bars":[[str(a),float(b)*100] for a,b in zip(n,w)]}]
'''
json.dump(T,open("tests2.json","w"))

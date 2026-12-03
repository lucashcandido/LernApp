import numpy as np, json
D={k:np.array(v) for k,v in json.load(open("data.json")).items()}
def xy(k): return D[k][:,0],D[k][:,1]
L=lambda a: repr(np.asarray(a,dtype=float).tolist())
def vander(X,n): return np.vander(X,n+1)
def pr(X,y,n): A=vander(X,n);return np.linalg.solve(A.T@A,A.T@y)
def mse(y,h): return float(np.mean((y-h)**2))
def cv(X,y,n,k=10):
    tr=[];va=[]
    for v in np.array_split(np.arange(len(X)),k):
        m=np.ones(len(X),bool);m[v]=False;w=pr(X[m],y[m],n)
        tr.append(mse(y[m],np.polyval(w,X[m])));va.append(mse(y[v],np.polyval(w,X[v])))
    return float(np.mean(tr)),float(np.mean(va))
T={}
# helper snippet for each test: def t(): ... return ok,msg
T["u2a"]='''
def t1():
    r=fn("zentrieren")(np.array([1.,2.,3.])); return close(r,[-1,0,1]), f"zentrieren([1,2,3]) → erwartet [-1. 0. 1.], bekommen {show(r)}"
def t2():
    r=fn("zentrieren")(np.array([10.,20.,60.])); return close(r,[-20,-10,30]), f"zentrieren([10,20,60]) → erwartet [-20 -10 30], bekommen {show(r)}"
def t3():
    x=D["u2_0"][:,0]; r=fn("zentrieren")(x); e=x-x.mean(); return close(r,e), f"Datensatz 0 (100 Werte): Summe deines Ergebnisses sollte ≈ 0 sein, ist {show(np.sum(r))}"
TESTS=[("Kleines Beispiel",t1),("Zweites Beispiel",t2),("Echter Datensatz aus Übung 2",t3)]
'''
x,y=xy("u2_1"); s1=float(np.sum((x-x.mean())*(y-y.mean()))/np.sum((x-x.mean())**2))
T["u2b"]=f'''
def t1():
    r=fn("steigung")(np.array([1.,2.,3.]),np.array([2.,3.,5.])); return close(r,1.5), f"Punkte (1,2),(2,3),(3,5): erwartet 1.5, bekommen {{show(r)}}"
def t2():
    r=fn("steigung")(np.array([1.,2.,3.]),np.array([1.,2.,6.])); return close(r,2.5), f"Punkte (1,1),(2,2),(3,6): erwartet 2.5, bekommen {{show(r)}}"
def t3():
    r=fn("steigung")(D["u2_1"][:,0],D["u2_1"][:,1]); return close(r,{s1!r}), f"Datensatz 1: erwartet {s1:.4f}, bekommen {{show(r)}}"
TESTS=[("Beispiel aus Lektion 2b",t1),("Zweites Beispiel",t2),("Echter Datensatz 1",t3)]
'''
reg={i:np.polyfit(*xy(f"u2_{i}"),1).tolist() for i in range(4)}
lines="\n".join(f'''def d{i}():
    r=fn("regression")(D["u2_{i}"][:,0],D["u2_{i}"][:,1]); return close(r,{reg[i]!r}), f"dataset{i}.npy: erwartet {np.round(reg[i],4).tolist()}, bekommen {{show(r)}}"''' for i in range(4))
T["u2c"]=f'''
def t1():
    r=fn("regression")(np.array([1.,2.,3.]),np.array([2.,3.,5.])); return close(r,[1.5,1/3]), f"(1,2),(2,3),(3,5): erwartet [1.5 0.3333] (Steigung zuerst!), bekommen {{show(r)}}"
def t2():
    r=np.asarray(fn("regression")(np.array([0.,1.,2.]),np.array([1.,3.,5.]))); return r.shape==(2,), f"Rückgabe soll ein Array mit genau 2 Einträgen sein, Form ist {{r.shape}}"
{lines}
TESTS=[("Beispiel aus Lektion 2b",t1),("Form der Rückgabe",t2)]+[(f"dataset{{i}}.npy",f) for i,f in enumerate([d0,d1,d2,d3])]
def PLOT():
    P=[]
    for i in range(4):
        x,y=D[f"u2_{{i}}"][:,0],D[f"u2_{{i}}"][:,1]; w=np.asarray(fn("regression")(x,y),dtype=float)
        xs=np.linspace(x.min(),x.max(),2); P.append({{"t":f"dataset{{i}}.npy","pts":np.c_[x,y].tolist(),"line":np.c_[xs,w[0]*xs+w[1]].tolist()}})
    return P
'''
T["u3a"]='''
def t1():
    r=fn("design_matrix")(np.array([1.,2.,3.]),2); return close(r,[[1,1,1],[4,2,1],[9,3,1]]), f"design_matrix([1,2,3], 2) → erwartet [[1 1 1] [4 2 1] [9 3 1]], bekommen {show(r)}"
def t2():
    r=np.asarray(fn("design_matrix")(np.array([5.,6.,7.]),0)); return close(r,[[1],[1],[1]]), f"Grad 0 → erwartet eine Spalte aus Einsen, Form (3, 1); bekommen Form {r.shape}"
def t3():
    X=D["u3_0"][:,0]; r=np.asarray(fn("design_matrix")(X,5)); return r.shape==(200,6) and close(r[:,-1],np.ones(200)) and close(r[:,0],X**5), f"Datensatz 0, Grad 5: Form (200, 6), erste Spalte x⁵, letzte Spalte Einsen. Bekommen Form {r.shape}"
TESTS=[("Kleines Beispiel",t1),("Grad 0",t2),("Echter Datensatz",t3)]
'''
prs={(0,7):pr(*xy("u3_0"),7),(1,4):pr(*xy("u3_1"),4),(2,5):pr(*xy("u3_2"),5)}
pl="\n".join(f'''def p{i}():
    r=fn("polynomial_regression")(D["u3_{i}"][:,0],D["u3_{i}"][:,1],{n}); return close(r,{L(w)},rtol=1e-3,atol=1e-4), f"dataset{i}.csv, Grad {n}: erwartet {np.round(w,3).tolist()}, bekommen {{show(r)}}"''' for (i,n),w in prs.items())
T["u3b"]=f'''
def t1():
    r=fn("polynomial_regression")(np.array([-1.,0.,1.,2.]),np.array([2.,1.,2.,5.]),2); return close(r,[1,0,1]), f"Beispiel aus Lektion 3a (x²+1): erwartet [1. 0. 1.], bekommen {{show(r)}}"
def t2():
    r=fn("polynomial_regression")(np.array([1.,2.,3.]),np.array([2.,3.,5.]),1); return close(r,[1.5,1/3]), f"Grad 1 = Gerade: erwartet [1.5 0.3333], bekommen {{show(r)}}"
{pl}
TESTS=[("Parabel x²+1",t1),("Grad 1",t2),("dataset0.csv, Grad 7",p0),("dataset1.csv, Grad 4",p1),("dataset2.csv, Grad 5",p2)]
'''
T["u3c"]='''
def t1():
    r=fn("mse_loss")(np.array([1.,2.,3.]),np.array([1.,2.,5.])); return close(r,4/3), f"y=[1,2,3], ŷ=[1,2,5]: erwartet 1.3333, bekommen {show(r)}"
def t2():
    r=fn("mse_loss")(np.array([0.,0.]),np.array([3.,4.])); return close(r,12.5), f"y=[0,0], ŷ=[3,4]: erwartet 12.5, bekommen {show(r)}"
def t3():
    r=fn("mse_loss")(np.array([1.,2.]),np.array([1.,2.])); return np.ndim(r)==0 and close(r,0), f"Gleiche Werte → 0, und das Ergebnis soll eine einzelne Zahl sein. Bekommen {show(r)}"
TESTS=[("Beispiel",t1),("Zweites Beispiel",t2),("Eine Zahl, kein Array",t3)]
'''
T["u3d"]='''
def t1():
    r=fn("poly_predict")(np.array([1.,0.,1.]),np.array([0.,1.,2.])); return close(r,[1,2,5]), f"w=[1,0,1] (x²+1) an x=[0,1,2]: erwartet [1. 2. 5.], bekommen {show(r)}"
def t2():
    r=fn("poly_predict")(np.array([2.,-1.]),np.array([3.])); return close(r,[5]), f"w=[2,-1] (2x−1) an x=3: erwartet [5.], bekommen {show(r)}"
def t3():
    r=fn("poly_predict")(np.array([5.]),np.array([1.,2.])); return close(r,[5,5]), f"w=[5] (Konstante) an x=[1,2]: erwartet [5. 5.], bekommen {show(r)}"
TESTS=[("Parabel",t1),("Gerade",t2),("Konstante",t3)]
'''
c1=cv(*xy("u3_0"),1);c2=cv(*xy("u3_1"),4);c3=cv(*xy("u3_2"),5,5)
T["u3e"]=f'''
def t0():
    X=np.arange(10.); r=fn("kfold_crossval")(X,X**2,2,5); return close(r,(0,0),atol=1e-6), f"y = x² exakt, Grad 2: beide Fehler müssen ≈ 0 sein. Bekommen {{show(r)}}"
def t1():
    r=fn("kfold_crossval")(D["u3_0"][:,0],D["u3_0"][:,1],1,10); return close(r,{c1!r}), f"dataset0.csv, Grad 1, k=10: erwartet ({c1[0]:.4f}, {c1[1]:.4f}), bekommen {{show(r)}}"
def t2():
    r=fn("kfold_crossval")(D["u3_1"][:,0],D["u3_1"][:,1],4,10); return close(r,{c2!r}), f"dataset1.csv, Grad 4, k=10: erwartet ({c2[0]:.4f}, {c2[1]:.4f}), bekommen {{show(r)}}"
def t3():
    r=fn("kfold_crossval")(D["u3_2"][:,0],D["u3_2"][:,1],5,5); return close(r,{c3!r}), f"dataset2.csv, Grad 5, k=5: erwartet ({c3[0]:.4f}, {c3[1]:.4f}), bekommen {{show(r)}}"
TESTS=[("Exakte Parabel",t0),("dataset0, Grad 1",t1),("dataset1, Grad 4",t2),("dataset2, Grad 5, k=5",t3)]
'''
best={}
for i in range(3):
    X,y=xy(f"u3_{i}");Ls={d:cv(X,y,d) for d in range(10)};b=min(Ls,key=lambda d:Ls[d][1]);best[i]=(b,Ls[b])
bl="\n".join(f'''def b{i}():
    r=fn("find_best_poly_model")(D["u3_{i}"][:,0],D["u3_{i}"][:,1])
    ok=isinstance(r,tuple) and len(r)==2 and int(r[0])=={b} and close(r[1],{l!r})
    return ok, f"dataset{i}.csv: erwartet Grad {b} mit Fehlern ({l[0]:.4f}, {l[1]:.4f}), bekommen {{show(r)}}"''' for i,(b,l) in best.items())
T["u3f"]=f'''
{bl}
TESTS=[(f"dataset{{i}}.csv",f) for i,f in enumerate([b0,b1,b2])]
def PLOT():
    P=[]
    for i in range(3):
        X,y=D[f"u3_{{i}}"][:,0],D[f"u3_{{i}}"][:,1]; d=int(fn("find_best_poly_model")(X,y)[0]); w=fn("polynomial_regression")(X,y,d)
        xs=np.linspace(X.min(),X.max(),80); P.append({{"t":f"dataset{{i}}.csv – Grad {{d}}","pts":np.c_[X,y].tolist(),"line":np.c_[xs,np.polyval(w,xs)].tolist()}})
    return P
'''
json.dump(T,open("tests.json","w"))
print(best, c1,c2,c3)

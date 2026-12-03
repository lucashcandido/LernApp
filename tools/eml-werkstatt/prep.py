import pandas as pd, numpy as np, json
B="/home/claude/ue2/"
D={}
for i in range(2):
    D[f"reg{i}"]=np.round(np.loadtxt(B+f"u4/regularization/regularization_dataset{i}.csv",delimiter=",",skiprows=1),6).tolist()
for n in ["0a","0b","1a","1b"]:
    D[f"rob{n}"]=np.round(np.loadtxt(B+f"u4/robust_regression/robustregression_dataset{n}.csv",delimiter=",",skiprows=1),6).tolist()
for n in ["2D","original","randfeatures","scaledfeatures"]:
    df=pd.read_csv(B+f"u5/iris_{n}.csv"); cls=sorted(df.iloc[:,-1].unique())
    D[f"iris_{n}"]={"X":np.round(df.iloc[:,:-1].to_numpy(),6).tolist(),"y":[cls.index(v) for v in df.iloc[:,-1]],"names":list(df.columns[:-1]),"classes":cls}
s=pd.read_csv(B+"u6/spam_or_not_spam.csv").dropna()
sub=pd.concat([g.sample(frac=1200/len(s),random_state=0) for _,g in s.groupby("label")]).sample(frac=1,random_state=1)
D["spam"]={"X":[t[:600] for t in sub.email],"y":list(sub.label)}
a=pd.read_csv(B+"u7/adult_onehotencoded.csv")
sa=pd.concat([g.sample(frac=1200/len(a),random_state=0) for _,g in a.groupby("income")]).sample(frac=1,random_state=1)
D["adult"]={"X":sa.iloc[:,:-1].to_numpy().astype(int).tolist(),"y":list(sa.iloc[:,-1]),"names":list(sa.columns[:-1])}
js=json.dumps(D,separators=(",",":"))
open("data2.json","w").write(js); print(len(js), len(sub), sub.label.value_counts().to_dict(), len(sa), sa.income.value_counts().to_dict())

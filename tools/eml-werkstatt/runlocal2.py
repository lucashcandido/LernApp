import json,sys,time,warnings;warnings.filterwarnings("ignore")
sys.path.insert(0,"../ws");import harness
harness.set_data(open("data_all.json").read())
T=json.load(open("tests2.json"));S=json.load(open("stubs2.json"));R=json.load(open("sol2.json"));G=json.load(open("given2.json"))
T1=json.load(open("../ws/tests.json"));S1=json.load(open("../ws/stubs.json"));R1=json.load(open("../ws/sol.json"))
T.update(T1);S.update(S1);R.update(R1)
EX={"u2":["u2a","u2b","u2c"],"u3":["u3a","u3b","u3c","u3d","u3e","u3f"],"u4":["u4a","u4b","u4c","u4d","u4e","u4f","u4g"],"u5":["u5a","u5b","u5c","u5d"],"u6":["u6a","u6b","u6c","u6d"],"u7":["u7a","u7b","u7c"]}
for ex,ts in EX.items():
    prev=[G[ex]] if ex in G else []
    for t in ts:
        for label,code in (("STUB",S[t]),("SOL",R[t])):
            t0=time.time()
            r=json.loads(harness.harness(json.dumps({"code":code,"prev":prev,"tests":T[t],"mode":"test","forbid":[]})))
            print(f"{t} {label:4} {'PASS' if r['passed'] else 'fail'} {time.time()-t0:5.1f}s plots={len(r['plots'])}",(r["err"] or "")[:100].replace("\n"," | "),"" if label=="SOL" or r['passed'] else "→ "+(r["tests"][0][2][:90] if r["tests"] else ""))
            if label=="SOL" and not r["passed"]: print("   ",[x for x in r["tests"] if not x[1]])
            if label=="SOL" and t in ("u4g","u5d","u6d","u7a","u7b"): print("   OUT:",r["out"][:500].replace("\n","\n        "))
        prev.append(R[t])

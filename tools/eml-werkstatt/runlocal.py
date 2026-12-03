import json,sys
sys.path.insert(0,".")
import harness
harness.set_data(open("data.json").read())
T=json.load(open("tests.json"));S=json.load(open("stubs.json"));R=json.load(open("sol.json"))
for ex in (["u2a","u2b","u2c"],["u3a","u3b","u3c","u3d","u3e","u3f"]):
    prev=[]
    for t in ex:
        for label,code in (("STUB",S[t]),("SOL",R[t])):
            r=json.loads(harness.harness(json.dumps({"code":code,"prev":prev,"tests":T[t],"mode":"test","forbid":["polyfit","sklearn","scipy"]})))
            print(t,label,"passed" if r["passed"] else "FAIL",r["err"] and r["err"][:150], [x[1] for x in r["tests"]], len(r["plots"]))
            if label=="STUB" and r["tests"]: print("   ",r["tests"][0][2][:120])
        prev.append(R[t])

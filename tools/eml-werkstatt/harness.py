import sys, types, json, io, contextlib, traceback, warnings
warnings.filterwarnings("ignore")
import numpy as np

# --- Ersatz für jaxtyping / einops / matplotlib, damit die Notebook-Vorlagen unverändert laufen ---
_jt = types.ModuleType("jaxtyping")
class _Shape:
    def __class_getitem__(cls, key):
        return np.ndarray
for _n in ("Float", "Int", "Bool", "Array", "Shaped"):
    setattr(_jt, _n, _Shape)
sys.modules["jaxtyping"] = _jt
_ei = types.ModuleType("einops")
def _rearrange(a, pattern):
    if pattern.replace(" ", "") == "nc->cn":
        return np.asarray(a).T
    raise NotImplementedError("Im Spiel unterstützt einops.rearrange nur 'n c -> c n'.")
_ei.rearrange = _rearrange
sys.modules["einops"] = _ei
class _Dummy:
    """Ersatz für Plot-Objekte: Jeder Aufruf und jedes Attribut tut einfach nichts."""
    def __getattr__(self, n): return _Dummy()
    def __call__(self, *a, **k): return _Dummy()
    def __iter__(self): return iter([_Dummy(), _Dummy()])
    def __getitem__(self, k): return _Dummy()
for _name in ("matplotlib", "matplotlib.pyplot", "matplotlib.colors", "seaborn"):
    _m = types.ModuleType(_name)
    _m.__getattr__ = lambda n: _Dummy()
    sys.modules[_name] = _m
sys.modules["matplotlib"].pyplot = sys.modules["matplotlib.pyplot"]
sys.modules["matplotlib"].colors = sys.modules["matplotlib.colors"]

DATA = {}
def _conv(v):
    if isinstance(v, dict):
        return {k: _conv(x) for k, x in v.items()}
    if isinstance(v, list):
        a = np.array(v)
        return a.astype(float) if a.dtype.kind == "f" else a
    return v
def set_data(js):
    global DATA
    DATA = {k: _conv(v) for k, v in json.loads(js).items()}

def _tb(fname_user):
    et, ev, tb = sys.exc_info()
    frames = [f for f in traceback.extract_tb(tb) if f.filename in ("dein_code.py", "frühere_aufgaben.py")]
    lines = []
    for f in frames[-3:]:
        lines.append(f'  {f.filename}, Zeile {f.lineno}, in {f.name}' + (f'\n    {f.line}' if f.line else ""))
    msg = f"{et.__name__}: {ev}"
    return ("\n".join(lines) + "\n" + msg).strip()

def _show(v):
    try:
        if isinstance(v, tuple):
            return "(" + ", ".join(_show(x) for x in v) + ")"
        a = np.asarray(v)
        if a.dtype == object:
            return repr(v)
        return np.array2string(a, precision=4, threshold=8, suppress_small=True) if a.ndim else f"{float(a):.6g}"
    except Exception:
        return repr(v)

class _Fail(Exception):
    pass

def harness(req_json):
    req = json.loads(req_json)
    ns = {"__name__": "__main__"}
    out = io.StringIO()
    res = {"out": "", "err": None, "tests": [], "plots": [], "passed": False}
    low = req["code"]
    bad = [f for f in req.get("forbid", []) if f in low]
    if bad:
        res["err"] = "Nicht erlaubt in dieser Aufgabe: " + ", ".join(bad) + "\n(Das würde dir genau die Arbeit abnehmen, die du hier üben sollst.)"
        return json.dumps(res)
    try:
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            for c in req.get("prev", []):
                exec(compile(c, "frühere_aufgaben.py", "exec"), ns)
            exec(compile(req["code"], "dein_code.py", "exec"), ns)
    except Exception:
        res["err"] = _tb("dein_code.py")
    if res["err"] is None and req.get("mode") == "test":
        def fn(name):
            f = ns.get(name)
            if not callable(f):
                raise _Fail(f"Ich finde keine Funktion namens {name}. Hast du den Namen geändert?")
            def call(*a, **k):
                with contextlib.redirect_stdout(out):
                    r = f(*a, **k)
                if r is None:
                    raise _Fail(f"{name} gibt None zurück. Fehlt noch ein return oder steht da noch 'None'?")
                return r
            return call
        def close(a, b, rtol=1e-3, atol=1e-5):
            try:
                A = np.asarray(a, dtype=float); B = np.asarray(b, dtype=float)
            except Exception:
                return False
            return A.shape == B.shape and bool(np.allclose(A, B, rtol=rtol, atol=atol))
        env = {"np": np, "D": DATA, "fn": fn, "close": close, "show": _show, "Fail": _Fail, "ns": ns}
        exec(req["tests"], env)
        allok = True
        for name, t in env["TESTS"]:
            try:
                with contextlib.redirect_stdout(out):
                    ok, msg = t()
            except _Fail as e:
                ok, msg = False, str(e)
            except Exception:
                ok, msg = False, _tb("dein_code.py")
            allok = allok and bool(ok)
            res["tests"].append([name, bool(ok), msg])
        res["passed"] = allok
        if allok and "PLOT" in env:
            try:
                with contextlib.redirect_stdout(out):
                    res["plots"] = env["PLOT"]()
            except Exception:
                pass
    res["out"] = out.getvalue()[-6000:]
    return json.dumps(res)

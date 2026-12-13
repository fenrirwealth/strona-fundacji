import json, sys
sys.path.insert(0,'i18n/work')
from html1 import H; from html2 import H2; from html3 import H3
L = H+H2+H3
units = json.load(open('i18n/missing-html-en.json'))
print(len(L), len(units))
assert len(L)==len(units)
for l,ix in (('en',0),('de',1)):
    fn=f'i18n/html-{l}.json'
    try: d=json.load(open(fn))
    except FileNotFoundError: d={}
    for u,t in zip(units,L):
        d[u] = u if t is None else t[ix]
    json.dump(d,open(fn,'w'),ensure_ascii=False,indent=0,sort_keys=True)
# spot check alignment
for i in (0,14,68,69,171,172,267):
    print(i, units[i][:50],'=>',(L[i] or (units[i],))[0][:50])

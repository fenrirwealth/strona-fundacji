import json, glob, sys
idx = json.load(open('i18n/work/index.json'))
en = json.load(open('i18n/en.json')); de = json.load(open('i18n/de.json'))
for f in sorted(glob.glob('i18n/work/c*.tsv')):
    for line in open(f, encoding='utf8'):
        line = line.rstrip('\n')
        if not line.strip(): continue
        parts = line.split('\t')
        if len(parts) != 3: print('BAD', f, line[:80]); continue
        i, e, d = parts
        if e == 'SKIP': continue
        k = idx[int(i)]
        en[k] = e; de[k] = d
json.dump(en, open('i18n/en.json', 'w'), ensure_ascii=False, indent=0, sort_keys=True)
json.dump(de, open('i18n/de.json', 'w'), ensure_ascii=False, indent=0, sort_keys=True)
print(len(en), len(de))

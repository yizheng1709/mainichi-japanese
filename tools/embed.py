# Embed rebuilt word data into ../app/src/legacy.js: run after `node dump.js && node tag.js && node spk.js`
import json,re,os
here=os.path.dirname(os.path.abspath(__file__))
d=json.load(open(here+'/wb.json'));spk=json.load(open(here+'/spk.json'))
WB={}
for k,ws in d['WB'].items():
    out=[];seen=set();prev=None
    for s_,b,r,c in ws:
        if c=='vs' and prev=='vn':prev=c;continue
        prev=c
        if b in seen:continue
        seen.add(b);out.append([s_,r,c] if s_==b else [s_,b,r,c])
    WB[k]=out
p=here+'/../app/src/legacy.js';s=open(p).read()
for name,obj in (('WB',WB),('LEX',d['lex']),('SPK',spk)):
    m=re.search(r'const %s=\{.*?\};\n'%name,s,re.S);assert m
    s=s[:m.start()]+'const %s='%name+json.dumps(obj,ensure_ascii=False,separators=(',',':'))+';\n'+s[m.end():]
open(p,'w').write(s);print('embedded',len(WB))

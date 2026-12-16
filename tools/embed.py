# Embed rebuilt word data into ../app/src/data/words.js and speech.js: run after `node dump.js && node tag.js && node spk.js`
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
for f,name,obj in (('words','WB',WB),('words','LEX',d['lex']),('speech','SPK',spk)):
    p=here+'/../app/src/data/%s.js'%f;s=open(p).read()
    m=re.search(r'export const %s=\{.*?\};\n'%name,s,re.S);assert m
    s=s[:m.start()]+'export const %s='%name+json.dumps(obj,ensure_ascii=False,separators=(',',':'))+';\n'+s[m.end():]
    open(p,'w').write(s)
print('embedded',len(WB))

# Build ../app/public/dict/pitch.json: pitch accent for the app's Tango words and Words of the day.
# Source: Kanjium accents.txt (CC BY-SA 4.0, https://github.com/mifunetoshiro/kanjium)
# usage: python3 pitch.py [path/to/accents.txt]   (downloads it when no path is given)
# Output: {"word|reading": "accent numbers, comma-separated"}; 0 = flat (heiban), n = drops after the nth mora
import re,os,sys,json,urllib.request
here=os.path.dirname(os.path.abspath(__file__));src=here+'/../app/src/data/'
URL='https://raw.githubusercontent.com/mifunetoshiro/kanjium/master/data/source_files/raw/accents.txt'
txt=open(sys.argv[1],encoding='utf-8').read() if len(sys.argv)>1 else urllib.request.urlopen(URL).read().decode('utf-8')
hira=lambda s:''.join(chr(ord(c)-0x60) if 'ァ'<=c<='ヶ' else c for c in s)
A={}
for line in txt.splitlines():
    p=line.split('\t')
    if len(p)>=3:A.setdefault((p[0],hira(p[1])),p[2])
byk={}
for (w,r),a in A.items():byk.setdefault(r,[]).append((w,a))
RB=re.compile(r'\{([^|}]+)\|([^}]+)\}')
words=set()
voc=open(src+'vocab.js',encoding='utf-8').read()
for m in re.finditer(r'^\["[a-z0-9]+", "\d", "([^"]+)"',voc,re.M):words.add(m.group(1))
wd=open(src+'wordOfDay.js',encoding='utf-8').read()
for m in re.finditer(r"\bw: '([^']+)'",wd):words.add(m.group(1))
out={};miss=[]
for w in sorted(words):
    pl=RB.sub(r'\1',w);kn=hira(RB.sub(r'\2',w))
    pl2=re.sub(r'[〜~]','',pl);kn2=re.sub(r'[〜~]','',kn)
    a=A.get((pl2,kn2))
    if a is None and pl2==kn2:
        a=next((x for ww,x in byk.get(kn2,[]) if hira(ww)==kn2),None)
        if a is None and len({x for ww,x in byk.get(kn2,[])})==1:a=byk[kn2][0][1]  # kana word: every kanji spelling agrees
    if a is None:miss.append(pl);continue
    out[pl+'|'+kn]=a
open(here+'/../app/public/dict/pitch.json','w',encoding='utf-8').write(json.dumps(out,ensure_ascii=False,separators=(',',':')))
print(len(out),'words with pitch,',len(miss),'without:',' '.join(miss[:60]))

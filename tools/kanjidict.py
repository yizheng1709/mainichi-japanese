# Builds the kana -> kanji dictionary the answer boxes use for kanji autofill.
# Source: IPADIC (mecab-ipadic 2.7.0, NAIST; see app/public/dict/COPYING.txt), from the npm package mecab-ipadic-seed.
# usage: python3 kanjidict.py <path to mecab-ipadic-seed/lib/dict>
# Stems of conjugated verbs/adjectives (食べ, 行っ, 高かっ) are stored with a leading ~.
# Writes app/public/dict/<hex of first kana>.json: {"よやく":["予約",...], ...}, most common first (IPADIC cost),
# with words the app itself teaches moved to the front.
import csv,glob,json,os,re,sys,shutil
src=sys.argv[1];here=os.path.dirname(os.path.abspath(__file__));out=here+'/../app/public/dict/'
SKIP={'Noun.name.csv','Noun.org.csv','Symbol.csv','Others.csv'}
KJ=re.compile(r'[一-鿿々]')
kata2hira=lambda s:''.join(chr(ord(c)-0x60) if 'ァ'<=c<='ヶ' else c for c in s)
# words the app teaches go first (and their conjugated forms)
s=''.join(open(os.path.join(dp,f),encoding='utf-8').read() for dp,_,fs in os.walk(here+'/../app/src') for f in sorted(fs) if f.endswith(('.js','.jsx')))
app=set();appw=set()
for k,r in re.findall(r'\{([\u4e00-\u9fff々ぁ-ゖァ-ヶー]+)\|([ぁ-ゖー]+)\}',s):app.add((r,k))
for w in re.findall(r'\["[a-z]+", "\d", "([^"]+)"',s):  # Tango words
    p=re.sub(r'\{([^|}]*)\|[^}]*\}',r'\1',w).lstrip('〜')
    if KJ.search(p):appw.add(p)
best={}  # reading -> {surface: cost}
for f in sorted(glob.glob(src+'/*.csv')):
    if os.path.basename(f) in SKIP:continue
    place=os.path.basename(f)=='Noun.place.csv'
    conj=os.path.basename(f) in('Verb.csv','Adj.csv')
    for r in csv.reader(open(f,encoding='utf-8')):
        if len(r)<12:continue
        surf,cost,rd=r[0],int(r[3]),r[11]
        if r[10] in appw:cost=-1
        if not KJ.search(surf) or rd=='*':continue
        key=kata2hira(rd)
        if not re.fullmatch(r'[ぁ-ゖー]+',key):continue
        if conj and r[9]!='基本形':surf='~'+surf  # a conjugation stem: only offered with an ending after it
        if place:cost+=3000  # place names only after ordinary words
        d=best.setdefault(key,{})
        if surf not in d or cost<d[surf]:d[surf]=cost
for rd,k in app:
    if KJ.search(k):best.setdefault(rd,{})[k]=-2
shards={}
for key,d in best.items():
    c=[w for w,_ in sorted(d.items(),key=lambda x:x[1])][:12]
    shards.setdefault(key[0],{})[key]=c
if os.path.isdir(out):shutil.rmtree(out)
os.makedirs(out)
tot=0
for ch,d in shards.items():
    t=json.dumps(d,ensure_ascii=False,separators=(',',':'));tot+=len(t.encode())
    open(out+'%x.json'%ord(ch),'w',encoding='utf-8').write(t)
shutil.copy(src+'/COPYING',out+'COPYING.txt')
print(len(best),'readings,',len(shards),'files,',round(tot/1e6,1),'MB')

# Add stroke data for kanji missing from ../app/public/strokes/*.json
# usage: python3 addkanji.py 漢字…   (or: python3 addkanji.py --check  to list kanji in app/src/legacy.js that are missing)
import re,os,sys,json,urllib.request
here=os.path.dirname(os.path.abspath(__file__));SD=here+'/../app/public/strokes/'
def sh(p):
    p=re.sub(r'\s*,\s*|\s+',',',p.strip());p=re.sub(r',?([A-Za-z]),?',r'\1',p)
    return re.sub(r'(\d+\.\d{1,2})\d+',r'\1',p)
have={}
for f in os.listdir(SD):have[f]=json.load(open(SD+f))
known=set().union(*[set(v) for v in have.values()])
if sys.argv[1:]==['--check']:
    s=''.join(open(os.path.join(dp,f),encoding='utf-8').read() for dp,_,fs in os.walk(here+'/../app/src') for f in sorted(fs) if f.endswith(('.js','.jsx')));print(''.join(sorted(set(re.findall(r'[一-鿿]',s))-known)));sys.exit()
for ch in ''.join(sys.argv[1:]):
    if ch in known:continue
    u='https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/%05x.svg'%ord(ch)
    s=urllib.request.urlopen(u).read().decode('utf-8')
    paths=re.findall(r'<path[^>]*?\sd="([^"]+)"',s)
    nums=[(float(a),float(b)) for a,b in re.findall(r'<text transform="matrix\(1 0 0 1 ([\d.]+) ([\d.]+)\)">\d+</text>',s)]
    f='%x.json'%(ord(ch)%16);have[f][ch]=[[sh(p) for p in paths],[[round(a,1),round(b,1)] for a,b in nums]]
    open(SD+f,'w').write(json.dumps(have[f],ensure_ascii=False,separators=(',',':')));print('added',ch,'->',f)

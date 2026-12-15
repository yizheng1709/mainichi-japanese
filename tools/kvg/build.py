import re,os,json
out={}
def sh(p):
    p=re.sub(r'\s*,\s*|\s+',',',p.strip())
    p=re.sub(r',?([A-Za-z]),?',r'\1',p)
    return re.sub(r'(\d+\.\d{1,2})\d+',r'\1',p)
for f in os.listdir('svg'):
    s=open('svg/'+f,encoding='utf-8').read()
    paths=re.findall(r'<path[^>]*?\sd="([^"]+)"',s)
    nums=[(float(a),float(b)) for a,b in re.findall(r'<text transform="matrix\(1 0 0 1 ([\d.]+) ([\d.]+)\)">\d+</text>',s)]
    out[chr(int(f[:5],16))]=[[sh(p) for p in paths],[[round(a,1),round(b,1)] for a,b in nums]]
shards={}
for c,v in out.items(): shards.setdefault(ord(c)%16,{})[c]=v
for k,v in shards.items():
    open('/home/user/japanese/app/strokes/%x.json'%k,'w').write(json.dumps(v,ensure_ascii=False,separators=(',',':')))
print(len(out))

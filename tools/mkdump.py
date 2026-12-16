# Make dump.html (the app's data and script in one page + a hook exposing the data) for dump.js
import os,re
here=os.path.dirname(os.path.abspath(__file__));src=here+'/../app/src/'
s=open(src+'legacy.js').read()
data=''.join(open(src+f).read().replace('export const','const') for f in re.findall(r'^import \{[^}]*\} from "\./([\w/]+)";$',s,re.M) for f in [f+'.js'])
s=re.sub(r'^import .*;$','',s,flags=re.M);i=s.rindex('\n}\n')
open(here+'/dump.html','w').write('<!DOCTYPE html><html><body><main></main><script>'+data+s[:i]+'\nwindow.__X={D,G,C,J};'+s[i:]+'</script></body></html>')

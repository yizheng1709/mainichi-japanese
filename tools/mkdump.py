# Make dump.html (index.html + a hook exposing the data) for dump.js
import os
here=os.path.dirname(os.path.abspath(__file__))
s=open(here+'/../app/index.html').read();i=s.rindex('\n}\n</script>')
open(here+'/dump.html','w').write(s[:i]+'\nwindow.__X={D,G,C,J};'+s[i:])

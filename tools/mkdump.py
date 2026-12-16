# Make dump.html (the app's script + a hook exposing the data) for dump.js
import os
here=os.path.dirname(os.path.abspath(__file__))
s=open(here+'/../app/src/legacy.js').read();i=s.rindex('\n}\n')
open(here+'/dump.html','w').write('<!DOCTYPE html><html><body><main></main><script>'+s[:i]+'\nwindow.__X={D,G,C,J};'+s[i:]+'</script></body></html>')

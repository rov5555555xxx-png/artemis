import sys
d=sys.argv[1]
h=open(d+'/head.html').read();l=open(d+'/lib.js').read();s=open(d+'/scenes.js').read()
import os
if os.path.exists(d+'/geo.js'): s=open(d+'/geo.js').read()+'\n'+s
open(d+'/index.html','w').write(h+'<div id="flash"></div><div id="safe"></div>\n</div>\n<script>\n'+l+'\n'+s+'\nbuildAll();if(location.hash==="#safe")$("safe").style.display="block";window.render(0);\n</script>\n</body></html>')

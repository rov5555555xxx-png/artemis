import sys
d=sys.argv[1]
h=open(d+'/head.html').read();l=open(d+'/lib.js').read();s=open(d+'/scenes.js').read()
import os
if os.path.exists(d+'/geo.js'): s=open(d+'/geo.js').read()+'\n'+s
open(d+'/index.html','w').write(h+'<svg style="position:absolute;inset:0;z-index:40;pointer-events:none" width="1080" height="1080"><defs><clipPath id="spC"><rect width="1080" height="850"/></clipPath></defs><g id="fxSp" clip-path="url(#spC)"></g><g id="fxTop"></g></svg><div id="flash"></div><div id="safe"></div>\n</div>\n<script>\n'+l+'\n'+s+'\nbuildAll();if(location.hash==="#safe")$("safe").style.display="block";window.render(0);\n</script>\n</body></html>')

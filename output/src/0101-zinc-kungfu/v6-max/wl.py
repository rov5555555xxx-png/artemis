import re
L=[]
for s in re.findall(r"s:([0-9.]+),e:[0-9.]+,tr:'slide'",open('main.js').read()):
    s=float(s);L+=[i for i in range(1910) if .1<(i/60-s)/.45<.92]
open('wf.txt','w').write(' '.join(map(str,L)));open('ws.txt','w').write(' '.join(str(i*16+j) for i in L for j in range(16) if j%4));print(len(L))

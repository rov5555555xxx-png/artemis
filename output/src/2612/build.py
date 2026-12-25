L=open('ref2511.html').read()
a=L.index('// ---------- hands'); b=L.index('// ---------- captions'); c=L.index('// ---------- product & icons'); d=L.index('// ---------- scenes'); e=L.index('// ---------- render')
head=L[:a]; capfn=L[L.index('const capEl',b):c]; icons=L[c:d]; tail=L[e:]
open('index.html','w').write(head+'// captions\nconst CAPS=[\n'+open('caps.js').read()+'];\n'+capfn+icons+open('scenes.js').read()+tail)

import sys,os,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
a,b=sys.argv[1:3]
def f(n):
    x,y=open(f'{a}/{n}','rb').read(),open(f'{b}/{n}','rb').read()
    if x==y:return None
    X,Y=[np.asarray(Image.open(f'{d}/{n}').convert('L').resize((540,540),Image.BOX),np.int16) for d in(a,b)]
    d=abs(X-Y);return n,int(d.max()),int((d>12).sum())
with ThreadPoolExecutor(4) as e:r=[z for z in e.map(f,sorted(os.listdir(b))) if z]
print(len(os.listdir(b)),'compared,',len(r),'not byte-identical')
for z in sorted(r,key=lambda z:-z[2])[:25]:print(*z)

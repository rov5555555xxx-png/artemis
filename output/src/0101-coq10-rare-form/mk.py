import cv2,numpy as np,glob
sh=lambda f,r:cv2.Laplacian(cv2.cvtColor(cv2.imread(f)[r[0]:r[1],r[2]:r[3]],cv2.COLOR_BGR2GRAY),cv2.CV_64F).var()
P=sorted(glob.glob('fr/p*.png'));p=max(P[3:],key=lambda f:sh(f,(200,740,0,720)));B=sorted(glob.glob('fr/b*.png'));b=max(B[6:],key=lambda f:sh(f,(200,900,0,720)));print(p,b)
im=cv2.imread(p)[150:800];im=cv2.resize(im,None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4)
lab=cv2.cvtColor(cv2.GaussianBlur(im,(0,0),3),cv2.COLOR_BGR2LAB).astype(np.float32);bb=lab[...,2]-np.median(lab[...,2])
a=np.clip((bb-5)/7,0,1);m=(a>.3).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(m);big=1+np.argmax(st[1:,4])
E=lambda k:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k))
core=cv2.morphologyEx((l==big).astype(np.uint8),cv2.MORPH_CLOSE,E(23))
inv=1-core;n2,l2,s2,_=cv2.connectedComponentsWithStats(inv)
for i in range(1,n2):
    if s2[i,4]<9000:core[l2==i]=1
core=cv2.morphologyEx(core,cv2.MORPH_OPEN,E(25))
core=(cv2.GaussianBlur(core.astype(np.float32),(0,0),5)+(np.random.default_rng(3).normal(0,1,core.shape).astype(np.float32)*0)>.5).astype(np.uint8)
near=cv2.dilate(core,E(91));keep=np.isin(l,[i for i in range(1,n) if 60<st[i,4]<4000])&(near>0)
al=np.maximum(np.clip(a*1.2,0,1)*keep,core*np.clip(.35+a*1.4,0,1));al=np.maximum(al,cv2.erode(core,E(15)))
al=cv2.GaussianBlur(al.astype(np.float32),(0,0),1.3);al[1170:]=0
f=cv2.detailEnhance(cv2.bilateralFilter(im,7,18,5),sigma_s=6,sigma_r=.12).astype(np.float32)
f=f*1.13+8 # lift the dim room light a little
ys,xs=np.where(al>.05);y0,y1,x0,x1=ys.min(),ys.max(),xs.min(),xs.max()
def save(n,f):cv2.imwrite(n,np.dstack([np.clip(f,0,255),al*255]).astype(np.uint8)[y0:y1,x0:x1])
save('pw.png',f)
# darker orange-yellow version = illustration of the ordinary form
h=cv2.cvtColor(np.clip(f,0,255).astype(np.uint8),cv2.COLOR_BGR2HSV).astype(np.float32);h[...,0]=17;h[...,1]=np.clip(h[...,1]*1.1+125,0,235);h[...,2]*=.93
save('pw2.png',cv2.cvtColor(np.clip(h,0,255).astype(np.uint8),cv2.COLOR_HSV2BGR).astype(np.float32))
print(y1-y0,x1-x0)
g=cv2.imread(b)[225:945];g=cv2.resize(cv2.bilateralFilter(g,5,14,4),None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4);g=cv2.addWeighted(g,1.45,cv2.GaussianBlur(g,(0,0),2.2),-.45,4);cv2.imwrite('blister.jpg',g,[1,93])
t=[]
for n in('pw.png','pw2.png'):
    q=cv2.imread(n,-1);A=q[...,3:]/255;t.append(cv2.resize((q[...,:3]*A+np.array([48,42,40])*(1-A)).astype(np.uint8),(900,700)))
t.append(cv2.resize(g,(700,700)));cv2.imwrite('as.jpg',np.hstack(t))

# physically inspired render of the AstaDaily softgel: oval, deep maroon, glossy, light glowing through the thin edges
import numpy as np, cv2
S=2; W,H=1100*S,700*S; A,B=490*S,292*S          # aspect 1.68, measured from the blister photos
y,x=np.mgrid[0:H,0:W].astype(np.float32); X=(x-W/2)/A; Y=(y-H/2)/B
p=2.12; r=(np.abs(X)**p+np.abs(Y)**p)**(1/p); ins=np.clip(1-r**p,0,1); Z=ins**(1/p)
nx=np.sign(X)*np.abs(X)**(p-1)*(B/A); ny=np.sign(Y)*np.abs(Y)**(p-1); nz=np.maximum(Z,1e-4)**(p-1)
n=np.sqrt(nx**2+ny**2+nz**2)+1e-6; nx,ny,nz=nx/n,ny/n,nz/n
ss=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
# body: absorbs light through its thickness, so centre is near-black maroon and edges are wine red
thick=Z; T=np.exp(-thick[...,None]*np.array([2.35,5.2,4.6])); deep=np.array([.46,.022,.034])
back=.50+.50*ss(-.6,1.,Y*.9+X*.25)              # key light is top-left, so it exits bottom-right
body=deep*T*back[...,None]*1.15+np.array([.020,.002,.0035])
dif=np.clip(-.35*nx-.62*ny+.70*nz,0,1); body+=dif[...,None]**1.6*np.array([.050,.004,.006])
glow=np.exp(-(((X-.22)/.52)**2+((Y-.62)/.24)**2)); body+=glow[...,None]*np.array([.17,.010,.012])
# reflections of a softbox, a strip light and the dark table
rx,ry,rz=2*nz*nx,2*nz*ny,2*nz*nz-1
def box(cx,cy,w,h,s): return ss(-.12,.22,rz)*(ss(-w-s,-w+s,rx-cx)*(1-ss(w-s,w+s,rx-cx)))*(ss(-h-s,-h+s,ry-cy)*(1-ss(h-s,h+s,ry-cy)))
key=box(-.24,-.62,.30,.13,.06)*(.80+.20*ss(-.5,.1,rx)); fr=.045+.955*(1-nz)**5
ref=key*2.6+box(.24,-.60,.05,.11,.035)*1.5+box(.06,.80,.42,.035,.05)*.045
sky=ss(-.1,-1.,ry)*ss(-.1,.35,rz)*.022+.002
col=body+(ref+sky)[...,None]*np.array([1.,.965,.95])+(fr*(.05+.16*ss(.3,-.9,ny)))[...,None]*np.array([1.,.62,.60])
col*= (1-.35*ss(.90,1.,r))[...,None]
col=np.clip(col,0,None); col=1-np.exp(-1.25*col); col=np.clip(col,0,1)**(1/1.9)
al=np.clip((1-r)*B/(1.4*S)+.5,0,1)
o=np.dstack([col[...,::-1]*255,al*255]); o=cv2.resize(o.astype(np.float32),(1100,700),interpolation=cv2.INTER_AREA)
g=np.random.default_rng(1).normal(0,.7,o.shape[:2]); o[...,:3]+=g[...,None]
cv2.imwrite('cap.png',np.clip(o,0,255).astype('uint8'))
bg=np.full((700,1100,3),(38,26,60),np.float32); a=o[...,3:]/255; k=bg*(1-a)+o[...,:3]*a
bg2=np.full((700,1100,3),(205,205,208),np.float32); k2=bg2*(1-a)+o[...,:3]*a
cv2.imwrite('k.jpg',np.hstack([k,k2]).clip(0,255).astype('uint8'))

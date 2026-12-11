import numpy as np, cv2
from PIL import Image
from scipy.ndimage import gaussian_filter1d
im=np.array(Image.open('pair.png')).astype(float)
rgb=im[:,:,:3]; a=im[:,:,3]/255; H,W=a.shape
m=np.zeros((H,W),np.uint8); cv2.circle(m,(214,409),3,255,-1)
rgb=cv2.inpaint(rgb.clip(0,255).astype(np.uint8),m,3,cv2.INPAINT_TELEA).astype(float)
seam=np.poly1d([2.97131683e-02,2.32783975e+02])
def edges(y):
  r=np.where(a[y]>0.5)[0]; return r.min(),r.max()
ys=np.arange(70,365)
Lx=np.array([edges(y)[0] for y in ys]); Rx=np.array([edges(y)[1] for y in ys])
pL=np.polyfit(ys,Lx,2); pR=np.polyfit(ys,Rx,2)
print('L res',np.abs(np.polyval(pL,ys)-Lx).max(),'R res',np.abs(np.polyval(pR,ys)-Rx).max())
def fitcurve(x0,x1,top):
  xs=np.arange(x0,x1); v=[]
  for x in xs:
    c=np.where(a[:,x]>0.5)[0]; v.append(c.min() if top else c.max())
  xs=np.array(xs);v=np.array(v,float); xc=(x0+x1)/2; hw=(x1-x0)/2;u=(xs-xc)/hw; s=np.abs(u)<0.85
  A=np.vstack([np.ones(s.sum()),u[s]**2,u[s]**4]).T; c=np.linalg.lstsq(A,v[s],rcond=None)[0]
  print('top' if top else 'bot',x0,x1,'res',np.abs(A@c-v[s]).max()); return xc,hw,c
S=8
def bottle(xa,xb,topr,botr,leftf,rightf):
  # xa,xb: approx column span for top/bottom fits
  tx,thw,tc=fitcurve(*topr,True); bx,bhw,bc=fitcurve(*botr,False)
  yy,xx=np.mgrid[0:H*S,0:W*S]/S
  ut=(xx-tx)/thw; ub=(xx-bx)/bhw
  top=tc[0]+tc[1]*ut**2+tc[2]*ut**4; bot=bc[0]+bc[1]*ub**2+bc[2]*ub**4
  inside=(yy>=top)&(yy<=bot)&(xx>=leftf(yy))&(xx<=rightf(yy))
  al=cv2.resize(inside.astype(float),(W,H),interpolation=cv2.INTER_AREA)
  # round corners: contour smooth
  cs,_=cv2.findContours((al>0.5).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
  c=max(cs,key=cv2.contourArea)[:,0,:].astype(float)
  xs=gaussian_filter1d(c[:,0],2.5,mode='wrap'); ys_=gaussian_filter1d(c[:,1],2.5,mode='wrap')
  mm=np.zeros((H*S,W*S),np.uint8); cv2.fillPoly(mm,[np.stack([(xs+0.5)*S,(ys_+0.5)*S],1).astype(np.int32)],255,cv2.LINE_AA)
  return cv2.resize(mm.astype(float),(W,H),interpolation=cv2.INTER_AREA)/255
sil=bottle(0,0,(16,234),(60,237),lambda y:np.polyval(pL,y)-0.5,lambda y:seam(y))
wh=bottle(0,0,(237,460),(254,438),lambda y:seam(y)+1,lambda y:np.polyval(pR,y)+0.5)
for n,al in [('silver',sil),('white',wh),('pair3',np.maximum(sil,wh))]:
  o=Image.fromarray(np.dstack([rgb,al*255]).clip(0,255).astype(np.uint8)); o=o.crop(o.getbbox()); o.save(n+'.png'); print(n,o.size)
# --- combine with smoothed real mask
g=cv2.GaussianBlur(a,(0,0),1.6); sm=np.clip((g-0.5)*3+0.5,0,1)
cs,_=cv2.findContours((sm>0.5).astype(np.uint8),cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE)
mm=np.zeros((H*S,W*S),np.uint8)
for c in cs:
  if cv2.contourArea(c)<500: continue
  c=c[:,0,:].astype(float); xs=gaussian_filter1d(c[:,0],5,mode='wrap'); ys_=gaussian_filter1d(c[:,1],5,mode='wrap')
  cv2.fillPoly(mm,[np.stack([(xs+0.5)*S,(ys_+0.5)*S],1).astype(np.int32)],255,cv2.LINE_AA)
real=cv2.resize(mm.astype(float),(W,H),interpolation=cv2.INTER_AREA)/255
def shrink(al,px=1.0):
  d=cv2.distanceTransform((al>0.5).astype(np.uint8),cv2.DIST_L2,5)
  return np.clip(d-px,0,1)*np.clip(al*2,0,1)
def final(al):
  x=np.minimum(al,real)
  cs,_=cv2.findContours((x>0.5).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
  c=max(cs,key=cv2.contourArea)[:,0,:].astype(float)
  xs=gaussian_filter1d(c[:,0],2.5,mode='wrap'); ys_=gaussian_filter1d(c[:,1],2.5,mode='wrap')
  mm=np.zeros((H*S,W*S),np.uint8); cv2.fillPoly(mm,[np.stack([(xs+0.5-0.9*0)*S,(ys_+0.5)*S],1).astype(np.int32)],255,cv2.LINE_AA)
  r=cv2.resize(mm.astype(float),(W,H),interpolation=cv2.INTER_AREA)/255
  # erode 1px softly
  r2=cv2.erode(r,np.ones((3,3)),iterations=1)
  return 0.5*r+0.5*r2
sil2=final(sil); wh2=final(wh)
for n,al in [('silver',sil2),('white',wh2),('pair3',np.maximum(sil2,wh2))]:
  o=Image.fromarray(np.dstack([rgb,al*255]).clip(0,255).astype(np.uint8)); o=o.crop(o.getbbox()); o.save(n+'.png'); print(n,o.size)

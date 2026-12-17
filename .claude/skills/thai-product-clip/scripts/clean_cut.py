# Clean product cutout: smooth straight vector edges, no halo, smooth surface, 2x upscale.
# usage: python3 -I clean_cut.py <src image> <out.png> [scale=2] [eps=2.0] [corner_radius_px=8]
import sys, numpy as np, cv2
from PIL import Image
from rembg import remove, new_session
src,out=sys.argv[1],sys.argv[2];S=int(sys.argv[3]) if len(sys.argv)>3 else 2;EPS=float(sys.argv[4]) if len(sys.argv)>4 else 2.0
im=Image.open(src).convert('RGB');rgb=np.array(im)
a=np.array(remove(im,session=new_session('isnet-general-use'),post_process_mask=True))[...,3]
b=(a>128).astype(np.uint8)
n,lab,st,_=cv2.connectedComponentsWithStats(b);k=1+np.argmax(st[1:,cv2.CC_STAT_AREA]);b=(lab==k).astype(np.uint8)
cs,_=cv2.findContours(b,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(cs,key=cv2.contourArea)
poly=cv2.approxPolyDP(c,EPS,True).reshape(-1,2).astype(np.float64)
# light smoothing of polygon vertices (keeps straight edges straight, rounds pixel noise)
P=poly.copy();
for _ in range(1):P=(np.roll(P,1,0)+2*P+np.roll(P,-1,0))/4*0.5+poly*0.5
H,W=b.shape;SS=4*S
m=np.zeros((H*SS,W*SS),np.uint8);cv2.fillPoly(m,[np.round(P*SS+SS/2-0.5).astype(np.int32)],255,lineType=cv2.LINE_AA)
RC=float(sys.argv[5]) if len(sys.argv)>5 else 8.0  # corner radius in source px: rounds every convex corner the same
if RC>0:
  k=int(RC*SS)*2+1;m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)))
m=cv2.resize(m,(W*S,H*S),interpolation=cv2.INTER_AREA).astype(np.float32)/255
# pull the edge in ~1.5 source px to drop background halo
er=cv2.erode((m>0.5).astype(np.uint8),np.ones((3,3),np.uint8),iterations=max(1,int(1.5*S/1.5)))
m=np.minimum(m,cv2.GaussianBlur(er.astype(np.float32),(0,0),0.8*S/2+0.3))
big=cv2.resize(rgb,(W*S,H*S),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
# edge colour decontamination: replace the outer band with colours pushed out from the interior
inner=cv2.erode((m>0.99).astype(np.uint8),np.ones((3,3),np.uint8),iterations=3*S).astype(np.float32)
acc=big*inner[...,None];wt=inner.copy()
for r in (3,7,15,31):
  ab=cv2.GaussianBlur(acc,(0,0),r);wb=cv2.GaussianBlur(wt,(0,0),r)
  fill=ab/np.maximum(wb[...,None],1e-6);need=(wt<0.5)
  acc=np.where(need[...,None],fill*np.minimum(wb,1)[...,None],acc);wt=np.where(need,np.minimum(wb,1),wt)
fillc=acc/np.maximum(wt[...,None],1e-6)
band=np.clip((1-inner),0,1)[...,None]
big=big*(1-band)+fillc*band
# smooth surface blotches but keep text/print edges (edge-preserving)
u8=np.clip(big,0,255).astype(np.uint8)
sm=cv2.bilateralFilter(u8,9,22,5)
sm=cv2.edgePreservingFilter(sm,flags=1,sigma_s=20,sigma_r=0.12)
# re-sharpen fine print a little
bl=cv2.GaussianBlur(sm,(0,0),1.2);sh=cv2.addWeighted(sm,1.45,bl,-0.45,0)
outa=np.dstack([sh,np.clip(m*255,0,255).astype(np.uint8)])
ys,xs=np.where(m>0.01);outa=outa[ys.min():ys.max()+1,xs.min():xs.max()+1]
Image.fromarray(outa).save(out);print(out,outa.shape[1],outa.shape[0])

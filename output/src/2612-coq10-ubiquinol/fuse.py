import cv2,numpy as np,glob
S=5
def top(f): return cv2.imread(f)[60:640]
r0=top('fr/b14.png')
cv2.imwrite('r0.png',r0)
R=None
cands=sorted(glob.glob('fr/*.png'))
# reference = box region of 24.6s frame
import subprocess
subprocess.run('ffmpeg -v error -y -ss 24.6 -i in.mp4 -frames:v 1 ref.png',shell=True)
im=cv2.imread('ref.png');x0,y0,w,h=162,186,160,200
ref=im[y0:y0+h,x0:x0+w];rg=cv2.cvtColor(ref,cv2.COLOR_BGR2GRAY)
RB=cv2.resize(ref,None,fx=S,fy=S,interpolation=cv2.INTER_LANCZOS4);rgb=cv2.cvtColor(RB,cv2.COLOR_BGR2GRAY).astype(np.float32)
acc=RB.astype(float);n=1;win=cv2.createHanningWindow((w*S,h*S),cv2.CV_32F)
for f in cands:
    t=top(f);m=cv2.matchTemplate(cv2.cvtColor(t,cv2.COLOR_BGR2GRAY),rg[12:-16,12:-14],cv2.TM_CCOEFF_NORMED);_,mx,_,(x,y)=cv2.minMaxLoc(m)
    x-=12;y-=12
    if mx<.9 or x<0 or y<0 or x+w>720 or y+h>580: print(f[-7:-4],round(mx,2),end=' ');continue
    k=cv2.resize(t[y:y+h,x:x+w],None,fx=S,fy=S,interpolation=cv2.INTER_LANCZOS4)
    d,_=cv2.phaseCorrelate(rgb,cv2.cvtColor(k,cv2.COLOR_BGR2GRAY).astype(np.float32),win)
    if abs(d[0])>6 or abs(d[1])>6: continue
    acc+=cv2.warpAffine(k,np.float32([[1,0,-d[0]],[0,1,-d[1]]]),(w*S,h*S),borderMode=cv2.BORDER_REPLICATE);n+=1
o=acc/n;b=cv2.GaussianBlur(o,(0,0),4);o=np.clip(o+1.3*(o-b),0,255).astype(np.uint8);print('\nused',n);cv2.imwrite('fuse.png',o)

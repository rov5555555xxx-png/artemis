# real capsule from the product photo (i6): enlarge, clean, new crisp edge, crisp gloss on the real highlight
import cv2, numpy as np
a=cv2.imread('i6.jpg')[580:678,68:214];K=10
b=cv2.resize(a,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC)
b=cv2.bilateralFilter(cv2.GaussianBlur(b,(0,0),5),15,28,15)
g=cv2.cvtColor(b,cv2.COLOR_BGR2GRAY);m=(g<118).astype(np.uint8);m[:, -190:]=0
n,l,st,_=cv2.connectedComponentsWithStats(m);k=1+np.argmax(st[1:,4]);m=(l==k).astype(np.uint8)
c=max(cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=cv2.contourArea)
m=np.zeros_like(m);cv2.drawContours(m,[c],-1,1,-1)
pts=np.argwhere(m)[:,::-1].astype(np.float32);mu=pts.mean(0);w,v=np.linalg.eigh(np.cov((pts-mu).T));ax=v[:,1];ax=ax if ax[0]>0 else -ax;ang=np.degrees(np.arctan2(ax[1],ax[0]))
W,H=1160,620;M=cv2.getRotationMatrix2D((float(mu[0]),float(mu[1])),float(ang),1.0);M[0,2]+=W/2-mu[0];M[1,2]+=H/2-mu[1]
r=cv2.warpAffine(b,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);mm=cv2.warpAffine(m*255,M,(W,H))
xs=np.where(mm.max(0)>127)[0];ys=np.where(mm.max(1)>127)[0];x0,x1,y0,y1=xs[0],xs[-1],ys[0],ys[-1];print('angle',ang,'size',x1-x0,y1-y0)
# symmetric-free smooth contour: low-pass Fourier of the real outline
c=max(cv2.findContours((mm>127).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=cv2.contourArea)[:,0].astype(float)
z=c[:,0]+1j*c[:,1];F=np.fft.fft(z);n=len(F);f=np.fft.fftfreq(n,1/n);F[np.abs(f)>7]=0;z=np.fft.ifft(F);P=np.c_[z.real,z.imag]
ce=P.mean(0);P=ce+(P-ce)*.978;S=4;big=np.zeros((H*S,W*S),np.uint8);cv2.fillPoly(big,[np.round(P*S).astype(np.int32)],255,cv2.LINE_AA);al=cv2.resize(big,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)/255
# edge colour from inside, so no pale fringe
inn=(cv2.erode((al>.5).astype(np.uint8),np.ones((3,3),np.uint8),iterations=16));r2=cv2.inpaint(cv2.resize(r,(W//2,H//2)),cv2.resize(((al>.02)&(inn==0)).astype(np.uint8),(W//2,H//2),interpolation=cv2.INTER_NEAREST),6,cv2.INPAINT_TELEA);r2=cv2.GaussianBlur(cv2.resize(r2,(W,H),interpolation=cv2.INTER_CUBIC),(0,0),5)
im=r.astype(np.float32)*inn[...,None]+r2.astype(np.float32)*(1-inn[...,None]) if False else None
soft=cv2.GaussianBlur(inn.astype(np.float32),(0,0),7)[...,None];im=r.astype(np.float32)*soft+r2.astype(np.float32)*(1-soft)
# regular softgel outline: straight parallel sides, two identical round ends (the photo's own outline is lopsided by perspective)
al0=al.copy();cx,cy=(x0+x1)/2,(y0+y1)/2;HL,HH,RX=525,208,262
t=np.linspace(-np.pi/2,np.pi/2,300);ex=RX*np.sign(np.cos(t))*np.abs(np.cos(t))**.92;ey=HH*np.sign(np.sin(t))*np.abs(np.sin(t))**.92
P=np.r_[np.c_[cx+HL-RX+ex,cy+ey],np.c_[cx-HL+RX-ex,cy-ey]]
big=np.zeros((H*S,W*S),np.uint8);cv2.fillPoly(big,[np.round(P*S).astype(np.int32)],255,cv2.LINE_AA);al=cv2.resize(big,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)/255
# colours of the real capsule, smoothed along its length; the real gloss is masked out, then redrawn crisp in the same place
px=np.where(al.max(0)>.5)[0];py=np.where(al.max(1)>.5)[0];X0,X1,Y0,Y1=px[0],px[-1],py[0],py[-1];LW,LH=X1-X0,Y1-Y0
X=lambda u:X0+u*LW
Yf=lambda v:Y0+v*LH
hm=np.zeros((H,W),np.uint8);cv2.rectangle(hm,(int(X(.29)),int(Yf(.17))),(int(X(.95)),int(Yf(.40))),255,-1)
wt=((hm==0)&(al0>.9)).astype(np.float32)[...,None]
G=lambda q:cv2.GaussianBlur(q,(0,0),sigmaX=170,sigmaY=22)
base=G(im*wt)/np.maximum(G(np.repeat(wt,3,2)),1e-3)
yy=((np.arange(H)-Y0)/LH)[:,None];xx=((np.arange(W)-X0)/LW)[None,:]
d=cv2.distanceTransform((al>.5).astype(np.uint8),cv2.DIST_L2,5)
im=base*1.0+np.array([10,20,11])
im+=(np.exp(-((yy-.13)/.12)**2)*np.ones((1,W)))[...,None]*np.array([13,17,13])     # top sheen
im+=(np.exp(-((yy-.86)/.07)**2)*np.exp(-((xx-.5)/.33)**2))[...,None]*np.array([15,20,15]) # bounce light from the table
im*=(.62+.38*np.clip(d/34,0,1))[...,None]                                          # darker towards the outline
def streak(x0,x1,v,h,blur,k,tail):
    global im
    c=lambda a:v+0*a          # follows the shoulder at the right end
    a=(xx-x0)/(x1-x0);w=h*(.22+.78*np.clip(a,0,1)**1.3)*np.sqrt(np.clip(1-np.clip((a-.9)/.1,0,1)**2,0,1))*(a>0)
    e=np.clip((w-np.abs(yy-c(np.clip(a,0,1))))*LH/2+.5,0,1)*(w>0)*np.clip(a/tail,0,1)**.8*(.55+.45*np.clip(a,0,1))
    t=cv2.GaussianBlur(e.astype(np.float32),(0,0),blur)[...,None]*k;im=im*(1-t)+np.array([236,244,238])*t
streak(.15,.87,.25,.055,13,.42,.35);streak(.18,.86,.25,.034,3.2,.92,.4)
rng=np.random.default_rng(1);im+=cv2.GaussianBlur(rng.standard_normal((H,W)).astype(np.float32),(0,0),1.2)[...,None]*2.2
out=np.dstack([np.clip(im,0,255),al*255]).astype(np.uint8)
px=np.where(al.max(0)>0)[0];py=np.where(al.max(1)>0)[0];out=out[py[0]:py[-1]+1,px[0]:px[-1]+1];cv2.imwrite('capsule.png',out);print(out.shape)
bg=np.full((760,1160,3),252,np.float32);h,w=out.shape[:2];q=out.astype(np.float32);A=q[...,3:]/255;y,x=40,(1160-w)//2;bg[y:y+h,x:x+w]=bg[y:y+h,x:x+w]*(1-A)+q[...,:3]*A
s=cv2.resize(q,(w//4,h//4),interpolation=cv2.INTER_AREA);A=s[...,3:]/255;bg[600:600+h//4,400:400+w//4]=bg[600:600+h//4,400:400+w//4]*(1-A)+s[...,:3]*A
cv2.imwrite('capv.jpg',bg)

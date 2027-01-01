# full powder photos, background kept (user asked for no cut-outs)
import cv2,numpy as np,os
def fin(im,g,l,n):
    im=cv2.resize(im,(1300,1300),interpolation=cv2.INTER_LANCZOS4);f=im.astype(np.float32);f=f*1.3-cv2.GaussianBlur(f,(0,0),2.5)*.3
    cv2.imwrite(n,np.clip(f*g+l,0,255).astype(np.uint8),[1,94])
# powder centred: the head that enters at the bottom is covered with plain cloth from the top of the same frame
im=cv2.imread('fr/p31.png');hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
ob=np.zeros(im.shape[:2],np.uint8);ob[770:900,290:620]=((hsv[770:900,290:620,1]>95)|(hsv[770:900,290:620,2]<70)).astype(np.uint8)
ob=cv2.morphologyEx(ob,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(ob);ob=(l==1+np.argmax(st[1:,4])).astype(np.uint8)
ys,xs=np.where(ob);print('head',xs.min(),xs.max(),ys.min(),ys.max())
m=cv2.dilate(ob,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17))).astype(np.float32);m[900:]=0
dy=685;src=np.roll(im,dy,0).astype(np.float32) # cloth from y-685
lo=lambda f:cv2.GaussianBlur(f,(0,0),14)
side=im.astype(np.float32).copy();y0=ys.min()-10
base=np.median(np.vstack([im[790:880,270:310].reshape(-1,3),im[795:850,520:560].reshape(-1,3)]) if xs.max()<560 else im[790:880,250:300].reshape(-1,3),0)
pat=(src-lo(src))*1.15+base;a=cv2.GaussianBlur(m,(0,0),3)[...,None]
im=(im*(1-a)+pat*a).clip(0,255).astype(np.uint8)
im=cv2.bilateralFilter(im,5,10,4);fin(im[162:846,30:714],1.18,4,'pa.jpg')
# ordinary form (ubiquinone): "Coenzyme Q10 powder" by Awkwafaba, CC BY-SA 4.0, Wikimedia Commons; cropped so the label is out
fin(cv2.imread('q10_src.jpg')[548:1322,345:1119],1.04,0,'pb.jpg')

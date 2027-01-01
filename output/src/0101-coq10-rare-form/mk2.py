# full powder photos, background kept (user asked for no cut-outs)
import cv2,numpy as np,os
def fin(im,g,l,n):
    im=cv2.resize(im,(1300,1300),interpolation=cv2.INTER_LANCZOS4);f=im.astype(np.float32);f=f*1.3-cv2.GaussianBlur(f,(0,0),2.5)*.3
    cv2.imwrite(n,np.clip(f*g+l,0,255).astype(np.uint8),[1,94])
im=cv2.bilateralFilter(cv2.imread('fr/p31.png'),5,10,4);fin(im[62:782],1.18,4,'pa.jpg')
# ordinary form (ubiquinone): "Coenzyme Q10 powder" by Awkwafaba, CC BY-SA 4.0, Wikimedia Commons; cropped so the label is out
fin(cv2.imread('q10_src.jpg')[548:1322,345:1119],1.04,0,'pb.jpg')

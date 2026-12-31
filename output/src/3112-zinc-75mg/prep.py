import cv2,numpy as np,sys
r=cv2.imread('web/F_tin_roof_1.jpg'); c=r[700:2250,1450:3150]; c=cv2.resize(c,(1600,int(1600*c.shape[0]/c.shape[1])),interpolation=cv2.INTER_AREA).astype(float)
c=255*np.power(np.clip(c/255*1.12,0,1),.82); cv2.imwrite('roof.jpg',c.clip(0,255).astype('uint8'),[1,92])
s=cv2.imread('web/F_tin_roof_12.jpg'); q=np.float32([[1300,100],[4300,150],[4300,690],[1800,690]]); W,H=1300,900
M=cv2.getPerspectiveTransform(q,np.float32([[0,0],[W,0],[W,H],[0,H]])); o=cv2.warpPerspective(s,M,(W,H),flags=cv2.INTER_CUBIC); cv2.imwrite('sheet.jpg',o,[1,93])
a=cv2.imread(sys.argv[1]); print(a.shape)
def up(x0,y0,x1,y1,k,n):
    p=a[int(y0*1.17):int(y1*1.17),int(x0*1.17):int(x1*1.17)]; p=cv2.resize(p,None,fx=k,fy=k,interpolation=cv2.INTER_LANCZOS4)
    b=cv2.GaussianBlur(p,(0,0),k*.55); p=cv2.addWeighted(p,2.3,b,-1.3,0); cv2.imwrite(n,p,[1,93]); print(n,p.shape)
up(0,481,923,1403,1.6,'full.jpg'); up(455,520,905,1000,2.4,'label.jpg'); up(470,820,890,950,4,'strip.jpg')
up(480,874,880,944,4.4,'strip2.jpg')
g=cv2.cvtColor(o,cv2.COLOR_BGR2LAB); l=g[:,:,0]; l=cv2.createCLAHE(3.0,(6,4)).apply(l).astype(float); bl=cv2.GaussianBlur(l,(0,0),28); l=np.clip(148+(l-bl)*1.5+(bl-bl.mean())*.35,25,238); g[:,:,0]=l; g[:,:,1]=(g[:,:,1].astype(float)*.55+128*.45); g[:,:,2]=(g[:,:,2].astype(float)*.55+125*.45); cv2.imwrite('sheet.jpg',cv2.cvtColor(g,cv2.COLOR_LAB2BGR),[1,93])

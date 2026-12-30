exec(open('drink.py').read().split("o1=cut")[0])
import cv2
from PIL import ImageDraw
A={k:L(v) for k,v in one.items()}; med=np.median(np.stack(list(A.values())),0); yy,xx=np.mgrid[0:1000,0:1000]
def fin(a,m,name):
    lab,n=nd.label(nd.binary_dilation(m,iterations=2)); sz=nd.sum(m,lab,range(1,n+1)); m=np.isin(lab,[i+1 for i,s in enumerate(sz) if s>60])&m
    al=np.minimum(a[:,:,3],nd.gaussian_filter(m.astype(float),.9)*255)
    im=Image.fromarray(np.dstack([a[:,:,:3],al]).astype('uint8')); im=im.crop(im.getchannel('A').point(lambda v:255*(v>40)).getbbox()); im.save(f'd_{name}.png'); print(name,im.size); return im
jar=(xx<541)&(yy>230)&(yy<930)
def lum(a): return a[:,:,:3].mean(2)
out={}
a=A['thai']; r,g,b=a[:,:,0],a[:,:,1],a[:,:,2]
m=(a[:,:,3]>20)&(~jar|((np.abs(a-med)[:,:,:3].max(2)>22)&(r>120)&(r-b>70)&(yy>500))); m=nd.binary_fill_holes(nd.binary_opening(m,iterations=2)); m[850:,:240]=0; out['thai']=fin(a,m,'thai')
a=A['plain']; m=(a[:,:,3]>20)&(~jar|((np.abs(a-med)[:,:,:3].max(2)>22)&(a[:,:,:3].min(2)>105)&(yy>560))); m=nd.binary_opening(m,iterations=2)
m[:, :400]=0; out['plain']=fin(a,m,'plain')
a=A['dark']; m=(a[:,:,3]>20)&(xx>541)|((a[:,:,3]>20)&(xx>495)&(np.abs(a-med)[:,:,:3].max(2)>22)&((yy<600)|(yy>870))); out['dark']=fin(a,m,'dark')
a=A['matcha']; bowl=((xx-600)/165.)**2+((yy-735)/150.)**2<1
m=(a[:,:,3]>20)&((xx>541)|((np.abs(a-med)[:,:,:3].max(2)>20)&(yy>625)&(yy<880)&(xx>470))); out['matcha']=fin(a,m,'matcha')
a=L('248f67fc5531282a8e784af9111d05ff'); m=(a[:,:,3]>20)&(xx>420); out['milk']=fin(a,m,'milk')
W=Image.new('RGB',(2300,600),'#577')
for i,(k,im) in enumerate(out.items()): t=im.copy(); t.thumbnail((450,590)); W.paste(t,(i*460,0),t)
W.save('dr.png')

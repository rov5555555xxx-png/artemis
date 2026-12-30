from PIL import Image, ImageFilter; import numpy as np
from scipy import ndimage as nd
L=lambda n:np.asarray(Image.open(f'web/im/{n}.webp').convert('RGBA')).astype(float)
one=dict(thai='04a129008a3b22f35ac171ee17526690',haz='3cced8bba043fc031f79392e33c1f63b',dark='428ebb0dfeadf5faee1928b6a4ab5e1a',plain='8f150378fc1cae44bfb20dd07a7ea261',matcha='f0f766e2314be3dd4aa0411a975f9f41',choc='fe6aa5e3e279343179b2b621476d0e40')
fiv=dict(thai='ad9fdf531b53fa499a90d25a3ff3d7e3',milk='382cdc36fe2f019b95b7be21585bb2e7',dark='78b242e14f3f0234b79df1f87e3089cf',plain='4b4073bc670d4009590fc5c6c1add4b4',haz='dc1ec514a000ec986c1a1694efc8d1d2',choc='fc20ae2865ed189bf25bce114a770293',ses='6c0759f758b4f014b29dd3e0e17ce8b7')
def cut(S,want,jarx):
    A={k:L(v) for k,v in S.items()}; med=np.median(np.stack(list(A.values())),0); out={}
    for k in want:
        a=A[k]; d=np.abs(a[:,:,:3]-med[:,:,:3]).max(2); yy,xx=np.mgrid[0:1000,0:1000]
        injar=(xx<jarx)&(med[:,:,3]>128)
        m=(a[:,:,3]>20)&(~injar|(d>22)); m[850:,:240]=0
        m=nd.binary_closing(m,iterations=4)&(a[:,:,3]>20); m=nd.binary_opening(m,iterations=1)
        lab,n=nd.label(nd.binary_dilation(m,iterations=3)); sz=nd.sum(m,lab,range(1,n+1)); keep=np.isin(lab,[i+1 for i,s in enumerate(sz) if s>max(sz)*.004])&m
        keep=nd.binary_fill_holes(keep)&(a[:,:,3]>20)
        al=np.minimum(a[:,:,3],nd.gaussian_filter(keep.astype(float),.8)*255)
        im=Image.fromarray(np.dstack([a[:,:,:3],al]).astype('uint8')); im=im.crop(im.getchannel('A').point(lambda v:255*(v>30)).getbbox()); out[k]=im; print(k,im.size)
    return out
o1=cut(one,['thai','matcha','plain','dark'],540); o5=cut(fiv,['milk','thai','plain','dark'],600)
W=Image.new('RGB',(2100,1200),'#577')
for r,o in enumerate((o1,o5)):
    for i,(k,im) in enumerate(o.items()):
        im.save(f'dr{r}_{k}.png'); t=im.copy(); t.thumbnail((500,580)); W.paste(t,(i*520,r*600),t)
W.save('dr.png')

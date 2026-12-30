from PIL import Image, ImageFilter, ImageDraw; import numpy as np, cv2
from scipy import ndimage as nd
S=.885; P=[(1451,-5),(1451,328),(1436,334),(1420,344),(1401,362),(1400,395),(1406,430),(1420,466),(1438,496),(1458,518),(1480,532),(1520,543),(1600,545),(1600,700),(2000,700),(2000,-5)]
im=Image.open('d_matcha.png'); M=Image.new('L',im.size,0); ImageDraw.Draw(M).polygon([((x-1380)/S,y/S) for x,y in P],fill=255); M=M.filter(ImageFilter.GaussianBlur(1))
im.putalpha(Image.fromarray(np.minimum(np.asarray(M),np.asarray(im.getchannel('A'))))); im=im.crop(im.getchannel('A').point(lambda v:255*(v>40)).getbbox()); im.save('d_matcha.png')
im=Image.open('d_milk.png'); a=np.asarray(im).astype(float).copy(); r,g,b=a[...,0],a[...,1],a[...,2]; H,W=r.shape; yy,xx=np.mgrid[0:H,0:W]
tan=(r>150)&(b>75)&(r-b>35)&(r-b<115)&(r-g>14)&(yy>270)
m=(a[...,3]>20)&((xx>117)|(tan&(xx>40))|((yy>640)&(xx>55)&(r<150))); m=nd.binary_opening(m,iterations=2)|((xx>117)&(a[...,3]>20))
lab,n=nd.label(m); sz=nd.sum(m,lab,range(1,n+1)); m=(lab==1+int(np.argmax(sz)))|((xx>119)&m)
a[...,3]=np.minimum(a[...,3],nd.gaussian_filter(m.astype(float),.9)*255); im=Image.fromarray(a.astype('uint8')); im=im.crop(im.getchannel('A').point(lambda v:255*(v>40)).getbbox()); im.save('d_milk.png')
# card = brand panel without jar and small drink (inpainted + softened) + big drink; header kept as is
f=2160/1080
for n,wd,dy in [('thai',.80,0),('matcha',1.0,0),('plain',1.02,-40),('dark',.98,0),('milk',1.0,0)]:
    c=cv2.imread(f'fl_{n}.jpg'); h,w=c.shape[:2]; k=w/680
    s=cv2.resize(c,(340,int(h/2))); mk=np.zeros(s.shape[:2],'uint8'); mk[262:,18:338]=255
    # colour field from the panel's own background
    bg=cv2.inpaint(s,mk,9,cv2.INPAINT_TELEA); bg=cv2.GaussianBlur(bg,(0,0),16);bg=(bg*.2+np.array([72,166,122])*.8).astype('uint8') if n=='matcha' else bg; bg=cv2.resize(bg,(w,h))
    y=np.arange(h)[:,None,None]; t=np.clip((y-505)/22,0,1); base=c*(1-t)+bg*t
    base=Image.fromarray(cv2.cvtColor(base.clip(0,255).astype('uint8'),cv2.COLOR_BGR2RGB)).convert('RGBA')
    d=Image.open(f'd_{n}.png'); W=int(w*wd); Hh=int(d.height*W/d.width); mx=h-545
    if Hh>mx: W=int(W*mx/Hh); Hh=mx
    d=d.resize((W,Hh),Image.LANCZOS); x0=(w-W)//2; y0=h-14-Hh+dy
    sh=Image.new('RGBA',base.size,(0,0,0,0)); sh.paste((0,0,0,130),(x0,y0+16),d.getchannel('A')); base.alpha_composite(sh.filter(ImageFilter.GaussianBlur(16))); base.alpha_composite(d,(x0,y0))
    base.convert('RGB').save(f'fd_{n}.jpg',quality=93)

import numpy as np, cv2, sys
from PIL import Image, ImageDraw
from rembg import remove,new_session
s=new_session('isnet-general-use')
def cut(src,box,out,up=2,pad=30):
    im=Image.open(src).convert('RGB').crop(box); im=im.resize((im.width*up,im.height*up),Image.LANCZOS)
    a=np.array(remove(im,session=s,post_process_mask=False))[...,3]
    b=(a>110).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(b);k=1+np.argmax(st[1:,4]);b=(l==k).astype(np.uint8)
    c,_=cv2.findContours(b,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);m=np.zeros_like(b);cv2.drawContours(m,c,-1,1,-1)
    m=cv2.GaussianBlur(m.astype(np.float32),(0,0),3);m=np.clip((m-.6)*4+.5,0,1)
    r=np.dstack([np.array(im),(m*255).astype(np.uint8)]);o=Image.fromarray(r,'RGBA');o=o.crop(o.getbbox());o.save(out);print(out,o.size)
cut('i1.jpg',(70,640,940,1930),'bottle.png',1)
cut('i6.jpg',(545,235,1010,545),'spoon.png',2)
cut('i4.jpg',(745,255,925,615),'oil.png',2)
im=Image.open('i3.jpg').convert('RGB').crop((273,293,809,825)).resize((1072,1064),Image.LANCZOS)
m=Image.new('L',(1072*2,1064*2),0);ImageDraw.Draw(m).ellipse((10,10,2134,2118),fill=255);im.putalpha(m.resize(im.size,Image.LANCZOS));im.save('sphere.png')
S=Image.new('RGB',(1800,760),'#ff66cc');x=10
for f in('bottle','spoon','oil','sphere'):
    p=Image.open(f+'.png');p.thumbnail((430,740));S.paste(p,(x,10),p);x+=450
S.save('cuts.jpg')

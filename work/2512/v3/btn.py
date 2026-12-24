# swap the headline on the real button with the real "ซื้อเลย" glyphs from the newer screenshot
from PIL import Image
import numpy as np,sys
new=np.array(Image.open('/root/.claude/uploads/08ef35b5-bf27-5f83-b8ae-fe27ab0c1626/17cf7dd3-image.jpg').convert('RGB')).astype(float)
page=np.array(Image.open('../page.jpg').convert('RGB')).astype(float)
def bbox(a):
    m=(a[...,0]>235)&(a[...,1]<80)&(a[...,2]>60)&(a[...,2]<120)
    cols=np.where(m.sum(0)>20)[0];rows=np.where(m.sum(1)>150)[0];return cols.min(),cols.max(),rows.min(),rows.max()
nb=bbox(new);sub=page[1780:1977,470:1080];pb=bbox(sub);pb=(pb[0]+470,pb[1]+470,pb[2]+1780,pb[3]+1780)
print('new',nb,'page',pb)
def glyphs(a,b,y0f,y1f):
    x0,x1,y0,y1=b;h=y1-y0
    return int(y0+h*y0f),int(y0+h*y1f),int(x0+90),int(x1-90)
# headline = upper part of the button, price line starts below 58%
ny0,ny1,nx0,nx1=glyphs(new,nb,.03,.57);py0,py1,px0,px1=glyphs(page,pb,.03,.57)
def alpha(a):
    bg=np.median(a.reshape(-1,3),0);return np.clip((a[...,1]-bg[1]-8)/(245-bg[1]),0,1),bg
al,_=alpha(new[ny0:ny1,nx0:nx1]);_,bg=alpha(page[py0:py1,px0:px1])
ys,xs=np.where(al>.3);g=al[max(0,ys.min()-2):ys.max()+3,xs.min()-2:xs.max()+3]
old,_=alpha(page[py0:py1,px0:px1]);oy,ox=np.where(old>.3)
cy,cx=py0+(oy.min()+oy.max())/2,px0+(ox.min()+ox.max())/2
page[py0:py1,px0:px1]=bg
h,w=g.shape;y=int(round(cy-h/2));x=int(round((pb[0]+pb[1])/2-w/2))
page[y:y+h,x:x+w]=bg*(1-g[...,None])+255*g[...,None]
Image.fromarray(page.clip(0,255).astype(np.uint8)).save('page.jpg',quality=96)
Image.open('page.jpg').crop((478,1808,1058,1934)).resize((1740,378),Image.LANCZOS).save(sys.argv[1])

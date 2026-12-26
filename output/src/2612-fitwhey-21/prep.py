import glob
import numpy as np,cv2
from PIL import Image,ImageFilter
from scipy import ndimage as nd
P={ # name:(pattern,fixbadge side)
'max':('all/BAAM-100-MY-WHEY__9905c976*',''),'real':('all/100-Whey-Protein__10be75e6*','R'),'her':('all/My-Whey-Her__4d181b46*',''),
'hydro':('all/BAAM-HYDRO-WHEY__f6e89eac*',''),'clear':('all/NAKED-CLEAR__971120cd*',''),'isopro':('all/100-ISO-PRO__41aeda92*','R'),
'babe':('all/ISO-Babe__f93c446b*',''),'casein':('all/BAAM-Casein__b8b9906b*','R'),'danny':('all/KOD-POR-KOD-MAE__05f3e798*',''),
'soyher':('all/Soy-Hers__cdc67f4d*',''),'isosoy':('all/SOY-HIGH-PROTEIN__20c2f786*',''),'pea':('all2/ISO-PEA__ede34c38*',''),
'masssoy':('all/MASS-SOY-XXXXL__4c4c2803*','L'),'ultra':('all/Ultra-Mass__989bc833*',''),'mega':('all/Mega-Mass__51346bc0*','R'),
'clean':('all2/Clean-Mass-Gainer__a5cfa240*','R'),'hulk':('all2/Hulk-Mass-Gainer-1500__7bbd71b1*','R'),
'isobeer':('all/Crafted-ISO---Whey-Beer__7fa8b917*',''),'beer':('all/BEER__393fa33c*','')}
def fix(a,side):
    if side=='L': a=a[:,::-1].copy()
    A=a[...,3]; H,W=A.shape
    t=next(y for y in range(960,500,-1) if A[y,W-9]<20)+1
    l=next((x for x in range(W-10,500,-1) if A[985,x]<20),770)+1
    if l<640: l=W-260
    t-=2;l-=2
    s=A[:t]>128; edge=lambda y:np.where(s[y])[0].max() if s[y].any() else 0
    ys=np.arange(t-90,t-3); xs=np.array([edge(y) for y in ys]); k,c=np.polyfit(ys,xs,1)
    bott=np.where(A[:,l-6]>128)[0]; bot=bott.max() if len(bott) else 0
    print('  badge',t,l,'edge',round(k*t+c),'bottom',bot)
    src=a[t-4].copy(); a[t:,l:]=0
    for y in range(t,H):
        e=int(min(W-1,k*y+c)); 
        if y>bot or e<=l: continue
        r=max(0,14-(bot-y)); e-=int(14-np.sqrt(max(0,196-r*r)))
        a[y,l:e]=src[l:e]; a[y,l:e,3]=255
    return a[:,::-1].copy() if side=='L' else a
def finish(n,a):
    A=a[...,3]>40; lab,c=nd.label(A); 
    sz=nd.sum(A,lab,range(1,c+1)); keep=np.isin(lab,[i+1 for i,z in enumerate(sz) if z>60]); a[~keep]=0
    ys,xs=np.where(a[...,3]>40); a=a[ys.min():ys.max()+1,xs.min():xs.max()+1]
    m=Image.fromarray(a); s=760/m.height; m=m.resize((round(m.width*s),760),Image.LANCZOS)
    c=Image.new('RGBA',(m.width+32,792),(0,0,0,0)); c.paste(m,(16,16))
    al=np.array(c)[...,3]; o=cv2.GaussianBlur(cv2.dilate(al,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(13,13))),(3,3),0)
    b=np.full((*al.shape,4),255,np.uint8); b[...,3]=o; b=Image.fromarray(b); b.alpha_composite(c); b.save(f'clip/p/{n}.png'); return b.size
S={}
for n,(g,sd) in P.items():
    f=sorted(glob.glob(g))[0]; a=np.array(Image.open(f).convert('RGBA')); print(n,f)
    if sd:a=fix(a,sd)
    S[n]=finish(n,a)
from rembg import remove,new_session
ss=new_session('isnet-general-use')
for n,g,b in(('zero','gal/ISO---BAAM__01.img',(20,490,880,1810)),('plant','all2/ISO---PLANT__6ab67476*',(60,490,920,1770))):
    m=Image.open(glob.glob(g)[0]).convert('RGB').crop(b); r=np.array(remove(m,session=ss,post_process_mask=True)); 
    A=r[...,3]>128; lab,c=nd.label(A); z=nd.sum(A,lab,range(1,c+1)); k=nd.binary_fill_holes(lab==1+int(np.argmax(z)))
    k=cv2.GaussianBlur(nd.binary_erosion(k,iterations=2).astype(np.uint8)*255,(3,3),0); S[n]=finish(n,np.dstack([np.array(m),k]))
import json;json.dump(S,open('clip/sizes.json','w'));print(len(S))
W=Image.new('RGB',(1750,1000),(40,42,48))
for i,n in enumerate(S):
    m=Image.open(f'clip/p/{n}.png');m.thumbnail((245,320));W.paste(m,(i%7*250,i//7*333),m)
W.save('cuts.png')

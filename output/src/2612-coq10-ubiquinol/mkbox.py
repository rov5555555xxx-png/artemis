import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
import subprocess
def ff(*pats):
    for p in pats:
        r=subprocess.run(['fc-match','-f','%{file}',p],capture_output=True,text=True).stdout
        if r: return r
im=cv2.imread('fuse.png');im=cv2.resize(im,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC)
im=cv2.bilateralFilter(im,9,18,7)
P=Image.fromarray(im[:,:,::-1]).convert('RGB');d=ImageDraw.Draw(P)
IN='/usr/share/fonts/opentype/inter/Inter-Light.otf';IS='/usr/share/fonts/opentype/inter/Inter-SemiBold.otf'
def fit(txt,font,w):
    s=10
    while ImageFont.truetype(font,s+1).getlength(txt)<w:s+=1
    return ImageFont.truetype(font,s)
def T(txt,font,x0,x1,yc,fill):d.text(((x0+x1)/2,yc),txt,font=fit(txt,font,x1-x0),fill=fill,anchor='mm')
d.rectangle((560,206,1300,424),fill=(190,14,46))
T('UBIQUINOL',IN,684,1178,262,'#fff');T('COENZYME Q10',IN,614,1250,366,'#fff')
beige=P.getpixel((400,300))
# crisp Dr.Aum wordmark
se=ff('Liberation Serif:bold','serif:bold')
bg=P.crop((338,1600,788,1602)).resize((450,130))
P.paste(bg,(338,1652));T('Dr.Aum',se,344,776,1728,(38,34,40))
d=ImageDraw.Draw(P)
S=3;m=Image.new('L',(P.width,P.height),0);ImageDraw.Draw(m).rounded_rectangle((84,108,1518,1918),8,fill=255)
P.putalpha(m);P=P.crop((82,106,1520,1920));P.thumbnail((1100,1400));P.save('box.png');print(P.size)
b=Image.new('RGB',P.size,(24,26,31));b.paste(P,(0,0),P);b.save('box_chk.jpg')

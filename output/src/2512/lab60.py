from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np
im=Image.open('bottle.png').convert('RGBA');box=(300,670,420,740)
t=np.array(im.crop(box).resize((960,560),Image.LANCZOS)).astype(float)
x0,x1,y0,y1=292,448,222,362
top=t[y0-6:y0,x0:x1,:3].mean(0);bot=t[y1:y1+6,x0:x1,:3].mean(0)
for y in range(y0,y1):
    a=(y-y0)/(y1-y0);t[y,x0:x1,:3]=top*(1-a)+bot*a
big=Image.fromarray(t.clip(0,255).astype(np.uint8))
f=ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',150)
L=Image.new('RGBA',(300,200),(0,0,0,0));ImageDraw.Draw(L).text((150,100),'60',font=f,fill=(36,34,34,255),anchor='mm')
g=L.crop(L.getbbox()).resize((136,112),Image.LANCZOS)
L=Image.new('RGBA',(300,200),(0,0,0,0));L.paste(g,(82,44))
L=L.rotate(4.5,resample=Image.BICUBIC).filter(ImageFilter.GaussianBlur(2.2))
big.alpha_composite(L,(370-150,292-100))
im.paste(big.resize((120,70),Image.LANCZOS),box[:2]);im.save('bottle60.png')
im.crop(box).resize((960,560),Image.LANCZOS).convert('RGB').save('lab.png')

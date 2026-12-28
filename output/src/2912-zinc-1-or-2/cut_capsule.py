from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
im=Image.open('ph/c1.png').convert('RGB'); S=2
def bz(p0,p1,p2,p3,n=40): return [tuple((1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d for a,b,c,d in zip(p0,p1,p2,p3)) for t in [i/n for i in range(n+1)]]
body=bz((330,126),(180,124),(84,215),(84,338))+bz((84,338),(84,470),(190,566),(335,570))+[(740,582),(740,118)]
cap=[(708,114)]+bz((1190,109),(1330,112),(1410,215),(1411,338))+bz((1411,338),(1410,475),(1330,582),(1190,584))+[(722,589),(704,560),(702,330)]
m=Image.new('L',(1500*S,720*S),0);d=ImageDraw.Draw(m)
for p in (body,cap): d.polygon([(x*S,y*S) for x,y in p],fill=255)
m=m.resize((1500,720),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.2))
im=ImageEnhance.Contrast(ImageEnhance.Brightness(im).enhance(1.08)).enhance(1.1).filter(ImageFilter.UnsharpMask(3,60,2))
im.putalpha(m); im=im.crop((78,104,1417,594)); im.save('realcap.png'); print(im.size)
b=Image.new('RGB',(1500,560),(24,26,32)); b.paste(im,(80,35),im); b.save('ph/chk.jpg')

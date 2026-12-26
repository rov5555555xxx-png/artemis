from PIL import Image,ImageDraw,ImageFont
S=Image.new('RGB',(1600,1600));G=S.copy()
for i in range(4):
    x,y=i%2*804,i//2*804;m=Image.open(f'../../output/2712-zinc-icap-6h-cover-{i+1}-1x1.png').convert('RGB').resize((796,796));S.paste(m,(x,y))
    g=m.copy();q=796/1080;ImageDraw.Draw(g).rectangle((112*q,268*q,968*q,973*q),outline='#0ff',width=2);G.paste(g,(x,y))
    d=ImageDraw.Draw(S);d.ellipse((x+20,y+20,x+100,y+100),fill='#F6C343');d.text((x+60,y+60),str(i+1),fill='#14161c',anchor='mm',font=ImageFont.load_default(58))
S.save('../../output/2712-zinc-icap-6h-covers.jpg',quality=90);G.save('cg.jpg')

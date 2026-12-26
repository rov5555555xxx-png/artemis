from PIL import Image,ImageDraw,ImageFont
S=Image.new('RGB',(2020,810));S=Image.new('RGB',(1606,4014));G=Image.new('RGB',(2000,800))
for i in range(10):
    m=Image.open(f'../../output/2712-zinc-icap-6h-coverD-{i+1}-1x1.png').convert('RGB')
    x,y=i%2*805,i//2*803;S.paste(m.resize((800,800)),(x,y));d=ImageDraw.Draw(S);d.ellipse((x+20,y+20,x+110,y+110),fill='#F6C343');d.text((x+65,y+65),str(i+1),fill='#14161c',anchor='mm',font=ImageFont.load_default(58))
    g=m.resize((400,400));q=400/1080;ImageDraw.Draw(g).rectangle((112*q,268*q,968*q,973*q),outline='#0ff');G.paste(g,(i%5*400,i//5*400))
S.save('../../output/2712-zinc-icap-6h-coversD.jpg',quality=88);G.save('cg.jpg',quality=92)

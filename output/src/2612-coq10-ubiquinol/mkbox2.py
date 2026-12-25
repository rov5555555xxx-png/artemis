from PIL import Image,ImageDraw,ImageFilter
im=Image.open('/root/.claude/uploads/7e635dfd-23fc-5599-8e69-e7d91d72e8da/62f772d5-image.jpg').convert('RGB').crop((117,89,888,1067))
w,h=im.size;S=2
o=im.resize((w*S,h*S),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6,60,2))
m=Image.new('L',(w*S*3,h*S*3),0);ImageDraw.Draw(m).rounded_rectangle((0,0,w*S*3-1,h*S*3-1),24,fill=255)
o.putalpha(m.resize(o.size,Image.LANCZOS));o.save('box.png');print(o.size)

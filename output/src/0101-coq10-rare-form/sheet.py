import subprocess,sys,os
from PIL import Image,ImageDraw
T=sys.argv[2:];O='st_'+sys.argv[1]
subprocess.run('H= bash st.sh '+O+' '+' '.join(T),shell=True)
import glob
fs=sorted(glob.glob(O+'/p*/*'));print(len(fs),len(T));[print(open(l).read()[:300]) for l in glob.glob(O+'/l*') if 'rror' in open(l).read()]
c=5;w=460;S=Image.new('RGB',(c*w,-(-len(fs)//c)*w))
for i,f in enumerate(fs):
    m=Image.open(f).convert('RGB').resize((w,w),Image.LANCZOS);ImageDraw.Draw(m).text((8,6),T[i],fill='#5f5');S.paste(m,(i%c*w,i//c*w))
S.save(sys.argv[1]+'.jpg',quality=88)

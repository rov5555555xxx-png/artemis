# mk.sh out t... : build, check errors, stills, contact sheets 4x3
export NODE_PATH=$(npm root -g);cat helpers.js rig.js main.js > scenes.js; python3 build.py .; node err.js $PWD/index.html 2>&1| sort | uniq -c | head -4
O=$1; bash st.sh "$@"
python3 - $O <<'P'
import glob,sys;from PIL import Image
o=sys.argv[1];fs=sorted(glob.glob(o+'/p*/*.*'));print(len(fs))
for k in range(0,len(fs),12):
  S=Image.new('RGB',(2000,1500))
  for i,f in enumerate(fs[k:k+12]):S.paste(Image.open(f).convert('RGB').resize((500,500)),(i%4*500,i//4*500))
  S.save(f'{o}/a{k//12}.jpg')
P

# compare the two passes, re-shoot mismatches, encode, mux, verify
cd /home/user/artemis/work/0101n; export NODE_PATH=$(npm root -g)
python3 -I ../0101z/mx/cmp.py A B
python3 - <<'P'
import os
b=[i for i in range(2112) if open(f'A/{i}.jpg','rb').read()!=open(f'B/{i}.jpg','rb').read()]
open('mis.txt','w').write(' '.join(map(str,b)));print('mismatch',len(b))
P
if [ -s mis.txt ]; then mkdir -p C
cat > fix.js <<'J'
// majority vote: re-shoot until three captures agree byte for byte
const {chromium}=require('playwright');const fs=require('fs');(async()=>{const L=fs.readFileSync('mis.txt','utf8').trim().split(' ').map(Number).filter((_,i)=>i%4==process.argv[2]);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080},deviceScaleFactor:2});await p.goto('file://'+process.cwd()+'/index.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);
for(const i of L){const c=new Map();const add=x=>{const k=x.toString('base64');c.set(k,(c.get(k)||0)+1);return c.get(k)};add(fs.readFileSync(`A/${i}.jpg`));add(fs.readFileSync(`B/${i}.jpg`));let n=0,w=null;for(;n<9;n++){await p.evaluate(t=>{render(t-.1);return new Promise(r=>{render(t);requestAnimationFrame(()=>requestAnimationFrame(r))})},i/60);const x=await p.screenshot({type:'jpeg',quality:95});if(add(x)>=3){w=x;break}}
if(!w){console.log('no majority',i,[...c.values()].join());w=Buffer.from([...c].sort((a,b)=>b[1]-a[1])[0][0],'base64')}fs.writeFileSync(`C/${i}.jpg`,w)}await b.close()})()
J
for k in 0 1 2 3; do node fix.js $k & done; wait; fi
python3 - <<'P'
import os
os.makedirs('q',exist_ok=True)
for i in range(2112):
    t=f'q/{i:04d}.jpg'
    if os.path.lexists(t):os.unlink(t)
    os.symlink(f"../{'C' if os.path.exists(f'C/{i}.jpg') else 'A'}/{i}.jpg",t)
P
for c in 0 1 2 3; do ffmpeg -v error -y -framerate 60 -start_number $((c*528)) -i q/%04d.jpg -frames:v 528 -c:v libx264 -pix_fmt yuv420p -crf 18 -preset veryfast -threads 2 p$c.mp4 & done; wait
printf "file p%d.mp4\n" 0 1 2 3 > l.txt; ffmpeg -v error -y -f concat -i l.txt -c copy v.mp4
O=/home/user/artemis/output/0101-coq10-rare-form-v2-1x1
for x in "fm " "fmn -music-sfx-only"; do set -- $x; ffmpeg -v error -y -i v.mp4 -i $1.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart $O$2.mp4; ls -lh $O$2.mp4 | awk '{print $5}'; ffprobe -v error -count_packets -select_streams v -show_entries stream=width,height,avg_frame_rate,nb_read_packets,duration -of csv=p=0 $O$2.mp4; done
cat > ver.py <<'P'
import subprocess,sys,numpy as np
V='scale=270:270:flags=area'
rd=lambda a:np.frombuffer(subprocess.run(['ffmpeg','-v','error']+a+['-vf',V,'-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,270,270).astype(np.int16)
a=rd(['-framerate','60','-i','q/%04d.jpg']);b=rd(['-i',sys.argv[1]]);k=[(i,int((abs(a[i]-b[i])>22).sum())) for i in range(min(len(a),len(b)))]
print(len(a),len(b),'frames that differ',[z for z in k if z[1]>15],'worst',max(z[1] for z in k))
P
python3 ver.py $O.mp4 & ffmpeg -v error -y -i $O.mp4 -vf "fps=2,scale=270:-1,tile=9x8" -frames:v 1 cs.jpg & wait

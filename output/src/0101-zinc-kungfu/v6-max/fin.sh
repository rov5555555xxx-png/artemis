# average 16 samples for the wipe frames, then encode, join, mux, verify
cd /home/user/artemis/work/0101z/mx
cat > avg.py <<'P'
import numpy as np,sys
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
def f(i):
    s=np.zeros((2160,2160,3),np.float32)
    for j in range(16):s+=np.asarray(Image.open(f'f/{i}_{j//4}.jpg' if j%4==0 else f'w/{i}_{j}.jpg').convert('RGB'))
    Image.fromarray((s/16+.5).astype(np.uint8)).save(f'a/{i}.jpg',quality=96,subsampling=0)
if __name__=='__main__':
    L=list(map(int,open('wf.txt').read().split()))
    with ProcessPoolExecutor(4) as e:list(e.map(f,L))
    print(len(L),'averaged')
P
python3 -I avg.py
# frame list: wipe frames use the averaged still for all 4 samples
python3 - <<'P'
import os
W=set(map(int,open('wf.txt').read().split()));os.makedirs('q2',exist_ok=True)
for i in range(1910):
    for j in range(4):
        t=f'q2/{i*4+j:05d}.jpg'
        if os.path.lexists(t):os.unlink(t)
        os.symlink(f'../a/{i}.jpg' if i in W else f'../f/{i}_{j}.jpg',t)
P
enc(){ c=$1; a=$((c*480)); n=480; [ $c = 3 ] && n=470; ffmpeg -v error -y -framerate 240 -start_number $((a*4)) -i q2/%05d.jpg -frames:v $n -vf "scale=in_range=pc:out_range=tv,format=yuv444p,tmix=frames=4,select='eq(mod(n\,4)\,3)',setpts=N/60/TB,format=yuv420p" -r 60 -c:v libx264 -crf 18 -preset veryfast -threads 2 p$c.mp4; }
for c in 0 1 2 3; do enc $c & done; wait
ffmpeg -v error -y -f concat -i l.txt -c copy v.mp4

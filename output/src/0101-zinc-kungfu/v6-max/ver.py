import subprocess,sys,numpy as np
from concurrent.futures import ThreadPoolExecutor
V='scale=270:270:flags=area'
def rd(a):return np.frombuffer(subprocess.run(['ffmpeg','-v','error']+a+['-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,270,270)
def part(c):return rd(['-threads','1','-framerate','240','-start_number',str(c*1920),'-i','q2/%05d.jpg','-frames:v',str(min(1920,7640-c*1920)),'-vf',V])
with ThreadPoolExecutor(5) as e:
    b=e.submit(rd,['-i',sys.argv[1],'-vf',V]);a=np.concatenate(list(e.map(part,range(4))));b=b.result().astype(np.int16)
a=a.reshape(-1,4,270,270).mean(1)
k=[(i,int((abs(a[i]-b[i])>20).sum())) for i in range(min(len(a),len(b)))]
print(len(a),len(b),'frames that differ:',[z for z in k if z[1]>15],'worst',max(z[1] for z in k))

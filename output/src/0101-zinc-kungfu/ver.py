import subprocess,sys,numpy as np
def rd(a): return np.frombuffer(subprocess.run(['ffmpeg','-v','error']+a+['-vf','scale=270:270:flags=area','-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,270,270).astype(np.int16)
d,f=sys.argv[1:3];a=rd(['-framerate','30','-i',f'seq{d}/%04d.jpg']);b=rd(['-i',f])
k=[(int((abs(a[i]-b[i])>25).sum()),i) for i in range(min(len(a),len(b)))]
print(f,len(a),len(b),'frames that differ from the clean stills:',[(i,c) for c,i in k if c>15])

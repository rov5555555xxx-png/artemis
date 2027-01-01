import subprocess,sys,numpy as np
V='scale=270:270:flags=area'
rd=lambda a:np.frombuffer(subprocess.run(['ffmpeg','-v','error']+a+['-vf',V,'-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,270,270).astype(np.int16)
a=rd(['-framerate','60','-i','q/%04d.jpg']);b=rd(['-i',sys.argv[1]]);k=[(i,int((abs(a[i]-b[i])>22).sum())) for i in range(min(len(a),len(b)))]
print(len(a),len(b),'frames that differ',[z for z in k if z[1]>15],'worst',max(z[1] for z in k))

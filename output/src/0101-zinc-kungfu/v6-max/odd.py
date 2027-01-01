import subprocess,sys,numpy as np
a,b=int(sys.argv[1]),int(sys.argv[2]);S=270
r=subprocess.run(['ffmpeg','-v','error','-threads','1','-framerate','60','-start_number',str(a),'-i','q/%05d.jpg','-frames:v',str(b-a),'-vf',f'scale={S}:{S}:flags=area','-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout
x=np.frombuffer(r,np.uint8).reshape(-1,S,S).astype(np.int16)
B=lambda m:m.reshape(27,10,27,10).mean((1,3))
for n in range(1,len(x)-1):
    p,c,q=x[n-1],x[n],x[n+1]
    m=B(np.minimum(abs(c-p),abs(c-q)))-1.5*B(abs(p-q));k=int((m>6).sum())
    if k>=1:print(a+n,k,int(m.max()),flush=True)

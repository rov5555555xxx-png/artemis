# Uses ONLY real sounds cut from the reference reel's foley stem (demucs no_vocals) + the first-version music.
# usage: python3 mix_reffoley.py voice.wav music.wav ref_novocals.wav out_full.wav out_foley_only.wav out_voice_music.wav
import numpy as np, soundfile as sf, sys
from scipy.signal import lfilter
from scipy.ndimage import maximum_filter1d
vp,mp,rp,o1,o2,o3=sys.argv[1:7]
v,SR=sf.read(vp); v=v.mean(1) if v.ndim>1 else v
mu,_=sf.read(mp); mu=mu if mu.ndim>1 else np.stack([mu,mu],1)
R,rsr=sf.read(rp); assert rsr==SR
N=len(v); mu=np.pad(mu,((0,max(0,N-len(mu))),(0,0)))[:N]
def cut(a,b):
    s=R[int(a*SR):int(b*SR)].copy(); f=int(.012*SR); r=np.linspace(0,1,f)[:,None]
    s[:f]*=r; s[-f:]*=r[::-1]; return s
# reference foley pieces (times in the reference reel)
CHALK=[(25.95,27.45),(12.2,12.8),(0.85,1.45),(1.75,2.0)]   # chalk on the board
PLACE=[(6.42,6.95),(18.32,18.62),(27.72,28.35)]            # hand sets an object down
STAMP=(22.72,23.55)
chalk_bed=np.concatenate([cut(a,b) for a,b in CHALK])
def chalk(d,off):
    L=len(chalk_bed); n=int(d*SR); i=int(off*SR)%L
    s=np.concatenate([chalk_bed,chalk_bed])[i:i+n].copy(); f=int(.03*SR); r=np.linspace(0,1,f)[:,None]
    s[:f]*=r; s[-f:]*=r[::-1]; return s
CH=[(1.7,1.0),(3.0,.35),(3.4,1.2),(12.3,.9),(15.0,.35),(15.4,.35),(15.8,.35),(19.6,1.2),(27.0,.7),(28.1,.7),(29.0,.6)]
cues=[(a,chalk(d,i*0.37)) for i,(a,d) in enumerate(CH)]
cues+=[(0.0,cut(*PLACE[1])),(11.9,cut(*PLACE[0])),(4.6,cut(*STAMP)),(30.35,cut(*PLACE[2]))]
fol=np.zeros((N+SR,2))
for t0,s in cues:
    i=int(t0*SR); e=min(len(fol),i+len(s)); fol[i:e]+=s[:e-i]
fol=fol[:N]
G=1.19   # keeps each sound at the same level vs the voice as in the reference (ref voice -18.5 dB, ours -17.0 dB)
fol*=G
a=np.abs(v); envv=lfilter([0.002],[1,-0.998],a); envv=envv/(envv.max()+1e-9)
envv=maximum_filter1d(envv,int(0.25*SR)); envv=np.clip(envv/(np.percentile(envv,95)+1e-9),0,1)
MUS_G=0.48; duck=1-0.5*envv
vm=np.stack([v,v],1)*0.92 + mu*MUS_G*duck[:,None]
def master(x): x=np.tanh(x*1.05)/np.tanh(1.05); return np.clip(x*0.90,-0.99,0.99)
sf.write(o1,master(vm+fol),SR,subtype='PCM_16'); sf.write(o2,master(fol*1.3),SR,subtype='PCM_16'); sf.write(o3,master(vm),SR,subtype='PCM_16')
r=lambda y:20*np.log10(np.sqrt(np.mean(y**2))+1e-9); print('voice',r(v*.92),'music',r(mu[:,0]*MUS_G*duck),'foley',r(fol[:,0]))

# 2911 final: no voice. Reference-reel foley (real chalk/hand/stamp) + first-version cinematic music + ISO PLANT'Z-style cartoon accents.
import numpy as np, soundfile as sf, sys
src=open('sfx.py').read(); exec(src[:src.index('CH=[')])   # cartoon palette functions only (no writing synths used)
R,_=sf.read('../ref/sep/htdemucs/refst/no_vocals.wav'); mu,_=sf.read('music.wav'); mu=mu if mu.ndim>1 else np.stack([mu,mu],1)
v,_=sf.read('audio.wav'); N=len(v); mu=np.pad(mu,((0,max(0,N-len(mu))),(0,0)))[:N]
def cut(a,b,fd=.012):
    s=R[int(a*SR):int(b*SR)].copy(); f=int(fd*SR); r=np.linspace(0,1,f)[:,None]; s[:f]*=r; s[-f:]*=r[::-1]; return s
CHALK=[(25.95,27.45)];  # only the clean chalk scratch; other pieces were thuddy knocks (user: 'เอาะๆ เตาะๆ')
PLACE=[(6.42,6.95),(18.32,18.62),(27.72,28.35)]; STAMP=(22.72,23.55)
from scipy.signal import butter as _b, sosfiltfilt as _f
bed=np.concatenate([cut(a,b) for a,b in CHALK]); bed=_f(_b(4,1500,'high',fs=SR,output='sos'),bed,axis=0); bed2=np.concatenate([bed,bed])
def chalk(d,off):
    i=int(off*SR)%len(bed); s=bed2[i:i+int(d*SR)].copy(); f=int(.03*SR); r=np.linspace(0,1,f)[:,None]; s[:f]*=r; s[-f:]*=r[::-1]; return s
CH=[(1.7,1.0),(3.0,.35),(3.4,1.2),(12.3,.9),(14.95,.3),(16.05,.26),(16.33,.26),(16.61,.26),(19.6,1.2),(27.0,.7),(28.1,.7),(29.0,.6)]
fol=np.zeros((N+2*SR,2))
def put(buf,t0,s):
    i=int(t0*SR); e=min(len(buf),i+len(s)); buf[i:e]+=s[:e-i]
for k,(a,d) in enumerate(CH): put(fol,a,chalk(d,k*.37))
for t0,s in [(0.0,cut(*PLACE[1])),(11.9,cut(*PLACE[0])),(4.6,cut(*STAMP)),(14.68,cut(*PLACE[1])),(30.35,cut(*PLACE[2]))]: put(fol,t0,s)
toon=[(5.9,pop(800),.24,.3),(7.95,pop(600,0.12),.32,-.3),(7.98,crackle(0.5),.16,-.2),*[(8.0+i*.045,pop(650+(i%5)*70,0.045),.09,(i%3-1)*.3) for i in range(14)],(8.3,zip_sweep(True,0.35),.14,.2),(9.6,buzzer(),.08,.3),(9.95,slide_whistle(700,250,0.6),.15,.3),
 (12.0,tri_gliss([84,88,91],0.05),.18,0),(15.35,zip_sweep(True,0.4),.18,0),(15.78,pop(900),.2,0),(17.0,pop(850),.2,0),(17.15,plink(84),.15,0),(17.5,plink(86),.15,0),(17.85,plink(88),.15,0),
 (20.9,tri_gliss([84,88,91,96],0.05),.2,0),(22.0,zip_sweep(True,0.3),.16,0),(23.6,plink(88),.22,.3),
 *[(a,plink(84+i*2),.2,.3) for i,a in enumerate([26.8,27.9,28.8])],(29.55,drum_roll(0.8),.14,0),(30.4,tada(),.26,0),(30.6,zip_sweep(False,0.3),.14,-.4)]
tb=np.zeros((N+2*SR,2))
for t0,s,g,pan in toon:
    s=s/(np.abs(s).max()+1e-9)*g; i=int(t0*SR); e=min(len(tb),i+len(s))
    tb[i:e,0]+=s[:e-i]*np.sqrt((1-pan)/2)*1.414; tb[i:e,1]+=s[:e-i]*np.sqrt((1+pan)/2)*1.414
fol=fol[:N]*1.19*1.3; tb=tb[:N]*0.21*1.3*4.0; m=mu*0.48*1.15*2.0
def master(x): x=np.tanh(x*1.05)/np.tanh(1.05); return np.clip(x*0.90,-0.99,0.99)
sf.write('final_novoice.wav',master(m+fol+tb),SR,subtype='PCM_16')
r=lambda y:20*np.log10(np.sqrt(np.mean(y**2))+1e-9); pk=lambda y:20*np.log10(np.abs(y).max()+1e-9)
print('music rms',r(m),'foley rms/pk',r(fol),pk(fol),'toon rms/pk',r(tb),pk(tb))

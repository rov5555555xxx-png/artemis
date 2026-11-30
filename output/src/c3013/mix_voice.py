# 3013 final (from 2911 recipe): no voice. Reference-reel foley (real chalk/hand/stamp) + first-version cinematic music + ISO PLANT'Z-style cartoon accents.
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
CH=[(5.5,.6),(10.8,.3),(11.6,.8),(12.95,.3),(14.05,.26),(14.33,.26),(14.61,.26),(17.7,1.0),(25.0,1.2),(28.8,.8),(33.6,.8),(35.4,.7),(36.6,.9)]
fol=np.zeros((N+2*SR,2))
def put(buf,t0,s):
    i=int(t0*SR); e=min(len(buf),i+len(s)); buf[i:e]+=s[:e-i]
for k,(a,d) in enumerate(CH): put(fol,a,chalk(d,k*.37))
for t0,s in [(12.7,cut(*PLACE[1])),(4.1,cut(*STAMP)),(22.7,cut(*STAMP))]: put(fol,t0,s)
toon=[(0.0,pop(750),.2,-.3),(0.15,pop(800),.2,.3),(0.6,pop(800),.2,-.3),(1.2,pop(900),.22,.3),(2.3,plink(84),.15,.3),(3.0,plink(88),.15,.3),(5.32,pop(800),.22,0),
 (7.6,pop(600,0.12),.3,-.3),(7.62,crackle(0.5),.16,-.3),*[(7.65+i*.05,pop(650+(i%5)*70,0.045),.08,(i%3-1)*.3) for i in range(12)],(8.3,pop(850),.2,-.3),(10.6,buzzer(),.08,.2),(10.9,slide_whistle(700,250,0.6),.14,.2),
 (11.35,pop(800),.22,0),(13.35,zip_sweep(True,0.4),.17,0),(13.75,pop(900),.2,0),(15.6,pop(850),.2,0),*[(15.55+i*.42,plink(84+i*2),.13,0) for i in range(4)],
 *[(17.8+i*.04,pop(600+(i%4)*60,0.04),.07,-.2) for i in range(14)],(20.09,plink(86),.12,.2),(20.81,plink(88),.12,.2),(21.53,plink(90),.12,.2),(22.25,plink(86),.12,.2),(21.49,plink(88),.12,.2),(22.21,plink(90),.12,.2),(22.93,plink(86),.12,.2),(23.65,plink(88),.12,.2),(21.0,pop(800),.2,0),(23.7,pop(900),.22,0),(22.4,tri_gliss([84,88,91,96],0.05),.18,.3),
 (26.4,pop(900),.22,0),(26.42,tri_gliss([84,88,91],0.05),.15,0),(31.8,plink(88),.18,0),(33.4,plink(84),.15,0),(35.2,plink(86),.15,0),(36.4,plink(88),.15,0),(37.6,drum_roll(1.4),.1,0),(39.1,tada(),.24,-.3),(39.3,zip_sweep(False,0.3),.13,-.4)]
tb=np.zeros((N+2*SR,2))
for t0,s,g,pan in toon:
    s=s/(np.abs(s).max()+1e-9)*g; i=int(t0*SR); e=min(len(tb),i+len(s))
    tb[i:e,0]+=s[:e-i]*np.sqrt((1-pan)/2)*1.414; tb[i:e,1]+=s[:e-i]*np.sqrt((1+pan)/2)*1.414
fol=fol[:N]*1.19*1.3; tb=tb[:N]*0.21*1.3*4.0; m=mu*0.48*1.15*2.0
def master(x): x=np.tanh(x*1.05)/np.tanh(1.05); return np.clip(x*0.90,-0.99,0.99)
from scipy.signal import lfilter as _lf
from scipy.ndimage import maximum_filter1d as _mx
env=_lf([0.002],[1,-0.998],np.abs(v));env=_mx(env/(env.max()+1e-9),int(.25*SR));env=np.clip(env/(np.percentile(env,95)+1e-9),0,1)
vv=np.stack([v,v],1)*0.92
sf.write('final_voice.wav',master(vv+m*0.5*(1-0.5*env[:,None])+fol*0.8+tb*0.8),SR,subtype='PCM_16')
r=lambda y:20*np.log10(np.sqrt(np.mean(y**2))+1e-9); pk=lambda y:20*np.log10(np.abs(y).max()+1e-9)
print('music rms',r(m),'foley rms/pk',r(fol),pk(fol),'toon rms/pk',r(tb),pk(tb))

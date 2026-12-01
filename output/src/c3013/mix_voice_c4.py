# 3013 final (from 2911 recipe): no voice. Reference-reel foley (real chalk/hand/stamp) + first-version cinematic music + ISO PLANT'Z-style cartoon accents.
import numpy as np, soundfile as sf, sys
src=open('sfx.py').read(); exec(src[:src.index('CH=[')])   # cartoon palette functions only (no writing synths used)
R,_=sf.read('../ref/sep/htdemucs/refst/no_vocals.wav'); mu,_=sf.read('music_bright.wav'); mu=mu if mu.ndim>1 else np.stack([mu,mu],1)
v,_=sf.read('audio.wav'); N=len(v); mu=np.pad(mu,((0,max(0,N-len(mu))),(0,0)))[:N]
def cut(a,b,fd=.012):
    s=R[int(a*SR):int(b*SR)].copy(); f=int(fd*SR); r=np.linspace(0,1,f)[:,None]; s[:f]*=r; s[-f:]*=r[::-1]; return s
CHALK=[(25.95,27.45)];  # only the clean chalk scratch; other pieces were thuddy knocks (user: 'เอาะๆ เตาะๆ')
PLACE=[(6.42,6.95),(18.32,18.62),(27.72,28.35)]; STAMP=(22.72,23.55)
from scipy.signal import butter as _b, sosfiltfilt as _f
bed=np.concatenate([cut(a,b) for a,b in CHALK]); bed=_f(_b(4,1500,'high',fs=SR,output='sos'),bed,axis=0); bed2=np.concatenate([bed,bed])
def chalk(d,off):
    i=int(off*SR)%len(bed); s=bed2[i:i+int(d*SR)].copy(); f=int(.03*SR); r=np.linspace(0,1,f)[:,None]; s[:f]*=r; s[-f:]*=r[::-1]; return s
CH=[(14.35,.3),(14.67,.3),(14.99,.3),(25.0,1.6),(33.6,.8),(35.4,.7),(36.6,.9)]
fol=np.zeros((N+2*SR,2))
def put(buf,t0,s):
    i=int(t0*SR); e=min(len(buf),i+len(s)); buf[i:e]+=s[:e-i]
for k,(a,d) in enumerate(CH): put(fol,a,chalk(d,k*.37))
for t0,s in [(4.62,cut(*PLACE[0])),(23.6,cut(*STAMP))]: put(fol,t0,s)
toon=[(0.0,pop(750),.2,-.3),(0.2,pop(800),.2,.3),(0.6,pop(800),.18,-.3),(1.2,pop(900),.2,.3),(2.1,plink(84),.15,0),(2.4,pop(700),.16,0),(2.8,plink(88),.15,0),(3.9,zip_sweep(True,0.5),.15,0),(4.3,pop(850),.18,.3),(4.45,slide_whistle(500,900,0.3),.12,-.3),(4.75,pop(950),.24,0),(4.77,tri_gliss([84,88,91,96],0.05),.17,0),(5.32,pop(800),.2,0),(5.45,pop(900),.18,0),(6.5,pop(750),.18,0),(7.6,pop(600,0.12),.3,0),(7.62,crackle(0.5),.16,0),*[(7.65+i*.1,pop(600+(i%5)*60,0.045),.07,(i%3-1)*.3) for i in range(14)],(10.4,buzzer(),.08,0),(10.6,pop(900),.22,0),(11.35,pop(800),.22,0),(11.6,pop(900),.18,0),(12.7,pop(850),.18,0),(13.25,zip_sweep(True,0.9),.16,0),(14.1,pop(900),.2,0),(14.3,pop(850),.18,0),(15.5,pop(900),.2,0),(15.6,plink(84),.13,0),(16.25,plink(86),.13,0),(16.9,plink(88),.13,0),(17.65,pop(800),.22,0),*[(18.1+i*.03,pop(600+(i%4)*60,0.05),.08,0) for i in range(12)],*[(18.55+i*.04,plink(84+(i%4)*2),.11,0) for i in range(9)],(19.0,zip_sweep(False,0.4),.13,0),(19.2,pop(700),.2,0),(20.45,pop(900),.22,0),*[(21.0+i*.22,plink(84+(i%4)*2),.11,0) for i in range(12)],(23.3,pop(900),.2,0),(23.62,tri_gliss([84,88,91,96],0.05),.18,0),(26.8,pop(900),.22,0),(26.82,tri_gliss([84,88,91],0.05),.15,0),(28.8,pop(850),.2,0),(29.4,pop(1000,0.06),.16,0),*[(30.65+i*.14,pop(700+(i%4)*90,0.05),.12,0) for i in range(12)],(31.8,tri_gliss([84,88,91,96],0.05),.17,0),(32.1,pop(900),.22,0),(33.4,plink(84),.15,0),(35.2,plink(86),.15,0),(36.4,plink(88),.15,0),(37.6,drum_roll(1.4),.1,0),(39.1,tada(),.24,-.3),(39.3,zip_sweep(False,0.3),.13,-.4)]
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
sf.write('final_voice_c4.wav',master(vv+m*0.5*(1-0.5*env[:,None])+fol*0.8+tb*0.8),SR,subtype='PCM_16')
r=lambda y:20*np.log10(np.sqrt(np.mean(y**2))+1e-9); pk=lambda y:20*np.log10(np.abs(y).max()+1e-9)
print('music rms',r(m),'foley rms/pk',r(fol),pk(fol),'toon rms/pk',r(tb),pk(tb))

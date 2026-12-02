# 3011 final (from 2911 recipe): no voice. Reference-reel foley (real chalk/hand/stamp) + first-version cinematic music + ISO PLANT'Z-style cartoon accents.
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
CH=[(35.8,.25),(0.6,.9),(3.3,.5),(3.8,.9),(5.7,.8),(7.0,.5),(7.55,.12),(7.75,.12),(9.5,.7),(13.8,.9),(15.2,.9),(18.2,.25),(18.55,.3),(19.6,.45),(21.3,1.0),(24.8,.6),(25.8,.8),(27.2,.9),(30.5,1.1)]
fol=np.zeros((N+2*SR,2))
def put(buf,t0,s):
    i=int(t0*SR); e=min(len(buf),i+len(s)); buf[i:e]+=s[:e-i]
for k,(a,d) in enumerate(CH): put(fol,a,chalk(d,k*.37))
for t0,s in [(0.0,cut(*PLACE[0])),(2.95,cut(*PLACE[0])),(33.4,cut(*STAMP))]: put(fol,t0,s)
toon=[(0.2,pop(800),.2,0),(1.6,pop(950),.24,0),(1.62,tri_gliss([84,88,91],0.05),.14,0),(2.95,pop(700),.16,-.3),(3.1,tri_gliss([84,88,91],0.05),.14,-.3),(5.02,pop(800),.2,-.4),(5.35,pop(850),.2,.4),(5.4,plink(88),.14,0),
 (8.0,boing(260,0.4),.2,.3),(9.4,pop(900),.16,0),(11.5,pop(950),.24,0),(11.52,tri_gliss([84,88,91],0.05),.15,0),(13.62,pop(800),.2,0),(14.5,plink(86),.14,0),(16.4,pop(800),.2,0),(16.5,pop(700),.16,-.4),(18.2,buzzer(),.06,0),(18.55,zip_sweep(False,0.3),.14,0),(18.9,pop(900),.22,0),(19.1,pop(750),.16,-.4),(19.9,tri_gliss([84,88,91,96],0.05),.17,0),
 (21.25,pop(850),.2,0),(23.3,pop(950),.26,0),(23.32,tri_gliss([84,88,91,96],0.05),.18,0),(24.6,plink(84),.15,0),(25.6,plink(86),.15,0),(27.0,plink(88),.15,0),(30.3,zip_sweep(True,0.3),.14,0),(32.6,drum_roll(0.8),.1,0),(30.8,pop(900),.24,-.4),(31.0,zip_sweep(False,0.3),.13,-.4),(35.5,pop(700),.2,-.4),(35.8,buzzer(),.06,-.4),(35.3,tada(),.22,0)]
tb=np.zeros((N+2*SR,2))
for t0,s,g,pan in toon:
    s=s/(np.abs(s).max()+1e-9)*g; i=int(t0*SR); e=min(len(tb),i+len(s))
    tb[i:e,0]+=s[:e-i]*np.sqrt((1-pan)/2)*1.414; tb[i:e,1]+=s[:e-i]*np.sqrt((1+pan)/2)*1.414
fol=fol[:N]*1.19*1.3; tb=tb[:N]*0.21*1.3*4.0; m=mu*0.48*1.15*2.0*1.6
def master(x): x=np.tanh(x*1.05)/np.tanh(1.05); return np.clip(x*0.90,-0.99,0.99)
from scipy.signal import lfilter as _lf
from scipy.ndimage import maximum_filter1d as _mx
env=_lf([0.002],[1,-0.998],np.abs(v));env=_mx(env/(env.max()+1e-9),int(.25*SR));env=np.clip(env/(np.percentile(env,95)+1e-9),0,1)
vv=np.stack([v,v],1)*0.92
sf.write('final_voice.wav',master(vv+m*0.62*(1-0.4*env[:,None])+fol*0.8+tb*0.8),SR,subtype='PCM_16')
r=lambda y:20*np.log10(np.sqrt(np.mean(y**2))+1e-9); pk=lambda y:20*np.log10(np.abs(y).max()+1e-9)
print('music rms',r(m),'foley rms/pk',r(fol),pk(fol),'toon rms/pk',r(tb),pk(tb))

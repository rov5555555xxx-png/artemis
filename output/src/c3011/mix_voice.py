# 3011 final (from 2911 recipe): no voice. Reference-reel foley (real chalk/hand/stamp) + first-version cinematic music + ISO PLANT'Z-style cartoon accents.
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
CH=[(0.45,.45),(3.3,1.0),(5.85,.25),(6.1,.3),(10.25,.85),(13.9,.2),(14.75,.4),(15.8,.15),(15.96,.15),(16.12,.15),(16.28,.15),(18.6,.4),(20.4,.4),(23.0,.4)]
fol=np.zeros((N+2*SR,2))
def put(buf,t0,s):
    i=int(t0*SR); e=min(len(buf),i+len(s)); buf[i:e]+=s[:e-i]
for k,(a,d) in enumerate(CH): put(fol,a,chalk(d,k*.37))
for t0,s in [(7.9,cut(*PLACE[0])),(27.2,cut(*STAMP))]: put(fol,t0,s)
toon=[(0.0,pop(800),.22,0),(1.0,pop(950),.28,0),(1.02,tri_gliss([84,88,91],0.05),.16,0),
 (0.1,pop(700),.2,-.3),(1.82,pop(800),.2,0),*[(2.0+i*.15,pop(700+(i%4)*80,0.06),.14,(i%3-1)*.4) for i in range(5)],*[(2.25+k*.18,pop(600,0.1),.24,(k-1.5)*.25) for k in range(4)],(5.1,pop(850),.2,-.4),
 (6.3,pop(900),.28,0),(6.32,tri_gliss([84,88,91,96],0.05),.18,0),(7.9,pop(800),.22,.3),(8.9,pop(950),.26,.3),
 *[(10.25+i*.22,plink(84+i*2),.14,0) for i in range(4)],(10.6,pop(900),.22,0),(11.62,pop(800),.2,-.4),(11.9,pop(850),.2,.4),(11.95,plink(88),.14,0),(12.2,pop(950),.24,0),
 (13.42,pop(800),.2,0),(14.5,pop(900),.2,0),(16.8,pop(700),.26,0),(16.82,buzzer(),.08,0),(19.0,plink(88),.2,-.3),(20.0,slide_whistle(400,900,0.5),.15,0),
 (23.0,pop(850),.22,0),(24.0,pop(950),.24,.3),(25.7,pop(950),.26,-.3),(25.9,drum_roll(1.2),.12,0),(28.4,tada(),.24,-.3),(28.6,zip_sweep(False,0.3),.13,-.4)]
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

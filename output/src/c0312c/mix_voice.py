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
CH=[(5.8,.8),(10.4,.25),(11.0,.45)]
fol=np.zeros((N+2*SR,2))
def put(buf,t0,s):
    i=int(t0*SR); e=min(len(buf),i+len(s)); buf[i:e]+=s[:e-i]
for k,(a,d) in enumerate(CH): put(fol,a,chalk(d,k*.37))
for t0,s in [(0.0,cut(*PLACE[0]))]: put(fol,t0,s)
toon=[(0.0,pop(750),.18,0),(0.6,pop(850),.2,0),(1.6,pop(600,0.12),.24,0),(1.9,buzzer(),.07,.3),(2.65,pop(800),.2,.3),(3.4,zip_sweep(False,0.4),.15,.3),(4.2,slide_whistle(400,1000,0.5),.15,.3),(4.6,pop(700),.2,.3),
 (5.45,pop(800),.18,0),(7.4,pop(900),.22,0),(7.6,pop(700),.16,-.4),(8.9,plink(88),.18,0),(8.92,pop(950),.2,0),(9.95,pop(800),.18,0),(10.6,pop(900),.2,0),(11.3,tri_gliss([84,88,91],0.05),.16,0),
 (12.3,pop(800),.18,0),(13.0,pop(900),.22,-.4),(13.2,zip_sweep(False,0.3),.13,-.4),(14.5,pop(950),.2,0),
 (15.1,pop(800),.2,0),(15.55,pop(850),.18,0),(16.0,pop(700),.2,0),(16.58,pop(900),.2,0),(16.9,plink(88),.16,0),(16.92,pop(950),.2,0),
 (18.15,pop(700),.22,.3),(18.17,buzzer(),.06,.3),(19.1,pop(800),.2,.3),(19.35,pop(500,0.12),.24,.3),(19.4,buzzer(),.07,.3),(20.0,pop(900),.2,.3),(20.05,plink(84),.15,.3)]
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

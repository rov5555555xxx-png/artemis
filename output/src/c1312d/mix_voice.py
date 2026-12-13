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
CH=[(0.65,1.75),(20.8,.55),(22.8,.52),(27.15,.95),(29.05,.52),(30.3,.6),(31.7,1.1),(33.25,.5),(35.0,.6)]
fol=np.zeros((N+2*SR,2))
def put(buf,t0,s):
    i=int(t0*SR); e=min(len(buf),i+len(s)); buf[i:e]+=s[:e-i]
for k,(a,d) in enumerate(CH): put(fol,a,chalk(d,k*.37))
for t0,s in [(0.0,cut(*PLACE[0])),(10.5,cut(*PLACE[1])),(25.9,cut(*STAMP))]: put(fol,t0,s)
toon=[(0.0,pop(750),.18,0),(0.95,plink(84),.13,0),(1.4,plink(86),.13,0),(1.85,plink(88),.13,0),(2.3,plink(91),.14,0),(2.5,tri_gliss([84,88,91,96],0.05),.15,0),
 (3.52,pop(850),.18,0),(3.65,wobble_bubble(0.4),.12,-.3),(4.05,wobble_bubble(0.35),.11,-.3),(3.6,drum_roll(1.0),.1,.4),(4.5,tada(),.18,0),(4.6,pop(950),.2,.4),(5.02,pop(800),.18,0),(5.1,zip_sweep(True,0.25),.1,-.5),(5.45,fill_gliss(0.4),.12,0),(5.6,zip_sweep(True,0.25),.1,.5),(5.95,fill_gliss(0.4),.12,0),(6.2,tri_gliss([84,88,91,96],0.05),.17,0),(6.25,pop(950),.22,0),
 (7.37,pop(700),.18,0),(7.7,slide_whistle(1100,500,0.4),.12,0),(8.3,slide_whistle(500,1100,0.35),.1,0),(8.65,tada(),.18,0),
 (10.12,pop(800),.18,0),(10.6,boing(220,0.5),.14,0),(10.5,pop(700),.16,-.6),(11.25,pop(950),.2,.6),
 (12.3,bike_bell(),.12,0),(12.55,plink(91),.14,-.3),(12.7,plink(88),.14,.3),(12.6,pop(950),.18,0),
 (13.22,pop(800),.18,0),(13.4,plink(84),.13,0),(13.68,plink(86),.13,0),(13.96,plink(88),.13,0),(14.24,plink(91),.13,0),(14.85,pop(950),.22,.4),
 (15.6,zip_sweep(True,0.6),.12,0),(17.3,pop(700),.2,0),(19.0,zip_sweep(False,0.4),.12,.5),(19.6,snap(),.2,0),(19.8,slide_whistle(1000,300,0.6),.12,.3),(20.2,pop(950),.22,0),(21.0,tri_gliss([84,88,91,96],0.05),.15,.3),
 (22.05,pop(800),.2,-.4),(23.4,pop(900),.2,.4),(23.9,tri_gliss([84,88,91,96],0.05),.15,.4),
 (24.52,pop(800),.18,0),(26.52,pop(850),.18,0),(26.6,plink(88),.14,.4),(27.25,plink(84),.12,-.4),(27.45,plink(86),.12,-.1),(27.65,plink(88),.12,.1),(27.85,plink(91),.12,.4),(27.95,pop(950),.2,0),
 (28.52,pop(700),.18,0),(29.05,buzzer(),.06,0),(29.1,pop(500,0.12),.2,0),
 (30.0,pop(800),.18,0),(30.3,zip_sweep(False,0.4),.12,-.4),(31.52,pop(750),.16,0),(33.25,plink(88),.14,-.4),(33.7,pop(950),.2,-.2),
 (34.66,pop(800),.18,0),(35.4,pop(950),.22,0),(35.45,tri_gliss([84,88,91,96],0.05),.15,0),(36.2,tada(),.2,0)]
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

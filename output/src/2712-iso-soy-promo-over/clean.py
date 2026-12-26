# voice = uploaded audio minus the old clip's own music/sfx (we have that old mix without voice)
import numpy as np,wave
from scipy.signal import lfilter
from scipy.ndimage import maximum_filter1d as mx
r=lambda n:np.fromfile('old/'+n+'.raw',np.float32).astype(float)
s=48000;u,v,o=r('u'),r('ov'),r('on');n=min(len(v),len(o));v,o=v[:n],o[:n]
inv=lambda y:np.arctanh(np.clip(y/.9*np.tanh(1.05),-.985,.985))/1.05
V,O=inv(v),inv(o)
g=.5*np.ones(n)
for _ in range(6):
    c=V-g*O;env=lfilter([.002],[1,-.998],np.abs(c));env=mx(env/env.max(),int(.25*s));env=np.clip(env/np.percentile(env,95),0,1);g=.62*(1-.4*env)
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
W=2400;fl=lambda x:np.sort([db(x[i:i+W]) for i in range(4800,n-W,W)])[:8].round(1)
print('V',db(V),fl(V));print('clean',db(c),fl(c));print('corr old bed: before',np.corrcoef(V,O)[0,1].round(3),'after',np.corrcoef(c,O)[0,1].round(3))
L=4800;N=len(u);out=np.zeros(N);e=min(N,n+L);out[L:e]=c[:e-L];k=int(.01*s);out[L:L+k]*=np.linspace(0,1,k)
out*=.89/np.abs(out).max()
print('corr with upload',np.corrcoef(out,u)[0,1].round(3))
from scipy.signal import resample_poly
y=resample_poly(out,147,160);w=wave.open('voice_clean.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(44100);w.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes());w.close();print(len(y)/44100)

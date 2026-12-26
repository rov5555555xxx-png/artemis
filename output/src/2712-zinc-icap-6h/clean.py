# voice = uploaded audio minus the old clip's own music/sfx (old no-voice mix, found on an older branch): fixed gain+delay -> least-squares FIR
import numpy as np,wave
from scipy.linalg import solve_toeplitz
from scipy.signal import fftconvolve,resample_poly,butter,sosfiltfilt
r=lambda n:np.fromfile('old/'+n+'.raw',np.float32).astype(float)
u,o=r('u'),r('final-novoice');s=48000;K=48;D=5288-K//2;N=len(u)
O=np.zeros(N);e=min(N,D+len(o));O[D:e]=o[:e-D]
pre=lambda x:np.append(x[0],x[1:]-.95*x[:-1]) # whiten so bass does not dominate the fit
a,b=pre(O),pre(u)
F=lambda x,y:fftconvolve(y,x[::-1])[len(x)-1:len(x)-1+K]
A=F(a,a);h=solve_toeplitz(A+np.r_[A[0]*1e-3,np.zeros(K-1)],F(a,b))
bed=fftconvolve(O,h)[:N];c=u-bed
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);W=2400
fl=lambda x:np.sort([db(x[i:i+W]) for i in range(9600,int(32.0*s),W)])[:10].round(1)
print('fir sum',h.sum().round(3),'peak tap',abs(h).argmax(),abs(h).max().round(3));print('upload',db(u).round(1),fl(u));print('bed',db(bed).round(1));print('clean',db(c).round(1),fl(c))
w0=slice(int(5e3),len(O)-9000);print('corr with bed: before',np.corrcoef(b[w0],a[w0])[0,1].round(3),'after',np.corrcoef(pre(c)[w0],pre(bed)[w0])[0,1].round(3))
c=sosfiltfilt(butter(2,70,'high',fs=s,output='sos'),c);c[:int(.1*s)]*=0
c*=.89/np.abs(c).max();y=resample_poly(c,147,160)
w=wave.open('voice_clean.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(44100);w.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes());w.close();print(len(y)/44100)

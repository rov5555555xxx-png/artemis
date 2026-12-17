# Original heroic anime-style bed: taiko drums, driving strings ostinato, koto-like plucks, rising brass pads, hits at cuts.
# usage: python3 -I music_anime.py out.wav <dur> <hit times comma-separated>
import numpy as np, wave, sys
from scipy.signal import butter, sosfilt
SR=44100; BPM=128; BEAT=60/BPM; BAR=4*BEAT
DUR=float(sys.argv[2]); HITS=[float(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else []
N=int((DUR+3)*SR); L=np.zeros(N); R=np.zeros(N); rng=np.random.default_rng(21)
m2f=lambda m:440*2**((m-69)/12); T=lambda d:np.arange(int(d*SR))/SR
lp=lambda x,f:sosfilt(butter(2,f,btype='low',fs=SR,output='sos'),x)
hp=lambda x,f:sosfilt(butter(2,f,btype='high',fs=SR,output='sos'),x)
def add(s,t0,pan=0,g=1):
    i=int(t0*SR);e=min(N,i+len(s))
    if e<=i or i<0:return
    s=s[:e-i]*g;L[i:e]+=s*np.sqrt((1-pan)/2);R[i:e]+=s*np.sqrt((1+pan)/2)
saw=lambda f,t:2*((f*t)%1)-1
def taiko(big=1):
    t=T(0.9);f=(70 if big else 110)*(1+1.2*np.exp(-t*25));y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*(5 if big else 9))
    return np.tanh(2*(y+0.35*lp(rng.standard_normal(len(t)),1200)*np.exp(-t*30)))
def rim():
    t=T(0.08);return hp(rng.standard_normal(len(t)),2500)*np.exp(-t*60)
def strings(m,d):
    t=T(d);y=sum(saw(m2f(m)*(1+dt),t) for dt in(-.003,0,.004));return lp(y,2600)*np.minimum(1,t/.01)*np.exp(-t*3)
def pad(ms,d):
    t=T(d);y=sum(saw(m2f(m)*(1+dt),t) for m in ms for dt in(-.004,.005));return lp(y,1500)*np.minimum(1,t/.8)*np.minimum(1,(d-t)/.6)
def koto(m):
    t=T(1.2);f=m2f(m);y=sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(3+k*2))/k for k in(1,2,3,4));return y*np.minimum(1,t/.003)
def braam(m):
    t=T(2.2);y=sum(saw(m2f(mm),t) for mm in(m,m+7,m+12));return (lp(y,900)+1.2*np.sin(2*np.pi*m2f(m-12)*t))*np.minimum(1,t/.02)*np.exp(-t*1.4)
def riser(d=1.2):
    t=T(d);n=hp(rng.standard_normal(len(t)),1500);return lp(n,8000)*(t/d)**2.5
prog=[(50,[50,53,57,62]),(46,[46,50,53,58]),(41,[41,45,48,53]),(48,[48,52,55,60])]  # Dm Bb F C
pent=[62,65,67,69,72,74,77]
nb=int(DUR/BAR)+2
for b in range(nb):
    t0=b*BAR;root,ch=prog[b%4];inten=1 if b>=2 else .6
    add(pad(ch,BAR+.6),t0,0,.05)
    for k in range(8): add(strings(root-12+(12 if k%4==3 else 0),BEAT/2+.05),t0+k*BEAT/2,(-.3 if k%2 else .3),.09*inten)
    for k,big in [(0,1),(1.5,0),(2,1),(3,0),(3.5,0)]: add(taiko(big),t0+k*BEAT,0,.38*inten if big else .2*inten)
    for k in range(8): add(rim(),t0+k*BEAT/2+BEAT/4,.4,.05)
    if b>=1:
        r2=np.random.default_rng(b)
        for k in [0,1,1.5,2.5,3]: add(koto(pent[r2.integers(0,7)]),t0+k*BEAT,-.2,.09)
for h in HITS:
    if h>1.3: add(riser(1.2),h-1.2,0,.12)
    add(braam(38),h,0,.2);add(taiko(1),h,0,.5)
mix=np.stack([L,R],1);end=int(DUR*SR);fade=int(1.5*SR);mix[end-fade:end]*=np.linspace(1,0,fade)[:,None];mix=mix[:end]
mix/=np.sqrt((mix**2).mean())+1e-9;mix*=10**(-19/20);mix=np.tanh(mix*1.3)/1.3
o=wave.open(sys.argv[1],'w');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes());o.close();print('ok')

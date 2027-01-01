# Bright clip SFX palette (new sounds, none reused from earlier clips) + mixer.
# usage: python3 -I sfx_bright.py voice.wav music.wav out_full.wav out_novoice.wav
import numpy as np, wave, sys
from scipy.signal import lfilter, butter, sosfilt
SR=44100; rng=np.random.default_rng(77)
def T(d): return np.arange(int(d*SR))/SR
def bp(x,lo,hi): return sosfilt(butter(2,[lo,hi],btype='band',fs=SR,output='sos'),x)
def lpf(x,f): return sosfilt(butter(2,f,btype='low',fs=SR,output='sos'),x)
def m2f(m): return 440*2**((m-69)/12)
def tri(ph): return 2/np.pi*np.arcsin(np.sin(ph))
def pop(f=900,d=0.09):
    t=T(d); fr=f*np.exp(-t*30)+f*0.4; return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*45)
def drip(f=1400):
    t=T(0.16); fr=f*(0.55+0.45*np.exp(-t*40)); return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*28)
def slide_whistle(f0,f1,d=0.5):
    t=T(d); fr=f0*(f1/f0)**(t/d)*(1+0.01*np.sin(2*np.pi*6*t)); y=np.sin(2*np.pi*np.cumsum(fr)/SR)
    return (y+0.05*bp(rng.standard_normal(len(t)),min(f0,f1),max(f0,f1)*1.2))*np.minimum(1,t/0.03)*np.minimum(1,(d-t)/0.05)
def poof():
    t=T(0.35); return lpf(rng.standard_normal(len(t)),1800)*np.sin(np.pi*np.minimum(t/0.35,1))**2*np.exp(-t*4)
def zip_sweep(up=True,d=0.28):
    t=T(d); y=np.zeros_like(t); fc=np.linspace(800,6000,len(t)) if up else np.linspace(6000,800,len(t))
    n=rng.standard_normal(len(t)); return sum(bp(n,f*0.9,f*1.1)*((np.abs(fc-f)<600).astype(float)) for f in range(1000,6000,500))*np.sin(np.pi*t/d)
def thump(f=140):
    t=T(0.3); fr=f*(0.5+np.exp(-t*25)); return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*14)+0.15*lpf(rng.standard_normal(len(t)),900)*np.exp(-t*40)
def tweet():
    y=np.zeros(int(0.5*SR))
    for st,f in ((0,2600),(0.14,3000),(0.26,3400)):
        t=T(0.1); fr=f+np.linspace(-400,500,len(t)); s=np.sin(2*np.pi*np.cumsum(fr)/SR)*np.sin(np.pi*t/0.1); i=int(st*SR); y[i:i+len(s)]+=s
    return y
def bike_bell(f=2350):
    t=T(1.0); y=sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*k) for a,r,k in ((1,1,4),(.6,1.52,6),(.35,2.43,9)))
    y2=np.roll(y,int(0.11*SR)); y2[:int(0.11*SR)]=0; return (y+0.8*y2)*np.minimum(1,t/0.002)
def cuckoo():
    y=np.zeros(int(0.7*SR))
    for st,m in ((0,79),(0.22,75)):
        t=T(0.3); s=tri(2*np.pi*m2f(m)*t)*np.minimum(1,t/0.01)*np.exp(-t*6); i=int(st*SR); y[i:i+len(s)]+=s
    return y
def party_horn(d=0.6):
    t=T(d); fr=420+260*np.minimum(1,t/0.15); ph=2*np.pi*np.cumsum(fr)/SR; y=np.sign(np.sin(ph))*0.5+0.5*np.sin(2*ph)
    return lpf(y,2800)*np.minimum(1,t/0.02)*np.minimum(1,(d-t)/0.08)*(1+0.2*np.sin(2*np.pi*18*t))
def crackle(d=0.9):
    y=np.zeros(int(d*SR))
    for _ in range(40):
        i=int(rng.uniform(0,d*0.9)*SR); n=int(0.006*SR); y[i:i+n]+=rng.standard_normal(n)*rng.uniform(.3,1)
    return bp(y,2000,9000)
def wobble_bubble(d=0.45):
    t=T(d); fr=300+900*t/d+120*np.sin(2*np.pi*14*t); return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.sin(np.pi*t/d)
def plink(m):
    t=T(0.5); return (tri(2*np.pi*m2f(m)*t)+0.3*np.sin(2*np.pi*m2f(m)*3*t)*np.exp(-t*20))*np.minimum(1,t/0.003)*np.exp(-t*7)
def boing(f=220,d=0.4):
    t=T(d); fr=f*(1+0.5*np.sin(2*np.pi*11*t)*np.exp(-t*7)); return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*8)*np.minimum(1,t/0.004)
def tri_gliss(ms,gap=0.04):
    y=np.zeros(int((len(ms)*gap+0.5)*SR))
    for i,m in enumerate(ms):
        s=plink(m)[:int(0.4*SR)]; j=int(i*gap*SR); y[j:j+len(s)]+=s
    return y
def fill_gliss(d=0.6):
    t=T(d); fr=400*(3**(t/d)); return tri(2*np.pi*np.cumsum(fr)/SR)*np.minimum(1,t/0.03)*np.minimum(1,(d-t)/0.05)*0.7
def drum_roll(d=0.5):
    y=np.zeros(int((d+0.06)*SR)); k=0
    while k*0.035<d-0.03:
        i=int(k*0.035*SR); n=int(0.05*SR); tt=np.arange(n)/SR; y[i:i+n]+=bp(rng.standard_normal(n),180,5000)*np.exp(-tt*60)*(0.4+0.6*k*0.035/d); k+=1
    return y
def tada():
    t=T(1.1); y=np.zeros_like(t)
    for m in (67,71,74,79):
        ph=2*np.pi*m2f(m)*t; y+=(2*((ph/(2*np.pi))%1)-1)
    st=int(0.12*SR); y[:st]*=0.6; return lpf(y,2400)*np.minimum(1,t/0.02)*np.exp(-t*1.8)
def sad_trombone():
    y=np.zeros(int(1.6*SR))
    for i,(m,d) in enumerate(((62,0.28),(61,0.28),(60,0.28),(59,0.6))):
        t=T(d); f=m2f(m-12)*(1+(0.02*np.sin(2*np.pi*6*t) if i==3 else 0)); ph=2*np.pi*np.cumsum(f*np.ones_like(t))/SR
        s=lpf(np.sign(np.sin(ph))*0.6+np.sin(2*ph)*0.4,1400)*np.minimum(1,t/0.03)*np.minimum(1,(d-t)/0.05); j=int(sum(x[1] for x in ((62,0.28),(61,0.28),(60,0.28),(59,0.6))[:i])*SR); y[j:j+len(s)]+=s
    return y
def buzzer():
    y=np.zeros(int(0.5*SR))
    for st in (0,0.2):
        t=T(0.15); s=lpf(np.sign(np.sin(2*np.pi*170*t)),1500)*np.minimum(1,t/0.01); i=int(st*SR); y[i:i+len(s)]+=s
    return y
def squeak(f=1200):
    t=T(0.22); fr=f*(1+0.6*np.sin(np.pi*t/0.22)); return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.sin(np.pi*t/0.22)
def clap1():
    t=T(0.15); return bp(rng.standard_normal(len(t)),900,3500)*(np.exp(-t*35)+0.5*np.exp(-np.maximum(t-0.01,0)*40)*(t>0.01))
def snap():
    t=T(0.05); return bp(rng.standard_normal(len(t)),2500,8000)*np.exp(-t*150)


def whoosh(d=0.6,lo=200,hi=4000,up=True):
    t=T(d); n=rng.standard_normal(len(t)); f=np.linspace(lo,hi,len(t)) if up else np.linspace(hi,lo,len(t))
    y=np.zeros_like(t); 
    for c in (lo*1.5,(lo+hi)/3,hi*0.7): y+=bp(n,max(60,c*0.6),min(18000,c*1.4))*np.exp(-((f-c)/(hi*0.35))**2)
    return y*np.sin(np.pi*t/d)**1.5
def impact():
    t=T(1.4); f=55+90*np.exp(-t*10); y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*3)+0.5*lpf(rng.standard_normal(len(t)),800)*np.exp(-t*9)
    return np.tanh(y*1.5)
def shimmer(d=1.2):
    t=T(d); y=sum(np.sin(2*np.pi*f*t+rng.uniform(0,6))*np.exp(-t*k) for f,k in ((2093,2),(2637,2.5),(3136,3),(4186,3.5)))
    return y*np.minimum(1,t/0.05)*0.4
def glitch(d=0.3):
    t=T(d); y=np.sign(np.sin(2*np.pi*(300+2000*rng.random())*t))*(rng.random(len(t))>0.5)
    return bp(y.astype(float),500,6000)*np.exp(-t*8)
def hud_beep(f=1800):
    t=T(0.12); return np.sin(2*np.pi*f*t)*np.exp(-t*30)+0.5*np.sin(2*np.pi*f*1.5*t)*np.exp(-t*40)
def sub_drop(d=1.0):
    t=T(d); f=120*np.exp(-t*3)+30; return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.5)
def scan(d=0.8):
    t=T(d); f=900+600*np.sin(2*np.pi*1.5*t); return 0.3*np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/d)
def splash(d=0.7,big=1.0):
    t=T(d); n=rng.standard_normal(len(t)); y=bp(n,500,5200)*np.minimum(1,t/0.015)*np.exp(-t*7/big)+0.6*lpf(n,500)*np.exp(-t*12)
    for _ in range(int(14*big)):
        i=int(rng.uniform(.06,d*.75)*SR); s=drip(rng.uniform(900,2400))*rng.uniform(.06,.2); e=min(len(y),i+len(s)); y[i:e]+=s[:e-i]
    return y
def gong(f=150):
    t=T(1.9); return sum(a*np.sin(2*np.pi*f*r*t+3*np.exp(-t*3)*np.sin(2*np.pi*3*t))*np.exp(-t*k) for a,r,k in ((1,1,1.6),(.6,1.48,2),(.5,2.1,2.6),(.35,2.95,3.4),(.25,4.2,5)))*np.minimum(1,t/0.004)
def swish(d=0.22): return whoosh(d,500,5000)
cues=[
 (0.0,slide_whistle(1500,600,.38),.08,.1),(.41,drip(900),.3,.1),(.42,impact(),.2,0),(.42,splash(.6),.24,.1),(.45,shimmer(.9),.16,0),(.46,whoosh(.42,400,5200),.2,-.1),(.47,wobble_bubble(.4),.09,.1),(.47,tri_gliss([76,79,83,88]),.1,0),(1.12,swish(),.16,0),
 *[(x-.03,whoosh(.42,500,4200),.16,.3) for x in(3.84,6.1,9.96,13.0,16.98,19.96,23.4,27.84)],*[(x+.1,splash(.5,1.2),.15,-.2) for x in(3.84,6.1,9.96,13.0,16.98,19.96,23.4,27.84)],
 (1.06,gong(190),.16,0),(1.08,shimmer(.6),.08,0),(1.18,swish(),.18,0),(1.3,splash(.95,1.6),.32,.3),(1.66,splash(.5),.14,.4),
 (2.28,whoosh(.35),.14,0),(2.65,swish(),.12,-.2),(3.03,swish(.28),.18,0),(3.1,poof(),.24,.3),(3.32,slide_whistle(900,300,.4),.07,.2),(3.62,drip(1500),.12,.1),
 (3.86,whoosh(.35),.14,0),(4.0,wobble_bubble(.5)[::-1],.09,.3),(4.52,buzzer(),.1,.3),
 (5.06,gong(150),.2,0),(5.1,shimmer(.9),.12,.1),(5.2,bike_bell(),.04,.3),
 (6.1,whoosh(.35),.14,0),*[(6.7+i*.22,plink(76+[0,3,7,10,12,15][i]),.07,-.4) for i in range(6)],(6.95,splash(.6),.14,.2),(7.2,fill_gliss(.9),.06,.4),
 (8.4,whoosh(.35),.14,0),(8.72,swish(.3),.12,0),(8.97,drip(1200),.14,.1),(9.12,plink(88),.1,.4),
 (9.98,swish(),.14,0),*[(x,swish(),.18,p) for x,p in((10.2,0),(10.5,-.5),(10.8,.5))],*[(x+.1,splash(.5),.2,p) for x,p in((10.2,0),(10.5,-.5),(10.8,.5))],
 (11.28,swish(),.16,-.2),(11.46,splash(.5),.26,.3),(11.72,swish(),.16,-.2),(11.92,splash(.6),.26,.3),*[(12.25+i*.13,drip(1000+(i*370)%900),.08,((i%3)-1)*.4) for i in range(6)],(12.25,squeak(900),.06,-.2),
 (13.0,whoosh(.35),.14,0),(13.25,sad_trombone(),.09,0),
 (14.06,gong(150),.24,0),(14.1,shimmer(1.2),.13,0),(14.3,splash(.7),.14,0),(15.55,party_horn(),.06,.3),(15.6,tri_gliss([76,79,83,88]),.09,0),
 (16.98,whoosh(.35),.14,0),(17.25,whoosh(.7,300,3500),.18,-.3),(17.45,splash(.8),.16,.2),(17.8,thump(110),.24,0),(17.85,splash(.9,1.4),.24,0),
 (18.5,swish(.3),.14,0),(18.7,fill_gliss(1.0),.08,0),(18.75,wobble_bubble(.9),.08,0),(19.7,shimmer(.6),.08,0),
 *[(x,swish(),.16,p) for x,p in((20.28,-.5),(20.68,0),(21.08,.5))],*[(x+.1,splash(.45),.2,p) for x,p in((20.28,-.5),(20.68,0),(21.08,.5))],
 (21.9,whoosh(.35),.14,0),(22.52,pop(900),.16,0),(22.54,shimmer(.9),.12,0),
 (23.4,whoosh(.35),.14,0),(23.6,gong(220),.1,-.3),*[(23.6+i*.1,plink(84+i),.04,-.3) for i in range(6)],*[(24.4+i*.24,drip(1100+i*110),.09,.4) for i in range(8)],
 (26.6,whoosh(.35),.14,0),(26.92,splash(.5),.24,.3),(27.37,splash(.5),.24,-.3),(27.62,splash(.5),.24,.3),
 (27.96,pop(850),.18,0),(28.0,shimmer(.8),.1,0),(28.6,plink(81),.1,-.3),(28.82,plink(86),.1,.3),
 (29.74,swish(.3),.14,0),(30.08,gong(130),.24,0),(30.1,whoosh(.9,200,4200),.24,.2),(30.25,splash(1.1,1.8),.24,.3),(30.85,impact(),.2,0),(30.9,tada(),.09,0),
]
voice_path, music_path, out_full, out_novo = sys.argv[1:5]
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    return x.reshape(-1,w.getnchannels())
v=rd(voice_path).mean(1); mu=rd(music_path); N=len(v)
mu=np.pad(mu,((0,max(0,N-len(mu))),(0,0)))[:N]
sfx=np.zeros((N+SR,2))
for t0,s,g,pan in cues:
    if g==0: continue
    s=s/(np.abs(s).max()+1e-9)*g; i=int(t0*SR); e=min(len(sfx),i+len(s))
    sfx[i:e,0]+=s[:e-i]*np.sqrt((1-pan)/2)*1.414; sfx[i:e,1]+=s[:e-i]*np.sqrt((1+pan)/2)*1.414
sfx=sfx[:N]
# voice envelope for ducking
a=np.abs(v); envv=lfilter([0.002],[1,-0.998],a); envv=envv/(envv.max()+1e-9)
from scipy.ndimage import maximum_filter1d
envv=maximum_filter1d(envv,int(0.25*SR)); envv=lfilter([0.0005],[1,-0.9995],envv)/0.0005*0.0005; envv=np.clip(envv/ (np.percentile(envv,95)+1e-9),0,1)
SFX_G=0.55; MUS_G=0.62
duck=1-0.5*envv
full=np.stack([v,v],1)*0.92 + mu*MUS_G*duck[:,None] + sfx*SFX_G*(1-0.25*envv[:,None])
novo=mu*MUS_G*1.15 + sfx*SFX_G*1.3
def master(x):
    x=np.tanh(x*1.05)/np.tanh(1.05); return x*0.95/np.abs(x).max()
def wr(p,x):
    o=wave.open(p,'w');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes());o.close()
wr(out_full,master(full)); wr(out_novo,master(novo))
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-12)
print('voice rms',db(v*0.92),'music rms(ducked)',db(mu[:,0]*MUS_G*duck),'sfx rms',db(sfx[:,0]*SFX_G))

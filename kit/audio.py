import sys,os
import numpy as np, soundfile as sf, json
from kokoro_onnx import Kokoro
SR=24000; FPS=24; rng=np.random.default_rng(3)
V=dict(n=('af_heart',.86,1),p=('af_bella',.92,1.2),s=('af_nicole',1.0,1.22),t=('bf_emma',.8,.95),c=('am_puck',.95,1.12),w=('am_michael',.78,.84))
KIT=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1];B=f'{D}/build';os.makedirs(B,exist_ok=True)
Y=json.load(open(f'{D}/story.json'));S=[(s['pre'],s['post'],s['lines']) for s in Y['scenes']]
k=Kokoro(f'{KIT}/models/k.onnx',f'{KIT}/models/voices.bin'); cl={}
def say(w,t):
    if (w,t) in cl: return cl[w,t]
    v,sp,pitch=V[w]
    a,_=k.create(t,voice=v,speed=sp/pitch if pitch>1 else sp/pitch,lang='en-gb' if v[0]=='b' else 'en-us')
    a=np.interp(np.arange(0,len(a)-1,pitch),np.arange(len(a)),a)
    i=np.where(abs(a)>.012)[0]; a=a[max(0,i[0]-600):i[-1]+1800]
    f=np.minimum(1,np.arange(len(a))[::-1]/900); a=a*f
    r=np.sqrt(np.mean(a[abs(a)>.02]**2)); cl[w,t]=a*(.11/r); return cl[w,t]
T=0; scenes=[]; clips=[]
for pre,post,ls in S:
    t=pre; L=[]
    for w,x,g in ls:
        a=say(w,x); d=len(a)/SR; clips.append((T+t,a)); 
        e=[round(float(min(1,np.sqrt(np.mean(a[j:j+1000]**2))*6)),2) for j in range(0,len(a),1000)]
        L.append(dict(who=w,text=x,s=round(t,3),e=round(t+d,3),env=e)); t+=d+g
    scenes.append(dict(start=round(T,3),dur=round(t+post,3),l=L)); T+=t+post
N=int(T*SR); vo=np.zeros(N+SR*3); fx=vo.copy(); mu=vo.copy()
def add(b,t,a):
    i=int(t*SR); a=a[:max(0,len(b)-i)]; b[i:i+len(a)]+=a
for t,a in clips: add(vo,t,a)
def bell(m,d=2.2,g=1):
    f=440*2**((m-69)/12); x=np.arange(int(d*SR))/SR
    return g*(np.sin(2*np.pi*f*x)*np.exp(-2.2*x)+.3*np.sin(2*np.pi*2*f*x)*np.exp(-4*x)+.1*np.sin(2*np.pi*4*f*x)*np.exp(-8*x))*np.minimum(1,x/.006)
def pad(ms,d):
    x=np.arange(int(d*SR))/SR; e=np.minimum(1,x/1.2)*np.minimum(1,(d-x)/1.2)
    return sum(np.sin(2*np.pi*440*2**((m-69)/12)*x*q) for m in ms for q in(.998,1.002))*e
beat=60/Y.get('bpm',80); ch=[(48,52,55),(45,48,52),(41,45,48),(43,47,50),(48,52,55),(40,43,47),(41,45,48),(43,47,50)]
mel=[[76,None,79,None],[72,None,76,None],[69,72,None,77],[74,None,71,None],[72,76,79,None],[83,None,79,None],[81,77,None,72],[74,None,None,None]]
b=0
while b*4*beat<T:
    t=b*4*beat; c=ch[b%8]; add(mu,t,.012*pad([m+12 for m in c],4*beat+1.2))
    for i,j in enumerate([0,1,2,1,0,1,2,1]): add(mu,t+i*beat/2,bell(c[j]+12,1.6,.035))
    if (b//8)%2==0 or b%8>3:
        for i,m in enumerate(mel[b%8]):
            if m: add(mu,t+i*beat,bell(m,2.4,.05))
    b+=1
mu*=np.minimum(1,np.arange(len(mu))/SR/1.5)*np.clip((T-np.arange(len(mu))/SR)/3,0,1)
def noise(d,lo,hi,up=0):
    n=int(d*SR); F=np.fft.rfft(rng.normal(size=n)); f=np.fft.rfftfreq(n,1/SR); F*=np.exp(-((np.log(f+1)-np.log((lo*hi)**.5))/np.log(hi/lo)*2)**2)
    a=np.fft.irfft(F,n); a/=abs(a).max(); return a*np.sin(np.pi*np.linspace(0,1,n)**(.5 if not up else 1.3))
def pop(f=500):
    x=np.arange(int(.14*SR))/SR; return .16*np.sin(2*np.pi*(f*x+f*4*x*x))*np.exp(-22*x)*np.minimum(1,x/.004)
def tw(t,ms=(84,88,91,96)):
    for i,m in enumerate(ms): add(fx,t+i*.09,bell(m,1.5,.06))
def at(s,i,k='s'): return scenes[s]['start']+scenes[s]['l'][i][k]
CH=(84,88,91,96)
for q in Y.get('sfx',[]):
    t=at(q['scene'],q['line'],q.get('at','s'))+q.get('offset',0);y=q['type'];g=q.get('gain',1);t=max(0,t)
    if y=='twinkle': tw(t)
    elif y=='rise': tw(t,(72,76,79,84,88,91,96))
    elif y=='pop': add(fx,t,g*pop(q.get('pitch',500)))
    elif y=='bell': add(fx,t,g*bell(q.get('note',76),1,.07))
    elif y=='whoosh': add(fx,t,g*.18*noise(1.3,500,3000,1))
    elif y=='splash': add(fx,t,g*.28*noise(1.2,300,2500))
    elif y=='spout': add(fx,t,g*.32*noise(2.6,250,2500))
    elif y=='firework': add(fx,t,g*.2*noise(.7,60,500)); add(fx,t+.12,g*.07*noise(1,2500,9000)); tw(t+.1,(88,91,96))
    elif y=='whalesong': x=np.arange(int(2.2*SR))/SR; add(fx,t,g*.07*np.sin(2*np.pi*(110*x+18*np.sin(1.6*x)))*np.sin(np.pi*x/2.2))
    else: raise SystemExit('unknown sfx '+y)
if Y.get('bubbles',True):
    for _ in range(int(T/7)):
        t=rng.uniform(3,max(4,T-5)); [add(fx,t+i*.12,.25*pop(rng.uniform(350,800))) for i in range(3)]
env=np.convolve(abs(vo),np.ones(6000)/6000,'same'); duck=1-.5*np.clip(env*18,0,1)
mix=(vo+fx*.8+mu*duck*1.0)[:N]; mix*=.89/abs(mix).max(); sf.write(f'{B}/mix.wav',mix,SR)
json.dump(dict(total=T,scenes=scenes),open(f'{B}/tl.json','w')); print(T,[s['dur'] for s in scenes])
def ts(t): return '%02d:%02d:%02d,%03d'%(t//3600,t//60%60,t%60,t*1000%1000)
n=1
with open(f'{B}/subtitles.srt','w') as f:
    for s in scenes:
        for l in s['l']: f.write(f"{n}\n{ts(s['start']+l['s'])} --> {ts(s['start']+l['e'])}\n{l['text']}\n\n"); n+=1

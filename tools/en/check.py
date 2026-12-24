# Aufnahme prüfen: Schnitte leise? lange Pausen? Transkript = Text?
import json,wave,array,math,re,sys,subprocess,os,difflib
from concurrent.futures import ThreadPoolExecutor
key=[l.split('=',1)[1].strip() for l in open('/Users/benediktheld/Desktop/app/UniMatheApp/.env') if l.startswith('ELEVENLABS_API_KEY=')][0]
NUM={str(i):w for i,w in enumerate('zero one two three four five six seven eight nine ten eleven twelve'.split())}
def norm(t):
    t=t.lower().replace('’',"'").replace('-',' ').replace('+',' plus ').replace('=',' equals ').replace('%',' percent ')
    t=re.sub(r'(\d)\.(\d)',r'\1 point \2',t); t=re.sub(r'([a-z])(\d)',r'\1 \2',t); t=re.sub(r'(\d)([a-z])',r'\1 \2',t)
    return [NUM.get(w,w) for w in re.findall(r"[a-z']+|\d+",t)]
CUTS='--cuts' in sys.argv
def chk(d):
    out=[d]; cuts={}
    al=json.load(open(f'src/{d}/alignment.json'));c=al['characters'];s=al['character_start_times_seconds'];e=al['character_end_times_seconds'];t=''.join(c)
    w=wave.open(f'public/voice/{d}-en-take1-clean.wav');sr=w.getframerate();x=array.array('h',w.readframes(w.getnframes()))
    tl=open(f'src/{d}/timeline.ts').read(); g=re.search(r'makeVoiceTimeline\((.*?)\);',tl,re.S).group(1)
    for m in re.finditer(r'\[\s*(\'(?:[^\'])*\'|"(?:[^"])*")\s*,\s*([\d.]+)(?:\s*,\s*(\d))?',g):
        p=m.group(1)[1:-1]; o=int(m.group(3) or 0); i=-1
        for _ in range(o+1): i=t.index(p,i+1)
        k=i+len(p)-1
        while not c[k].isalnum(): k-=1
        j=i+len(p)
        while j<len(c) and not c[j].isalnum(): j+=1
        nx=s[j] if j<len(c) else e[k]+.4; mid=(e[k]+nx)/2
        R=lambda m:math.sqrt(sum(v*v for v in x[int((m-.05)*sr):int((m+.05)*sr)])/(.1*sr))/32768
        # Mitte des längsten leisen Stücks um die Pause
        lo,hi=max(0,e[k]-.35),nx+.45; ts=[lo+i*.01 for i in range(int((hi-lo)/.01))]; q=[R(z)<.006 for z in ts]
        best=(0,0);i0=None
        for n,v in enumerate(q+[False]):
            if v and i0 is None: i0=n
            if not v and i0 is not None:
                if n-i0>best[0]: best=(n-i0,(i0+n-1)/2)
                i0=None
        at=lo+best[1]*.01 if best[0] else min(ts,key=R)
        if R(mid)>.004 or abs(at-mid)>.15: cuts[p]=round(at,3)
        if R(at)>.008 or best[0]<8: out.append(f'  SCHNITT „{p}“ rms {R(at):.4f} leise {best[0]*10+100}ms Zeitstempelpause {nx-e[k]:.2f}s bei {at:.1f}')
    if cuts!=al.get('cuts',{}): al['cuts']=cuts; json.dump(al,open(f'src/{d}/alignment.json','w'),ensure_ascii=False)
    if CUTS: return '\n'.join(out) if len(out)>1 else ''
    pr=-1
    for i,ch in enumerate(c):
        if ch.isalnum():
            if pr>=0 and s[i]-e[pr]>1.3: out.append(f'  lange Pause {s[i]-e[pr]:.1f}s nach „{t[max(0,pr-20):pr+1]}“')
            pr=i
    r=subprocess.run(['curl','-s','--max-time','150','-K','-','--form-string','model_id=scribe_v1','--form-string','language_code=en','-F',f'file=@public/voice/{d}-en-take1.mp3','https://api.elevenlabs.io/v1/speech-to-text'],input=f'header = "xi-api-key: {key}"',capture_output=True,text=True)
    try: tx=json.loads(r.stdout)['text']
    except Exception: out.append('  STT fehlgeschlagen '+r.stdout[:200]); return '\n'.join(out)
    a,b=norm(t),norm(tx); D=[]
    for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
        if op!='equal': D.append(f"[{' '.join(a[max(0,i1-1):i2])} → {' '.join(b[max(0,j1-1):j2])}]")
    out[0]+=f' {e[-1]:.0f}s'; out.append('  Abweichungen: '+(' '.join(D) or 'keine')); return '\n'.join(out)
with ThreadPoolExecutor(4) as ex: print('\n'.join(ex.map(chk,[a for a in sys.argv[1:] if a[0]!='-'])))

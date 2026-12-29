"""python3 -B 听写核对.py 录音清单.txt 录音文件夹 [份数 第几份]：用 Chrome 听写把每个录音读回文字，和清单比，列出不一样的。只用于电脑合成的录音，孩子和本人的声音不要用（会传到浏览器公司）。"""
import sys,re,json,base64,difflib,pathlib
from chrome import Page
L,D=pathlib.Path(sys.argv[1]),pathlib.Path(sys.argv[2]); n,k=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (1,0)
def cn(n):
    n=int(n); C='零一二三四五六七八九'
    if n<10: return C[n]
    if n<100: return ('' if n<20 else C[n//10])+'十'+(C[n%10] if n%10 else '')
    if n<1000: h,r=divmod(n,100); return C[h]+'百'+('' if not r else '零'+C[r] if r<10 else ('一' if r<20 else '')+cn(r))
    return str(n)
norm=lambda s:re.sub(r'[^\u4e00-\u9fff]','',re.sub(r'\d+',lambda m:cn(m.group()),s.replace('×','乘').replace('÷','除以').replace('=','等于').replace('+','加').replace('-','减'))).replace('两','二').replace('〇','零')
rows=re.findall(r'^([A-Za-z]+[\d_]*\d)：(.+)$',L.read_text(encoding='utf-8'),re.M); rows=[r for r in rows if (D/f'{r[0]}.mp3').exists()][k::n]
p=Page('http://localhost:18765/AGENTS.md',600,400)
p.js("""window.HR=async b64=>{const c=window.C||(window.C=new AudioContext());await c.resume();const b=await c.decodeAudioData(Uint8Array.from(atob(b64),x=>x.charCodeAt(0)).buffer),d=c.createMediaStreamDestination(),r=new (window.SpeechRecognition||webkitSpeechRecognition)();r.lang='zh-CN';r.continuous=true;r.interimResults=true;let o=[];return await new Promise(ok=>{r.onresult=e=>{o=[...e.results].map(x=>x[0].transcript)};r.onerror=e=>o.push('错'+e.error);r.onend=()=>ok(o.join(''));r.start(d.stream.getAudioTracks()[0]);const s=c.createBufferSource();s.buffer=b;s.connect(d);s.start(c.currentTime+.4);setTimeout(()=>r.stop(),(b.duration+1.4)*1000)})};1""")
for i,t in rows:
    o=p.js(f"HR('{base64.b64encode((D/(i+'.mp3')).read_bytes()).decode()}')"); a,b=norm(t),norm(o); q=difflib.SequenceMatcher(None,a,b,False)
    d=[f'{a[x:y] or "（无）"}→{b[u:v] or "（没有）"}' for g,x,y,u,v in q.get_opcodes() if g!='equal']
    print(i,round(q.ratio(),2),'；'.join(d) or '一样',flush=True)
p.close()

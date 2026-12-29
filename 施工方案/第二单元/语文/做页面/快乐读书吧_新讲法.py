"""三课预览专用生成器。入口仍为各课的 _做页面.py。只读定稿课的模板和板面。"""
import sys
sys.dont_write_bytecode = True
import base64, ctypes as ct, hashlib, json, re, shutil, subprocess
from 计时 import timing
from pathlib import Path
from 三页生成 import player, practice_css, effects, read, js, here, root
from 后两课生成 import lesson_board

# 读系统拼音，按人物形象/口型.py 的韵母、闭唇音规则选嘴型。
CF = ct.CDLL('/System/Library/Frameworks/CoreFoundation.framework/CoreFoundation')
ptr = ct.c_void_p
CF.CFStringCreateWithCString.restype = CF.CFStringCreateMutableCopy.restype = ptr
def latin(s):
    string = ptr(CF.CFStringCreateWithCString(None,s.encode(),0x08000100))
    dest = ptr(CF.CFStringCreateMutableCopy(None,0,string))
    form = ptr(CF.CFStringCreateWithCString(None,b'Any-Latin; Latin-ASCII',0x08000100))
    try:
        buf = ct.create_string_buffer(16*len(s)+1)
        assert CF.CFStringTransform(dest,None,form,0)
        assert CF.CFStringGetCString(dest,buf,len(buf),0x08000100)
        return buf.value.decode().lower().split()
    finally:
        for x in (dest,string,form): CF.CFRelease(x)

# 同计时.py，直接读取 24 kHz 单声道 MP3 每帧的全局增益，不落地中间音频。
# 每帧 24 ms，反映停顿和轻重，用来修正每 40 ms 的嘴型。
def levels(audio, duration):
    pos = 0
    if audio.startswith(b'ID3'):
        for byte in audio[6:10]: pos = pos*128+byte
        pos += 10
    gain=[]
    while pos+12<len(audio) and audio[pos:pos+2]==bytes((255,243)):
        b=audio[pos+2]
        size=3*[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160,0][b>>4]+((b>>1)&1)
        if not size or b&12!=4 or audio[pos+3]>>6!=3: break
        if audio[pos+13:pos+17] not in (b'Info',b'Xing'):
            gain.append((int.from_bytes(audio[pos+7:pos+9],'big')>>2)&255)
        pos+=size
    if abs(len(gain)*.024-duration)>.2 or not gain: raise ValueError('请按清单使用 24000 Hz 单声道 mp3')
    return gain

def mouth(row,audio):
    gain=levels(audio,row["d"])
    syllables=latin(' '.join(ch if '一'<=ch<='鿿' else '|' for ch in row['s']))
    assert len(syllables)==len(row['s'])
    starts=[(a,p) for a,p in zip(row['c'],syllables) if p!='|']
    out=[]; idx=-1
    for k in range(int(row['d']*25)+1):
        t=k*.04
        while idx+1<len(starts) and starts[idx+1][0]<=t+.02: idx+=1
        v=max(gain[int(t/.024):int((t+.04)/.024)] or [0])
        if v<152 or idx<0: out.append('0');continue
        a,p=starts[idx]
        f=re.sub(r'^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])','',p)
        if p[0] in 'bpm' and t-a<.07: out.append('0')
        elif 'a' in f: out.append('1' if v<161 or t-a<.05 else '2')
        elif f.startswith(('o','u','v')) or p.startswith(('wu','yu','ju','qu','xu')): out.append('3')
        else: out.append('1')
    return ''.join(out)

def data_uri(file):
    return 'data:image/'+('png' if file.suffix=='.png' else 'jpeg')+';base64,'+base64.b64encode(file.read_bytes()).decode()

def person(child=False,face=False):
    parts=root.parents[1]/'人物形象'/('年糕零件' if child else 'Q版零件')
    def part(name,cls,rect):
        x,y,w,h=rect
        return f'<image class="{cls}" href="{data_uri(parts/(name+".png"))}" x="{x}" y="{y}" width="{w}" height="{h}" opacity="{int(not cls)}"/>'
    body=part('身体','',(0,0,876,710))
    body+=''.join(part(f'嘴{i}',f'tm{i}',(373,364,130,90) if child else (377,339,130,95)) for i in (1,2,3))
    body+=part('眨眼','tb',(325,290,230,75) if child else (330,255,230,90))
    if not child: body='<g transform="translate(876 0) scale(-1 1)">'+body+'</g>'
    view='238 60 372 415' if face else '190 93 496 610' if child else '245 60 480 645'
    return f'<svg class="cm" aria-label="{"年糕" if child else "草莓老师"}" viewBox="{view}">{body}</svg>'

def template(name,topics,images,child):
    src=read('样板_荷花.html')
    top=src.split('const D=')[0].replace('荷花',name).replace('会认字 · 读课文 · 形近字 · 小结',topics)
    top=top.replace('汤圆老师讲','草莓老师讲')
    top=re.sub(r'/\* tangyuan \*/.*?/\* video \*/','',top,flags=re.S)
    top=re.sub(r'\.v-q\.q2 p\{.*?</style>',read('板面.css')+'</style>',top,flags=re.S)
    top=re.sub(r'\.v-q \.submit\{.*?(?=main\{)','',top,flags=re.S)
    top=re.sub(r'^\.vmid button\{[^\n]*width:56px;[^\n]*\n','',top,flags=re.M)
    top=top.replace('transition:opacity .2s,visibility .2s','transition:none')
    top=top.replace('.vp.ctl .vsub{color:transparent}','').replace('.vp.ctl .vsub mark{color:transparent}','')
    top=top.replace('<div class="vmenu"', '<button type="button" id="zoom" aria-label="放大白板">＋</button><div class="vmenu"')
    for cls,body in [('vcty',person(face=True)),('vty','<b></b>'+person())]:
        top,count=re.subn('<div class="'+cls+'"><svg.*?</svg></div>',lambda m:'<div class="'+cls+'">'+body+'</div>',top,flags=re.S)
        assert count==1
    if child: top=top.replace('<div class="vsub"', '<div class="student" hidden><b></b>'+person(True)+'</div><div class="vsub"')
    defs=''.join(f'<image id="art-{im}" x="-300" y="-200" width="600" height="400" preserveAspectRatio="xMidYMid slice" style="clip-path:inset(0 round 22px)" href="{data_uri(root/"配图"/(im+".jpg"))}"/>' for im in images)
    if name=='快乐读书吧':
        for im in ('空屋','透明_叶公_开心','透明_叶公_吓跑','透明_飞龙','透明_龙头','透明_龙尾'):
            defs+=f'<image id="yg-{im}" width="1248" height="832" preserveAspectRatio="none" href="{data_uri(root/"配图/叶公动画"/(im+".png"))}"/>'
    top=top.replace('<defs id="collection"></defs>','<defs id="collection">'+defs+'</defs>')
    return top.replace('</head>',practice_css+style+'</head>'),src[src.index('const clamp='):src.index('let seed=')]

style="""<style>
html,body{max-width:100%;overflow-x:clip}
.vp .vcover{inset:0}.vp:has(.vcover:not([hidden])){background:#fffdfb}
.vp .vsub::before{inset:0}
.vty,.student{bottom:15%;width:20%;left:.5%;pointer-events:none;position:absolute}
.student{left:auto;right:.5%;width:15%}.student svg{width:100%;display:block}
.vty b,.student b{display:block;text-align:center;font:700 2.5cqw/1.4 var(--ui);color:#16765a}
.vty b{color:#216da1}.vty b.narrator{font-size:2.1cqw;color:#755338}
.duo:not(.zoom) .vboard{left:17%;right:16%}.duo .vty{width:16%}
.zoom .student{display:none}
#face .cm{width:min(16vh,120px);display:block;margin:0 auto 10px}
#home:has(.grade) h1{display:none}
#score .grade{font-size:clamp(30px,10vw,52px)}
.task .fb{white-space:pre-line;line-height:1.3}.task p:has(.xiaoman){height:auto}
.task.hint .xiaoman i{border:.25cqw solid #d2452d;border-radius:50%}.task .xiaoman i{font-style:normal}
.task p:has(.xiaoman) svg{height:17cqh}.task p{text-wrap:balance}
.task:has(.pics) .t{order:-2}.task:has(.pics) .fb{order:-1}
.task:has(.words) .o button{padding-inline:2.8cqw;font-size:min(3.4cqw,6.2cqh)}
@media(max-width:680px){
.vp .vrow{gap:1cqw;justify-content:space-around}.vp #vtm{display:none}
.vp .vbot{padding-inline:2cqw}.vp .vcb,.vp.quiz .vcb{font-size:min(3.9cqw,15px);padding-inline:2cqw;min-width:9cqw}
.vp .vmid,.vp.quiz .vmid{gap:1cqw;margin:0;position:static;transform:none}
.vp .vmid button,.vp .vmid #vpp,.vp.quiz .vmid button,.vp.quiz .vmid #vpp{width:min(11cqw,43px);height:min(11cqw,43px)}
.vp .vtopb{gap:1cqw;padding-inline:2cqw}
}
@media(max-width:600px) and (orientation:portrait){
.duo:not(.zoom) .vboard{left:2%;right:2%}
.vp .vstage{container-type:size}
.vp .vty,.vp .student{bottom:19%;width:min(15cqw,12cqh);left:6%}
.vp .student{left:auto;right:6%}
.vty b,.student b{position:absolute;left:105%;top:30%;font-size:3.8cqw;white-space:nowrap}
.student b{left:auto;right:105%}.vty b.narrator{font-size:3.3cqw}
.vp .vsub{font-size:4.4cqw}.vp .vct{max-width:94cqw}
}
</style>"""

def playback():
    s=player().replace("teacher=$('.vty .ty')","teacher=$('.vty .cm'),student=$('.student .cm')")
    s=s[:s.index('function animate(')]+read('快乐读书吧_新讲法.js')+s[s.index('function stop()'):]
    s=s.replace("teacher.setAttribute('data-m','rest');","pose(teacher,0);pose(student,0);")
    s=s.replace("fb.textContent=D[hint].b;","fb.textContent=D[hint].b;fb.parentElement.classList.add('hint');")
    s=s.replace("board.append(next);","board.append(next);if(typeof practiceReady==='function')practiceReady(n);")
    s=s.replace("frame(n,Math.min(D[n].d,t),live)","frame(n,t,live)")
    s=s.replace("panel.remove();if(resume)", "panel.remove();paint(clip,elapsed);if(resume)")
    # 无声复述占 L18 之后的 27 秒，沿用播放器的暂停、倍速和拖动进度。
    s=s.replace("return [n,Math.min(D[n].d-.1,offset)]","return [n,D[n].id==='L18'?offset:Math.min(D[n].d-.1,offset)]")
    s=s.replace("if(offset>0&&location.protocol", """const silent=D[n].id==='L18'&&offset>=D[n].d;
 if(silent){phase='gap';rest=Math.max(0,D[n].d+delay-offset);tick=performance.now()}
 if(!silent&&offset>0&&location.protocol""")
    s=s.replace("aud.src=seekSources.get(n)||path(n);","if(!silent)aud.src=seekSources.get(n)||path(n);")
    s=s.replace("aud.play().catch(()=>{if(id===token&&run)fail()});loop();","if(!silent)aud.play().catch(()=>{if(id===token&&run)fail()});loop();")
    return s

def build(name,prefix,script,pages,topics,ch,q,gaps,pauses=None,images=(),practice=None):
    new=(root/'录音清单_三课改.txt').read_text()
    fresh={k:(v,w.split('·')[0]) for k,w,v in re.findall(r'^([A-Z]\d\d[a-z]?)（(.+?)）：(.+)$',new,re.M)}
    for line in (root/'录音_三课改/叶公三段原文.txt').read_text().splitlines():
        k,v=line.split('：',1)
        fresh[k]=(v,'草莓')
    for k,v in re.findall(r'^(S\d\d) (.+)$',(root/'方案_读更多三个故事.md').read_text(),re.M): fresh[k]=(v,'草莓')
    old=(root/('录音清单4.txt' if prefix=='R' else '录音清单2.txt')).read_text()
    checklist=dict(re.findall('^('+prefix+r'\d\d)（.+?）：(.+)$',old,re.M))
    cachefile=here/'口型_草莓.json'
    cache=json.loads(cachefile.read_text())
    data={}
    for i,(key,board) in script.items():
        if key in fresh:
            s,who=fresh[key]
            path=root/('录音_三个故事' if key[0]=='S' else '录音_三课改')/(key+'.mp3')
        else:
            s,who=checklist[key],'草莓'
            path=root/'录音'/(key+'.mp3')
        audio=path.read_bytes()
        row=timing(path,s)
        sig=hashlib.sha256(audio+s.encode()).hexdigest()[:20]
        if sig not in cache: cache[sig]=mouth(row,audio)
        row.update(id=key,who=who,m=cache[sig],b=board,file=str(path.relative_to(root))+'?v='+sig)
        assert len(row['m'])==int(row['d']*25)+1 and set(row['m'])-{'0'},key
        row['holds']=[[a,b,d] for part,a,b in row.pop('slots') for tail,d in (pauses or {}).get(i,{}).items() if part.rstrip().endswith(tail)]
        row['extra']=sum(h[2] for h in row['holds'])
        data[i]=row
    wrong={v[0] for v in q.values()}
    main=[i for i in script if i not in wrong]
    assert wrong<=set(script) and set(q)<=set(main) and set(practice or {})<=set(main)
    assert list(ch)==[i for i in main if i in ch]
    assert len(set(r['id'] for r in data.values()))==len(script)
    top,base=template(name,topics,images,any(r['who']=='年糕' for r in data.values()))
    values=dict(pictures=['']+images,practice=practice or {},bookName=name,D=data,seq=main,chapters=list(ch.items()),questions=q,gaps=gaps,pages=pages,keys='preview.codex.yw2.'+prefix+'.v3')
    code=base+''.join(f'const {k}={js(v)};\n' for k,v in values.items())
    if prefix=='R':
        code+=read('板面.js')+read('三页板书.js')+effects
    else:
        code+=lesson_board()
    code+=read(name+'_画面.js')+'\n'+playback()
    code=code.replace("ctx.stroke()}};", "ctx.stroke();(memo.written??={})[z]=true;save()}};")
    code=code.replace("tx(z,0,-6,93,red)", "tx(z,0,-6,93,red)+(typeof memo!=='undefined'&&memo.written?.[z]?tx('✓',80,-73,35,green):'')")
    html=top+code+'\n</script></body></html>'
    assert not re.search('汤圆|包子',html)
    node=shutil.which('node') or next((Path.home()/'.cache/codex-runtimes').glob('*/dependencies/node/bin/node'))
    subprocess.run([node,'--check'],input=html.split('<script>')[1].split('</script>')[0],text=True,check=True)
    subprocess.run([node],input=code.split('const $=q=>')[0]+"""
for(const i of seq){
 const r=D[i];
 for(const t of [0,...r.c,r.d,r.d+(gaps[i]??.55)]){
   const svg=frame(i,t);
   if(!svg||/NaN|undefined|Infinity/.test(svg))throw Error('画面异常 '+r.id+' '+t)
 }
 if(questions[i])for(const h of [false,true]){
   const p=problem(i,h);if(!p.options[questions[i][1]])throw Error('小题 '+i)
 }
}
""",text=True,check=True)
    cache.update(json.loads(cachefile.read_text()))
    cachefile.write_text(json.dumps(cache,ensure_ascii=False))
    (root/f'语文_{name}.html').write_text(html)
    print(name,'主线',len(main),'错题提示',len(q),'秒数',round(sum(data[n]['d']+data[n]['extra']+gaps.get(n,.55) for n in main),2))

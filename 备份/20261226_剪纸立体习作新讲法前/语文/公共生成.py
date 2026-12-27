from pathlib import Path
import re,json,subprocess,shutil,base64
from 计时 import timing
here=Path(__file__).resolve().parent
root=here.parent
def read(name):return (here/name).read_text()
def js(o):return json.dumps(o,ensure_ascii=False,separators=(',',':'))
def checklist(prefix):
    return {int(k):s for name in ['录音清单.txt','录音清单_改.txt']
            for k,s in re.findall('^'+prefix+r'(\d+)（汤圆）：(.*)$',(root/name).read_text(),re.M)}

def revised(prefix,old,order=None):
    lines=checklist(prefix)
    if order is None:
        sequence=re.findall(r'^\| '+prefix+r'(\d+) \| [^|]+ \| (.+?) \|$',(root/'改版顺序.md').read_text(),re.M)
        assert sequence and all(lines[int(i)]==s for i,s in sequence)
        order=[int(i) for i,s in sequence]
    return {i:old[i] if i in old else (lines[i],'','') for i in order}

def illustrations(names):
    images=[]
    for name in names:
        src=root/'配图'/(name+'.jpg')
        small=here/src.name
        subprocess.run(['sips','-Z','1200',str(src),'--out',str(small)],check=True,stdout=subprocess.DEVNULL)
        data=base64.b64encode(small.read_bytes()).decode()
        images.append(f'<image id="art-{name}" x="-300" y="-200" width="600" height="400" href="data:image/jpeg;base64,{data}"/>')
    return '<svg aria-hidden="true" width="0" height="0" style="position:absolute"><defs>'+''.join(images)+'</defs></svg>'

def build(name,prefix,script,pages,topics,ch,q,gaps,pauses=None,anchored=(),images=(),practice=None):
    # 参考文件里只读取汤圆绘图函数，不运行预览/写入入口。
    ref=read('人物画法_参考.py')
    env={}
    exec(ref[ref.index('K,D='):ref.index('def arm(')],env)
    template=read('样板_荷花.html')
    top=template.split('const D=')[0]
    top=re.sub(r'<defs><radialGradient id="tyg-([vc])".*?</svg>',lambda m:env['ty_new']('tyg-'+m[1]),top,flags=re.S)
    top=top.replace('荷花',name).replace('会认字 · 读课文 · 形近字 · 小结',topics)
    top=re.sub(r'\.v-q\.q2 p\{.*?</style>',read('板面.css')+'</style>',top,flags=re.S)
    top=re.sub(r'\.v-q \.submit\{.*?(?=main\{)','',top,flags=re.S)
    top=re.sub(r'^\.vmid button\{[^\n]*width:56px;[^\n]*\n','',top,flags=re.M)
    top=top.replace('transition:opacity .2s,visibility .2s','transition:none')
    top=top.replace('.vp.ctl .vsub{color:transparent}','').replace('.vp.ctl .vsub mark{color:transparent}','')
    top=top.replace('<div class="vmenu"', '<button type="button" id="zoom" aria-label="放大白板">＋</button><div class="vmenu"')
    base=template[template.index('const clamp='):template.index('let seed=')]
    lines=checklist(prefix)
    top=top.replace('<script>',illustrations(images)+'<script>')
    main=[i for i in script if i not in {v[0] for v in q.values()}]
    if prefix in ('K','Z'):
        gaps={i:gaps.get(i,.32) for i in main}
    assert list(ch)==[n for n in main if n in ch] and len(set(ch.values()))==len(ch)
    data={}
    for i,(s,view,b) in script.items():
        f=root/'录音'/f'{prefix}{i:02}.mp3'
        assert f.stat().st_size
        assert s==lines[i],f'{prefix}{i} 台词与清单不同'
        data[i]=dict(**timing(f,s),b=b,file=str(f.relative_to(root)))
        d=data[i]
        if i in anchored:d['anchor']=True
        pauses_here=(pauses or {}).get(i,{})
        d['holds']=[[start,end,seconds] for phrase,start,end in d.pop('slots')
                    for tail,seconds in pauses_here.items() if phrase.endswith(tail)]
        d['extra']=sum(h[2] for h in d['holds'])
    values=dict(bookName=name,D=data,seq=main,chapters=list(ch.items()),questions=q,gaps=gaps,pages=pages,practice=practice,keys='preview.codex.yw1.'+prefix+'.v2')
    code=base+''.join(f'const {k}={js(v)};\n' for k,v in values.items())+read('板面.js')+read(name+'_画面.js')+read('播放.js')
    if '/*同课昆虫*/' in code:
        bugs=read('昆虫备忘录_画面.js')
        code=code.replace('/*同课昆虫*/',bugs[:bugs.index('function meal')]+bugs[bugs.index('function beetle'):bugs.index('function hopper')])
    if '桃花原照' in code:
        code=code.replace('桃花原照','data:image/jpeg;base64,'+base64.b64encode((here/'习作_桃花.jpg').read_bytes()).decode())
    html=top+code+'\n</script></body></html>'
    node=shutil.which('node') or next((Path.home()/'.cache/codex-runtimes').glob('*/dependencies/node/bin/node'))
    subprocess.run([node,'--check'],input=html.split('<script>')[1].split('</script>')[0],text=True,check=True)
    # 分镜里的触发词也是脚本的一部分，生成时核对能否在对应台词定位。
    subprocess.run([node],input=code.split('const $=q=>')[0]+'''
for (const i of seq) {if(questions[i])problem(i,false);else frame(i,D[i].d)}
''',text=True,check=True)
    (root/('语文_'+name+'.html')).write_text(html)
    print(name,'脚本通过，录音齐全，主线',len(main),'提示',len(q),'含停顿秒数',round(sum(data[n]['d']+data[n]['extra']+gaps.get(n,.55) for n in main)))

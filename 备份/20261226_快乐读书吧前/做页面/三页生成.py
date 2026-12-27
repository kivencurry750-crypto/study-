from pathlib import Path
import re,json,subprocess,shutil
from 计时 import timing
here=Path(__file__).resolve().parent
root=here.parent
def read(name):return (here/name).read_text()
def js(o):return json.dumps(o,ensure_ascii=False,separators=(',',':'))
def build(name,prefix,script,pages,topics,ch,q,gaps,pauses=None,anchored=()):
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
    checklist={int(k):s for k,s in re.findall('^'+prefix+r'(\d+)（汤圆）：(.*)$',(root/('录音清单4.txt' if prefix=='R' else '录音清单3.txt')).read_text(),re.M)}
    assert set(script)==set(checklist)=={int(f.stem[1:]) for f in (root/'录音').glob(prefix+'*.mp3')},(set(script)^set(checklist))
    main=[i for i in script if i not in {v[0] for v in q.values()}]
    assert list(ch)==[n for n in main if n in ch] and len(set(ch.values()))==len(ch)
    data={}
    for i,(s,view,b) in script.items():
        f=root/'录音'/f'{prefix}{i:02}.mp3'
        assert f.stat().st_size
        data[i]=dict(**timing(f,s),b=b,file=str(f.relative_to(root)))
        if prefix=='Y' and i in (37,47):
            # 用清单的标点定位换行的停顿，字幕保持讲稿原样。
            a=checklist[i]
            assert re.sub(r'[。，\s]','',a)==re.sub(r'[。，\s]','',s)
            timed=timing(f,a)
            pos=0
            for j,letter in enumerate(s):
                if letter.isspace():continue
                pos=a.index(letter,pos)
                data[i]['c'][j]=timed['c'][pos]
                pos+=1
            for j,letter in enumerate(s):
                if letter.isspace():data[i]['c'][j]=data[i]['c'][j-1]
        elif s.replace(' ','')!=checklist[i].replace(' ',''):print('讲稿/清单差异',i,s,checklist[i])
        d=data[i]
        if i in anchored:d['anchor']=True
        pauses_here=(pauses or {}).get(i,{})
        d['holds']=[[start,end,seconds] for phrase,start,end in d.pop('slots')
                    for tail,seconds in pauses_here.items() if phrase.endswith(tail)]
        d['extra']=sum(h[2] for h in d['holds'])
    values=dict(bookName=name,D=data,seq=main,chapters=list(ch.items()),questions=q,gaps=gaps,pages=pages,keys='preview.codex.yw2.'+prefix+'.v1')
    code=base+''.join(f'const {k}={js(v)};\n' for k,v in values.items())+read('板面.js')+read('三页板书.js')+read(name+'_画面.js')+read('播放.js')
    code=code.replace("ctx.stroke()}};", "ctx.stroke();(memo.written??={})[z]=true;save()}};")
    code=code.replace("tx(z,0,-6,93,red)", "tx(z,0,-6,93,red)+(typeof memo!=='undefined'&&memo.written?.[z]?tx('✓',80,-73,35,green):'')")
    code=code.replace("panel.remove();if(resume)", "panel.remove();paint(clip,elapsed);if(resume)")
    if prefix=='Y':
        import base64
        code=code.replace('@田字格',base64.b64encode((here/'园地二田字格.jpg').read_bytes()).decode())
        code=code.replace("fb.textContent=D[hint].b;", "if(hint===39){fb.classList.add('notice');fb.innerHTML='<svg viewBox=\"0 0 1000 560\">'+notice(39)+'</svg>'}else fb.textContent=D[hint].b;")
        top=top.replace('</head>',"""<style>.task .words{flex-direction:row;justify-content:center}.task .words button{width:44%;text-align:center}.task:has(.notice){gap:1cqh}.task:has(.notice) .t{display:none}.task .notice{width:100%;height:56cqh}.notice svg{width:100%;height:100%}</style></head>""")
    if prefix=='K': 
        import base64
        for i in [5,6,7]:
            code=code.replace('@头像'+str(i),base64.b64encode((here/f'头像{i}.jpg').read_bytes()).decode())
    top=top.replace('</head>','<style>.task:has(.words) .o button{padding-inline:3.4cqw;font-size:min(3.55cqw,6.4cqh)}.task p{text-wrap:balance}</style></head>')
    if prefix=='R':
        top=top.replace('</head>', '<style>.task .fb{white-space:pre-line;line-height:1.3}.task p:has(.xiaoman){height:auto}.task.hint .xiaoman i{font-style:normal;border:0.25cqw solid #d2452d;border-radius:50%}.task .xiaoman i{font-style:normal}.task p:has(.xiaoman) svg{height:17cqh}</style></head>')
        code=code.replace("fb.textContent=D[hint].b;", "fb.textContent=D[hint].b;fb.parentElement.classList.add('hint');")
        code=code.replace("animate(n,t,live);progress();","animate(n,t,live);holdBag(n,t);progress();")
        code=code.replace('paint(n,elapsed,false);\n     if(rest<=0)', '''paint(n,elapsed,false);
     if(n===41&&phase==='gap'&&rest<1.55){
       board.firstElementChild.innerHTML=done();sub.textContent='';holdBag(0,0)
     }
     if(rest<=0)''')
    html=top+code+'\n</script></body></html>'
    node=shutil.which('node') or next((Path.home()/'.cache/codex-runtimes').glob('*/dependencies/node/bin/node'))
    subprocess.run([node,'--check'],input=html.split('<script>')[1].split('</script>')[0],text=True,check=True)
    # 与语法检查一起核对分镜触发词
    subprocess.run([node],input=code.split('const $=q=>')[0]+"""
for(const i of seq){frame(i,D[i].d); if(questions[i])problem(i,false)}
""",text=True,check=True)
    (root/('语文_'+name+'.html')).write_text(html)
    print(name,'脚本通过，录音齐全，主线',len(main),'提示',len(q),'含停顿秒数',round(sum(data[n]['d']+data[n]['extra']+gaps.get(n,.55) for n in main)))

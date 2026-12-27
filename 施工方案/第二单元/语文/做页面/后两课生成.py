from pathlib import Path
import re,json,subprocess,shutil
from 计时 import timing
from 三页生成 import player,practice_css
from 公共生成 import illustrations
here=Path(__file__).resolve().parent
root=here.parent
def read(name):return (here/name).read_text()
def js(o):return json.dumps(o,ensure_ascii=False,separators=(',',':'))
def build(name,prefix,script,pages,topics,ch,q,gaps,pauses=None,anchored=(),images=(),practice=()):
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
    top=top.replace('<script>',illustrations(images)+'<script>').replace('</head>',practice_css+'</head>')
    base=template[template.index('const clamp='):template.index('let seed=')]
    checklist={int(k):s for k,s in re.findall('^'+prefix+r'(\d+)（汤圆）：(.*)$',(root/('录音清单.txt' if prefix=='L' else '录音清单2.txt')).read_text(),re.M)}
    assert set(script)==set(checklist)=={int(f.stem[1:]) for f in (root/'录音').glob(prefix+'*.mp3')},(set(script)^set(checklist))
    main=[i for i in script if i not in {v[0] for v in q.values()}]
    assert list(ch)==[n for n in main if n in ch] and len(set(ch.values()))==len(ch)
    data={}
    for i,(s,view,b) in script.items():
        f=root/'录音'/f'{prefix}{i:02}.mp3'
        assert f.stat().st_size
        if s.replace(' ','')!=checklist[i].replace(' ',''):print('讲稿/清单差异',i,s,checklist[i])
        data[i]=dict(**timing(f,s),b=b,file=str(f.relative_to(root)))
        d=data[i]
        if i in anchored:d['anchor']=True
        pauses_here=(pauses or {}).get(i,{})
        d['holds']=[[start,end,seconds] for phrase,start,end in d.pop('slots')
                    for tail,seconds in pauses_here.items() if phrase.endswith(tail)]
        d['extra']=sum(h[2] for h in d['holds'])
    assert set(practice)<=set(main)
    gaps={i:v for i,v in gaps.items() if i not in practice and v<=2}
    values=dict(pictures=['']+images,practice={i:'说' for i in practice},bookName=name,D=data,seq=main,chapters=list(ch.items()),questions=q,gaps=gaps,pages=pages,keys='preview.codex.yw2.'+prefix+'.v1')
    code=base+''.join(f'const {k}={js(v)};\n' for k,v in values.items())+lesson_board()+read(name+'_画面.js')+player()
    code=code.replace("ctx.stroke()}};", "ctx.stroke();(memo.written??={})[z]=true;save()}};")
    code=code.replace("tx(z,0,-6,93,red)", "tx(z,0,-6,93,red)+(typeof memo!=='undefined'&&memo.written?.[z]?tx('✓',80,-73,35,green):'')")
    code=code.replace("panel.remove();if(resume)", "panel.remove();paint(clip,elapsed);if(resume)")
    if prefix=='C':
        style="""<style>
        .task:has(.pics) .t{order:-2}
        .task:has(.pics) .fb{order:-1}
        .task:has(.words) .o button{padding-inline:2.8cqw;font-size:min(3.4cqw,6.2cqh)}
        .task p span{text-wrap:balance}
        </style>"""
        top=top.replace('</head>',style+'</head>')
    html=top+code+'\n</script></body></html>'
    node=shutil.which('node') or next((Path.home()/'.cache/codex-runtimes').glob('*/dependencies/node/bin/node'))
    subprocess.run([node,'--check'],input=html.split('<script>')[1].split('</script>')[0],text=True,check=True)
    # 与语法检查一起核对分镜触发词
    subprocess.run([node],input=code.split('const $=q=>')[0]+"""
for(const i of seq){for(const t of [0,D[i].d*.6,D[i].d]){
 const a=frame(i,t); if(!a||/NaN|undefined/.test(a))throw Error('画面异常 '+i)
} if(questions[i])problem(i,false)}
""",text=True,check=True)
    (root/('语文_'+name+'.html')).write_text(html)
    print(name,'脚本通过，录音齐全，主线',len(main),'提示',len(q),'含停顿秒数',round(sum(data[n]['d']+data[n]['extra']+gaps.get(n,.55) for n in main)))

# 仅给这三篇课文加上随读效果，保留公共板面和《守株待兔》的输出。
def lesson_board():
    s=read('板面.js')
    s=s.replace("let key=focus(links);","let key=t<d.d?focus(links):'';")
    s=s.replace("ranges.length>1?around(text,a,b,CL):lit(text,a,b)","around(text,a,b,CL)")
    s=s.replace("return tx(ch,x,y,z,hot?","return tx(ch,x,y,hot?z*(1.08+.1*flash(t-time(links.filter(([k])=>on(k)).at(-1)[0]))):z,hot?")
    s=s.replace("const out=show(k,tx(v,cx,cy,z,c||(v.includes('？')?green:ink),'start'));",
        """const age=t-time(k),w=units(v)*z;
    const lit=age>=0&&t<d.d&&time(k)===last&&v.trim()===active;
    const out=show(k,lit?accent(v,cx+w/2,cy,z,w,age):tx(v,cx,cy,z,c===red?ink:c||(v.includes('？')?green:ink),'start'));""")
    s=s.replace('let step=Math.min(118',"""const entries=lines.flat().filter(([k,v])=>on(k)&&v.trim()).sort((a,b)=>time(a[0])-time(b[0]));
  const last=entries.length?time(entries.at(-1)[0]):-1,active=entries.at(-1)?.[1].trim();
  let step=Math.min(118""")
    return s+art_code

art_code=r"""
// 在原画 360 × 240 坐标里标注，缩放和居中时圈随画一起移动。
const flash=a=>a>=0&&a<.64?Math.sin(Math.PI*a/.32)**2:0;
function accent(v,x,y,z,w,age){
 const q=flash(age);
 return box(x-w/2-2,y-z*.64,w+4,1.28*z,'#fff0b8','none',8)+tx(v,x,y,z*(1.04+.06*q),red,'middle',650)
}
function picture(i,x,y,w,h,spot=null,age=-1){
 const hot=age>=0,q=flash(age),k=Math.min(w/360,h/240)*(hot?.995+.035*q:.966);
 const edge=hot?box(-182,-122,364,244,'#fff0b8',gold,14,2+3*q):'';
 const mark=spot?put(e(0,0,spot[2],spot[3],'none','#fff9e7',4)+e(0,0,spot[2],spot[3],'none',red,2.2+q),spot[0]-180,spot[1]-120,1,spot[4]||0):'';
 return put(edge+u('art-'+pictures[i],0,0,.6)+mark,x+w/2,y+h/2,k)
}
function lesson(n,t){
 const c=cues(n,t),{time,on,b}=c,alive=t<D[n].d;
 const age=k=>alive&&on(k)?t-time(k):-1;
 function current(list){
   const item=alive&&list.filter(([k])=>on(k)).at(-1);
   return item?[item[1],age(item[0])]:[null,-1]
 }
 function photo(i,x,y,w,h,list=[],start=0){
   let [spot,a]=current(list);
   if(!spot&&age(start)<.65)a=age(start);
   return picture(i,x,y,w,h,spot,spot||a<.65?a:-1)
 }
 function vocab(list=b[0].split('　')){
   let keys=list.map(v=>v.split(' ')[0]),j=alive?keys.findLastIndex(on):-1;
   return list.map((v,i)=>{
     let [word,...py]=v.split(' '),x=264+472*(i%2),y=151+Math.floor(i/2)*255,k=i===j,q=k?flash(age(word)):0;
     return put(box(-210,-109,420,218,k?'#fff0b8':'#fffaf0',k?gold:'#ecd6b5',20,k?3+4*q:2)+
       (on(word)?tx(py.join(' '),0,-54,42,k?red:green):'')+tx(word,0,32,84,k?red:ink),x,y,k?1.045+.045*q:1)
   }).join('')
 }
 function glyph(info,k,x,y,scale=1){
   const a=age(k),hot=a>=0&&a<1.65,q=flash(a);
   if(!on(k))return '';
   let body=card(info,0,0).replace('#fffaf0',hot?'#fff0b8':'#fffaf0').replace('#e9c990',hot?gold:'#e9c990');
   if(!hot)body=body.replace(red,ink);
   return put(body,x,y,scale*(hot?1.04+.055*q:1))
 }
 function strip(ids,keys,y,h){
   let j=alive?keys.findLastIndex(on):-1,w=948/ids.length;
   return ids.map((id,i)=>picture(id,26+i*w,y,w,h,null,j===i?age(keys[i]):-1)).join('')
 }
 return {...c,age,alive,current,photo,vocab,glyph,strip}
}
"""

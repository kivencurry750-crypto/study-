from pathlib import Path
import re,json,subprocess,shutil,base64
from 公共生成 import illustrations
from 计时 import timing
here=Path(__file__).resolve().parent
root=here.parent
def read(name):return (here/name).read_text()
def js(o):return json.dumps(o,ensure_ascii=False,separators=(',',':'))
first=root.parents[1]/'第一单元'/'语文'
# 旧句沿用原编号。新讲法加 100，借用的 Z215、Z216 保留 215、216。
def revised(old,letter,order):
    fresh={100+int(i):(v,letter+i,v) for i,v in re.findall('^'+letter+r'(\d+)：(.*)$',(root/'录音清单_三课新讲法.txt').read_text(),re.M)}
    assert len(order)==len(set(order)) and {i for i in order if 100<i<200}==set(fresh)
    if letter=='P':
        for i,v in re.findall(r'^Z(21[56])（汤圆）：(.*)$',(first/'录音清单_习作新讲法.txt').read_text(),re.M):
            fresh[int(i)]=(v,'Z'+i,v)
    return {i:(old if i<100 else fresh)[i] for i in order}

def build(name,prefix,script,pages,topics,ch,q,gaps,pauses=None,anchored=(),practice=None,images=(),extra=None):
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
    if images:
        top=top.replace('<script>',illustrations(images)+'<script>').replace('</head>',practice_css+'</head>')
        assert {i for i in script if i<100}<=set(checklist)
    else:assert set(script)==set(checklist)=={int(f.stem[1:]) for f in (root/'录音').glob(prefix+'*.mp3')},(set(script)^set(checklist))
    main=[i for i in script if i not in {v[0] for v in q.values()}]
    assert list(ch)==[n for n in main if n in ch] and len(set(ch.values()))==len(ch)
    data={}
    for i,(s,view,b) in script.items():
        f=root/'录音'/f'{prefix}{i:02}.mp3'
        if images and i>=100:
            f=(first/'录音' if i>=200 else root/'录音_新讲法')/(view+'.mp3')
            checklist[i]=s
        assert f.stat().st_size
        data[i]=dict(**timing(f,s),b=b,file=("../../第一单元/语文/录音/"+f.name if images and i>=200 else str(f.relative_to(root))))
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
    if images:
        assert set(practice or {})<=set(main)
        values.update(keys='preview.codex.yw2.'+prefix+'.v2',practice=practice or {},**(extra or {}))
    code=base+''.join(f'const {k}={js(v)};\n' for k,v in values.items())+read('板面.js')+read('三页板书.js')+(effects if images else '')+read(name+'_画面.js')+(player() if images else read('播放.js'))
    code=code.replace("ctx.stroke()}};", "ctx.stroke();(memo.written??={})[z]=true;save()}};")
    code=code.replace("tx(z,0,-6,93,red)", "tx(z,0,-6,93,red)+(typeof memo!=='undefined'&&memo.written?.[z]?tx('✓',80,-73,35,green):'')")
    code=code.replace("panel.remove();if(resume)", "panel.remove();paint(clip,elapsed);if(resume)")
    if prefix=='Y':
        code=code.replace('@田字格',base64.b64encode((here/'园地二田字格.jpg').read_bytes()).decode())
        code=code.replace("fb.textContent=D[hint].b;", "if(hint===39){fb.classList.add('notice');fb.innerHTML='<svg viewBox=\"0 0 1000 560\">'+notice(39)+'</svg>'}else fb.textContent=D[hint].b;")
        top=top.replace('</head>',"""<style>.task .words{flex-direction:row;justify-content:center}.task .words button{width:44%;text-align:center}.task:has(.notice){gap:1cqh}.task:has(.notice) .t{display:none}.task .notice{width:100%;height:56cqh}.notice svg{width:100%;height:100%}</style></head>""")
    if prefix=='K' and not images:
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
    subprocess.run([node],input=code.split('const $=q=>')[0]+("""
for(const i of seq){
 for(const t of [0,D[i].d*.6,D[i].d]){
   const a=frame(i,t); if(!a||/NaN|undefined/.test(a))throw Error('画面异常 '+i);
 }
 if(questions[i])problem(i,false)
}
""" if images else "for(const i of seq){frame(i,D[i].d); if(questions[i])problem(i,false)}"),text=True,check=True)
    (root/('语文_'+name+'.html')).write_text(html)
    print(name,'脚本通过，录音齐全，主线',len(main),'提示',len(q),'含停顿秒数',round(sum(data[n]['d']+data[n]['extra']+gaps.get(n,.55) for n in main)))

practice_css="""<style>
#vb .practice-next{position:absolute;bottom:3%;left:50%;transform:translateX(-50%);background:#196d57;color:white;font-size:min(4.2cqw,7.5cqh);font-weight:600;border:0;border-radius:5cqw;white-space:nowrap;padding:1.5cqh 4cqw;cursor:pointer}
#vb:has(.practice-next)>svg{height:84%;align-self:start}
.vp .vsub span{background:#fff0b8;color:#342e27;border-bottom:.1em solid #d2452d;border-radius:.17em;padding:0 .24em}
.vp .vstage .vsub span mark{color:#c73924;font-weight:bold}
</style>"""

def player():
    s=read('播放.js')
    s=s.replace("else advance()},gap(n)", "else if(practice[n])waitForPractice(n);else advance()},gap(n)")
    s=s.replace('function advance(){',"""function waitForPractice(n){
 phase='practice';run=false;sub.textContent='';
 const next=btn('我'+practice[n]+'好了，继续',()=>{
   if(phase!=='practice'||shot!==n)return;
   phase='idle';advance()
 },'practice-next');
 board.append(next);controls(false);ui();next.focus({preventScroll:true})
}
function advance(){""")
    s=s.replace("disabled=phase==='loading'", "disabled=phase==='practice'||phase==='loading'").replace("disabled=!!quiz","disabled=phase==='practice'||!!quiz")
    # 题干和旁白也逐小句读，按同一组录音时间戳切换。
    a=s.index(' let b=0;',s.index('function paint'))
    b=s.index(' if(sub.innerHTML',a)
    return s[:a]+""" let html='';
 if(i>=0&&t<a.d&&!a.hideSub){
   let j=i;
   while(j>0&&/[，。！？：、；” ]/.test(a.s[j]))j--;
   let [l,r]=around(a.s,j,j+1,/[，。！？：、； ]/);
   if(r-l>19){l+=19*Math.floor((j-l)/19);r=Math.min(r,l+19)}
   html='<span>'+a.s.slice(l,j)+'<mark>'+a.s[j]+'</mark>'+a.s.slice(j+1,r)+'</span>'
 }
"""+s[b:]

# 三课共用，时间由声音决定。拖动进度时也能直接画出对应的一帧。
effects=r"""
const photo=(id,x,y,w,h=w*2/3,crop=[0,0,810,540],marks='')=>
 '<g><svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="'+crop.join(' ')+'" style="overflow:hidden;width:'+w+'px;height:'+h+'px">'+u('art-'+id,405,270,1.35)+marks+'</svg></g>';
const pulse=age=>age>=0&&age<.64?Math.sin(Math.PI*age/.32)**2:0;
const enlarge=(html,x,y,k)=>g(html,'translate('+x+' '+y+') scale('+k+') translate('+(-x)+' '+(-y)+')');
function cue(n,t){
 const c=cues(n,t),alive=t<D[n].d;
 const index=keys=>alive?keys.findLastIndex(c.on):-1;
 const age=k=>alive&&c.on(k)?t-c.time(k):-1;
 function tile(s,x,y,w,h,z,a=-1){
   const hot=a>=0,q=pulse(a);
   let body=box(x-w/2,y-h/2,w,h,hot?'#fff0b8':'#f6faf3',hot?'#e69543':'#c6dccc',15,hot?3+4*q:2)
     +center(s,y,z,hot?red:green,x,w-18);
   return enlarge(body,x,y,hot?1.04+.04*q:1)
 }
 return {...c,age,index,tile,alive}
}
// 固定字位，分行不拆开标点。标亮范围使用原字符串的下标。
function written(s,x,y,z,cols,active=-1,age=-1,limit=s.length,accent='',align=false,step=z*1.38){
 let a='',row=0,j=active;
 while(j>0&&/[，。！？：；”]/.test(s[j]||''))j--;
 const [l,r]=j>=0&&j<s.length?around(s,j,j+1,CL):[-1,-1];
 for(let i=0;i<s.length;row++){
   let end=Math.min(i+cols,s.length);
   while(end>i+1&&(/[，。！？：；”》、]/.test(s[end]||'')||/[“《]/.test(s[end-1])))end--;
   const X=x+(align?(cols-end+i)*z/2:0),Y=y+row*step;
   const start=Math.max(l,i),stop=Math.min(end,r,limit);
   if(stop>start){
     let L=X+(start-i)*z,W=(stop-start)*z;
     a+=box(L,Y-z*.59,W,z*1.18,'#fff0b8','none',4)+line('M'+L+' '+(Y+z*.59)+'h'+W,red,z*.067)
   }
   for(let k=i;k<Math.min(end,limit);k++){
     const hot=accent?accent.includes(s[k]):k===active&&age>=0;
     a+=tx(s[k],X+(k-i+.5)*z,Y,z*(hot?1.12+.13*pulse(age):1),hot?red:ink,'middle',hot?700:500)
   }
   i=end
 }
 return a
}
function readLine(n,t,s,x,y,z,cols,align=true){
 const c=cue(n,t),pos=c.s.indexOf(s),k=c.alive&&pos>=0?c.idx-pos:-1;
 return written(s,x,y,z,cols,k,t-D[n].c[c.idx],s.length,'',align)
}
"""

"""python3 -B 做页面/讲明白.py 课名 …。只生成点名的预览页，口型缓存留在内存。"""
import io, json, re, sys, runpy
from pathlib import Path
sys.dont_write_bytecode = True
import 做一做排版, 练习排版, 除号, 取台词
HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
BACK = ROOT.parents[2] / '备份/20261228_笔算除法讲明白前'
sys.path[:0] = [str(ROOT.parents[1]/'检查工具'),str(ROOT.parents[1]/'人物形象')]
import 对字
NAMES = ['笔算除法1','笔算除法2','笔算除法3','整理和复习',*['练习'+i for i in '三四五六七']]

def once(s,a,b):
    assert s.count(a)==1,(a[:80],s.count(a))
    return s.replace(a,b)

def region(s,a,b,replacement):
    i=s.index(a)
    return s[:i]+replacement+s[s.index(b,i+len(a)):]

def dumps(x):
    return json.dumps(x,ensure_ascii=False)

def readrows(s):
    start=s.index('[',s.index('const D='))
    rows,size=json.JSONDecoder().raw_decode(s[start:])
    return rows,s[start:start+size]

def lines(group):
    return dict(re.findall(r'^([A-Za-z0-9_]+)：(.+)$',(ROOT/f'录音清单_{group}.txt').read_text(),re.M))

def replace(rows,n,key,words,group='补录3',source=None,board=None):
    path=f'录音_{group}/{key}.mp3'
    row=rows[source or n].copy()
    row.update(id=key,s=words,file=path,j=False,**取台词.measure(ROOT/path,words))
    if board is not None: row.update(board=board)
    row.pop('m',None)
    row.pop('silent',None)
    sync=对字.at(str(ROOT/path),words)
    row['times']=[round(f*sync['d']/1000,3) for f in sync['f']]
    rows[n]=row

def strawberry(name,s):
    # 原脚本还会回写共用 JSON，给它的两个输出各用一个内存流。
    page=ROOT/f'数学_{name}.html'
    cache=HERE/'口型_草莓.json'
    out={}
    # 只复用逐字、逐文件相同的本课口型，避免重复生成时再做拼音转换。
    import hashlib
    known=json.loads(cache.read_text())
    for r in readrows(page.read_text())[0]:
        if r and r.get('m') and r.get('file'):
            data=(ROOT/r['file']).read_bytes()
            key=hashlib.md5(data+r['s'].encode()).hexdigest()[:10]
            if key==r.get('voiceKey'):known[key]=r['m']
    def local(f,mode='r',*args,**kw):
        path=Path(f).resolve()
        if mode=='w':
            assert path in (cache,page)
            out[path]=io.StringIO()
            return out[path]
        if path==cache:return io.StringIO(dumps(known))
        if path==page:return io.StringIO(s)
        return open(f,mode,*args,**kw)
    argv=sys.argv
    try:
        sys.argv=['换草莓.py',name]
        run=runpy.run_path(str(HERE/'换草莓.py'),init_globals={'open':local})
        assert not run['bad'] and not run['miss'],(run['bad'],run['miss'])
        result=out[page].getvalue()
        final,old=readrows(result)
        for r in final:
            if r and r.get('m') and r['file'].startswith(('录音_补录3/','录音_例5/')):
                r['voiceKey']=hashlib.md5((ROOT/r['file']).read_bytes()+r['s'].encode()).hexdigest()[:10]
        return once(result,old,dumps(final))
    finally:
        sys.argv=argv

def topics(name,s):
    # 只取题目条照课本的本课替换表，其余课程不读写。
    src=(HERE/'题目条照课本.py').read_text()
    table=src.split('\nM=',1)[1].split('\nfor k,L',1)[0]
    import ast
    for a,b in ast.literal_eval(table).get(name,[]):
        assert a in s or b in s
        s=s.replace(a,b)
    return s

def first(s,rows):
    src=(HERE/'统一/笔算除法1_新画面.js').read_text()
    s=region(s,'// 本页独用。','function frame(n,t,state){',src+'\n')
    s=once(s,'i===20?[20,60]', 'i===17?[17,12,13,14]:i===20?[20,60]')
    s=region(s,"52:[['最上面的",',56:[[',"52:[['最下面的0','屋顶上的1','第一条横线下的1'],'第一条横线下的1',54,53,55]")
    s=region(s,"[52,55,['36",'\n [56,59,',"[52,55,['还剩1捆没分，竖式里哪个数写的是它？'],{}],")
    s=once(s,"[2,21,['36名","[12,14,['如果从个位算起，方便吗？'],{}],[17,18,['如果从个位算起，方便吗？'],{}],\n [2,21,['36名")
    s=region(s," }else if(n===17)a=model36", " }else if(n===19||n===21)",'')
    s=once(s,'const aligned=', 'const oldAligned=')
    s=once(s,'// 本页独用。',"""const aligned={...oldAligned};
for(const i of [12,13,14,17,18,52,53,54,55,70,73])aligned[i]=D[i].times;
// 本页独用。""")
    return s

def build(name):
    assert name in NAMES
    if name=='笔算除法1':
        from 统一讲法1 import build as build_first
        return build_first()
    filename=f'数学_{name}.html'
    practice=name.startswith('练习')
    layout=练习排版 if practice else 做一做排版
    s=(layout.BACKUP/filename).read_text()
    before=(BACK/filename).read_text()
    arrange=lambda x: layout.build(x) if practice else layout.build(x,name)
    assert 除号.fix(topics(name,arrange(s)))==除号.fix(before),'排版前底稿与本次备份不符'
    rows,old=readrows(s)
    if not practice:
        prefix=['P1_','P2_','P3_','PL_'][NAMES.index(name)]
        for key,words in lines('补录3').items():
            if not key.startswith(prefix):continue
            num=key[len(prefix):]
            if num.startswith('17') and not num.isdigit():
                n={'17a':17,'17b':12,'17c':13,'17d':14}[num]
                replace(rows,n,key,words,source=17,board='如果从个位算起，方便吗？')
            else:
                replace(rows,int(num),key,words,board=words.split('。')[0])
    if name==NAMES[0]:s=first(s,rows)
    else:s=other(name,s,rows)
    s=once(s,old,dumps(rows))
    if name==NAMES[3]:s=s.replace('高位','最左边')
    s=strawberry(name,s)
    s=除号.fix(topics(name,arrange(s)))
    if "const filmLength=" in s:
        s=s.replace("frame(b,D[b].d,'last')","frame(b,filmLength(b),'last')").replace('total+=D[lesson.extra[i]].d','total+=filmLength(lesson.extra[i])')
    assert '份一共分掉' not in s and '/*除号*/' in s
    for r in readrows(s)[0]:
        if r and not r.get('silent'):
            assert r.get('m') and (ROOT/r['file']).is_file(),r['id']
    s=once(s,'</style></head>','.pulse{animation:rodFlash .78s ease-in-out infinite}@keyframes rodFlash{50%{opacity:.22}}</style></head>')
    # 快速暂停再继续会取消第一次 play()。只有当前播放请求确实失败才提示缺录音。
    s=s.replace("aud.play().catch(()=>{if(id===token&&run)fail()})",
        "aud.play().catch(e=>{if(id===token&&run&&phase==='voice'&&(e.name!=='AbortError'||aud.paused))fail()})")
    s=s.replace("aud.play().catch(()=>{run=false;ui()})",
        "aud.play().catch(e=>{if(e.name!=='AbortError'){run=false;ui()}})")
    dest=ROOT/filename
    if s!=dest.read_text():dest.write_text(s)
    print(name,'生成完成')


# 每个片段的时间是画面秒数。暂停表在静音位置延长画面，字幕、口型仍走原声时间。
class Track:
    def __init__(self,rows,n):
        self.n=n
        row=rows[n]
        self.s,self.d,self.ts=row['s'],row['d'],row['times']
        self.shift=0
        self.pauses=[]
        self.frames=[]
        self.path=str(ROOT/row['file'])
        self.quiet=None
    def at(self,pattern,default=0,last=False):
        m=list(re.finditer(pattern,self.s))
        return self.ts[m[-1 if last else 0].start()] if m else default
    def hold(self,raw,until):
        if raw+self.shift>=until:return
        if self.quiet is None:
            e=对字.Y.env(对字.Y.pcm(self.path))
            threshold=sorted(e)[int(len(e)*.95)]*.035
            self.quiet=[i/100 for i in range(4,len(e)-5) if max(e[i-3:i+4])<threshold]
        lower=self.pauses[-1]['audio']+.04 if self.pauses else 0
        candidates=[x for x in self.quiet if lower<x<=raw]
        audio=max(candidates,default=0)
        if self.pauses and audio<=lower+.15:
            # 连读时延长同一次静音，不在两个相邻的字之间硬停。
            add=until-raw-self.shift
            self.shift+=add
            self.pauses[-1]['end']+=add
            self.pauses[-1]['shift']+=add
            return
        start=audio+self.shift
        self.shift+=until-(raw+self.shift)
        self.pauses.append(dict(audio=audio,start=start,end=audio+self.shift,shift=self.shift))
    def export(self):
        return dict(frames=self.frames,pauses=self.pauses,duration=self.d+self.shift)

def division(num,div):
    result=[]
    rem=0
    for i,c in enumerate(str(num)):
        part=10*rem+int(c)
        q,rem=divmod(part,div)
        if q or result:result.append((part,q,rem,len(str(num))-1-i))
    return result

def piece(num,div,k,**kwargs):
    return dict(num=num,div=div,k=k,**kwargs)

def narrated(rows,tracks,n,num,div,k,opened=False):
    tr=Track(rows,n)
    part,q,rem,power=division(num,div)[k]
    a=tr.at
    m=re.search(r'[一二三四五六七八九零]乘',tr.s)
    assert m,(n,tr.s)
    mul=tr.ts[m.start()]
    write=a(r'[百十个]位上?写',mul-.9)
    split=part>=10 and not opened
    start=a('拆|换|不够分|看.{1,3}个十',.55) if split else 0
    if n==86:start=.7
    loose=a('合成|合起来|落下|加上',start+1.25)
    drop=a('落下',999)
    ready=max(start+.85,min(loose+.45,drop-1)) if split else 0
    if split and drop<999:drop=max(drop,ready+1)
    if drop==999:drop=ready

    if not k and not opened:ready=max(1.15,ready)
    share=a('每份',write-1.2,last=False)
    if n==86:share=a('所以')
    move=max(ready,min(share-.35,a('分[两三四五六七八九]份',share-.7)))
    if n==86:move=max(move,share)
    if k:move=max(move,drop+.3)
    stop=move+max(1.1,(part-rem)*(.48 if power else .2))
    tr.hold(write,stop+1)
    def at(key,default):return a(key,default)+tr.shift
    equals=at('等于',mul+.6)
    product=at('分掉',mul+1.2)
    diff=at('还剩|正好分完|没剩|全分完|(?<=减.{1})等于',tr.d-.65)
    if n in (5,18,19):diff=at('(?<=减.)等于|(?<=减...)等于',tr.d-.9)
    if diff<=product:diff=product+.8
    tr.frames.append(piece(num,div,k,opening=start,ready=ready,move=move,stop=stop,opened=opened,
        write=write+tr.shift,mul=mul+tr.shift,outside=tr.ts[m.start()+2]+tr.shift,
        equals=equals,product=product,diff=diff,answer=max(diff+.42,at('每份是|每份[一二三四五六七八九].{0,4}十|余数',tr.d-1.1)),
        drop=drop,trial=a('每份五个十') if n==86 else None))
    tracks[n]=tr.export()

def second(rows,tracks):
    for n,num,div in [(3,256,2),(17,148,6),(44,522,3),(53,636,4)]:
        tr=Track(rows,n)
        tr.frames.append(piece(num,div,0,intro=True,opening=tr.at('把这一箱',999),
            ready=tr.at('一共十四',1000),move=1001,stop=1002,
            places=[tr.at(r'百位是',999),tr.at('十位是',999),tr.at('个位是',999)]))
        tracks[n]=tr.export()
    for n,num,div in [(4,256,2),(18,148,6),(40,432,2),(45,522,3),(49,855,5),
                      (54,636,4),(59,431,5),(62,532,6),(65,857,7),(69,235,4),
                      (74,327,4),(77,325,5),(81,848,6),(86,349,7)]:
        for k in range(len(division(num,div))):
            narrated(rows,tracks,n+k,num,div,k,n+k==18)
    for n in [29,89,90,91,92]:
        tr=Track(rows,n)
        tr.frames.append(piece(148,6,1,move=-2,stop=-1,opening=-4,ready=-3,write=-1,
            product=-1,diff=-1,revisit=True,answer=tr.at('二十四',999),
            reveal=0 if n==91 else tr.at('剩下|还剩',999)))
        tracks[n]=tr.export()

FILM=r"""
// 直接按句号与时间还原画面，支持倒拖、改速与暂停。
const divisionFilm=(()=>{
 const plans=new Map(Object.entries(divisionTracks).map(([n,p])=>[+n,p]));
 const units=['根','捆','箱','大箱'],places=['个','十','百','千'];
 const label=(x,y,s,z=28,c=navy,w=440)=>text(x,y,s,Math.min(z,w/Math.max(1,[...String(s)].reduce((a,b)=>a+(/[0-9 .]/.test(b)?.62:1),0))),c);
 const pulse=(x,y,w,h,t)=>'<g class="pulse" style="animation-delay:-'+(t%.78)+'s">'+box(x-w/2,y-h/2,w,h,'#ffe58a','#efa525',8,2)+'</g>';
 const blend=(a,b,f)=>a.map((v,i)=>mix(v,b[i],f));
 function item(p,money){
  if(!money)return rodPiece(p);
  return p?box(-30,-17,60,34,p===2?'#ffdbdb':'#c6e7ff',p===2?'#c34851':blue,5,2)
    +text(0,0,p===2?'100':'10',23,p===2?'#ad3541':blue):dot(0,0,17,'#ffefc9','#c78027',2)+text(0,0,'1',23,'#92550e')
 }
 function layout(items,w,cx,cy,money,height=50){
  const sizes=items.map(p=>money?(p?66:40):[13,36,50,64][p]);
  const width=sizes.reduce((a,b)=>a+b,0);
  const z=Math.min(1,w/Math.max(width,1),height/54);
  let x=cx-width*z/2;
  return sizes.map(v=>{x+=v*z;return [x-v*z/2,cy,z]})
 }
 function rods(p,t,st,flash){
  const {num,div,k,money,opening,ready,move,stop}=p,s=st[k];
  const {power:r,part,high,digit,prod}=s;
  const unit=i=>p.units?p.units[i]:money?['个1元','张10元','张100元'][i]:units[i];
  const digits=[...String(num)].reverse().map(Number);
  const desc=money?num+'元＝'+digits.slice().reverse().map((v,i)=>v+unit(digits.length-1-i)).join(' '):
   num+'＝'+digits.slice().reverse().map((v,i)=>v+unit(digits.length-1-i)).join(' ');
  let out=label(234,23,desc,30,blue,452),moving='';
  const partial=p.opened?1:smooth((t-opening)/Math.max(.1,ready-opening));
  const f=high?partial:1,amount=t<move?0:prod*clamp((t-move)/Math.max(.01,stop-move));
  const count=Math.floor(amount+1e-7);
  const low=[];
  for(let i=r-1;i>=0;i--)for(let j=0;j<digits[i];j++)low.push(i);
  const src=[...Array(high).fill(r+1),...Array(digit).fill(r),...low];
  const A=layout(src,444,234,106,money,56);
  const many=part>22&&r>0||money&&part>12;
  const width=low.length?320:443;
  const center=low.length?170:234;
  const per=many?Math.ceil(part/2):part;
  const B=Array.from({length:part},(_,i)=>{
   const row=many&&i>=per?1:0;
   return layout(Array(per).fill(r),width,center,many?92+row*39:106,money,many?36:53)[i%per]
  });
  const C=layout(low,115,397,106,money);
  const draw=(power,pos,lit=false,fly=false)=>{
   const [x,y,z]=pos;
   const h=put(x,y,(lit?pulse(0,0,money?power?68:42:[15,37,51,63][power],58,t):'')+item(power,money),z);
   if(fly)moving+=h;else out+=h
  };
  const groups=p.groups&&s.q>0,slots=groups?s.q:div;
  const cols=slots<4?slots:Math.ceil(slots/2),cw=456/cols;
  const old=groups?[]:st.slice(0,k).flatMap(v=>Array(v.q).fill(v.power));
  const targets=[];
  for(let j=0;j<slots;j++){
   const row=Math.floor(j/cols),size=Math.min(cols,slots-row*cols);
   const x=234+(j%cols-(size-1)/2)*cw,y=slots<4?278:213+row*118;
   out+=box(x-cw/2+4,y-39,cw-8,100,'#f1f7ff','#a5c6e9',13,2);
   const received=groups?Math.max(0,Math.min(div,count-j*div)):Math.floor((count+div-1-j)/div);
   const contents=[...old,...Array(groups?div:s.q).fill(r)];
   const xy=layout(contents,cw-18,x,y-3,money,51);
   old.forEach((v,i)=>draw(v,xy[i]));
   targets.push(xy.slice(old.length));
   const value=old.reduce((a,b)=>a+10**b,0)+received*10**r;
   const txt=groups?(money?value+'元':received+unit(r)):money?value+'元':st.slice(0,k).filter(v=>v.q).map(v=>v.q+unit(v.power)).join('')+(received?received+unit(r):'');
   out+=label(x,y+37,value?txt:'第'+(j+1)+(groups?'组':money?'套':'份'),26,value?green:navy,cw-15)
  }
  const posLit=i=>p.places&&t>=p.places[2-i]&&(i===0||t<p.places[3-i]);
  low.forEach((v,i)=>draw(v,blend(A[high+digit+i],C[i],high?f:0),posLit(v)));
  if(!high&&low.length){
   // 无进位时把本位和后续的实物按原数位连排。
   for(let i=0;i<digit;i++)B[i]=A[i]
  }
  if(!f)for(let i=0;i<high;i++)draw(r+1,A[i],p.point||t>=opening-1.7||k>0&&!p.cash||posLit(r+1));
  for(let i=0;i<part;i++){
   const opened=i<10*high;
   if(opened&&!f)continue;
   const srcPos=opened?A[Math.floor(i/10)]:A[high+i-10*high];
   const from=blend(srcPos,B[i],f);
   const v=smooth(amount-i);
   const dest=i<prod?(groups?targets[Math.floor(i/div)][i%div]:targets[i%div][Math.floor(i/div)]):from;
   draw(r,blend(from,dest,v),flash&&i>=prod||posLit(r)||v>0&&v<1,v>0&&v<1)
  }
  let caption='';
  if(high&&f>0&&t<move)caption=high+unit(r+1)+'＝'+high*10+unit(r)+(digit&&f===1?'，合成'+part+unit(r):'');
  else if(t>=move&&t<stop&&prod)caption='第'+(count+1)+unit(r);
  else if(t>=stop)caption=s.r?'剩'+s.r+unit(r):'分完了';
  else if(!p.intro)caption=groups?'每'+div+unit(r)+'一组':'分成'+div+'份';
  if(p.note&&t>=p.answer)caption=p.note;
  if(p.trial!=null&&t>=p.trial&&t<move)caption='5×7＝35，34＜35';
  return out+moving+label(234,453,caption,30,red)
 }
 function column(p,t,st,flash,dim){
  const {num,div,k,money}=p,ds=String(num),s=st[k];
  const x=i=>710-53*(ds.length-1-i),y=j=>64+j*47;
  const outer=x(0)-79;
  const hi=(i,j,w=40)=>pulse(x(i)-(w-40)/2,y(j),w,43,t);
  const group=(i,j,v,c=navy,lit=false)=>{
   const a=String(v);
   return (lit?hi(i,j,40+53*(a.length-1)):'')+[...a].map((z,h)=>text(x(i-a.length+1+h),y(j),z,39,c)).join('')
  };
  const mark=(j,v,c=navy)=>label(817,y(j),v,25,c,147);
  const writing=t>=p.write,product=t>=p.product,diff=t>=p.diff;
  const hot=!dim&&!diff&&writing&&t>=Math.max(p.write,0);
  const roof=hot&&(!p.mul||t<p.outside);
  let out=ds.split('').map((v,i)=>text(x(i),21,places[ds.length-i-1],23,blue)+group(i,1,v,blue)).join('');
  out+=pathD('M'+(x(0)-48)+' 137q20 -21 18 -49H741','none',navy,4);
  if(hot&&t>=p.outside&&t<p.equals)out+=pulse(outer,y(1),43,44,t);
  out+=text(outer,y(1),div,39,red)+mark(1,'要分的',blue);
  let eq='';
  for(let j=0;j<=k;j++){
   const v=st[j],{i,q,r,prod,part,power}=v,cur=j===k;
   const row=2*(p.compact?st.slice(0,j).filter(a=>a.q).length:j)+1,unit=money?'元':p.units?p.units[power]:units[power];
   const qty=b=>(money?b*10**power:b)+unit;
   if(j&&(!cur||t>=p.drop||writing)&&!(p.compact&&!q&&(!cur||power&&r===0))){
    const joined=p.compact&&st[j-1].q===0;
    if(joined&&v.high)out+=group(i-1,row,v.high,blue,cur&&t<p.opening);
    out+=group(i,row,v.digit,blue,cur&&(p.point||!dim&&!writing&&!flash||p.compact&&!q&&flash));
    out+=mark(row,'要分'+qty(part),blue)
   }
   if(!cur||writing)out+=group(i,0,q,green,cur&&roof);
   if(p.compact&&!q)continue;
   if(!cur||product){
    out+=group(i,row+1,prod,navy,cur&&hot)+mark(row+1,'分掉'+qty(prod));
    out+=seg(x(0)-25,y(row+1)+23,x(i)+24,y(row+1)+23,navy,3)
   }
   if(!cur||diff){
    const final=j===st.length-1;
    const next=j<k&&(j<k-1||t>=p.drop||writing);
    if(r||final)out+=group(i,row+2,r,green,cur&&flash||j===k-1&&t<p.opening&&s.high>0);
    if(!next)out+=mark(row+2,r?'还剩'+qty(r):'分完了',green)
   }
  }
  if(diff)eq=s.part+'－'+s.prod+'＝'+s.r;
  else if(t>=p.equals)eq=s.q+'×'+div+'＝'+s.prod;
  else if(t>=p.drop&&s.high&&!writing)eq=s.high*10+'＋'+s.digit+'＝'+s.part;
  if(t>=p.answer&&k===st.length-1)eq=num+'÷'+div+'＝'+Math.floor(num/div)+(num%div?'……'+num%div:'');
  return (ds.length===4?'<g transform="translate(58 0) scale(.93 .83)">'+out+'</g>':out)+label(686,456,eq,36,blue,401)
 }
 function draw(n,t){
  const a=plans.get(n).frames;
  const p=a.filter(v=>t>=(v.begin||0)).pop()||a[0];
  const st=steps(p.num,p.div),s=st[p.k];
  const flash=s.r>0&&t>=(p.revisit?p.reveal:p.diff);
  const focus=p.intro||t<p.write;
  const cash=p.cash;
  if(cash)return bookFrame(cash,t,p,st,rods,column);
  if(p.rope)return ropeView(p,t,st,column);
  const pair=flash||s.high&&t<p.opening&&p.k;
  return seg(469,7,469,478,'#c5d8ec',2)
   +g(rods(p,t,st,flash),focus||pair?1:.38)
   +g(column(p,t,st,flash,focus),focus&&!pair?.38:1)
 }
 return {plans,draw,has:(n,t=0)=>plans.has(n)&&t>=(plans.get(n).start||0)&&t<(plans.get(n).end??Infinity),pauses:n=>plans.get(n)?.pauses||[]}
})();
"""

def install(s,tracks,custom=''):
    # 与第一课用同一个音画时钟。原有录音源、播放控件和答题流程不换。
    base=(BACK/'数学_笔算除法1.html').read_text()
    def section(a,b):
        return base[base.index(a):base.index(b,base.index(a))]
    s=region(s,'function speak(','function toggle(',section('function speak(','function toggle('))
    for orig,new in [
        ('total+=D[k].d+gap(k)','total+=filmLength(k)+gap(k)'),
        ('D[n].d-.1,time-at[n]','filmLength(n)-.1,time-at[n]'),
        ('D[shot].d+gap(shot),clip===shot?elapsed:D[shot].d','filmLength(shot)+gap(shot),clip===shot?elapsed:filmLength(shot)'),
        ('let {s,times}=D[n],j=0;','let {s,times}=D[n],j=0;t=audioPosition(n,t);'),
        ('let j=D[n].j,amp=', 't=audioPosition(n,t);let j=D[n].j,amp=')]:
        assert orig in s,orig
        s=s.replace(orig,new)
    hook='function frame(n,t,state){'
    code='const divisionTracks='+dumps(tracks)+';\n'+FILM+section('const filmLength=','function frame(n,t,state){')+custom
    s=once(s,hook,code+'\n'+hook)
    if 'function frame0(' not in s:
        return s
    s=once(s,'h=frame0(n,t,state,c),bar=infoBar(n,t,', 'h=divisionFilm.has(n,t)?svg(divisionFilm.draw(n,t),n):frame0(n,raw,state,c),bar=infoBar(n,raw,')
    s=once(s,'let c={...cues(n,t),t},h=divisionFilm.', 'let raw=audioPosition(n,t),c={...cues(n,raw),t:raw},h=divisionFilm.')
    return s

def other(name,s,rows):
    tracks={}
    if name==NAMES[1]:
        second(rows,tracks)
        s=region(s,' else if(n===3||n===17||n===44||n===53){','else if(n===12){',' ')
    elif name==NAMES[2]:
        return third(s,rows,tracks)
    elif name==NAMES[3]:
        s=s.replace("title('3 ＜ 4　百位不够分')","title('312＝3箱 1捆 2根　　3＜4，百位不够分')")
        condensed(rows,tracks,5,69,3,anchors=['十位写','个位写'])
        condensed(rows,tracks,10,216,2,start='二百一十六',anchors=['一捆','十位写','~零'])
        condensed(rows,tracks,12,406,2,start='四百零六',finish='验算，',anchors=['等于','二百零三','验算，'])
    elif name=='练习六':
        # 实际分镜只有横式、表格、线段图。保留做题卡和讲解，不给口算另加竖式。
        return s
    else:
        practice_tracks(name,s,rows,tracks)
        if name=='练习四':
            s=once(s,"a=divisionAt(450,148,350,4,3,", "a=line(38,'350＝3箱 5捆 0根',32,blue)+divisionAt(450,148,350,4,3,")
            s=once(s,"line(439,'没有整捆，十位该写什么？'", "line(35,'406＝4箱 0捆 6根',32,blue,270)+line(439,'没有整捆，十位该写什么？'")
        if name=='练习三':
            s=once(s,"side?'4⟌□□□':'6⟌7□8',35,navy,279", "side?'□□□＝□箱 □捆 □根':'7□8＝7箱 □捆 8根',32,navy,279")
            s=once(s,"if([116,119,122,124].includes(n))a+=",'''if([116,119,122,124].includes(n)){
  const row=n===116?3:n===119?5:n===122?3:5, col=n===116?0:n===124?2:1;
  if(Y(n===116?'剩一':n===119?'还剩':n===122?'两个十':'余二'))a+='<g class="pulse">'+ring(709+1.09*(-43+col*50),55+1.09*row*49,26,red)+ring(260+(n>=122?14:0),316,n>=122?34:25,red)+'</g>';
 }
 if([116,119,122,124].includes(n))a+=''')
            s=once(s,"a+=S(q,line(380,msg,36,green,282,533));",'''a+=S(q,line(380,msg,36,green,282,533));
 if([116,118,121].includes(n)){
  const x=n===116?662:717, eq=n===116?'1×6＝6':n===118?'3×6＝18':'6×4＝24';
  const dt=t-T(n===121?'商的六':q);
  if(dt>=0)a+=dt<.46?ring(x,55,27,red):dt<.92?ring(596,108,27,red):line(443,eq,33,blue,280);
 }''')
            s=once(s,"line(446,left?'68÷4':'48÷4',44,blue)", "line(446,left?'68＝6捆 8根':'48＝4捆 8根',38,blue)")

    return install(s,tracks)


def third(s,rows,tracks):
    # 已有做一做和小题仍按原编号。多出的四句插入播放序列，避免重编号。
    order=[*range(10,28),125,126,127,128,28]
    rows.extend([None]*4)
    replace(rows,1,'F01',lines('草莓')['F01'],'草莓')
    script=lines('例5')
    for e,n in enumerate(order,1):
        key=f'E{e:02}'
        replace(rows,n,key,script[key],'例5',source=10 if e<14 else 21,board='例5　书店促销')
        rows[n]['page']='22' if e<14 else '23'
        tr=Track(rows,n)
        a=tr.at
        num=208 if e<14 else 216
        k=0 if e in [5,6,7,8,16,18] else 1 if e in [9,10,11,19,20,21] else 2
        p=piece(num,2,k,cash=e,money=True,n=n,opening=0,ready=0,move=-2,stop=-1,drop=0)
        if e in [6,16]:p.update(move=a('先分|两张'),stop=a('每套分到'))
        if e==17:p.update(opening=a('换成'),ready=a('一共'),move=a('一共')+.55,stop=a('每套分到')+.65)
        if e in [7,10,12,18,20,22]:p['write']=a('位上写')
        if e in [8,11,21]:p['write']=-1
        if e in [8,11,12,18,21,22]:
            p.update(mul=a('屋顶|.乘'),outside=a('屋外|(?<=乘)二'),equals=a('等于'),
                     product=a('把二写|下面写|分掉|一减零'),diff=a('正好分完|减完|还是一',999))
        if e==22:p['answer']=a('每套合')
        if e==9:p['drop']=a('落下')
        if e in [9,11,18,21]:p['next']=a('落下')
        if e==17:
            p['stop']=min(tr.d-.15,p['move']+2.7)
        tr.frames=[p]
        tracks[n]=tr.export()
    for n,num,div in [(51,804,4),(55,402,2),(59,609,3),(63,606,6),
        (68,312,3),(73,316,3),(77,545,5),(81,624,6),(86,750,5),(90,980,7),
        (94,631,3),(98,843,6),(103,360,3),(107,680,4),(111,262,6),(114,403,8)]:
        for k,(_,q,r,power) in enumerate(division(num,div)):
            if q:
                narrated(rows,tracks,n+k,num,div,k)
            else:
                tr=Track(rows,n+k)
                w=tr.at('写零')
                tr.frames=[piece(num,div,k,opening=0,ready=0,drop=0,move=0,stop=0,
                    write=w,diff=tr.at('还剩|没有剩余|这个十|留下|留着',w+.7),answer=tr.at('每份是',999))]
                tracks[n+k]=tr.export()
            tracks[n+k]['frames'][0]['compact']=True
    for n,k in [(30,0),(31,1),(32,0),(33,0),(34,1),(35,2),(38,0),(39,0),(40,0),(41,1),(42,1)]:
        tr=Track(rows,n)
        a=tr.at
        num,div=(650,5) if n<37 else (245,8)
        p=piece(num,div,k,n=n,rope=True,money=True,opening=a('换成',0),ready=a('加上|加四',1),
            move=a('五个百|五个十是|八个十',0),stop=a('够买|能买',1),drop=0,write=999,product=999,diff=999)
        if n in [32,33,34,35,40,41,42]:
            p.update(write=a('写一|写三|写零|写在十位',-1),drop=a('落下',0))
            if n!=32:
                product=a('写五|对齐写|下面也写|用掉',-1)
                p.update(mul=product-1.65,outside=product-1.10,equals=product-.55,
                    product=product,diff=a('余一|没剩|相减|还是剩',-1))
            if n==33:p.update(next=a('落下'))
        if n==42:p.update(answer=a('还剩'))
        tr.frames=[p]
        tracks[n]=tr.export()
    s=region(s,' }else if([10,11,21].includes(n))',' }else if(n<=45){','')
    s=once(s,"[21,'十位不够分']","[23,'十位不够分']")
    s=once(s,'setQuiz(28,121',"""lesson.sequences['-1'].splice(lesson.sequences['-1'].indexOf(28),0,125,126,127,128);
setQuiz(28,121""")
    start=s.index('{',s.index('const gaps='))
    g,size=json.JSONDecoder().raw_decode(s[start:])
    g={k:v for k,v in g.items() if not 10<=int(k)<=28}
    g.update({'18':3,'125':3})
    s=s[:start]+dumps(g)+s[start+size:]
    s=once(s,' const {time:T,yes:Y,prog:P,show:S,write:W,B,d}=cues(n,t),end=',""" if(divisionFilm.has(n)){
   const art=divisionFilm.draw(n,t);
   if(D[n].id.match(/^E\\d\\d$/))return svg(art,n);
   const p=divisionTracks[n].frames[0];
   const title=p.rope?(p.num===650?'短跳绳每根5元，650元能买多少根？':'长跳绳每根8元，245元能买多少根？还剩多少钱？'):p.num+'÷'+p.div+'＝？';
   return svg(tag(450,26,title,Math.min(870,title.length*31+32),false,27)+put(45,54,art,.9),n)
 }
 const {time:T,yes:Y,prog:P,show:S,write:W,B,d}=cues(n,t),end=""")
    s=once(s,'rodPiece(power+Number(large),lit),Math.min(power?.58:.43,part>20?.32:.58,dx/(div+1)/(power?44:13))', '''(power+Number(large)===2?shop.n100():power+Number(large)===1?shop.n10:shop.c1),Math.min(.43,part>20?.24:.32,dx/(div+1)/92)''')
    s=once(s,'let out=power?rodNumber(num%10**power,278,145,481,.4):','''let out=power?list(num%10,i=>put(278+(i-2)*36,150,shop.c1,.7))+(power===2?list(5,i=>put(278+(i-2)*66,150,shop.n10,.65)):''):''')
    # 采用原方案画的书、促销卡、题目条和两题小结。分钱和竖式改用可拖动的分步画面。
    demo=(ROOT/'例5新讲法_方案.py').read_text().split("JS=r'''",1)[1].split('document.querySelectorAll',1)[0]
    demo=demo[:demo.index('m1:()=>')]+demo[demo.index('a1:()=>'):demo.index('m3:()=>')]+demo[demo.index('cmp:()=>'):]
    return install(s,tracks,"const shop=(()=>{\n"+demo+"\nreturn {S,ask,set,n10,n100,c1}})();\n"+SHOP)

SHOP=r"""
function bookFrame(e,t,p,st,rods,column){
 const h=e>=14,at=cues(p.n,t),a=at.time;
 const stage={1:'open',2:'q1',3:'p1',4:'e1',13:'a1',14:'q2',15:'e2',23:'cmp'}[e];
 if(stage&&!(e===15&&at.yes('就是两张'))){
  let art=shop.S[stage]();
  if(e===3&&!at.yes('一次买'))art=art.replace(/<rect x="85" y="240"[^>]*>/,'');
  if(e===13&&!at.yes('验一验'))art=art.replace(/<text [^>]*y="335".*$/,'');
  return put(0,46,art,.9)
 }
 const top=put(0,-8,shop.ask(h),.9);
 const showCash=(cfg,flash=false)=>rods(cfg,t,st,flash);
 const money=(k,params={})=>({...p,k,opening:-5,ready:-4,move:-3,stop:-2,...params});
 let left='',right='',bright=false;
 const ask=h?'十位上的1除以2，不够商1，怎么办？':'十位上的0除以2，商是几？';
 const question=box(9,166,451,135,'#fff1ee',red,14,3)
   +text(234,204,h?'十位上的1除以2，':'十位上的0除以2，',33,red)
   +text(234,259,h?'不够商1，怎么办？':'商是几？',33,red);
 const note=(str,y=256)=>line(y,str,33,red,688,389);
 const next=(k,point=false)=>column({...p,k,drop:0,write:999,product:999,diff:999,equals:999,point},t,st,false,!point);
 if(e===5||e===15){
  left=showCash(money(0,{move:999,stop:1000,places:e===5?[a('百位'),a('十位'),a('个位')]:[a('两张'),a('一张十'),a('六个')]}));
  right=note(h?'1张10元':'10元的一张也没有')+text(690,337,p.num+'÷2＝？',43,blue);bright=true
 }else if(e===6||e===16){
  const one=e===16&&at.yes('可是');
  if(one){
   left=showCash(money(1,{move:999,stop:1000}),true);
   right=next(1,true)+note('1张10元，2套怎么分？',423)
  }else if(e===6&&at.yes('再分')){
   left=showCash(money(2,{move:a('再分'),stop:a('每套分到四')}));right=note('8个1元分成2份')
  }else{
   left=showCash(p);right=note(e===6&&at.yes('没有')?'每套0张10元':'先分100元的')
  }
  bright=true
 }else if(e===17){
  left=showCash({...p,point:t<p.opening});right=next(1,t<p.opening)+note(t<p.opening?'还剩1张10元':t<p.ready?'1张10元＝10个1元':'10＋6＝16',432);bright=true
 }else{
  const redQ=[9,10,19,20].includes(e);
  let v=p;
  if([11,18,21].includes(e)&&t>=p.next)right=next(p.k+1,e===18);
  else right=column(v,t,st,e===21&&t>=p.diff,false);
  if(redQ){
   left=question;
   const point=h&&(e===19||t<a('位上写')||t>=a('这个一'));
   if(h)left+=put(235,94,point?'<g class="pulse">'+shop.n10+'</g>':shop.n10,1.28);
   if(h||t>=p.drop)right+=arrow(463,231,623,205,red,4);
   if((e===10||e===20)&&t>=p.write)left+=line(366,h?'十位写0，这个1还要接着分':'没有可分的，十位写0',30,green,230,446);
   if(h)right=column({...p,point},t,st,false,point)+(h?arrow(463,231,623,205,red,4):'')
  }else if(e===21){
   const open=a('落下六'),ready=a('合起来');
   left=showCash(money(2,{opening:open,ready,move:999,stop:1000,point:t>=p.diff}));
   bright=t>=p.diff
  }else{
   left=showCash(money(p.k));
   if(e===18&&t>=p.next){left=showCash(money(1,{move:999,stop:1000}),true);bright=true}
  }
 }
 return top+put(48,65,g(left,bright||[9,10,19,20].includes(e)?1:.5)+right,.89)
}
function ropeView(p,t,st,column){
 const {n,num,div}=p,first=num===650,c=cues(n,t);
 const k=n===30?0:first?1:0;
 const f=n===30?c.prog('五个百','够买'):n===31?c.prog('五个十是','够买')/3:n===38?c.prog('八个十','能买')/3:n===32||n===39?mix(1/3,1,c.prog(0,first?'三十根':'还有')):1;
 const split=n===31||n===38?c.prog('换成',first?'一共':'共二十四'):1;
 let left=circleGroups(num,div,k,split,f);
 const composing=[30,31,38,39].includes(n);
 const cfg=n===33&&t>=p.next?{...p,k:1,write:999,product:999,diff:999,equals:999,drop:0}:p;
 const flash=st[cfg.k].r>0&&t>=cfg.diff;
 if(n===31&&split===0||n===33&&flash)left=put(281,75,'<g class="pulse">'+shop.n100()+'</g>',.65)+list(5,i=>put(281+(i-2)*68,168,shop.n10,.66));
 if(n===41||n===42)left=put(280,211,'<g class="'+(flash?'pulse':'')+'">'+list(5,i=>put((i-2)*54,0,shop.c1))+'</g>')+text(280,312,'5＜8，剩5元',34,red);
 return line(26,first?'650元＝6张100元 5张10元':'245元＝2张100元 4张10元 5个1元',28,blue,235,446)
  +put(0,39,g(left,composing||flash?1:.46),.84)
  +line(421,first?(n===30?'500元买100根':n===31?'1张100元换成10张10元':'又买30根'):(n===38?'2张100元换成20张10元':'买30根，剩5元'),28,green,227,430)
  +g(column(cfg,t,st,flash,composing),composing?.35:1)
}
"""

def condensed(rows,tracks,n,num,div,start=None,finish=None,anchors=None,ks=None,compact=False,**extra):
    """原声一句讲多位时，按原声先后分段。在分句空隙中留足分棒和落笔时间。"""
    tr=Track(rows,n)
    def cue(w,default):
        if w is None:return default
        if isinstance(w,(int,float)):return w
        key=w.lstrip('~')
        assert key in tr.s,(n,w,tr.s)
        return tr.at(re.escape(key),default,w.startswith('~'))
    left=cue(start,0)
    last=cue(finish,tr.d-.09)
    parts=division(num,div)
    if ks is None:ks=range(len(parts))
    assert left<last and (anchors is None or len(ks)==len(anchors)),(n,start,finish,ks)
    begin=left
    for j,k in enumerate(ks):
        part,q,r,power=parts[k]
        opening=begin+(.84 if k==0 else .71)
        ready=opening+(1.4 if part>=10 else 0)
        drop=ready+(1 if part>=10 else 0)
        move=drop+(.45 if k else 0)
        stop=move+max(.6,(part-r)*(.39 if power else .17))
        raw=cue(anchors[j],0) if anchors else left+(last-left)*(j+.7)/len(ks)
        raw=min(last,max(left,raw))
        write=max(stop+1,raw+tr.shift)
        mul=write+.33
        diff=mul+2.04
        beginNext=diff+(.94 if r else .6)
        # 在下一段前最近的自然静音处停音；连读段落合并为一次停音。
        target=min(last,raw+.4)
        if tr.pauses and target<=tr.pauses[-1]['audio']+.15:
            add=max(0,beginNext-target-tr.shift)
            tr.shift+=add
            tr.pauses[-1]['end']+=add
            tr.pauses[-1]['shift']+=add
        else:
            tr.hold(target,beginNext)
        tr.frames.append(piece(num,div,k,begin=begin,opening=opening,ready=ready,drop=drop,
            move=move,stop=stop,write=write,mul=mul,outside=mul+.48,equals=mul+.92,
            product=mul+1.52,diff=diff,answer=diff+.53,compact=compact,**extra))
        begin=beginNext
    plan=tr.export()
    plan['start']=left
    if finish is not None:plan['end']=last+tr.shift
    tracks[n]=plan


def worked(rows,tracks,n,num,div,ks=None,anchors=None,**options):
    """课本练习沿用原话。用写商、口诀、余数三处为锚，按每道题的位数拆分。"""
    tr=Track(rows,n)
    parts=division(num,div)
    if ks is None:ks=range(len(parts))
    text=tr.s
    cuts=[0]
    if len(ks)>1:
        if anchors:
            for word in anchors:
                cuts.append(text.index(word,cuts[-1]+1))
        else:
            cuts.extend(m.start() for m in re.finditer('(?<=[，。])(?:拆|落下|换成|再换)',text))
        if len(cuts)!=len(ks):
            return condensed(rows,tracks,n,num,div,ks=ks,**options)
    cuts.append(len(text))
    begin=0
    for j,k in enumerate(ks):
        lo,hi=cuts[j:j+2]
        words=text[lo:hi]
        part,q,r,power=parts[k]
        def time(pattern,fallback,last=False):
            matches=list(re.finditer(pattern,words))
            if not matches:return fallback
            return tr.ts[lo+matches[-1 if last else 0].start()]
        end=tr.ts[hi] if hi<len(text) else tr.d
        first=tr.ts[lo]
        mul=time('[一二三四五六七八九零]乘[一二三四五六七八九零]',None)
        raw=time('[百十个]位[上也改]?[写商]|改写|每份|每集再|各得|各分',mul if mul is not None else first+(end-first)*.46,True)
        if mul is not None:raw=min(mul,raw)
        opening=max(begin+(.68 if k else 1),time('拆|换|不够',first)+tr.shift)
        ready=opening+(1.32 if part>=10 else 0)
        drop=max(ready+(1 if part>=10 else 0),time('落下',first)+tr.shift)
        move=max(drop+(.38 if k else 0),raw+tr.shift-1.8)
        stop=move+max(.58,(part-r)*(.41 if power else .18))
        tr.hold(raw,stop+1)
        write=raw+tr.shift
        if mul is not None:
            m=mul+tr.shift
            outside=time('(?<=乘)[一二三四五六七八九零]',mul+.44)+tr.shift
            equals=max(outside+.25,time('等于|得|用掉|分掉',mul+.82)+tr.shift)
            equals=min(equals,outside+.66)
        else:
            m=write+.24
            outside=m+.48
            equals=m+.92
        product=equals+.56
        diff=max(product+.5,time('还剩|剩[一两二三四五六七八九]|正好分完|没剩|余[一两二三四五六七八九]',first,True)+tr.shift)
        answer=diff+.49
        tr.hold(max(raw,end-.13),answer+.37)
        beginNext=max(answer+.37,end+tr.shift)
        tr.frames.append(piece(num,div,k,begin=begin,opening=opening,ready=ready,drop=drop,
            move=move,stop=stop,write=write,mul=m,outside=outside,equals=equals,
            product=product,diff=diff,answer=answer,**options))
        begin=beginNext
    tracks[n]=tr.export()

def practice_tracks(name,s,rows,tracks):
    def series(n,num,div,**kw):
        for k in range(len(division(num,div))):
            worked(rows,tracks,n+k,num,div,[k],**kw)
    if name=='练习三':
        for n,(v,d) in enumerate([(26,2),(34,2),(93,3),(51,3),(88,4),(56,4),(77,7),(98,7)],2):
            worked(rows,tracks,n,v,d)
        for n,v,d,k in [(12,68,4,0),(13,68,4,1),(15,48,4,0),(16,48,4,1),(120,798,6,2),(124,262,4,1)]:
            worked(rows,tracks,n,v,d,[k])
        # 保留找错、补格与课本原图，改正后再看完整的一步。
        for n,word in [(13,'拆两捆'),(15,'看看四捆'),(124,'二十个一')]:
            tracks[n]['start']=Track(rows,n).at(word)
        tracks[12]['end']=Track(rows,12).at('左边')+sum(a['end']-a['start'] for a in tracks[12]['pauses'])
        worked(rows,tracks,14,99,3,note='算对了')
        import ast
        plans=ast.literal_eval(s.split(' const plans=',1)[1].split(';',1)[0].replace('null','None'))
        for n,v,d,*_ in plans:
            each=n in (65,74,77,81,84,99,101,103,105,108)
            series(n,v,d,groups=each,money=n in (70,74,77,99,101,103,105,108),
                   units=['箱','排','百箱'] if n==65 else None)
        for n,word in [(20,'四十五'),(22,'每小段'),(78,'三十四'),(109,'二十九'),(120,'乘回去')]:
            tr=tracks[n]
            tr['end']=max(tr['frames'][-1]['diff']+.25,Track(rows,n).at(word)+tr['duration']-rows[n]['d'])
    elif name=='练习四':
        import ast
        table=ast.literal_eval(s.split("let a='',table=",1)[1].split(';',1)[0])
        for n,v,d,*unit in table:
            series(n,v,d,compact=True,money=unit==['元'])
        series(58,90,5,groups=True)
        series(61,950,5,groups=True,compact=True)
        for n in (149,150):
            worked(rows,tracks,n,350,4,[0])
    elif name=='练习五':
        tr=Track(rows,16)
        tr.frames=[piece(150,6,0,intro=True,opening=tr.at('换成'),ready=tr.at('合成'),move=999,stop=1000)]
        tracks[16]=tr.export()
        series(17,150,6,groups=True)
        tracks[17]['frames'][0]['opened']=True
        series(22,756,3)
        series(27,252,4)
        series(45,96,3,groups=True)
    elif name=='练习七':
        for n,v,d,cuts in [
            (2,84,6,['拆成']),(3,576,6,['拆成三十']),
            (4,906,3,['没有','六根']),(5,800,5,['拆成','没有']),
            (6,418,4,['一捆不够','拆成']),(7,985,7,['拆成','五根不够'])]:
            worked(rows,tracks,n,v,d,anchors=cuts,compact=True)
    else:raise ValueError(name)

if __name__=='__main__':
    for course in sys.argv[1:]:build(course)

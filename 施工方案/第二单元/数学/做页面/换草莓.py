# python3 -B 做页面/换草莓.py 解决问题1 …：把数学预览页里的汤圆换成草莓，口型按录音对。喊名字的句子用 录音_草莓/<编号>.mp3（没录好就先不换那句）。可反复跑
import sys,os,re,json,base64,hashlib
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));P=H+'/../../人物形象/';sys.path[:0]=[P,H+'/做页面']
import 口型,取台词 as Q
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
pic=lambda n:'data:image/png;base64,'+base64.b64encode(open(P+f'Q版零件/{n}.png','rb').read()).decode()
CF=H+'/做页面/口型_草莓.json';C=json.load(open(CF,encoding='utf-8')) if os.path.exists(CF) else {}
def svg(box,id=''): return f'<svg viewBox="{box}" class="cm" aria-label="草莓老师"{id}><g transform="translate(876 0) scale(-1 1)"><image href="{pic("身体")}" width="876" height="710"/>'+''.join(f'<image class="tm{n}" href="{pic("嘴%d"%n)}" x="377" y="339" width="130" height="95" opacity="0"/>' for n in (1,2,3))+f'<image class="tb" href="{pic("眨眼")}" x="330" y="255" width="230" height="90" opacity="0"/></g></svg>'
for name in sys.argv[1:]:
    f=f'{H}/数学_{name}.html';s=open(f,encoding='utf-8').read();i=s.index('[',s.index('D='));D,n=json.JSONDecoder().raw_decode(s[i:]);miss=[]
    for r in D:
        if r and '汤圆' in r['s']:
            q=Path(H)/'录音_草莓'/(r['id']+'.mp3')
            if not q.exists(): miss.append(r['id']);continue
            r['s']=r['s'].replace('汤圆','草莓');r['file']='录音_草莓/'+r['id']+'.mp3';m=Q.measure(q,r['s']);r.update(m if isinstance(m,dict) else dict(zip(('d','lip','times'),m)))
    def one(r):
        g=hashlib.md5(open(H+'/'+r['file'],'rb').read()+r['s'].encode()).hexdigest()[:10]
        if g not in C:
            try: C[g]=口型.mouth(H+'/'+r['file'],r['s'])
            except Exception as x: return r['id']+repr(x)[:80]
        r['m']=C[g]
    with ThreadPoolExecutor(4) as X: bad=[x for x in X.map(one,[r for r in D if r and r.get('file') and not r.get('silent')]) if x]
    json.dump(C,open(CF,'w',encoding='utf-8'),ensure_ascii=False)
    s=s[:i]+json.dumps(D,ensure_ascii=False)+s[i+n:]
    if 'class="cm"' in s and 'scale(-1 1)"><image href' not in s:   # 旧版小杆子朝外：换成朝黑板
        for k,box in (('vty','245 60 480 645'),('vcty','238 60 372 415')):
            a=s.index(f'<div class="{k}"><svg');a=s.index('<svg',a);b=s.index('</svg>',a)+6;s=s[:a]+svg(box)+s[b:]
        assert s.count('.vty{width:21%;left:0;bottom:14.5%}')==1
        s=s.replace('.vty{width:21%;left:0;bottom:14.5%}','.vty{width:21%;left:0;bottom:13.6%}')
    if 'class="cm"' not in s:
        for k,box in (('vty','245 60 480 645'),('vcty','238 60 372 415')):
            a=s.index(f'<div class="{k}"><svg');a=s.index('<svg',a);b=s.index('</svg>',a)+6;assert s[a:b].count('<svg')==1;s=s[:a]+svg(box)+s[b:]
        def rep(x,y):
            global s
            assert s.count(x)==1,(s.count(x),x[:70]);s=s.replace(x,y)
        rep("teacher=$('.vty .ty')","teacher=$('.vty .cm')")
        a=s.index(" teacher.setAttribute('data-m',j||!amp");b=s.index("\n",s.index("teacher.querySelector('.wave').style.transform=",a))
        s=s[:a]+""" const mm=!speaking||j?0:D[n].m?+D[n].m[Math.floor((t+.03)*25)]||0:amp?[1,2,1,3][Math.floor(t*7)%4]:0,now=performance.now()/1000;
 for(const k of [1,2,3])teacher.querySelector('.tm'+k).setAttribute('opacity',k===mm?1:0);
 teacher.querySelector('.tb').setAttribute('opacity',now%3.9<.14?1:0);
 teacher.style.transform='translateY('+(Math.sin(now*1.6)*.6)+'%) rotate('+(speaking?Math.sin(now*2)*.7:0)+'deg)';"""+s[b:]
        rep("teacher.setAttribute('data-m','rest');","for(const k of [1,2,3])teacher.querySelector('.tm'+k).setAttribute('opacity',0);")
        k=s.index('</style>');s=s[:k]+"\n.vty{width:21%;left:0;bottom:13.6%}.vty .cm{transform-origin:50% 100%}\n@media(max-width:600px) and (orientation:portrait){.vty{width:17%;left:1%}}\n"+s[k:]
    # 开头页、结尾页的头像：和换之前一样小
    if '#home .cm{' not in s: k=s.index('</style>');s=s[:k]+'\n#home .cm{width:min(21vh,174px);display:block;margin:0 auto 12px}\n'+s[k:]
    s=s.replace('汤圆老师讲','草莓老师讲')
    import 除号;s=除号.fix(s)
    open(f,'w',encoding='utf-8').write(s);print(name,'好，还没录',miss,'口型没算出',bad,'剩旧名',len(re.findall('汤圆',re.sub('"who": "汤圆"','',s))))

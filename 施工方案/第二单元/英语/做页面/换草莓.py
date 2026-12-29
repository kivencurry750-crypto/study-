# python3 -B 做页面/换草莓.py PartA课文 …：英语预览页的汤圆换成草莓，口型按录音对。开场白用 录音_草莓/<编号>.mp3。讲课内容不动，可反复跑；生成A/B/C.py 重跑后要再跑
import sys,os,re,json,base64,hashlib
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';P=H+'../../人物形象/';sys.path[:0]=[P,H+'../../第一单元/英语/做页面']
import 口型,音频 as au
from concurrent.futures import ThreadPoolExecutor
CF=H+'做页面/口型_草莓.json';C=json.load(open(CF,encoding='utf-8')) if os.path.exists(CF) else {}
pic=lambda n:'data:image/png;base64,'+base64.b64encode(open(P+f'Q版零件/{n}.png','rb').read()).decode()
svg=lambda box:f'<svg viewBox="{box}" class="cm" aria-label="草莓老师"><g transform="translate(876 0) scale(-1 1)"><image href="{pic("身体")}" width="876" height="710"/>'+''.join(f'<image class="tm{n}" href="{pic("嘴%d"%n)}" x="377" y="339" width="130" height="95" opacity="0"/>' for n in (1,2,3))+f'<image class="tb" href="{pic("眨眼")}" x="330" y="255" width="230" height="90" opacity="0"/></g></svg>'
def one(r):
    if not r or not r.get('file') or r.get('j'): return
    p=H+r['file'].split('?')[0];g=hashlib.md5(open(p,'rb').read()+r['s'].encode()).hexdigest()[:10]
    if g not in C:
        try: C[g]=口型.mouth(p,r['s'])
        except Exception as x: return r['s'][:14]+repr(x)[:50]
    r['m']=C[g]
for name in sys.argv[1:]:
    f=f'{H}英语_{name}.html';s=open(f,encoding='utf-8').read();i=s.index('const D=')+8;D,n=json.JSONDecoder().raw_decode(s[i:]);miss=[]
    for r in D:
        if r and '汤圆' in r['s']:
            q=f"录音_草莓/{r['id']}.mp3"
            if not os.path.exists(H+q): miss.append(r['id']);continue
            r['s']=r['s'].replace('汤圆','草莓');r['board']=r['board'].replace('汤圆','草莓');r['d'],r['lip'],r['times']=au.info(H+q,r['s']);r['file']=q+'?v=%d'%os.path.getmtime(H+q)
    with ThreadPoolExecutor(4) as X: bad=[x for x in X.map(one,D) if x]
    json.dump(C,open(CF,'w',encoding='utf-8'),ensure_ascii=False)
    s=s[:i]+json.dumps(D,ensure_ascii=False,separators=(',',':'))+s[i+n:]
    if 'class="cm"' not in s:
        for k,box in (('vty','245 60 480 645'),('vcty','238 60 372 415')):
            a=s.index(f'<div class="{k}"><svg');a=s.index('<svg',a);b=s.index('</svg>',a)+6;assert s[a:b].count('<svg')==1;s=s[:a]+svg(box)+s[b:]
        def rep(x,y,c=1):
            global s
            assert s.count(x)==c,(s.count(x),x[:70]);s=s.replace(x,y)
        rep("teacher=$('.vty .ty')","teacher=$('.vty .cm')")
        a=s.index(" teacher.setAttribute('data-m',j||!amp");b=s.index("\n",s.index("teacher.querySelector('.wave').style.transform=",a))
        s=s[:a]+""" const mm=!speaking||j?0:D[n].m?+D[n].m[Math.floor((t+.03)*25)]||0:amp?[1,2,1,3][Math.floor(t*7)%4]:0,now=performance.now()/1000;
 for(const k of [1,2,3])teacher.querySelector('.tm'+k).setAttribute('opacity',k===mm?1:0);
 teacher.querySelector('.tb').setAttribute('opacity',now%3.9<.14?1:0);
 teacher.style.transform='translateY('+(Math.sin(now*1.6)*.6)+'%) rotate('+(speaking?Math.sin(now*2)*.7:0)+'deg)';"""+s[b:]
        s=s.replace("teacher.setAttribute('data-m','rest');","for(const k of [1,2,3])teacher.querySelector('.tm'+k).setAttribute('opacity',0);")
        k=s.index('</style>');s=s[:k]+"\n.vty{width:21%;left:0;bottom:13.6%}.vty .cm{transform-origin:50% 100%}\n@media(max-width:600px) and (orientation:portrait){.vty{width:17%;left:1%}}\n#home .cm{width:min(21vh,174px);display:block;margin:0 auto 12px}\n"+s[k:]
    s=s.replace('汤圆老师讲','草莓老师讲')
    open(f,'w',encoding='utf-8').write(s);print(name,'还没录',miss,'口型没算出',bad,'剩旧名',[s[m.start()-20:m.start()+10] for m in re.finditer('汤圆|包子',s)])

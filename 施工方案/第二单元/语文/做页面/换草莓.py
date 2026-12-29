# python3 -B 做页面/换草莓.py 口语交际 …：语文预览页的汤圆换成草莓（小杆子朝黑板，口型按录音对）。喊名字的句子用 录音_草莓/<原文件名>。可反复跑
import sys,os,re,json,base64,hashlib
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));P=H+'/../../人物形象/';sys.path[:0]=[P,H+'/../../../施工方案/第一单元/英语/做页面']
import 口型
from 音频 import pcm,rms,SR
from concurrent.futures import ThreadPoolExecutor
pic=lambda n:'data:image/png;base64,'+base64.b64encode(open(P+f'Q版零件/{n}.png','rb').read()).decode()
CF=H+'/做页面/口型_草莓.json';C=json.load(open(CF,encoding='utf-8')) if os.path.exists(CF) else {}
def svg(box): return f'<svg viewBox="{box}" class="cm" aria-label="草莓老师"><g transform="translate(876 0) scale(-1 1)"><image href="{pic("身体")}" width="876" height="710"/>'+''.join(f'<image class="tm{n}" href="{pic("嘴%d"%n)}" x="377" y="339" width="130" height="95" opacity="0"/>' for n in (1,2,3))+f'<image class="tb" href="{pic("眨眼")}" x="330" y="255" width="230" height="90" opacity="0"/></g></svg>'
def chars(a,s):   # 每个字开口的时刻：标点对上录音里的停顿，段内按字均分
    k=240;e=[rms(a[i:i+k]) for i in range(0,len(a)-k,k)];m=max(e);on=[v>m*.05 for v in e];b=on.index(True);z=len(on)-on[::-1].index(True)
    q=[];i=b
    while i<z:
        if not on[i]:
            j=i
            while not on[j]: j+=1
            q.append((j-i,i,j));i=j
        else: i+=1
    parts=[x for x in re.split(r'(?<=[，。！？；：])',s) if x];g=sorted(sorted(q,reverse=True)[:len(parts)-1],key=lambda x:x[1]);assert len(g)==len(parts)-1
    st=[b]+[x[2] for x in g];en=[x[1] for x in g]+[z];c=[]
    for x,u,v in zip(parts,st,en):
        n=len(x)-1 if x[-1] in '，。！？；：' else len(x);c+=[round((u+(v-u)*i/n)/100,3) for i in range(n)]+[round(v/100,3)]*(len(x)-n)
    return c,[round((y-x)/100,2) for x,y in zip(st,en)]
for name in sys.argv[1:]:
    f=f'{H}/语文_{name}.html';s=open(f,encoding='utf-8').read();i=s.index('const D=')+8;D,n=json.JSONDecoder().raw_decode(s[i:]);miss=[]
    for k,r in D.items():
        if '汤圆' in r['s']:
            q='录音_草莓/'+os.path.basename(r['file']).split('?')[0]
            if not os.path.exists(H+'/'+q): miss.append(k);continue
            r['s']=r['s'].replace('汤圆','草莓');a=pcm(H+'/'+q);r['file']=q;r['d']=round(len(a)/SR,3);r['c'],seg=chars(a,r['s']);print('每段秒数',seg)
            w=int(.08*SR);e=[rms(a[x:x+w]) for x in range(0,len(a),w)];m=max(e);r['lip']=''.join(str(min(4,int(v/m*8))) if v>m*.05 else '0' for v in e)
    def one(r):
        p=H+'/'+r['file'].split('?')[0];g=hashlib.md5(open(p,'rb').read()+r['s'].encode()).hexdigest()[:10]
        if g not in C:
            try: C[g]=口型.mouth(p,r['s'])
            except Exception as x: return r['file']+repr(x)[:80]
        r['m']=C[g]
    with ThreadPoolExecutor(4) as X: bad=[x for x in X.map(one,D.values()) if x]
    json.dump(C,open(CF,'w',encoding='utf-8'),ensure_ascii=False)
    s=s[:i]+json.dumps(D,ensure_ascii=False)+s[i+n:]
    if 'class="cm"' not in s:
        for k,box in (('vty','245 60 480 645'),('vcty','238 60 372 415')):
            a=s.index(f'<div class="{k}"><svg');a=s.index('<svg',a);b=s.index('</svg>',a)+6;assert s[a:b].count('<svg')==1;s=s[:a]+svg(box)+s[b:]
        def rep(x,y):
            global s
            assert s.count(x)==1,(s.count(x),x[:70]);s=s.replace(x,y)
        rep("teacher=$('.vty .ty')","teacher=$('.vty .cm')")
        a=s.index(" teacher.setAttribute('data-m',!amp");b=s.index("\n",s.index("teacher.querySelector('.wave').style.transform=",a))
        s=s[:a]+""" const mm=!live||board.querySelector("[data-voice]")?0:D[n].m?+D[n].m[Math.floor((t+.03)*25)]||0:amp?[1,2,1,3][Math.floor(t*7)%4]:0,now=performance.now()/1000;
 for(const k of [1,2,3])teacher.querySelector('.tm'+k).setAttribute('opacity',k===mm?1:0);
 teacher.querySelector('.tb').setAttribute('opacity',now%3.9<.14?1:0);
 teacher.style.transform='translateY('+(Math.sin(now*1.6)*.6)+'%) rotate('+(amp?Math.sin(now*2)*.7:0)+'deg)';"""+s[b:]
        rep("teacher.setAttribute('data-m','rest');","for(const k of [1,2,3])teacher.querySelector('.tm'+k).setAttribute('opacity',0);")
        k=s.index('</style>');s=s[:k]+"\n.vty{width:21%;left:0;bottom:13.6%}.vty .cm{transform-origin:50% 100%}\n@media(max-width:600px) and (orientation:portrait){.vty{width:17%;left:1%}}\n"+s[k:]
    # 开头页、结尾页的头像：小一点
    if '#face .cm{' not in s: k=s.index('</style>');s=s[:k]+'\n#face .cm{width:min(21vh,174px);display:block;margin:0 auto 12px}\n'+s[k:]
    s=s.replace('汤圆老师讲','草莓老师讲')
    open(f,'w',encoding='utf-8').write(s);print(name,'好，还没录',miss,'口型没算出',bad,'剩旧名',s.count('汤圆'))

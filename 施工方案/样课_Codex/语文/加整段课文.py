# 给《荷花》样课加“整段课文”：每段先读整段，讲解时课文一直在上面，讲到哪标到哪。
# 用法：python3 -B 加整段课文.py 改前.html 输出.html     （改前文件在 备份/2026-12-26_语文加整段课文前/）
import sys,json,re,os,wave,array,subprocess,tempfile
H=os.path.dirname(os.path.abspath(__file__))+'/'; V=H+'../../样课_配音/荷花课文朗读/'
s=open(sys.argv[1],encoding='utf-8').read(); T=json.load(open(V+'文字.json',encoding='utf-8'))
def sub(a,b):
    global s; assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
def timing(f,text):
    w=tempfile.mktemp('.wav'); subprocess.run(['afconvert','-f','WAVE','-d','LEI16@24000','-c','1',f,w],check=True)
    b=open(w,'rb').read(); os.remove(w); i=b.index(b'data')+8; x=array.array('h',b[i:i+(len(b)-i)//2*2]); d=len(x)/24000
    N=240; e=[max(abs(v) for v in x[k:k+N]) for k in range(0,len(x)-N,N)]; quiet=[v<450 for v in e]
    gaps=[];k=0
    while k<len(e):
        if quiet[k]:
            j=k
            while j<len(e) and quiet[j]: j+=1
            if j-k>=7: gaps.append((k/100,j/100))
            k=j
        else: k+=1
    a=gaps.pop(0)[1] if gaps and gaps[0][0]<.05 else 0.; z=gaps.pop()[0] if gaps and gaps[-1][1]>d-.05 else d
    parts=re.findall(r'[^，。；！？…：]+[，。；！？…：]+',text); assert ''.join(parts)==text
    n=[len(re.sub(r'[，。；！？…：]','',p)) for p in parts]; m=len(parts)-1
    assert len(gaps)>=m,(f,'停顿不够',len(gaps),m)
    # 从所有停顿里挑 m 个当作标点处，让每一小句的语速最接近
    voice=lambda p,q:q-p
    rate=(z-a-sum(sorted((g[1]-g[0] for g in gaps),reverse=True)[:m]))/sum(n)
    INF=1e9; best=[[INF]*(len(gaps)+1) for _ in range(m+2)]; back={}
    G=[(None,a)]+gaps
    best[0][0]=0
    for p in range(1,m+1):
        for g in range(1,len(G)):
            for h in range(g):
                if best[p-1][h]<INF:
                    c=best[p-1][h]+(G[g][0]-G[h][1]-n[p-1]*rate)**2/n[p-1]-(1.2 if parts[p-1][-1] in '。！？' else .25)*min(1,G[g][1]-G[g][0])
                    if c<best[p][g]: best[p][g]=c; back[p,g]=h
    g=min((best[m][g]+(z-G[g][1]-n[m]*rate)**2/n[m],g) for g in range(len(G)) if best[m][g]<INF)[1]
    cut=[]
    for p in range(m,0,-1): cut.append(G[g]); g=back[p,g]
    cut.reverse(); st=[a]+[c[1] for c in cut]; en=[c[0] for c in cut]+[z]; C=[]
    for p,q,b0,e0 in zip(parts,n,st,en):
        k=0
        for ch in p:
            C.append(round(b0+(e0-b0)*min(k,q)/q,3)); k+=ch not in '，。；！？…：'
    lip=''.join(str(min(4,int(max(e[int(k*8):int(k*8)+8] or [0])/2600+.5))) for k in range(int(d/.08)+1))
    if '-v' in sys.argv: print('停顿',[(round(q0,2),round(q1,2)) for q0,q1 in gaps])
    print(os.path.basename(f),round(d,2),[(p[:4],round(x1,2),round(y1,2),round((y1-x1)/q,3)) for p,x1,y1,q in zip(parts,st,en,n)])
    return dict(s=text,d=round(d,3),lip=lip,c=C)
new=[]
for i in range(5):
    t=T['L'][i]+T['P'][i]; f=V+f'H{58+i}.mp3'
    new.append(timing(f,t) if os.path.exists(f) else dict(s=t,d=len(t)*.24,lip='0',c=[round(k*.24,2) for k in range(len(t))]))
    new[-1]['a']=len(T['L'][i])
J=lambda o:json.dumps(o,ensure_ascii=False)
js=r'''
// ===== 整段课文：先读一遍；讲解时留在上面，讲到哪标到哪（和《燕子》一样的排法） =====
const PARA=@P@;
D.push(...@N@);
const PY={挨:'āi',蓬:'peng',胀:'zhàng',裳:'shang',蹈:'dǎo',蜻:'qīng',蜓:'tíng'};
// 每幅讲第几段、标哪几个字：[从哪个词起, 标的句子, 重点词]
const SPOT={7:[1,[0,'一进门就闻到一阵清香。','一进门']],8:[1,[0,'一进门就闻到一阵清香。','闻到一阵清香']],9:[1,[0,'我赶紧往荷花池边跑去。','赶紧 跑去']],10:[1,[0,'我赶紧往荷花池边跑去。','赶紧 跑去']],
 11:[2,[0,'荷花已经开了不少了。','不少']],12:[2,[0,'荷叶挨挨挤挤的，','挨挨挤挤']],13:[2,[0,'荷叶挨挨挤挤的，','挨挨挤挤']],
 14:[2,[0,'像一个个碧绿的大圆盘。','碧绿的大圆盘']],15:[2,[0,'荷叶挨挨挤挤的，像一个个碧绿的大圆盘。','像']],16:[2,[0,'荷叶挨挨挤挤的，像一个个碧绿的大圆盘。','荷叶 大圆盘']],17:[2,[0,'荷叶挨挨挤挤的，像一个个碧绿的大圆盘。','大圆盘']],18:[2,[0,'荷叶挨挨挤挤的，像一个个碧绿的大圆盘。','荷叶 大圆盘']],19:[2,[0,'像一个个碧绿的大圆盘。','碧绿']],
 20:[2,[0,'白荷花在这些大圆盘之间冒出来。','冒出来']],21:[2,[0,'白荷花在这些大圆盘之间冒出来。','冒出来']],22:[2,[0,'荷叶挨挨挤挤的，','挨挨挤挤'],['喜欢','白荷花在这些大圆盘之间冒出来。','冒']],
 23:[2,[0,'有的才展开两三片花瓣儿。有的花瓣儿全展开了，露出嫩黄色的小莲蓬。有的还是花骨朵儿，看起来饱胀得马上要破裂似的。','有的']],
 24:[2,[0,'有的才展开两三片花瓣儿。','展开两三片']],25:[2,[0,'有的才展开两三片花瓣儿。','才'],['再画第二朵','有的花瓣儿全展开了，露出嫩黄色的小莲蓬。','全展开了']],26:[2,[0,'有的花瓣儿全展开了，露出嫩黄色的小莲蓬。','嫩黄色的小莲蓬']],
 27:[2,[0,'有的还是花骨朵儿，看起来饱胀得马上要破裂似的。','花骨朵儿']],28:[2,[0,'有的还是花骨朵儿，看起来饱胀得马上要破裂似的。','饱胀']],31:[2,[0,'有的花瓣儿全展开了，露出嫩黄色的小莲蓬。','全展开了 露出']],
 36:[3,[0,'一朵有一朵的姿势。','姿势']],37:[3,[0,'看看这一朵，很美；看看那一朵，也很美。','很美 也']],38:[3,[0,'如果把眼前的一池荷花看作一大幅活的画，','一大幅活的画']],39:[3,[0,'那画家的本领可真了不起。','画家']],40:[3,[0,'那画家的本领可真了不起。','可真了不起']],
 42:[4,[0,'我忽然觉得自己仿佛就是一朵荷花，','仿佛']],43:[4,[0,'穿着雪白的衣裳，','雪白的衣裳']],44:[4,[0,'一阵微风吹过来，我就翩翩起舞，雪白的衣裳随风飘动。','翩翩起舞'],['往四周看','不光是我一朵，一池的荷花都在舞蹈。','一池的荷花']],
 45:[4,[0,'不光是我一朵，一池的荷花都在舞蹈。','一池的荷花'],['风过去','风过了，我停止了舞蹈，静静地站在那儿。','静静地']],46:[4,[0,'','' ],['蜻蜓','蜻蜓飞过来，告诉我清早飞行的快乐。','告诉我'],['小鱼','小鱼在脚下游过，告诉我昨夜做的好梦……','告诉我']],47:[4,[0,'小鱼在脚下游过，告诉我昨夜做的好梦……','……']],50:[4,[0,'小鱼在脚下游过，告诉我昨夜做的好梦……','小鱼在脚下游过'],['小鱼跟','小鱼在脚下游过，告诉我昨夜做的好梦……','告诉我昨夜做的好梦']],
 52:[2,[0,'白荷花在这些大圆盘之间冒出来。','冒出来'],['风一吹','一池的荷花都在舞蹈。','舞蹈',4]],53:[5,[0,'过了好一会儿，我才记起我不是荷花，我是在看荷花呢。','过了好一会儿 才记起']],54:[5,[0,'我才记起我不是荷花，我是在看荷花呢。','才记起']]};
function para(k,z,hot,key,py){                       // 画一段课文：z 字号，hot 标黄的句子，key 红字
 const txt='　　'+PARA[k-1],W=920,per=Math.floor(W/z),lh=z*(py?1.52:1.3),top=py?64:50,L=[];let cur='';
 for(const ch of txt){if(cur.length>=per&&!/[，。；！？…]/.test(ch)){L.push(cur);cur=''}cur+=ch}if(cur)L.push(cur);
 const from=hot?txt.indexOf(hot):-1,to=from+(hot||'').length;if(hot&&from<0)throw Error('课文里没有：'+hot);
 const red_=new Set;if(from>=0&&key)for(const w of key.split(' ')){const part=txt.slice(from,to);let i=-1,hit=0;while((i=part.indexOf(w,i+1))>=0){hit=1;for(let j=0;j<w.length;j++)red_.add(from+i+j)}if(!hit)throw Error('句子里没有：'+w)}
 let i=0,bg='',tt='',pp='';const x0=40;
 L.forEach((l,r)=>{const y=top+lh*r+z*.62;let a=-1,b=-1;
  [...l].forEach((ch,c)=>{const n=i+c;if(n>=from&&n<to&&from>=0){if(a<0)a=c;b=c}});
  if(a>=0){bg+=`<rect x="${x0+a*z-2}" y="${y-z*.62}" width="${(b-a+1)*z+4}" height="${z*1.2}" rx="6" fill="#fff0b8"/><path d="M${x0+a*z} ${y+z*.6}H${x0+(b+1)*z}" stroke="${red}" stroke-width="${z*.08}"/>`}
  const run=(cls,f)=>{const xs=[],cs=[];[...l].forEach((ch,c)=>{if(ch!=='　'&&f(i+c)){xs.push(x0+c*z);cs.push(ch)}});return cs.length?`<text x="${xs.join(' ')}" y="${y+z*.36}" font-size="${z}" ${cls}>${cs.join('')}</text>`:''};
  tt+=run(`fill="${ink}"`,n=>!red_.has(n))+run(`fill="${red}" font-weight="700"`,n=>red_.has(n));
  if(py)[...l].forEach((ch,c)=>{const q=ch==='翩'&&l[c-1]!=='翩'?'piān':ch==='挨'&&l[c-1]==='挨'?'':PY[ch];if(q)pp+=`<text x="${x0+c*z+z/2}" y="${y-z*.6}" font-size="${z*.36}" text-anchor="middle" fill="${green}">${q}</text>`});
  i+=l.length});
 const h=top+lh*L.length+(py?8:4);
 return [box(18,12,964,h-8,'#fffbf0','#ecd9ae',16,3)+`<text x="40" y="37" font-size="19" fill="#94602c">《荷花》第 ${k} 自然段</text>`+bg+tt+pp,h+6];
}
const READ=[[52,()=>park(0,0,1,true)],[43],[45,()=>pond()],[39],[52,()=>pond()]];
function readAll(n,t){
 const k=n-57,d=D[n],P=PARA[k-1];let j=-1;for(let q=d.a;q<d.c.length;q++)if(d.c[q]<=t+.05)j=q-d.a;
 let hot='';if(j>=0&&t<d.d-.05){let a=j,b=j;const E=/[，。；！？…]/;while(a>0&&!E.test(P[a-1]))a--;if(E.test(P[j])){a=j;while(a>0&&E.test(P[a]))a--;while(a>0&&!E.test(P[a-1]))a--}while(b<P.length-1&&!E.test(P[b]))b++;while(b<P.length-1&&E.test(P[b+1]))b++;hot=P.slice(a,b+1)}
 const [z,pic]=READ[k-1],[card,h]=para(k,z,hot,'',true);
 if(!pic)return g(card,`translate(0 ${Math.max(0,(560-h)/2-6)})`);
 const s=Math.min(.95,(552-h)/450);return card+art(pic(),500-400*s,h+2,s);
}
function frame(n,t){
 if(n>57)return readAll(n,t);
 const m=SPOT[n],a=frame0(n,t);if(!m)return a;
 const at_=k=>typeof k==='number'?k:D[n].c[D[n].s.indexOf(k)];
 let now=m[1];for(const r of m.slice(1))if(t>=at_(r[0]))now=r;
 const k=now[3]||m[0],z=[0,40,31,37,27.8,40][k],[card,h]=para(k,z,now[1],now[2],false),s=(558-h)/560;
 return card+g(a,`translate(${500-500*s} ${h}) scale(${s})`);
}
'''.replace('@P@',J(T['P'])).replace('@N@',J(new))
sub("function frame(n,t){\n let data=D[n],s=data.s;","function frame0(n,t){\n let data=D[n],s=data.s;")
sub("const $=q=>document.querySelector(q),vp=",js+"\nconst $=q=>document.querySelector(q),vp=")
sub("path=n=>(D[n].retake?","path=n=>(n>57?'../../样课_配音/荷花课文朗读/H':D[n].retake?")
sub("const seq=Array.from({length:57},(_,i)=>i+1).filter(i=>i!==30&&i!==49);","const seq=Array.from({length:57},(_,i)=>i+1).filter(i=>i!==30&&i!==49).flatMap(i=>({7:[58,7],11:[59,11],36:[60,36],42:[61,42],53:[62,53]}[i]||[i]));")
for a,b,t in [(7,58,'第 1 段 · 追'),(11,59,'第 2 段 · 荷'),(36,60,'第 3 段 · 一'),(42,61,'第 4 段 · 站'),(53,62,'第 5 段 · 回')]: sub(f"[{a},'{t}",f"[{b},'{t}")
sub("59:1.5","59:1.5") if s.count("59:1.5")==1 else None
sub("57:1.4}[n]??.35)","57:1.4,58:1.2,59:1.2,60:1.2,61:1.2,62:1.2}[n]??.35)")
sub("preview.codex.yw1.hehua.lesson3.v1","preview.codex.yw1.hehua.lesson3.v2")
open(sys.argv[2],'w',encoding='utf-8').write(s); print('写好',len(s))

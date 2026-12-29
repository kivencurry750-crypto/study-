# python3 -B 做页面/统一要求.py 课名… ：从 备份/20261227_其余数学页统一要求前 读，照数学统一要求改画面（录音、台词不动），可反复跑；跑完再跑 换草莓.py
# 公共部分（竖式、分小棒、验算一次只黄一处）写在这里；每课自己的题目条和改动写在 做页面/统一/课名.py（INFO、go(rep)）
import os,re,sys,json
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));R=H.split('/施工方案/')[0];rd=lambda p:open(p,encoding='utf-8').read()
K=rd(H+'/做页面/题目信息.js')
K=K[:K.index('// 题目信息：一直写在')]+K[K.index('function infoBar('):K.index('const HL=')]
K=K.replace("let x=450-sum/2;","const K=Math.min(1,880/sum);let x=-sum/2;").replace("return put(X,-31,box(","return put(450+X*K,-31,box(").replace("on?1.05:1)\n }).join('')","(on?1.05:1)*K)\n }).join('')")
K+="// 正在讲的那一处是 #ffe58a；有它的时候，别处的黄底一律退成浅蓝\nconst yi=h=>h.includes('#ffe58a')?h.replace(/<rect[^>]*>/g,m=>m.replace(/#ffe98a|#fff5ca|#fff3bd/,'#e3eeff').replace(/#efa525/,m.includes('#fff5ca')?'#a6cbea':'#efa525')):h;\n"
K+="const lit1=(x,y,w=46,h=50)=>box(x-w/2,y-h/2,w,h,'#ffe58a','none',10);\n"
SVG="""return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 500" width="900" height="500" role="img" aria-label="'+D[n].id+'">'+s+'</svg>'"""
SVG2="""const top=INFO.some(([a,b])=>n>=a&&n<=b)?-62:-31;return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 '+top+' 900 562" width="900" height="562" role="img" aria-label="'+D[n].id+'">'+s+'</svg>'"""
def one(k):
    s=rd(R+'/备份/20261227_其余数学页统一要求前/数学_%s.html'%k); S=[s]
    def rep(a,b,n=1,need=True):
        c=S[0].count(a)
        if not need and c==0: return
        assert c==n,(k,c,a[:110]); S[0]=S[0].replace(a,b)
    def rx(a,b,n=1):
        S[0],c=re.subn(a,lambda m:b,S[0],flags=re.S); assert c==n,(k,c,a[:90])
    ns={'步条':步条}; exec(rd(H+'/做页面/统一/%s.py'%k),ns)
    rep(SVG,SVG2)
    rep("function frame(n,t,state){",K+ns['INFO']+"\nfunction frame(n,t,state){LIT=0;HAS=INFO.some(([a,b])=>n>=a&&n<=b);let c={...cues(n,t),t},h=frame0(n,t,state,c),bar=infoBar(n,t,state==='preview');h=yi(h);return bar?h.replace(/<\\/svg>$/,bar+'</svg>'):h}\nfunction frame0(n,t,state,c){")
    rep("frames(groups,b,94,830,f===1?0:-1)","frames(groups,b,94,830,-1)")
    if 'function drawDivision(' in S[0]: 竖式(rep,rx)
    if 'function factPair(' in S[0]: rep("function factPair(","let HAS=0;\nfunction factPair(...a){return HAS?'':factPair0(...a)}\nfunction factPair0(")
    rep("f===1&&ones===1?0:-1","-1",1,False)
    rep("box(x+i*w/k,y-z/2,w/k-2,z,i<lit?gold:sky","box(x+i*w/k,y-z/2,w/k-2,z,i<lit?(lit>1?'#cfe2ff':gold):sky",1,False)
    if 'function strips(' in S[0]:
        exec(rd(H+'/做页面/统一/共用练习.py'),ns); ns['练习'](rep,rx)
    if 'const two=(()=>{' in S[0]: 分棒(rep)
    ns['go'](rep,rx)
    open(H+'/数学_%s.html'%k,'w',encoding='utf-8').write(S[0])
    查词(k,ns['INFO'],S[0]); print(k,'写好')
def 竖式(rep,rx):
    rep("tile(cx(j),cy(j),w-7,84,mark&&j===0)","tile(cx(j),cy(j),w-7,84,false)")
    rep("tile(x(j),y(j),dx-9,89,j===0)","tile(x(j),y(j),dx-9,89,false)")
    # 竖式：只亮正在讲的那个数，旁边写它是什么
    rep(",mid=697;",",mid=660;")
    i="""let rings='',labelAt="""; rx(r"let rings='',labelAt=.*?\n function mark\(j,end,val,c\)\{.*?\n \}\n","""let rings='',side='';
 const place='一十百千'[power];
 function mark(j,end,val,s,c=roles[1]){
  const half=(String(val).length-1)*26;
  rings=lit1(x(end)-half,y(j),half*2+46);side='<text x="'+(mid+(17+((len-1)/2)*52+42)*z)+'" y="'+(top+y(j)*z)+'" font-size="24" fill="'+c+'" dy=".34em">… '+s+'</text>'
 }
""")
    rx(r" if\(active===3\)\{\n  mark\(1.*?\n \}\n(?= const reveal)",""" if(active===3){
  if(t>=drop)mark(row,i,part,high?'共 '+part+' 个'+place:'有 '+part+' 个'+place);
  else if(high)mark(row,i-1,high,'剩下 '+high+' 个'+'一十百千'[power+1]);
  note=high?high+'个'+'一十百千'[power+1]+' 换成 '+high*10+u:'落下 '+digit;
  if(t>=drop&&split>.85)note=(high?high*10+' ＋ '+digit+' ＝ ':'')+part+u
 }else if(active===0){
  if(t>=write)mark(0,i,q,'每份 '+q+' 个'+place);
  else if(t>=drop||!k)mark(row,i,part,(k&&high?'共 ':'有 ')+part+' 个'+place);
  if(high&&split<.9)note=high+'个'+'一十百千'[power+1]+' 换成 '+high*10+u
 }else if(active===1){
  if(t>=mul)mark(row+1,i,prod,'分掉 '+prod+' 个'+place);else mark(0,i,q,'每份 '+q+' 个'+place)
 }else{
  if(t>=sub&&(r||k===arr.length-1))mark(row+2,i,r,r?(k===arr.length-1?'余 '+r:'剩下 '+r+' 个'+place):'正好分完');
  else if(t<sub)mark(row+1,i,prod,'分掉 '+prod+' 个'+place);
  note=part+' － '+prod+(t>=sub?' ＝ '+r:'')
 }
""")
    rep("put(mid,top,column+rings,z)","put(mid,top,rings+column,z)+side")
    rep("line(30,note,32,active===1?R:navy,278,520)","line(30,note,32,navy,opts.nx||278,opts.nx?300:520)")
    rep("r+'＜'+div,130,true,30)","r+'＜'+div,130,false,30)")
    rep("flash:q===0&&t>=write&&t-write<1.25&&Math.sin((t-write)*13)>0?i:-1","flash:-1")
    # 四步条：做到哪一步用蓝框，不用黄色
    a="j===active?'#ffe27a':'white',j===active?roles[1]:'#c7d3ea'"
    rep(a,"j===active?'#e3eeff':'white',j===active?roles[0]:'#c7d3ea'")
    rx(r"j===active\?roles\[1\]:'#788ba3'","j===active?roles[0]:'#788ba3'")
    # 验算：只亮正在乘的那个数，写出来以后亮得数；算式不写汉字
    rx(r"marks=oval\(ix,0,23,25.*?\n   if\(count>who\)marks\+=oval\(ix,133,23,24,'none',B,4\)","marks=count>who?lit1(ix,133):lit1(ix,0)")
    rep("marks=oval(53,190,23,23,'none',R,4)","marks=lit1(53,190)")
    rep("marks=oval(53-h,133,24+h,24,'none',B,4)","marks=lit1(53-h,133,48+2*h)")
    rx(r"(?:'每份 '\+q\+' × '\+div\+' 份'|'商 '\+q\+' × 除数 '\+div)\+\(done","q+' × '+div+(done")
    rep("'正好是被除数 '+num","'正好是原来的 '+num",1,False)
    rep("mult(q,div,count,carry,false,r,sum)+g(marks,merged>=.95?1:0)","g(marks,merged>=.95?1:0)+mult(q,div,count,carry,false,r,sum)")
def 步条(rep):      # 四步条换成“分东西”的说法
    rep("[...'商乘减落'].map","['每份几','分掉几','还剩几','合起来'].map"); rep("text(95+j*119,392,s,31,","text(95+j*119,392,s,27,")
def 分棒(rep):
    # 圈：同一刻只留最后讲到的一个，换成黄底
    rep("const ring=(x,y,c=R,w=27,h=30,o=1)=>op(o,`<ellipse cx=\"${x}\" cy=\"${y}\" rx=\"${w}\" ry=\"${h}\" fill=\"${c===R?'#ffe9e2':c===B?'#e2ecff':'#dff3ec'}\" stroke=\"${c}\" stroke-width=\"4\"/>`);",
        "const ring=(x,y,c=R,w=27,h=30,o=1)=>o>.05?`<rect class=\"rg\" x=\"${x-w}\" y=\"${y-h+3}\" width=\"${2*w}\" height=\"${2*h-6}\" rx=\"11\" fill=\"#ffe58a\"/>`:'';\nconst oneRing=s=>{const k=s.lastIndexOf('<rect class=\"rg\"');return s.replace(/<rect class=\"rg\"[^>]*>/g,(m,p)=>p===k?m:'')};")
    rep("return put(0,15,c[2](u,a))}","return put(0,15,(who==='ride'?x=>x:two.oneRing)(c[2](u,a)))}")
    rep(";return {C,form,",";return {C,oneRing,form,")
    rep("hot===i||hot===2?'#fff3c4':'#f4f8ff',hot===i||hot===2?O:S","hot===i||hot===2?'#e3eeff':'#f4f8ff',hot===i||hot===2?B:S")
    rep("j===i?Y:'#fff',j===i?R:'#c7d3ea',j===i?4:2,12)+T(96+j*118,398,c,26,j===i?R:'#8a96b0')","j===i?'#e3eeff':'#fff',j===i?B:'#c7d3ea',j===i?4:2,12)+T(96+j*118,398,c,26,j===i?B:'#8a96b0')")
    # 先讲份数，再讲每份
    rep("ring(X10,Y0,G,27,30,F(t,a[1]+1.6))+ring(628,Y1,R,27,30,F(t,a[1]+.4))","ring(628,Y1,R,27,30,F(t,a[1]+.4))+ring(X10,Y0,G,27,30,F(t,a[1]+1.6))")
    rep("ring(X1,Y0,G,27,30,F(t,a[2]+.2))+ring(628,Y1,R,27,30,F(t,a[1]+.2))","ring(628,Y1,R,27,30,F(t,a[1]+.2))+ring(X1,Y0,G,27,30,F(t,a[2]+.2))")
    rep("(l?ring(170,100,R,34,46):'')","''")
    rep("+op(Q,T(270,360,'屋里：被除数　门外：除数　屋顶：商',27,N))","")
    # 验算：算式下面不写汉字，关系写成整句
    rep("+op(F(t,a[3]+.3+i*.9),T(x[i],240,['每份的数','份数','总数'][i],26,c[i]))+op(F(t,a[4]+.3+i*.9),T(x[i],283,nm[i],30,c[i]))","")
    rep("T(735,345,'每份的数 × 份数 ＝ 总数',26,R))","T(735,275,'每份的数 × 份数 ＝ 总数',28,N))+op(F(t,a[4]+.4),T(735,330,'商 × 除数 ＝ 被除数',28,N))")
    rep("s+=T(x1+75,y[0],'每份 18',25,G,'start')+T(x1+75,y[1],'2 份',25,R,'start');","")
def 查词(k,info,s):
    i=s.index('[',re.search(r'\bD=\[',s).start());D,_=json.JSONDecoder().raw_decode(s[i:])
    for m in re.finditer(r'(\d+):((?:\[\[).*?\]\])',info):
        for w in re.findall(r"\[\d,'([^']+)'\]",m[2]):
            if w.lstrip('~') not in D[int(m[1])]['s']: print('  题目条找不到',k,m[1],w)
if __name__=='__main__':
    for k in sys.argv[1:]: one(k)

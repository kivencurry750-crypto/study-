# Let's spell 讲课部分（2026-12-28 同意的五步）：歌谣 → 找规律 → 比一比 → 做练习 → 跟读。由 单词教读打卡.py 的“拼读”调用
import re,os,array,math,wave,subprocess,tempfile
# 拆开拼（kevin 2026-12-28 同意）：单音和整词同一口气读，只把中间的空白剪短，不拉长不变声。词：用哪个录音，字母块，音标
PIN={'he':('录音_拼读拆开/he_1','h e','h iː'),'she':('录音_拼读拆开/she_1','sh e','ʃ iː'),'we':('录音_拼读拆开/we_1','w e','w iː'),'be':('录音_拼读拆开/be_1','b e','b iː'),'me':('录音_拼读拆开/me_1','m e','m iː'),'bed':('录音_拼读拆开/bed_1','b e d','b e d'),'leg':('录音_连读定稿/leg_2','l e g','l e g')}
SOFT={'h':.45,'ʃ':.6}   # 吹气的音放轻一点
def pin(w,H):
    src,L,I=PIN[w];L=L.split();I=I.split();SR=24000
    t=tempfile.mktemp('.wav');subprocess.run(['afconvert','-f','WAVE','-d','LEI16@24000','-c','1',H+src+'.mp3',t],check=True);b=open(t,'rb').read();os.remove(t);b=b[b.index(b'data')+8:];a=array.array('h',b[:len(b)//2*2])
    n=240;E=[math.sqrt(sum(v*v for v in a[i:i+n])/n) for i in range(0,len(a)-n,n)];th=max(sorted(E)[len(E)//8]*2.2,max(E)*.02);on=[i for i,e in enumerate(E) if e>th];G=[[on[0],on[0]]]
    for i in on[1:]:
        if i-G[-1][1]<=20: G[-1][1]=i
        else: G.append([i,i])
    G=[g for g in G if g[1]-g[0]>=2]; assert len(G)==len(L)+1,(w,G)
    o=[0]*int(.15*SR);at=[]
    for k,(x,y) in enumerate(G):
        p=a[max(0,x*n-480):(y+1)*n+1440]; m=max(abs(v) for v in p); g=24000*(SOFT.get(I[k],.9) if k<len(L) else 1)/m; q=720
        if k<len(L) and I[k]=='ʃ' and len(p)>.36*SR: p=p[:int(.36*SR)];q=2400
        p=[v*g for v in p]
        for i in range(192): p[i]*=i/192
        for i in range(min(q,len(p)//2)): p[-1-i]*=i/q
        at.append([round(len(o)/SR,2),round((len(o)+len(p))/SR,2)]); o+=[int(v) for v in p]+[0]*int((.4 if k<len(L)-1 else .55 if k<len(L) else .3)*SR)
    f=f'整词_打卡/拆_{w}.wav';z=wave.open(H+f,'wb');z.setparams((1,2,SR,0,'NONE',''));z.writeframes(array.array('h',o).tobytes());z.close()
    d=round(len(o)/SR,2);lip=['0']*(int(d/.08)+1)
    for x,y in at:
        for i in range(int(x/.08),min(len(lip),int(y/.08))): lip[i]='5'
    return dict(s=w,j=0,f=dict(k='pin',w=w,L=L,I=I,at=at),gap=.5,id='',board=w,d=d,lip=''.join(lip),times=[at[-1][0]]*len(w),file=f+'?v=%d'%os.path.getmtime(H+f))
def steps(new,D0,H):
    T=dict(re.findall(r'^(q\d)：(.+)$',open(H+'录音清单_拼读五步.txt',encoding='utf-8').read(),re.M))
    T2=dict(re.findall(r'^(q\d)：(.+)$',open(H+'录音清单_拼读五步2.txt',encoding='utf-8').read(),re.M))   # 第 4、5、7 句：说出 e 发“挨”还是“衣”
    q=lambda i,f,**k:new(f,T2.get(i,T[i]),f'录音_拼读五步{"2" if i in T2 else ""}/{i}.mp3',**k)
    S3=dict(re.findall(r'^(s\d)：([^（\n]+)',open(H+'录音清单_拼读拆开.txt',encoding='utf-8').read(),re.M)); s3=lambda i,f,**k:new(f,S3[i],f'录音_拼读拆开/{"s2b" if i=="s2" else i}.mp3',**k)
    o=lambda a,b:[dict(D0[n]) for n in range(a,b+1)]
    S=[q('q1',dict(k='sp0'))]; ch=[[1,'开始']]; wait={}
    def part(name,rows): ch.append([len(S)+1,name]); S.extend(rows)
    part('歌谣',o(5,12))
    part('找规律',[q('q2',dict(k='same')),q('q3',dict(k='line5'))]+[pin(w,H) for w in ('he','she','we','be','me')]+[s3('s1',dict(k='all5'))])
    part('比一比',[q('q4',dict(k='cmp')),pin('bed',H),pin('leg',H),s3('s2',dict(k='mid2')),q('q5',dict(k='cmp2'),gap=.8)])
    part('听一听，写数字',o(30,42)); wait[len(S)-12]='准备好了'
    part('圈一圈，写一写',[q('q6',dict(k='ee2'))]+o(47,54))
    part('小结',[q('q7',dict(k='sum7'))])
    return S,ch,wait
JS=r"""
// Let's spell 五步的画面
{const NE=[['he','他'],['she','她'],['we','我们'],['be','是'],['me','我']],last=(r,t,L)=>{let k=-1;L.forEach((s,i)=>{if(t>=o_at(r,s)-.05)k=i});return k};
// 红色的 e 一闪一闪
const fl=(h,t,on=1)=>on?h.replaceAll('<tspan fill="'+red+'">','<tspan fill="'+(Math.sin(t*9)>0?red:'#ff9d00')+'" stroke="'+red+'" stroke-width="'+(Math.sin(t*9)>0?0:2)+'">'):h;
const card=(x,y,w,h,s,on,t,z=64)=>box(x,y,w,h,on?'#ffe48a':'#f4effd',on?ORG:'none',22,5)+fl(eRed(x+w/2,y+h/2,s,z,{a:'middle',w:800}),t,on);
const mid=(x,y,s,z,on,t)=>{const [a,b]=s.split('e'),q=Math.sin(t*9)>0;return '<text x="'+x+'" y="'+y+'" text-anchor="middle" dy=".34em" font-size="'+z+'" font-weight="800" fill="'+ink+'" style="font-family:'+EN+'">'+a+'<tspan fill="'+(on&&!q?'#1f8a45':green)+'">e</tspan>'+b+'</text>'};
const song0=K.song;
Object.assign(K,{
 song(f,r,t,o){let n=-1;return song0(f,r,t,o).replace(/<tspan fill="#d84a2d">/g,m=>++n===f.i&&!r.cn?(Math.sin(t*9)>0?m:'<tspan fill="#ff9d00" stroke="#d84a2d" stroke-width="2">'):m)},
 same({},r,t){const L=['he,','she,','we,','be，'],k=last(r,t,L),all=t>=o_at(r,'最后都有');return L.map((s,i)=>i<=k||all?card(60+i*200,120,180,150,NE[i][0],all||i===k,t,76):'').join('')+(t>=o_at(r,'声音是一样')?en(450,350,'/iː/',64,{c:red,w:800})+zh(450,415,'最后的声音一样',32):'')},
 line5({},r,t){const a=t>=o_at(r,'五个词'),e=t>=o_at(r,'e 在最后'),z=t>=o_at(r,'就像念');return NE.map(([s,c],i)=>(i<4||t>=o_at(r,'me')-.05)?card(20+i*174,60,164,130,s,e||i===4&&!a,t,64)+zh(102+i*174,222,c,28):'').join('')+(e?box(150,262,600,92,'#fff3c9',ORG,22,4)+zh(330,308,'e 在最后，读长音',38)+en(640,308,'/iː/',52,{c:red,w:800}):'')+(z?en(330,410,'E',72,{c:red,w:800})+zh(530,410,'像念自己的名字',32):'')},
 cmp({},r,t){const k=last(r,t,['bed,','leg，','he,','we，']),b=t>=o_at(r,'he,')-.05,A=t>=o_at(r,'挨')-.05,B=t>=o_at(r,'衣')-.05;
  return box(40,30,400,400,'#eef7f6','none',28)+['bed','leg'].map((s,i)=>k>=i?(k===i||!b&&A?box(80,60+i*110,320,96,'#ffe48a',ORG,20,4):'')+mid(240,108+i*110,s,70,k===i||A&&!b,t):'').join('')+(t>=o_at(r,'e 在中间')?zh(240,310,'e 在中间',34):'')+(A?en(130,378,'/e/',50,{c:green,w:800})+zh(235,378,'挨',58)+box(300,368,44,20,green,'none',10):'')
   +(b?box(460,30,400,400,'#f4effd','none',28)+['he','we'].map((s,i)=>k>=i+2?card(500,60+i*110,320,96,s,k===i+2||B,t,70):'').join('')+(t>=o_at(r,'e 在最后')?zh(660,310,'e 在最后',34):'')+(B?en(550,378,'/iː/',50,{c:red,w:800})+zh(655,378,'衣',58)+box(705,368,130,20,red,'none',10):''):'')},
 cmp2({},r,t){const h=t>=o_at(r,'he，')-.05,b=t>=o_at(r,'bed')-.05,e1=t>=o_at(r,'挨。')-.05,e2=t>=o_at(r,'衣。')-.05,s=t>=o_at(r,'一个发挨'),l=t>=o_at(r,'一个发衣');return box(60,70,370,300,b&&!h||s&&!l?'#ffe48a':'#eef7f6',b&&!h||s&&!l?ORG:'none',28,5)+mid(245,170,'bed',110,b&&!h||s&&!l,t)+box(470,70,370,300,h&&!s||l?'#ffe48a':'#f4effd',h&&!s||l?ORG:'none',28,5)+fl(eRed(655,170,'he',110,{a:'middle',w:800}),t,h&&!s||l)
   +(e1?en(170,310,'/e/',52,{c:green,w:800})+zh(300,310,'挨',72):'')+(e2?en(585,310,'/iː/',52,{c:red,w:800})+zh(725,310,'衣',72):'')},
 // 拆开拼：读到哪个音，那个字母变大、标黄，下面出音标；最后字母靠拢，读整个词。sh 是一个音，一起亮
 pin(f,r,t){const n=f.L.length,k=f.at.findIndex(([a,b])=>t>=a-.05&&t<b+.12),W0=f.at[n][0],q=Math.max(0,Math.min(1,(t-W0+.42)/.36)),m=q*q*(3-2*q),mid=n>2,col=l=>l==='e'?(mid?green:red):ink,wd=f.L.map(l=>wid(l,1)*120),tot=wd.reduce((a,b)=>a+b,0),gapx=230,whole=t>=W0-.05;let x=450-tot/2,h='';
  if(whole)h+=box(450-tot/2-50,70,tot+100,180,'#ffe48a',ORG,28,5);
  f.L.forEach((l,i)=>{const near=x+wd[i]/2,far=450+(i-(n-1)/2)*gapx,cx=far+(near-far)*m,on=i===k&&!whole,z=on?144:120;x+=wd[i];
   if(!whole&&m<.05)h+=box(cx-95,70,190,180,on?'#ffe48a':'#f4effd',on?ORG:'none',28,5);
   h+='<text x="'+cx+'" y="160" text-anchor="middle" dy=".34em" font-size="'+z+'" font-weight="800" fill="'+col(l)+'" style="font-family:'+EN+'">'+l+'</text>';
   if(!whole&&t>=f.at[i][0]-.05)h+='<g opacity="'+(1-m)+'">'+en(cx,320,'/'+f.I[i]+'/',60,{c:col(l),w:800})+'</g>'});
  return h+(whole?en(450,320,'/'+f.I.join('')+'/',64,{c:ink,w:800}):'')},
 all5({},r,t){const z=t>=o_at(r,'最后都是')-.05,y=t>=o_at(r,'衣')-.05;return NE.map(([s],i)=>card(20+i*174,80,164,150,s,z,t,66)).join('')+(y?en(370,330,'/iː/',72,{c:red,w:800})+zh(540,330,'衣',84):'')},
 mid2({},r,t){const y=t>=o_at(r,'挨')-.05,d=t>=o_at(r,'短短')-.05;return ['bed','leg'].map((s,i)=>box(80+i*390,60,350,170,'#ffe48a',ORG,26,5)+mid(255+i*390,145,s,110,1,t)).join('')+zh(450,268,'e 在中间',36)+(y?en(370,350,'/e/',72,{c:green,w:800})+zh(530,350,'挨',84):'')+(d?box(610,338,50,24,green,'none',12):'')},
 ee2({},r,t){const a=t>=o_at(r,'e 在中间'),b=t>=o_at(r,'e 在最后');return zh(450,46,'听一听，圈一圈，写一写',34,VIO)+[['e','中间','左边',a&&!b,a],['-e','最后','右边',b,b]].map(([s,z,w,on,v],i)=>box(70+i*400,90,360,300,on?'#fff3c9':'#f4effd',on?ORG:'none',26,5)+en(250+i*400,180,s,110,{c:i?red:green,w:800})+(v?zh(250+i*400,290,'e 在'+z,36)+zh(250+i*400,344,'圈'+w+'的',32):'')).join('')},
 sum7({},r,t){const k=last(r,t,['he,','she,','we,','be,','me。']),b=t>=o_at(r,'e 在中间'),m=last(r,t,['bed,','leg。']);
  return box(30,24,840,200,'#f4effd','none',26)+zh(240,62,'e 在最后，发“衣”',32)+en(640,62,'/iː/',46,{c:red,w:800})+NE.map(([s],i)=>card(50+i*162,100,150,104,s,i===k&&!b,t,54)).join('')+(b?box(30,246,840,190,'#eef7f6','none',26)+zh(240,284,'e 在中间，发“挨”',32)+en(640,284,'/e/',46,{c:green,w:800})+['bed','leg'].map((s,i)=>(i===m?box(250+i*220,318,180,104,'#ffe48a',ORG,20,4):'')+mid(340+i*220,370,s,54,i===m,t)).join(''):'')}
})}
"""

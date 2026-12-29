# Let's spell 讲课部分（2026-12-28 同意的五步）：歌谣 → 找规律 → 比一比 → 做练习 → 跟读。由 单词教读打卡.py 的“拼读”调用
import re
def steps(new,D0,H):
    T=dict(re.findall(r'^(q\d)：(.+)$',open(H+'录音清单_拼读五步.txt',encoding='utf-8').read(),re.M))
    T2=dict(re.findall(r'^(q\d)：(.+)$',open(H+'录音清单_拼读五步2.txt',encoding='utf-8').read(),re.M))   # 第 4、5、7 句：说出 e 发“挨”还是“衣”
    q=lambda i,f,**k:new(f,T2.get(i,T[i]),f'录音_拼读五步{"2" if i in T2 else ""}/{i}.mp3',**k)
    o=lambda a,b:[dict(D0[n]) for n in range(a,b+1)]
    S=[q('q1',dict(k='sp0'))]; ch=[[1,'开始']]; wait={}
    def part(name,rows): ch.append([len(S)+1,name]); S.extend(rows)
    part('歌谣',o(5,12))
    part('找规律',[q('q2',dict(k='same')),q('q3',dict(k='line5'))])
    part('比一比',[q('q4',dict(k='cmp')),q('q5',dict(k='cmp2'),gap=.8)])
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
 ee2({},r,t){const a=t>=o_at(r,'e 在中间'),b=t>=o_at(r,'e 在最后');return zh(450,46,'听一听，圈一圈，写一写',34,VIO)+[['e','中间','左边',a&&!b,a],['-e','最后','右边',b,b]].map(([s,z,w,on,v],i)=>box(70+i*400,90,360,300,on?'#fff3c9':'#f4effd',on?ORG:'none',26,5)+en(250+i*400,180,s,110,{c:i?red:green,w:800})+(v?zh(250+i*400,290,'e 在'+z,36)+zh(250+i*400,344,'圈'+w+'的',32):'')).join('')},
 sum7({},r,t){const k=last(r,t,['he,','she,','we,','be,','me。']),b=t>=o_at(r,'e 在中间'),m=last(r,t,['bed,','leg。']);
  return box(30,24,840,200,'#f4effd','none',26)+zh(240,62,'e 在最后，发“衣”',32)+en(640,62,'/iː/',46,{c:red,w:800})+NE.map(([s],i)=>card(50+i*162,100,150,104,s,i===k&&!b,t,54)).join('')+(b?box(30,246,840,190,'#eef7f6','none',26)+zh(240,284,'e 在中间，发“挨”',32)+en(640,284,'/e/',46,{c:green,w:800})+['bed','leg'].map((s,i)=>(i===m?box(250+i*220,318,180,104,'#ffe48a',ORG,20,4):'')+mid(340+i*220,370,s,54,i===m,t)).join(''):'')}
})}
"""

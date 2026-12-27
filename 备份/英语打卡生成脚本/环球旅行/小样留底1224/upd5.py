import re,json
exec(open('/private/tmp/claude-501/s/971614960037/scratchpad/upd4.py',encoding='utf8').read().split("# 老师：")[0].split('defs=')[0]) if 0 else None
H='/Users/yulan/测试/三下预习/备份/英语打卡生成脚本/环球旅行/'
R='/Users/yulan/测试/三下预习/英语课本重画图/'
F={'z1':'人物-张鹏 挥手','a1':'人物-Amy 打招呼','z2':'人物-张鹏 侧身','a2':'人物-Amy 侧身','z3':'人物-张鹏 站着','a3':'人物-Amy 站着','m':'人物-teacher 老师','q':'人物-小调查 回答的男生',**{f'f{k}':f'国旗-{n}' for k,n in dict(cn='China 中国',uk='UK 英国',ca='Canada 加拿大',usa='USA 美国').items()},**{f's{k}':f'地标-{n}' for k,n in dict(cn='China 中国',uk='UK 英国',ca='Canada 加拿大',usa='USA 美国').items()}}
B={}
for k,n in F.items():
    s=open(R+n+'.svg',encoding='utf8').read().replace('\n','')
    vb=[float(v) for v in re.search(r'viewBox="([^"]+)"',s)[1].split()]
    b=s[s.index('>')+1:s.rindex('</svg>')]
    for i in set(re.findall(r'\bid="([^"]+)"',b)):
        b=b.replace(f'id="{i}"',f'id="{k}_{i}"').replace(f'url(#{i})',f'url(#{k}_{i})').replace(f'href="#{i}"',f'href="#{k}_{i}"')
    b=re.sub(r'<path (d="[^"]*" fill="#(?:a5342c|b63a35)"/>)',r'<path class="mo" \1',b)
    B[k]=[vb,b]
open(H+'课本人物.js','w',encoding='utf8').write('// 全部取自 英语课本重画图/（和视频同一套），由 upd5.py 生成\nconst BK='+json.dumps(B,ensure_ascii=False)+''';
// 画第 k 张：中心 x、底边 y、高 h；crop 只取上面多少（0 到 1）；mir 左右翻
const bk=(k,x,y,h,crop=1,mir=0)=>{const[[a,b,w,H],s]=BK[k],V=H*crop,W=w*h/V;return`<g transform="translate(${x} ${y}) scale(${mir?-1:1} 1)"><svg x="${-W/2}" y="${-h}" width="${W}" height="${h}" viewBox="${a} ${b} ${w} ${V}">${s}</svg></g>`;};
''')
def ed(n,L):
    s=open(H+n,encoding='utf8').read()
    for x,y in L:
        assert s.count(x)==1,(x[:60],s.count(x)); s=s.replace(x,y)
    open(H+n,'w',encoding='utf8').write(s)
ed('build.py',[("'/*ART*/':","'/*ART*/':open(H+'课本人物.js',encoding='utf8').read()+")])
s=open(H+'art.js',encoding='utf8').read()
i=s.index(' const board=k=>');j=s.index(' const M={school')
s=s[:i]+r""" // 路牌：课本第 5 页的国旗和风景照，图取自 英语课本重画图/
 const board=k=>()=>{const[,,fw,fh]=BK['f'+k][0],w=Math.min(144,62*fw/fh),h=w*fh/fw,y=-228+(66-h)/2;return l('M-44-18V0M44-18V0',11)+l('M-44-18V-2M44-18V-2',5,'#c98a4b')+`<rect x="-82" y="-238" width="164" height="222" rx="13" fill="#fffdf6" stroke="${K}" stroke-width="5"/>`+bk('f'+k,0,y+h,h)+`<rect x="${-w/2}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${K}" stroke-width="2.500"/>`+bk('s'+k,0,-25,130)+`<rect x="-71.800" y="-155" width="143.600" height="130" rx="4" fill="none" stroke="${K}" stroke-width="3.500"/>`;};
"""+s[j:]
open(H+'art.js','w',encoding='utf8').write(s)
ed('art.js',[('x="110" y="58"','x="100" y="58"'),("at(42,204,.48,miss(0))","bk('m',50,128,116,.5)"),("at(42,124,.36,zp(0))+at(104,124,.36,amy(0))","bk('z3',42,126,112,.62)+bk('a3',102,126,104,.62)")])
s=open(H+'app.js',encoding='utf8').read()
i=s.index(' const sh=(X,r=92)');j=s.index(" const tx=left?")
s=s[:i]+r""" // 人物半身像，下面用矮墙（操场）或讲台（教室）挡住腰
 const P=(id,a)=>`<g class="kid" id="k${id}">${bk(...a)}</g>`,B0=562;
 const wall=bg==='yard'?f('M-1200 550H2500V1700H-1200Z','#f1d9a6')+f('M-1200 550H2500V562H-1200Z','#fdf0cf')+f('M-1200 562H2500V567H-1200Z','#d9b878'):f('M-1200 550H2500V1700H-1200Z','#d6a86c')+f('M-1200 550H2500V562H-1200Z','#e9c48d')+f('M-1200 562H2500V567H-1200Z','#b98848');
 // Let's talk 前三句是课本第一幅图的动作，后三句是第二幅图的动作
 const act={kids:()=>i<3?P('z',['z1',330,B0,328])+P('a',['a1',930,B0,284]):P('z',['z2',320,B0,328])+P('a',['a2',930,B0,300]),ask:()=>P('z',['q',930,B0,320]),miss:()=>P('m',['m',270,B0,334,.56])+P('a',['a3',925,B0,300,.62])+P('z',['z3',1085,B0,326,.62]),sing:()=>P('a',['a1',840,B0,262])+P('z',['z1',1060,B0,300,1,1])}[set]()+wall;
"""+s[j:]
open(H+'app.js','w',encoding='utf8').write(s)
ed('app.js',[("left?345:set==='miss'?895:935","left?set==='miss'?300:350:set==='miss'?915:920"),("left:212px;top:310px","left:222px;top:316px"),
 ("M416 262H864V446H416Z","M422 262H862V446H422Z"),("at(472+i*112,440,.6,M[k]())","at(482+i*106,440,.57,M[k]())")])
ed('page.html',[('.m1{display:none}.cnt{','.m1{display:none}.kid.tk1 .mo{animation:tlk .26s infinite alternate;transform-box:fill-box;transform-origin:50% 0}.kid.tk1{animation:nod .5s infinite alternate ease-in-out}@keyframes nod{to{transform:translateY(-6px)}}.cnt{')])

from pathlib import Path
def edit(name,ps):
 f=Path(name);s=f.read_text()
 for prev,after in ps:
  assert prev in s,prev
  s=s.replace(prev,after)
 f.write_text(s)
edit('淡彩.js',[
 ("grad('water',","grad('pondWash',"),("pigment('water')","pigment('pondWash')"),
 ("grad('fish',","grad('scaleWash',"),("pigment('fish')","pigment('scaleWash')"),
 ("const pads=pondPads.map","const padLayers=pondPads.map"),(":'')).join('');\nconst reeds",":''));\nconst pads=padLayers.join(''),lowPads=padLayers.slice(0,6).join(''),highPads=padLayers.slice(6).join('');\nconst reeds"),
 ("water,reeds,pads,fly","water,reeds,pads,lowPads,highPads,fly"),
 ("'M0 0 C-27 -4 -39 -40 -16 -65 Q-3 -79 1 -90 C8 -70 35 -64 29 -31 Q24 -5 0 0Z'","'M0 0 C-29 -8 -41 -46 -17 -66 Q-5 -76 1 -90 C7 -73 38 -64 30 -30 Q23 -6 0 0Z'"),
 ("[-100,103,-78,77,-52,51,-26,25,0]","[-97,99,-78,75,-53,47,-23,22,1]"),
 ("i<2?1.35:i<4?1.25:1.07","[1.27,1.31,1.22,1.16,1.12,1.04,1.01,.97,1.12][i]"),
 ("'f3aebb fff4f1 fffffb fffff9 ffe9d9'","'efa0b0 fff7f6 fffffb fffff9 f1e3d5'"),
 ("const half= u('bud',0,-5,1.05,0,.9)+u('petal',-1,0,1,-56,1.05)+u('petal',1,0,1,46,1.12)+u('petal',0,2,1.1,-12,.6);","const opening=d=>u('bud',0,-5,1.05,0,.9)+u('petal',-1,0,1,-40-16*d,1.05)+u('petal',1,0,1,32+14*d,1.12)+u('petal',0,2,1.1,-12,.69-.09*d);\nconst half=opening(1);"),
 ("M-30 0 Q-45","M-30 0 Q-45"),
 ("Q-45 -21 -70 -19","Q-45 -21 -70 -19"),
 ("M-38 0 C-6 -31 32 -21 43 -2 Q22 27 -38 0","M-38 0 C-6 -31 32 -21 43 -2 Q22 30 -38 0"),
 ("const frog=","const frog=")
])
edit('分镜.js',[
 ("[[198,217,.92,-13,'half'],[427,149,1.06,4,'open'],[632,183,.94,11,'bud']]","[[187,186,1.01,-11,'half'],[412,151,1.10,4,'open'],[624,203,1.01,11,'bud']]"),
 ("let scene=u('water')+(no?'':part)+u('pads')+over;","let scene=u('water')+u('lowPads')+(no?'':part)+u('highPads')+over;"),
 ("`translate(400 201) scale(","`translate(400 201) scale("),
 (") translate(-400 -201)`",") translate(-400 ${-201+Math.max(0,zoom-1)*85})`"),
 ("o=art(pond(),-12,22,.61)+W(0,'第一单元　第3课',398,40,green)+word('叶圣陶','叶圣陶',728,374,53,'#725d51')+word('《荷花','荷花',728,231,107,red);","o=art(pond(),36,143,.613)+word(0,'第一单元　第3课',747,133,39,green,null,'')+word('叶圣陶','叶圣陶',747,407,50,'#725d51')+word('《荷花','荷花',747,264,108,red);"),
 ("tx('①②③④⑤'[i],x,y,53,green,true)","tx('①②③④⑤'[i],x,y,53,green,on(time('是什么')+.35*i,.35))"),
 ("g(a,xy(x,208))+line(v,x,310,60,lit)","g(a,xy(x,198,n===5?.73:n===4?.82:.91))+line(v,x,322,60,lit)"),
 ("(v.length-4)*30} 341","(v.length-3)*30} 355"),
 ("if(n===5)text=show(k,g(line(py,x,420,45,on(h)?i?'ng':'n':'',green),'',1));","""if(n===5){
       let hi=on(h,1.3);
       let tag=(a,b,xx,hot)=>g((hot?box(i?1:45,-27,i?54:31,55,'#ffe066','none',8):'')+'<text y=".335em" fill="'+green+'" font-size="45" text-anchor="middle">'+a+'<tspan font-weight="'+(hot?700:400)+'">'+b+'</tspan></text>',xy(xx,420,hot?1.045:1));
       text=show(k,i?tag('qī','ng',x-67,on('后鼻音',.78)||on('一个第一声',.82))+tag('tí','ng',x+67,on(time('后鼻音')+.8,.78)||on('一个第二声',.9)):tag('翩 piā','n',x,hi));
     }"""),
 ("if(n===3&&on(h))lit=i?'胀':'挨';","if(n===3&&on(h,2.2))lit=i?'胀':'挨';"),
 ("tx(py,x,415,45,green,n!==5&&on(h))","tx(py,x,428,45,green,n===4&&on(h))"),
 ("if(n===4&&on(i?'~衣裳':'~莲蓬'))lit=v;","if(n===4&&on(i?'~衣裳':'~莲蓬',1.05))lit=v;"),
 ("let offset=n===12?-350+368*f","let offset=n===12?-465+483*f"),
 ("box(-83,-65,126,138","box(-203,-65,246,138"),
 ("u('water')+over+u('pads')","u('water')+u('lowPads')+over+u('highPads')"),
 ("170+(1-rise)*269","156+(1-rise)*257"),
 ("M410 93 Q273 232 458 313","M410 93 Q221 349 492 281"),("e(458,313,6,6,red)","e(492,281,6,6,red)"),
 ("o=pic(g(u('water')+u('lowPads')+over+u('highPads'),xy(-107,-52,1.24)));","o=pic(g(u('water')+u('lowPads')+over+u('highPads'),xy(-107,-52,1.24)));"),
 ("'→ 又大又圆',424,55,38","'→ 又大又圆',402,55,36"),
 ("'→ 宽大的圆叶铺在水面上',737,55,37","'→ 宽大的圆叶铺在水面上',736,55,36"),
 ("if(n===14)o+=title(0,'像一个个碧绿的大圆盘',52,'');","if(n===14)o+=show(0,line('像一个个碧绿的大圆盘',500,55,52,on('碧绿',.7)?'碧绿':on('大圆盘')?'大圆盘':''));")
])
edit('分镜下.js',[
 ("if(i===0&&n===25)draw=g(lotus(0,30,1.06,0,'bud'),'',1-f('外面',1))+g(draw,'',f('外面',1));","if(i===0&&n<=25)draw=p('M6 170 Q-15 105 0 30','none','#457c59',8)+g(opening(n===24?0:f('外面',1.6)),xy(0,30,1.06));"),
 ("if(n>23+i)","if(n>=[24,25,27][i])"),
 ("if(n===23)o+=rep(3,i=>word(time('有的')+i*.96,'有的……',185+i*315,75,48,ink,null,''));","if(n===23)o+=show(0,g(P(),' ',1-f('有的',.8)))+rep(3,i=>show(time('有的')+i*.96,line('有的……',185+i*315,64,48,on(time('有的')+i*.96,.91)?'有的':'')));"),
 ("o=u('empty',500,350,2.62)+g(u('heart',500,128+222*f('向四周',1.6),2.62),'',1)+word('全展开','全展开了',386,53,49,ink,null,'全')+word('露出来','→ 露出',644,53,49,green,null,'露出');","""let merge=f('向四周',1.6);
   o=u('empty',500,340,2.32)+u('heart',812-312*merge,172+168*merge,2.32)+word('全展开','全展开了',372,53,49,ink,null,'全')+word('露出来','→ 露出',644,53,49,green,null,'露出');"""),
 ("u('water')+lotus(209,200,1.45,0,'open',-19*l)+lotus(591,244,1.45,0,'open',46*r)+u('pads')","u('water')+u('lowPads')+lotus(209,170,1.36,0,'open',-19*l)+lotus(591,170,1.27,0,'open',36*r)+u('highPads')"),
 ("outline(303,258,181,113)","outline(303,234,178,118)"),("outline(719,291,177,156)","outline(708,244,168,141)"),
 ("word('蜻蜓','蜻蜓　清早',683,54,47,green,'小鱼')+word('小鱼','小鱼　昨夜',683,54,47,blue)","word('蜻蜓','蜻蜓',605,54,47,green,'小鱼','')+word('清早','清早',759,54,47,green,'小鱼')+word('小鱼','小鱼',605,54,47,blue,null,'')+word('昨晚','昨夜',759,54,47,blue)"),
 ("let a=f('蜻蜓',5.4),b=f('小鱼',4.2);","let a=f('蜻蜓',5.4),b=f('小鱼',3.55);"),
 ("-85+965*b,386+19*Math.sin(b*8)","-85+965*b,388+19*Math.sin(b*8)"),
 ("118+249*f(0,3)","170+195*f(0,3)"),
 ("x-106,148,73,190","x-97,147,i?56:74,193"),
 ("x-106,140,71,192","x-99,140,i?58:76,201"),
 ("word(i?'河水':0,i?'上涨':'饱胀',x,422,57)","word(i?'河水':0,i?'上涨':'饱胀',x,433,54,ink,null,both&&!i?'':i?'上涨':'饱胀')"),
 ("tx(i?'三点水':'月字旁',x,105,42,green,hl)","tx(i?'三点水':'月字旁',x,105,42,green)"),
 ("x,355,39,blue","x,370,39,blue"),
 ("484-70*f","491-24*f"),
 ("'→ 在长',618,54,51,green,'风一吹'","'→ 在长',618,54,51,green,'跳起舞'"),
 ("317,54,51,ink,'风一吹'","317,54,51,ink,'跳起舞'"),
 ("word('小青蛙','小青蛙告诉我……',704,54,45,green,null,'')","word('小青蛙','小青蛙告诉我……',721,54,44,green,null,'')"),
])
edit('外壳.html',[('#score b{','#score .grade{'),('.v-q .cards button:disabled{opacity:.4}', '.v-q .cards button.used{opacity:.4}'),('.vct{line-height:1.22}', '.vct{line-height:1.22}.vp .vcover{background:#fffdfb}')])
edit('互动.js',[
 ("b.disabled=!q.ready||q.done||(!isPic&&q.slots.includes(j));","b.disabled=!q.ready||q.done||(!isPic&&q.slots.includes(j));b.classList.toggle('used',!isPic&&q.slots.includes(j));"),
 ("if(q.done)mark(b,i===j);","if(q.done)mark(b,i===j);"),
 ("if(n===30){","if(n===30){"),
 ("t<2.23?","t<3.4?"),
 ("q.ready=true;render()","q.ready=true;render()")
])
exec(Path('组装.py').read_text())

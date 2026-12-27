const art=(inside,x=100,y=89,s=1)=>g(g(inside,'',1,'clip-path="url(#view)"'),xy(x,y,s));
const flowers=[[187,186,1.01,-11,'half'],[412,151,1.10,4,'open'],[624,203,1.01,11,'bud']];
function lotus(x,y,s,r,id,tilt=0,base=x+12){
 return p(`M${base} 455 Q${x-29} ${y+120} ${x} ${y-4}`,'none','#457c59',9*s)+p(`M${base-2} 455 Q${x-31} ${y+120} ${x-2} ${y}`,'none','#acbf72',3*s)+u(id,x,y,s,r+tilt);
}
function pond({rise=1,wind=0,t=0,solo=false,zoom=1,focus=-1,no=false,over='',frame=0,first=0}={}){
 let part=flowers.map(([x,y,s,a,id],i)=>{
   let w=solo&&i!==1?0:wind*Math.sin(t*2.36-i*.54),lift=i===1?150*(1-rise):0;
   return g(lotus(x+w*20,y+lift,s,a,id,w*10,x+12),'',focus<0||focus===i?1:.45);
 }).join('');
 let scene=u('water')+u('lowPads')+(no?'':part)+u('highPads')+over;
 return g(scene,`translate(400 201) scale(${zoom}) translate(-400 ${-201+Math.max(0,zoom-1)*85})`)+g(box(5,5,790,440,'none','#b48c50',20,10)+box(16,16,768,418,'none','#ffffec',14,4),'',frame);
}
function park(open=1,steps=0,scent=0,gateOn=false){
 let path=u('road')+g(e(707,240,181,71,'#a2d8cb')+u('leaf2',581,265,.51,9,.2)+u('leaf0',685,244,.8,-7,.28)+u('leaf1',741,286,.9,-10,.29)+u('half',700,221,.43,8),'',open)+g(u('tree',538,261,1.3)+u('tree',660,252,1.1),'',1-open)+(gateOn?u('gate'):''),loc=[[68,411],[105,373],[159,379],[192,336],[249,333],[278,292],[333,294],[359,259],[416,262],[454,236],[501,248],[540,229]];
 return path+loc.map(([x,y],i)=>g(e(0,0,10,6,'#955f38')+e(-14,0,4,5,'#955f38'),xy(x,y,1-i*.031,-18),smooth(steps-i))).join('')+g(p('M490 182 Q398 108 346 178 T253 191 Q204 166 239 145 Q264 136 259 164 T139 189','none','#fffcdf',7,.93)+p('M418 209 Q352 254 275 215 T143 234','none','#fffff9',4,.93),xy(158*(1-scent),0),scent);
}
const palm=p('M-52 -55 H45 Q81 -58 133 -98 Q158 -116 177 -106 Q189 -96 178 -83 L137 -53 L280 -73 Q311 -75 310 -55 Q309 -44 287 -39 L199 -24 L316 -37 Q343 -37 342 -18 Q342 -3 320 0 L203 11 L304 9 Q332 10 331 26 Q330 44 305 46 L196 49 L268 53 Q293 55 290 71 Q286 87 265 87 L141 84 Q87 82 49 60 H-52Z',pigment('skin'),'#bb7557',3)+p('M137 -53 Q152 -27 140 0 M91 -22 Q77 17 103 45','none','#df9978',3)+box(-203,-65,246,138,'#9cd3d2','#598f91',15,3)+box(16,-63,28,134,'#d2efdd','#598f91',8,2);
function hands(left,up=0){return g(palm,xy(left,351-up,1.16,0,1.32))+g(palm,xy(1000-left,351+up,-1.16,0,1.32))}
function cup(bend,show){
 let one=p(`M0 0 Q${-42-bend*19} 28 ${-73-bend*25} 112 Q${-105-bend*40} 162 -85 215 L-86 304 H-14 L-17 202 Q${-45-39*bend} 139 16 48 Q27 16 0 0Z`,pigment('skin'),'#bf7558',3)+p('M-12 27 Q-54 72 -57 112 M-32 68 Q-13 74 -34 117','none','#dc9976',3)+box(-100,220,99,120,'#b4e0d3','#598f91',14,3);
 return [-1,1].map(side=>g(one,xy(500+side*(13+127*(1-show)),253+329*(1-show),-side*1.14,0,1.14),show)).join('');
}
const outline=(x,y,w,h,d=1)=>g(`<ellipse rx="${w}" ry="${h}" stroke="${red}" fill="none" stroke-width="5" pathLength="1" stroke-dasharray="${d} 2"/>`,xy(x,y,1,-5));
const tx=(s,x,y,size=47,color=ink,hot=false)=>{let w=[...s].reduce((v,c)=>v+(/[ -~āéīǎàí]/.test(c)?.54:1),0)*size;
 return g((hot?box(-w/2-5,-size*.6,w+10,size*1.17,'#ffe066','none',11):'')+`<text y=".335em" fill="${color}" font-size="${size}" text-anchor="middle">${s}</text>`,xy(x,y,hot?1.043:1))};
function line(s,x,y,z,word,col=ink){
 let i=s.indexOf(word);if(i<0||!word)return tx(s,x,y,z,col);
 let start=x-s.length*z/2;
 return [s.slice(0,i),word,s.slice(i+word.length)].map((w,k)=>{let dx=w.length*z/2;start+=2*dx;return tx(w,start-dx,y,z,col,k===1)}).join('');
}
function frame(n,t){
 let data=D[n],s=data.s;
 function time(k){
   if(typeof k==='number')return k;
   let a=k.startsWith('~')?s.lastIndexOf(k.slice(1)):s.indexOf(k);
   if(a<0)throw Error(n+' 找不到 '+k);return data.c[a];
 }
 const f=(k,span=.36,delay=0)=>smooth((t-time(k)-delay)/span);
 const show=(k,a,until=null)=>g(a,'',f(k)*(until===null?1:1-f(until)));
 const on=(k,to=1.45)=>t>=time(k)&&t<time(k)+to;
 // 前后两次读词很近时，前一个高亮在下一个词起音前结束。
 const nextCue=({9:{书上:'赶紧',赶紧:'跑去'},16:{荷叶:'比作'},20:{冒出来:'换成'},40:{画家:'大自然'},41:{姿势:'再看'},42:{仿佛:'跟着'}}[n]||{});
 const word=(k,v,x,y,z=48,c=ink,end=null,lit=v)=>show(k,line(v,x,y,z,on(k)&&(!nextCue[k]||t<time(nextCue[k]))?lit:'',c),end);
 const title=(k,v,z=47,lit=v)=>word(k,v,500,55,z,ink,null,lit);
 const pic=(a)=>art(a,100,95,1);
 let o='',P=opts=>pic(pond(opts)),W=(k,v,y,z=47,c=ink)=>word(k,v,500,y,z,c);
 if(n===1){
   o=art(pond(),36,143,.613)+word(0,'第一单元　第3课',747,133,39,green,null,'')+word('叶圣陶','叶圣陶',747,407,50,'#725d51')+word('《荷花','荷花',747,264,108,red);
 }else if(n===2||n===9||n===10||n===53||n===54){
   let open=n===10?f('跑去',.9):1,steps=n===9?6*f('慢慢地',3):n===10?12*f('我赶紧',Math.max(.8,time('跑去')-time('我赶紧'))):0;
   o=art(park(open,steps),100,104,.99);
   if(n===2)o+=word('急急忙忙','跑去',351,56)+word('到了结尾','→',500,56,42,green,null,'')+word('站了','停留',649,56)+[[168,436],[285,389],[386,338],[520,317],[640,289]].map(([x,y],i)=>show(time('是什么')+.35*i,tx('①②③④⑤'[i],x,y,53,green,on(time('是什么')+.35*i,.35)))).join('');
   if(n===9)o=art(park(0,steps),160,156,.85)+word(0,'老师试换',190,48,35,red)+word('慢慢地','慢慢地往荷花池边走去',580,48,42)+word('书上','课文',190,115,35,red,null,'')+word('赶紧','赶紧',435,115)+word('跑去','跑去',696,115);
   if(n===10)o+=show(0,line('我赶紧往荷花池边跑去。',500,51,47,on('赶紧',.8)?'赶紧':on('跑去')?'跑去':''))+show('多想',box(343,438,314,76,'#fffff4','none')+tx('急着看花',500,478,44,red,true));
   if(n===53)o=g(P({zoom:1.4-.4*f('过了',4)}),'',1-f('才记起',2))+g(o,'',f('才记起',2))+word('过了','过了好一会儿',359,53)+word('才记起','才记起',719,53);
   if(n===54)o+=word('开头','赶紧',152,53)+word('这会儿','→',269,53,38,green,null,'')+word('这会儿','才',362,53)+word('这么喜欢','喜爱荷花，看入了迷',694,53,46,red);
 }else if(n>=3&&n<=6){
   let rows=[
    [['挨挨挤挤','紧紧','挨 āi',u('leaf1',-55,0,.96,-7,.6)+u('leaf0',54,7,.96,9,.6),'挨，第一声'],['饱胀','饱胀的','胀 zhàng',u('bud',0,73,1.4),'饱胀的']],
    [['莲蓬','蓬单独','蓬 péng',u('heart',0,65,4),'在莲蓬'],['衣裳','衣裳的','yī shang',u('open',0,43,1.18),'衣裳的']],
    [['翩翩起舞','翩，','翩 piān',u('open',0,51,1.21,-14),'前鼻音'],['蜻蜓','蜻蜓，','qīng tíng',u('fly',0,0,1.9,-17),'后鼻音']],
    [['花瓣儿','儿跟','',u('petal',-24,62,1.7,29),'儿跟'],['花骨朵儿','骨在','骨 gū',u('bud',0,74,1.42),'骨在']]
   ][n-3];
   o=tx('会认字 · 易错拼音带读',500,54,39,red);
   rows.forEach(([v,k,py,a,h],i)=>{
     let x=275+i*450,lit=on(v,Math.min(1.25,time(k)-time(v)))?v:'';
     if(n===3&&on(h,2.2))lit=i?'胀':'挨';
     if(n===4&&on(i?'~衣裳':'~莲蓬',1.05))lit=v;
     if(n===5&&i&&on('~蜻蜓'))lit=v;
     if(n===6&&on(i?'骨在':'儿跟',i?1.4:.77))lit=i?'骨':'儿';if(n===6&&i&&on(time('儿跟')+.77,.85))lit='儿';
     let text=show(k,tx(py,x,428,45,green,n===4&&on(h)));
     if(n===4&&!i)text=show(k,tx(py,x,400,42,green,on(k)))+word(h,'→ 莲蓬 lián peng',x,467,37,green);
     if(n===5){
       let hi=on(h,1.3);
       let tag=(a,b,xx,hot)=>g((hot?box(i?1:45,-27,i?54:31,55,'#ffe066','none',8):'')+'<text y=".335em" fill="'+green+'" font-size="45" text-anchor="middle">'+a+'<tspan font-weight="'+(hot?700:400)+'">'+b+'</tspan></text>',xy(xx,420,hot?1.045:1));
       text=show(k,i?tag('qī','ng',x-67,on('后鼻音',.61)||on('一个第一声',.82))+tag('tí','ng',x+67,on(time('后鼻音')+.62,.55)||on('一个第二声',.9)):tag('翩 piā','n',x,hi));
     }
     if(n===6)text+=show(time('儿跟')+i*.77,p(`M${x+(v.length-3)*30} 355 q30 47 60 0`,'none',red,5));
     o+=box(x-206,110,412,405,'#fffcf6','#eadbc8',25)+show(v,g(a,xy(x,198,n===5?.73:n===4?.82:.91))+line(v,x,322,60,lit)+text);
   });
 }else if(n===7||n===8){
   o=art(park(0,0,n===8?f('一阵',2.1):0,true),399,122,.72);
   if(n===7)o+=word('一进门','一进门',214,228,64)+word('先用眼睛','先看见，还是先闻到？',218,331,36,red,null,'');
   else o+=word('闻到','闻到',206,194,62)+word('一阵','↓',206,278,37,green,null,'')+word('淡淡','一阵清香',206,368,57,green);
 }else if(n===11){
   o=show('不少',art(pond(),376,117,.75))+show(0,line('开了不少了',200,220,52,on('不少')?'不少':''))+word('先仔细','先细看什么？',200,325,44,red,null,'');
 }else if(n===12||n===13){
   let swap=n===13?f('叶子',1.35):0,spread=n===13?f('一片挨',2.6):0;
   let offset=n===12?-465+483*f('两只手',1.2)+92*f('再靠',1.3):110+63*f('搭到',1.1);
   o=g(hands(offset,n===13?18*f('搭到',1):0),'',1-swap)+g(u('leaf1',346,339,2.09,-6,1.44)+u('leaf0',662,349,2.15,7,1.41),'',swap*(1-spread))+g(P({no:true,zoom:1.45-.45*spread}),'',spread);
   if(n===12)o+=show(0,line('荷叶挨挨挤挤的',500,68,57,on('挨挨')?'挨挨挤挤':''));
   else o+=word(0,'挨挨挤挤',353,58,53)+word('快把','→ 多、密',664,58,50,green);
 }else if(n<=19){
   let slide=n===14?f('挪到',1.6):1,draw=n===17?1-f('第三问'):0,back=n===18?f('这样一比',1.6):n===19?1:0;
   let pair=u('leaf1',293,316,1.71)+g(u('plate',708+456*(1-slide),316,1.71),'',slide);
   if(n===17)pair+=g(outline(293,316,174,174,f('两条线',1.35))+outline(708,316,174,174,f('两条线',1.35,1.35)),'',draw);
   o=g(pair,'',1-back)+g(art(pond({no:true}),111,110,.97),'',back);
   if(n===14)o+=show(0,line('像一个个碧绿的大圆盘',500,55,52,on('碧绿',.7)?'碧绿':on('大圆盘')?'大圆盘':''));
   if(n===15)o+=title('先问','把什么比作什么？',48,'')+show('像',line('（　）像（　）',500,497,49,'像'));
   if(n===16)o+=word('荷叶','荷叶',293,65,54)+word('比作','→',500,65,46,green,null,'')+word('大圆盘','大圆盘',708,65,54)+W('哪里像','哪里像？',511,48,red);
   if(n===17)o+=title('大大的圆','又大又圆')+W('写出了','写出了什么？',510,48,red);
   if(n===18)o+=word('作者','荷叶像大圆盘',163,55,40)+word('它们都','→ 又大又圆',402,55,36,green)+word('宽大的','→ 宽大的圆叶铺在水面上',736,55,36,green);
   if(n===19)o+=show('盘子',box(613,144,242,243,'#f7fbfb')+u('plate',733,265,1), '荷叶却')+show('绿的',outline(417,453,145,69,f('绿的',1.25)),'一个比喻')+word('碧绿','碧绿',147,56,54,green)+word('颜色','→ 颜色',332,56,44,green)+word('盘子','大圆盘',618,56,52)+word('形状','→ 样子',830,56,44);
 }else if(n<=22){
   let rise=n===20?0:n===21?.28*f('长着花',.9)+.72*f('冒出来',3.6):1;
   let over=lotus(413,156+(1-rise)*257,1.27,2,'open');
   o=pic(g(u('water')+u('lowPads')+over+u('highPads'),xy(-107,-28,1.24)));
   if(n===20)o+=word('冒出来','课文　冒出来',278,57,48,green,null,'冒出来')+word('换成','试换　长出来',723,57,48,red,null,'长出来');
   if(n===21)o+=word('冒出来','冒出来',283,56,55)+word('往上钻','→ 往上钻，有生气',626,56,49,green);
   if(n===22)o+=word('小泡泡','挨挨挤挤',224,56,42)+word('喜欢','冒',407,56,47)+word('读给','我读到……好像看见……',720,56,39,green)+show('小泡泡',outline(224,54,105,35)+p('M198 92 Q91 226 232 413','none',red,3)+e(232,413,6,6,red),'喜欢')+show('喜欢',outline(407,52,39,36)+p('M410 93 C148 240 305 344 500 292','none',red,3)+e(500,292,6,6,red),'读给');
 }

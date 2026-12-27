/*同课昆虫*/
const colorsY=tint+grad('pink','fff2ef f4b0bb d97689',true);
function problem(n){
 const [title,...rest]=D[n].b.split('\n');
 return {title,options:n===26?rest[0].split('　'):rest}
}
function swallow(){
 return p('M-43 -6L-137 -40L-76 0L-132 42L-36 13Q14 35 66 3Q86 0 98 -10L120 -13L95 -19Q81 -40 57 -22Q31 -25 -43 -6Z','#253347')+p('M-48 9Q7 -3 68 -7Q24 29 -48 9','#fdf8ee')+p('M42 -17Q-11 -98 -97 -101Q-33 -53 -32 -1M39 2Q23 88 -66 102Q-10 65 -28 -1','#27364b')+e(80,-19,3,3,'#fff')+p('M59 -10L90 -9L64 1Z','#bf694d')+legs('M17 -16Q-21 -67 -68 -86M22 12Q13 65 -37 86',2,'#68798c')
}
function ripple(q=1){
 return e(0,0,184,45,'#d9f4f4')+rep(3,i=>e(0,0,Math.max(2,q*151-i*36),Math.max(1,q*34-i*9),'none','#579baf',2.5))
}
const bud=legs('M0 100Q-18 55 0 30',8,'#588856')+p('M-2 48Q-92 3 3 -115Q78 1 -2 48Z',pigment('pink'),'#c57986',2)+p('M-2 48Q-59 21 -45 -43Q3 -35 33 -71Q64 10 -2 48Z',pigment('pink'),'#c57986',2)+p('M-2 48Q-52 26 -53 3Q-18 7 2 41Q16 1 51 -6Q41 24 -2 48Z',pigment('blade'));
const vocab=[
 ['此它匕','匕首','cǐ tā bǐ','此时 它们'],
 ['忆艺乙','乙方','yì yì yǐ','回忆 艺术'],
 ['沉壳冗','冗长','chén ké rǒng','沉重 贝壳'],
 ['突状犬','军犬','tū zhuàng quǎn','突然 形状'],
 ['说税兑','兑换','shuō shuì duì','说话 税收'],
 ['热势执','争执','rè shì zhí','热水 姿势']
];
const parts={此:'R',它:'B',忆:'R',艺:'B',沉:'R',壳:'B',突:'B',状:'R',说:'R',税:'R',热:'T',势:'T',清:'R',晴:'R'};
function glyph(c,x,y,z,lit=false,cover=false,rad=false){
 const pos=parts[c],cut={此:.48,它:.41,忆:.36,艺:.4,沉:.34,壳:.4,突:.43,状:.38,说:.36,税:.42,热:.66,势:.58,清:.35,晴:.39}[c]||.4;
 const [l,u,w,h]=pos==='R'?[cut,0,1-cut,1]:pos==='B'?[0,cut,1,1-cut]:[0,0,1,cut];
 const id='piece'+c+Math.floor(x)+'_'+Math.floor(y);
 let a=tx(c,x,y,z);
 if(lit)a+='<clipPath id="'+id+'">'+box(x-z/2+l*z,y-z/2+u*z,w*z,h*z,'white','none',0)+'</clipPath><g clip-path="url(#'+id+')">'+tx(c,x,y,z,red)+'</g>';
 if(rad)a+='<clipPath id="r'+id+'">'+(pos==='R'?box(x-z/2,y-z/2,z*cut,z,'white','none',0):pos==='B'?box(x-z/2,y-z/2,z,z*cut,'white','none',0):box(x-z/2,y+z*(cut-.5),z,z*(1-cut),'white','none',0))+'</clipPath><g clip-path="url(#r'+id+')">'+tx(c,x,y,z,'#1d63c9')+'</g>';
 if(cover)a+=pos==='R'?box(x-z/2,y-z/2,z*cut,z,'#e4eee8','none',3):box(x-z/2,y+z*(cut-.5),z,z*(1-cut),'#e4eee8','none',3);
 return a
}
// 识字加油站：上面两个字里相同的部分，讲到时闪两下，箭头连到下面单独的字。
// 每组：讲左字、讲右字的时刻。第 6 组先提问，答案在 23 句“都剩下执”才连。
const links={17:['右边','下面'],18:['一个在右边','一个在下面'],19:['沉#2','壳#2'],20:['突#2','状#2'],21:['说#2','税#2'],23:['剩','下']};
const blink=(t,a)=>t<a||t>a+.96?0:Math.sin(Math.PI*((t-a)%.48)/.48);
// 读到、讲到哪张卡，哪张就闪两下、变大、铺黄底；讲偏旁时偏旁变蓝。
const radicals={18:[['竖心旁',0],['草字头',1]],21:[['禾木旁',1]],22:[['四点底',0],['力',1]]};
function spoken(n,chars,time,cue,last){
 const D0=D[n],ev=[];
 [...D0.s].forEach((c,j)=>{const i=chars.indexOf(c);if(i>=0)ev.push([D0.c[j],i])});
 (radicals[n]||[]).forEach(([k,i])=>ev.push([time(k),i]));
 (cue||[]).forEach((a,i)=>ev.push([a,i]));
 if(cue&&n===23)ev.push([last,2]);
 return ev.sort((a,b)=>a[0]-b[0]).filter((e,i,a)=>!i||e[1]!==a[i-1][1])
}
function family([chars,word,py,examples],on,cue,t,d,n,time){
 const words=examples.split(' ').concat(word),c=[...chars],Z=100;
 const last=cue?Math.min(cue[1]+.7,d-1):Infinity;
 const said=spoken(n,chars,time,cue,last).filter(e=>e[0]<=t).at(-1)||[0,-1],first=n<23&&t<time('。');
 const cards=c.map((ch,i)=>{
  if(!on(ch))return '';
  const x=[250,750,500][i],y=i===2?430:183,start=cue?(i===2?last:cue[i]):Infinity,q=blink(t,start),pos=parts[ch];
  const now=i===said[1],beat=now?blink(t,said[0]):0,rad=(radicals[n]||[]).find(([k,j])=>j===i&&t>=time(k)&&now);
  const hx=x+(pos==='R'?18:0),hy=y-8+(pos==='B'?20:pos==='T'?-18:0);
  const card=box(x-153,y-111,306,222,now?'#ffeba6':'#fffaf0',now?red:'#e7d7b4',20,now?5:2)
   +(q?e(hx,hy,(pos==='R'?39:58)+5*q,(pos==='R'?55:pos?37:55)+4*q,'#ffd34d','none',0,.85*q):'')
   +tx(py.split(' ')[i],x,y-84,33,now?red:green)
   +(first&&now||i===2&&(now||t>=start)?tx(ch,x,y-8,Z,red):glyph(ch,x,y-8,Z,i<2&&t>=start,false,!!rad))
   +tx(words[i],x,y+83,36,now?red:ink);
  const k=1+.035*(now?1:0)+.03*beat;
  return `<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">`+card+'</g>'
 }).join('');
 const arrows=(cue||[]).map((a,i)=>{
  const q=Math.min(1,Math.max(0,(t-a)/.65));if(!q)return '';
  const pos=parts[c[i]],m=v=>i?1000-v:v,sx=pos==='R'?250+(i?-18:18):250;
  const d=pos==='T'?`M${m(308)} 157H${m(352)}`:`M${m(sx)} 227Q${m(sx)} 240 ${m(sx+16)} 240H${m(352)}`;
  const y=pos==='T'?157:240;
  return `<path d="${d}C${m(422)} ${y} ${m(396)} 330 ${m(398)} 376Q${m(400)} 421 ${m(432)} 421" pathLength="1" stroke-dasharray="${q} 2" fill="none" stroke="${red}" stroke-width="5"/>`
   +(q===1?`<path d="M${m(424)} 408L${m(441)} 421L${m(424)} 434" fill="none" stroke="${red}" stroke-width="5"/>`:'')
 }).join('');
 return cards+arrows
}
function bubble(text,hot,at,left=false){
 const cols=left?text.indexOf('，')+1:10;
 let words=left?[text.slice(0,cols),text.slice(cols)]:text.match(/.{1,10}/g),x=left?286:714;
 return box(x-240,213,480,246,'#fff8d9','#dfc997',76)+e(left?542:458,428,14,13,'#fff8d9','#dfc997',2)+e(left?570:430,449,7,7,'#fff8d9','#dfc997',2)+words.map((s,i)=>rep(s.length,j=>{
  let m=i*cols+j,k=text.indexOf(hot);
  return tx(s[j],x+(j-(s.length-1)/2)*(left?36:39),336+(i-(words.length-1)/2)*60,left?35:38,m===at?gold:hot&&m>=k&&m<k+hot.length?red:ink)
 })).join('')
}
function frame(n,t){return '<defs>'+colorsY+'</defs>'+gardenY(n,t)}
function gardenY(n,t){
 const {s,b,on,f,show,idx,time,focus,layout,paper,rows}=cues(n,t);
 const top=(id,keys=[])=>paper(D[id].s,keys.map(k=>[k,k])),center=a=>rows(a,36,20,928,512,54,'block');
 if(n===1)return art('园地_读书交流',500,368,.86)+tx(b[0],500,74,71,on('语文园地')?red:ink)+show('第十三页',tx('13',918,495,34,green))+show('梳理',tx(b[1],500,163,49,green));
 if(n===2||n===15)return layout(top(2,n===2?['语句','体会']:[]),art('园地_读书交流',0,0,.65),n===2?[]:['喜欢','仿佛']);
 if(n<15){
  const id=n<=6?4:n<=10?8:12;
  let hd=top(id,({4:['翼尖','水面','小圆晕'],5:['沾了一下'],8:['饱胀','马上要破裂似的'],9:['还是','马上'],13:['落下来','折好','收拢']})[n]||[]);
  if(n===11||n===12||n===13){
   const keys=n===12?['款款','折好','收拢']:['落下来','折好','收拢'];
   const step=n===11?-1:keys.findLastIndex(k=>on(k));
   if(n===11)return hd[0]+put(lady(),500,300,1.23)+tx('瓢虫做了哪几个动作？',500,483,43,green);
   return hd[0]+keys.map((k,i)=>{
    const x=180+320*i,active=i===step;
    const dy=n===12&&i===0?42*(1-f('款款',1.65)):0;
    return box(x-149,181,298,344,active?'#fff6db':'#f8faf6',active?'#e9ad55':'#e6eee3',23,active?4:2)
      +g(put(leaf(),x,390,.76)+put(lady([1,2,0][i]),x,306-dy,.94),'',active?1:.47)
      +tx(['落下来','折好膜翅','收拢硬翅'][i],x,474,39,active?red:'#637269')
   }).join('')
  }
  let fly=n===4?f('沾了',1.7):n===5?f('沾了',1.15):1;
  let picture=id===4?put(ripple(n===4?f('水面',2.5):n===5?f('沾了',2.4):1),0,76,.9)+put(swallow(),-48+116*fly,-4-48*fly,.67,-8):id===8?bud:lady();
  if([6,10,14].includes(n)){
   let k={6:'轻盈',10:'写活了',14:'细致的动作描写'}[n];
   return hd[0]+put(picture,n===10?760:237,344,1.1)+bubble(s,on(k)?k:'',idx,n===10)
  }
  return layout(hd,n===3?'':picture,n===3?['哪个字']:n===5?[[[0,'沾了一下'],['离开',' → 动作轻',red]]]:n===7?['下一刻']:n===9?[[['花没开','还没开'],['马上',' → 好像马上就要开了',red]]]:[])
 }
 if(n<=22||n===23&&!on('有什么')){
  const prompt=tx(D[16].b,500,30,34,green);
  if(n===16)return prompt+tx('在前两个字里找第三个字',500,261,51)+show('第三个',tx('哪一部分相同？',500,389,47,green));
  return prompt+family(vocab[Math.min(n,22)-17],n===23?()=>true:on,links[n]?.map(time),t,D[n].d,n,time)
 }
 if(n===23||n===24)return vocab.map(([v,w],i)=>{
  let x=87+i%2*482,y=95+137*Math.floor(i/2),lit=n===24?t>=time('相同')+i*.26:!on('六组')&&i===5;
  return glyph(v[0],x,y,70,lit)+glyph(v[1],x+85,y,70,lit)+tx(v[2],x+218,y,62,lit?red:ink)+tx('（'+w+'）',x+321,y,34)
 }).join('')+show(n===23?'有什么':'单独',tx(b[0],500,486,45,green));
 if(n===25){
  const review=[...'匕忆艺乙冗犬税兑执'],active=review.findLastIndex(c=>on(c));
  return tx('先自己读，再跟着读',500,40,38,green)+review.map((c,i)=>{
   const x=200+300*(i%3),y=145+157*Math.floor(i/3);
   if(!on(c))return tx(c,x,y,72);
   const [chars,word,py,pair]=vocab.find(([v])=>v.includes(c)),j=chars.indexOf(c);
   return wordCard(c,py.split(' ')[j],pair.split(' ').concat(word)[j],x,y,254,145,i===active)
  }).join('')
 }
 if(n===28)return glyph('清',261,151,177,on('右边'),on('三点水'))+glyph('晴',261,395,177,on('右边'),on('日字旁'))+show('青草',tx('→ 青　✓',666,270,86,green));
 if(n<=37){
  const stems=[30,33,35].map(i=>D[i].b.split('\n')[0]);
  if(n===29||n===37&&!on('第二题'))return tx(D[29].b,500,84,38,green)+stems.map((v,i)=>tx(n===37?v.replace(['水面','歌曲','老远就闻到'][i],w=>'<tspan fill="'+red+'">'+w+'</tspan>'):v,47,205+i*115,32,ink,'start')).join('');
  if(n===37)return tx(b[0],500,100,42,green)+put(swallow(),266,330,1.25)+put(beetle(),727,330,1.26);

  if(n===30||n===31){
   const [a,h]=paper(stems[0]);
   let v=D[31].b.split('\n');
   return a+v.slice(0,2).map((line,i)=>show(n===30?'轮流':0,tx(n===31&&idx>=i*v[0].length&&idx<(i+1)*v[0].length?line.replace(i?'飘荡':'荡漾',w=>'<tspan fill="'+red+'">'+w+'</tspan>'):line,133,190+i*100,47,ink,'start'))).join('')+show(n===30?Infinity:D[31].d-.38,box(239,386,522,102,'#fff9da')+tx(v[2],500,436,41,green))
  }
  if(n===33||n===35)return layout(paper(b[0]),art(n===33?'园地_唱歌回家':'园地_小狗',0,0,.65),[1,2].map(i=>{const w=n===33?['轻巧','轻快']:['灵巧','灵敏'],now=!on(n===33?'哪个':'逗号')&&(on(w[1])?2:1)===i;return [[w[i-1],b[i],now?red:ink]]}),575,42);
 }
 if([132,134,136].includes(n)){
  const j=(n-132)/2,selected=on('用');
  const pairs=[
   [['荡漾','dàng yàng','水波一起一伏地动'],['飘荡','piāo dàng','在空中随风飘动']],
   [['轻巧','qīng qiǎo','又轻又灵活，多说动作'],['轻快','qīng kuài','轻松愉快']],
   [['灵巧','líng qiǎo','灵活又巧妙，常说一双手'],['灵敏','líng mǐn','反应快，一点点气味也能闻到']]
  ][j];
  const answer=j?1:0,word=pairs[answer][0],line=j?s.split('。')[0]+'。':D[31].b.split('\n')[0];
  const [a,h]=paper(line,selected?[[0,word]]:[],true,36);
  let pic=j?art(j===1?'园地_唱歌回家':'园地_小狗',245,323,.74):put(ripple(.42+.58*f('水波',2)),246,317,1.14);
  if(n===136&&on('这里'))pic+=ring(218,317,20,17);
  return a+pic+pairs.map(([w,py,m],i)=>show('“'+w,wordCard(w,py,m,727,h+(541-h)*(.25+.5*i),487,(541-h)*.46,selected?i===answer:i===(on('“'+pairs[1][0])?1:0)))).join('')
 }
 if(n===38)return layout(top(38,['乌黑','翅膀','剪刀似的尾巴']),swallow()+show('羽毛',ring(17,0,36,19))+show('翅膀',ring(-20,-58,73,49))+show('尾巴',ring(-99,0,55,47)));
 if(n===39)return layout(paper(D[39].s,[['壳','壳'],['头部尖端','角#2']]),beetle()+(on('头部尖端')?ring(99,-14,60,43):show('壳',ring(-74,-21,68,48))));
 if(n>=40&&n<=43){
  if(n===40)return layout(paper(join(38)+'\n'+join(39),[['尾巴','剪刀似的尾巴'],['有角','犀牛一样的角']]),art('园地_小白兔'),['挑最'],519,40,600,400);
  const bunny=art('园地_小白兔')+show('耳朵',ring(-49,-108,60,62))+show('尾巴',ring(149,81,32,39));
  if(n===41)return layout(['',10],bunny,['多长','形状'],609,38,600,400);
  if(n===42)return layout(top(42,['长耳朵','短尾巴']),bunny,[],0,0,600,400);
  return layout(on('请暂停')?paper(D[37].b):paper(D[42].s,[[0,'高高竖起'],['短尾巴','圆乎乎的']]),bunny,on('请暂停')?[[[0,b[0]]]]:[],480,39,600,400)
 }
 if(n===56)return center([[[0,b[0]]],[['怀念',b[1],green],['怀念',' ✓',green]]]);
 if(n===62)return center([0,'认字',[['选词','词句段运用 → 看前后，'],['写动物','写特点']],'最后']);
 return poem(n,t)
}
function riverside(){return art('忆江南',0,0,.64)}
const herb=legs('M0 90Q12 -25 -5 -104',4,green)+rep(7,i=>put(p('M0 0Q-3 -31 63 -37Q43 5 0 0Z',pigment('blade'),green,1.6)+legs('M1 0L53 -32',1,green),1,68-20*i,i%2?1:-1,0).replace('scale(-1 -1)','scale(-1 1)'))+rep(8,i=>e(-6+i%2*7,-68-6*i,5,6,'#df99ae'));
function poem(n,t){
 const {b,idx,on,f,show,paper,rows,layout}=cues(n,t),text=D[46].b.split('\n'),fullText=text[2]+'\n'+text[3]+'\n'+text[4];
 if(n===144){
  return tx('日积月累',500,54,46,green)+art('忆江南',269,274,.80)
    +show('忆江南',tx('忆江南',746,168,62,red))
    +show('白居易',tx(text[1],746,250,40))
    +show('一首词',tx('这是一首词',746,345,39,green))
    +show('词牌名',box(157,465,686,77,'#fff4d6','#edd59f')+tx('词牌名 = 曲子的名字',500,504,44,red))
 }
 if(n<=46){
  let a=n===46?rep(3,i=>tx(text[0][i],449+51*i,58,51,idx===i?red:green)):tx(text[0],500,58,51,green);
  a+=tx(n===46?text[1].replace(/[唐白居易]/g,c=>idx===D[46].s.indexOf(c)?'<tspan fill="'+red+'">'+c+'</tspan>':c):text[1],500,117,35);
  const verses=['江南好，','风景旧曾谙。','日出江花红胜火，','春来江水绿如蓝。','能不忆江南？'];
  const sounds=['jiù','céng','ān'];
  let current='';
  if(n===45){
   current=['旧','曾','谙','曾#2','谙#2'].findLast(k=>on(k))?.[0]||'';
   a+=[...'旧曾谙'].map((c,i)=>show(c,wordCard(c,sounds[i],'',i===2?860:141,i===1?407:225,202,150,c===current))).join('');
  }
  return a+verses.map((v,i)=>{
   let start=D[46].s.indexOf(v),x=500-(v.length-1)*29,y=202+78*i;
   const reading=n===46&&idx>=start&&idx<start+v.length;
   return (reading?readingBar(x-29,y,v.length*58,49):'')+rep(v.length,j=>{
    const c=v[j],hot=c===current;
    return tx(c,x+58*j,y,49,hot?red:ink)+((j===2||i>=2&&i<4&&j===4)?legs('M'+(x+58*j-30)+' '+(y-16)+'v36',2,'#91b7a1'):'')+(n===45&&i===1&&j>=2&&j<=4?show(c,tx(sounds[j-2],x+j*58,y-39,23,green)):'')
   })
  }).join('')
 }
 if(n===60||n===61){
  if(n===61&&on('背完'))return layout(paper(fullText,[['胜','胜'],['如','如']]),riverside());
  const keys=['江南好','风景','日出','春天','问话'];
  return tx(n===61?b[0]:'看图背',500,48,46,green)+art('忆江南',n===61?500:365,313,1.13)
   +(n===61?'':keys.map((k,i)=>show(k,tx(['江南……','风景……','日出……','春来……','能不……'][i],849,139+i*86,41,i===4||!on(keys[i+1])?red:green))).join(''))
 }
 if(n===57||n===58){
  const y=n===57?61:6;
  const [a,h]=paper(fullText,n===58?['春来','日出','江南好','江花红','江水绿','“好”','“忆”'].map(v=>[v,v.replace(/[“”]/g,'')]):[],false,33);
  return (n===57?tx(b[0],500,39,41,green):'')+put(a,0,y)+['时间','地点','景物','心情'].map((k,i)=>{
   const x=262+i%2*475,cy=y+h+88+Math.floor(i/2)*139;
   const v=D[58].b.split('\n')[i].slice(3);
   return box(x-225,cy-64,450,127,'#f4faf6','#c8dfd5')+show(n===57?k:0,tx(k,x,cy-30,33,green))+(n===58?show(['春天的早晨','地点','江花红','赞美'][i],tx(v,x,cy+21,32,ink)):'')
  }).join('')
 }
 if(n===59)return put(riverside(),500,160,1.18)+rows([[['春天',b[0].slice(0,6)],['太阳',b[0].slice(6,13)],['江边',b[0].slice(13,22)],['江水',b[0].slice(22)]],[['白居易',b[1].split('，')[0]],['深深','，'+b[1].split('，')[1],green]]],37,316,926,198,38);
 let links=({47:[['江南好','好'],['风景','风景旧曾谙'],['“旧”','旧'],['“谙”','谙']],48:[['胜','胜']],49:[['说绿','绿'],['说蓝','蓝'],['“如”','如']],50:[['江水','江水'],['蓝草','蓝']],51:[['红花','江花'],['绿水','江水'],['颜色',['红','绿']]],52:[['更红','红'],['更绿','绿']],53:[['忆江南','忆江南']]})[n]||[];
 const hd=paper(n===51?D[51].b:fullText,links,true,34);
 if(n===47)return layout(hd,riverside(),[[[0,'江南好'],['夸',' → 赞美',red]],[['风景','旧曾谙'],['从前',' → 从前'],['熟悉','就很熟悉',green]]],485,39);
 if(n===48)return layout(hd,riverside()+show('江花',ring(123,7,48,32)),[[['日出','日出'],['江花',' → 江花',red]],[['红胜火','红胜火'],['比火',' → 比火还红',red]]],480,42);
 if(n===49)return hd[0]+put(riverside(),250,363,1.05)+show('蓝草',put(herb,595,359,1.1))+rows([[['说蓝','蓝'],['蓝草',' → 蓝草',green]],[['如”','如'],['像',' → 像',green]]],710,216,255,292,40);
 if(n===50)return hd[0]+put(riverside(),240,290,.8)+put(herb,240,462,.59)+rows([[[ '把什么','把什么比作什么？'],['把江水','江水',red],['蓝草',' → 蓝草',red]],[['哪里','哪里像？　　　　'],['颜色','颜色都绿',red]],[['写出了','写出了什么？　　'],['春天','春天江水绿得浓',red]]],431,195,556,332,37);
 if(n===52)return hd[0]+put(riverside(),500,333,1.02)+rows([[['花显','红花、',red],['水显','绿水',green],['互相','互相衬托'],['春色',' → 春色鲜艳',red]]],60,474,880,76,43,'center');
 return layout(hd,riverside())
}

// 坐标均相对 810 × 540。view 是取景框，spot 是动作的椭圆中心与半径。
// 两张原图分别按实图量取，生成时根据文件名选表。
const maps={
 习作_放风筝:{
  view:{紫:[506,63,300,420],绿:[135,162,330,362],粉:[8,180,305,335],远:[398,195,243,186],线:[331,67,435,294],天:[306,50,310,300],近:[38,75,742,436]},
  spot:{举:[[602,190,17,21],[701,190,17,21]],燕:[[651,140,96,56]],笑:[[651,231,35,35]],轴:[[299,326,25,30]],牵:[[383,244,22,23]],跑:[[217,431,21,30],[339,477,31,21]],回:[[298,245,48,51]],蝶:[[166,335,73,56]],捧:[[125,337,17,15],[216,329,13,15]],脸:[[139,245,42,42]],线:[[479,205,51,16,-17]],三角:[[399,103,30,28]],孩子:[[486,310,19,25]],大人:[[535,288,39,50]],指:[[526,251,11,12]]}
 },
 习作_放风筝2:{
  view:{紫:[520,131,280,377],绿:[214,208,223,315],粉:[52,208,204,298],远:[406,132,166,145],线:[345,145,393,230],天:[272,12,292,271],近:[97,134,666,384]},
  spot:{举:[[587,241,15,16],[687,246,15,16]],燕:[[650,202,84,49]],笑:[[636,268,36,36]],轴:[[263,398,31,17,42]],牵:[[400,267,16,20]],跑:[[318,490,25,15,22],[375,444,12,23]],回:[[314,273,40,41]],蝶:[[176,345,53,51]],捧:[[168,355,16,13],[211,337,14,14]],脸:[[176,269,37,39]],线:[[487,305,51,17]],三角:[[357,64,32,27]],孩子:[[468,227,22,34]],大人:[[511,209,41,52]],指:[[479,175,11,11]]}
 }
};
function look(n,t,x,y,w,h){
 const {focus,alive}=cue(n,t),m=maps[kite];
 const turns={
  107:[['男孩','紫']],108:[[0,'紫']],109:[[0,'紫'],['手在','紫举'],['燕子','紫燕'],['举过','紫举']],110:[[0,'紫'],['脸上','紫笑']],111:[[0,'紫']],
  114:[[0,'近'],['左边','粉'],['中间','绿'],['右边','紫']],
  115:[[0,'紫'],['双手','紫举'],['燕子','紫燕'],['举过','紫举'],['咧开','紫笑'],['刚才','紫']],
  116:[[0,'绿'],['拿着','绿轴'],['牵着','绿牵'],['往前','绿跑'],['回头','绿回']],
  117:[[0,'粉'],['蝴蝶','粉蝶'],['捧在','粉捧'],['翅膀','粉蝶']],
  118:[[0,'线'],['风筝线','线线'],['穿紫','紫'],['穿绿','绿']],119:[[0,'粉脸'],['心里','粉'],['蝴蝶','粉蝶']],
  120:[['顺着','天三角'],['往下','天'],['远处有个','远孩子'],['他的风筝','天三角'],['旁边','远大人'],['伸手','远指']],
  124:[['人物','近'],['动作','绿跑'],['风筝的样子','粉蝶'],['都是看到','全']]
 };
 const [v,...detail]=focus(turns[n]||[]),spots=m.spot[detail.join('')]||[];
 let marks=alive?spots.map(([cx,cy,rx,ry,r=0])=>g(e(cx,cy,rx,ry,'none',red,3.2),'rotate('+r+' '+cx+' '+cy+')')).join(''):'';
 return photo(kite,x,y,w,h,m.view[v],marks)
}
// 逐小句记录“录音里的起点 → 作文中的位置”。不同段落可交错写入。
const starts=[
 [[113,'天上'],[114,'近处有三个']],
 [[115,'穿紫'],[116,'穿绿'],[118,'穿紫']],
 [[117,'穿粉'],[119,'笑眯眯']],
 [[120,'远处有个'],[121,'他们玩']]
];
const chunks=essay.map((str,j)=>{
 let pos=0;
 return starts[j].flatMap(([n,k],i)=>{
   let next=starts[j][i+1],end=next?str.indexOf(next[1],pos):str.length;
   if(j===2&&!i)end--;
   let parts=str.slice(pos,end).match(/[^，。！？：]+[，。！？：]”?/g),cursor=D[n].s.indexOf(k);
   return parts.map(s=>{
     const word=s.replace(/^她笑/,'笑'),at=D[n].s.indexOf(word,cursor);
     if(at<0)throw Error('作文定位 '+s);
     cursor=at+word.length;
     const r={n,at,off:pos,end:pos+s.length};pos=r.end;return r
   })
 })
});
function manuscript(n,t){
 const {on,age,index,idx,alive}=cue(n,t);
 let title=n>123||n===123&&on('放风筝'),a=box(409,8,582,544,'#fffdf6','#ebd2a0',13);
 let par=n===122?index(['第一段','第二段','第三段','第四段']):-1;
 if(title)a+=center('放风筝',37,32,n===123&&alive?red:green,700);
 let y=84;
 essay.forEach((str,j)=>{
   const rows=[3,5,3,3][j],H=rows*29;
   a+=box(419,y-17,562,H+2,j===par?'#fff0b8':'#fffef9',j===par?red:'#f0e6cd',6);
   for(let k=0;k<rows;k++)a+=line('M424 '+(y+14+29*k)+'h551','#ebddbc',1);
   let last=chunks[j].filter(b=>b.n<n||b.n===n&&idx>=b.at).at(-1);
   if(last){
     let hot=alive&&last.n===n&&idx<last.at+last.end-last.off;
     let active=hot?last.off+2+Math.min(idx-last.at,last.end-last.off-1):-1;
     let sym=n===123&&j===1&&alive&&!on('再加')?(on('双引号')?'“”':on('冒号')?'：':''):'';
     a+=written('　　'+str,427,y,21,26,active,sym?age(sym==='：'?'冒号':'双引号'):t-D[n].c[idx],last.end+2,sym,false,29)
   }
   y+=H+8
 });
 return a
}
// 左边对齐的条子：序号上下对齐，说到时放亮变大
function rowL(s,x,y,w,h,z,a=-1,o=1){
 const hot=a>=0,q=pulse(a);
 return '<g opacity="'+o+'">'+enlarge(box(x,y-h/2,w,h,hot?'#fff0b8':'#f6faf3',hot?'#e69543':'#c6dccc',Math.min(15,h*.38),hot?3+4*q:2)+tx(s,x+16,y,z,hot?red:green,'start',hot?700:500),x+w/2,y,hot?1.02+.03*q:1)+'</g>'
}
// 最后总结：六步写出来，一步一步讲
const 步例=['草地上，天上飘着白云','三个小朋友','举风筝、牵线、往前跑','“现在可以放手吗？”','一个孩子和两个大人','真想去放风筝'];
function steps(n,t){
 const {on,age,index,alive}=cue(n,t),W=['第一步','第二步','第三步','第四步','第五步','第六步'];
 const base={126:0,127:0,128:2,129:4,130:6}[n],keys=W.slice(base,base+2),k=n<130&&n>126?index(keys):-1;
 const see=n===130&&on('写看到的'),think=n===130&&on('写想到的');
 let a=center('看图写作文，一共六步',34,38,green);
 return a+asks.map((v,j)=>{
   const y=104+j*82,now=k>=0&&j===base+k,done=n===130||j<base+(k<0?0:k+1),im=[3,5].includes(j);
   const lit=n===130&&alive&&(im?think&&!on('六步都'):see&&!think);
   return rowL((j+1)+'　'+v,16,y,540,70,35,now?age(keys[k]):lit?age(im?'写想到的':'写看到的'):-1)
    +(done?tx(步例[j],578,y,29,'#5b4a3a','start',500):'')
    +(n===130&&(im?think:see)?box(878,y-25,108,50,im?'#fde4d8':'#e2f1e6',im?'#e69543':'#8fbf9f',14,2)+tx(im?'想到的':'看到的',932,y,27,im?red:green,'middle',700):'')
 }).join('')
}
function compose(n,t){
 const {tile,on,alive,age,index}=cue(n,t),ids=[113,114,115,118,120,121],i=ids.findLastIndex(v=>n>=v);
 let a=look(n,t,8,6,392,263)+manuscript(n,t);
 if(n<=121){
   return a+asks.map((v,j)=>rowL((j+1)+'　'+v,22,296+j*46,366,38,24,alive&&i===j?age(0):-1)).join('')
 }
 const labels={
  122:[['第一段','在哪儿，有谁'],['第二段','两个男孩的动作和对话'],['第三段','女孩的样子和想法'],['第四段','远处的人和自己的感受']],
  123:[['冒号','冒号　：'],['双引号','双引号　“　”'],['题目','题目　放风筝']],
  124:[['人物','人物、动作、风筝的样子'],['都是看到','看到的'],['说的话','说的话、心里的想法'],['都是想到','想到的']]
 }[n],k=index(labels.map(r=>r[0]));
 return a+labels.map(([key,v],j)=>on(key)?rowL((n===122?key+'　':'')+v,22,311+j*65,366,52,n===122?23:27,k===j?age(key):-1):'').join('')
}
function growing(n,t){
 const {on,age,tile,idx,s,alive}=cue(n,t),q=['怎么把一句话写清楚？','是哪个男孩？','他的手在做什么？','他脸上什么样？','一句话变成一小段'];
 const short='男孩在放风筝。',who='穿紫衣服的男孩在放风筝。',full=essay[1].split('穿绿')[0];
 const lines=[short,who,full.split('。')[0]+'。',full,full];
 const key=[ '男孩','穿紫','他用','他咧',0 ][n-107],start=n===111?0:s.indexOf(key);
 let a=look(n,t,16,20,418,520)+tile(q[n-107],716,96,510,91,42,age(0));
 if(n===107&&!on(key))return a;
 let v=lines[n-107-(on(key)?0:1)];
 let k=on(key)&&alive&&n!==111?idx-start+[0,0,6,lines[2].length][n-107]:-1;
 return a+written(v,464,221,36,14,k,t-D[n].c[idx])
}
function frame(n,t){
 const {s,on,age,index,tile,paper,focus}=cue(n,t);
 if(n===1)return look(n,t,10,12,980,432)+tile('看图画，写一写',500,493,628,84,49,age('看图画'));
 if(n>=107&&n<=111)return growing(n,t);
 if(n>=112&&n<=124)return compose(n,t);
 if(n>=126&&n<=130)return steps(n,t);
 if(n===215||n===216){
   let keys=n===215?['第一个','第二个']:['第三个','第四个'],k=index(keys);
   return center('写不出来，怎么办？',61,47,green)+['回去再看一眼。','先说出来，再写下来。','不会写的字，先写拼音。','先写完，再读一读，改一改。'].map((v,i)=>{
     let j=i-(n===215?0:2);
     return j<0||j<2&&on(keys[j])?tile((i+1)+'　'+v,500,160+i*104,824,82,42,j===k&&j>=0?age(keys[j]):-1):''
   }).join('')
 }
 if(n===125)return look(n,t,10,15,980,348)+tile('打开写作页，回答六个问题。',500,420,777,82,43,age('打开'))+center('写完后，跟同学交换读一读。',515,36,green);
 if(n===104||n===105){
   const keys=n===104?['第一个','第二个']:['看到的','想到的'],k=index(keys);
   return look(n,t,12,12,976,332)+(n===104?[B(5),B(10)]:['看到的　图上画着的','想到的　自己猜的']).map((v,i)=>tile(v,500,397+i*95,882,71,39,k===i?age(keys[i]):-1)).join('')
 }
 const v={101:B(3),102:B(3),103:'写之前，先仔细观察图画，想一想。',106:B(47)}[n]||s;
 const [head,y]=paper(v,n===102?[[0,'介绍给大家']]:[],true);
 return look(n,t,12,5,976,550-y)+put(head,0,550-y)
}
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>{
 const open=()=>location.assign('语文_习作写作页.html'),row=document.createElement('div');
 row.style.cssText='display:flex;align-items:center;gap:3cqw';
 const link=btn('写作页',open);
 link.style.cssText='font:600 3cqw sans-serif;border:0;border-radius:3cqw;background:#196d57;color:white;padding:1.2cqw 2.4cqw;cursor:pointer';
 cover.append(row);row.append($('#v0'),link);
 $('#actions').after(btn('写作页',open,'pri'))
});

// 秒数取自录音的停顿和复听。每个数字是下一小句开始的位置。
const cuts=[null,[1.16,2.95,5.86],[2.94],[2.57,4.61],[1.76],[.72,4.17,5.56],[],[1.71,3.55],[1.06,3.90,6.00],[4.82,7.21],[1.02,3.24],[3.02],[1.07],[1.41,5.08,7.36,9.58],[2.87,6.26,8.27],[1.92,5.63],[3.86],
 [1.78,5.26,7.51],[2.86,5.06],[1.83,2.90,4.75],[2.08,4.24,5.96],[2.63,5.03,6.73],[3.22],[],[2.98,6.09,7.21],[1.59],[],[3.45],[1.31,3.15],[1.54,4.2],[2.67],[4.60],[.85,3.41],[1.14],[3.17,6.85],[],[4.32],[],[1.15,2.2,3.53,5.39,6.56],[1.51,4.77,5.87],[1.95],[3.39],
 [],[.99,3.87,6.00],[4.27,5.75],[3.39,6.37,8.60],[],[.88,4.68],[3.02,5.57],[3.3,6.84,9.41],
 [2.19,4.37],[3.33,5.42,7.86],[3.1,5.70,7.71],[3.55,5.65,7.52],[3.6,6.2,8.47],[3.61,5.98,8.15],[4.08,7.49,9.98],[4.74,8,10.68],[3.97,7.18,9.55],[4.33,7.9,10.67],[4.72,7.98,10.31],[4.19,7.16,9.28],[4.56,7.43,9.65],[4.3,7.31,9.28]];
const pieces=D.map((v,i)=>i?v.s.match(/[^，。！？：、]+[，。！？：、]?/g):[]);
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x)),mix=(a,b,f)=>a+(b-a)*f;
const blue='#1766d6',green='#087d59',ink='#1d1b19',red='#d84a2d',gold='#ffe98a';
function frame(n,t){
 let s='';
 const p=(i,a=0,d=.32)=>n>i?1:n<i?0:smooth((t-a)/d);
 const box=(x,y,w,h,fill,stroke='none',r=17,sw=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
 const text=(x,y,z,f=40,c=ink,w=600)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dy=".34em" font-size="'+f+'" fill="'+c+'" font-weight="'+w+'">'+z+'</text>';
 const g=(body,opacity=1,tr='')=>opacity<=0?'':'<g opacity="'+opacity+'" transform="'+tr+'">'+body+'</g>';
 const move=(x,y,k=1)=>'translate('+x+' '+y+') scale('+k+')';
 const list=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
 function label(x,y,z,size=40,c=ink,a=1,hi=0,w=0){
   let width=w||size*([...String(z)].reduce((v,k)=>v+(/[0-9]/.test(k)?.65:k===' '?.33:1),0)+.55);
   return g(g(box(-width/2,-size*.64,width,size*1.28,gold,'none',10),hi)+text(0,0,z,size,c),a,move(x,y+8*(1-a),1+.045*hi));
 }
 const tag=(v,a=1)=>g(box(28,22,v.length>4?178:135,60,'#e3eefd','none',20)+text(v.length>4?117:95,52,v,34,blue),a);
 const line=(x,y,X,Y,c='#80a9dc')=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'" stroke-width="4" stroke-linecap="round"/>';
 function equation(v,a,amount,at,yy=61){
   return g(text(423,yy,v+' ÷ 3 =',54,ink)+g(text(608,yy,'?',54,blue),1-at)+label(608,yy,amount,54,green,at,at),a)
 }
 const arrow=(x,y)=>'<path d="M'+x+' '+y+'v33m-10-10 10 10 10-10" fill="none" stroke="#6594cb" stroke-width="4" stroke-linejoin="round"/>';
 const cells=(cy,h,a,lit=0)=>g(list(3,i=>g(box(-126,-h/2,252,h,lit?'#f0fbf6':'#f5f9ff',lit?'#43b892':'#89b1eb',20,3),1,move(169+281*i,cy))),a);
 const stick='<rect x="-3.6" y="-47" width="7.2" height="94" rx="3.5" fill="#ffda75" stroke="#ae6324" stroke-width="1.4"/><path d="M-1.5 -42V42" stroke="#fff4b1" stroke-width="1.5"/>';
 function bundle(spread=0,tie=1){
   return list(10,i=>g(stick,1,move((i-4.5)*mix(7.7,12.6,spread),0)))+g(box(-41,-9,82,18,'#36b998','#087d59',6,2)+line(-36,-4,36,-4,'#94edd4'),tie);
 }
 if(n===1){
   const b=p(1,4.37),h=p(1,5.86);
   s=label(450,125,'第二单元',37,blue,b,b*(1-h))+label(450,210,'除数是一位数的除法',49,ink,b)+label(450,325,'1. 口算除法',76,blue,h,h);
   s+=label(450,243,'同学们好！',68,blue,1-p(1,4.05));
 }else if(n<=13){
   s=tag('例 1',p(2,2.94));
   if(n===2)s+=label(450,240,'数学课本第 10 页',53,blue,1);
   if(n<=8){
     let compact=p(6,.32,.6),hide=p(8,.2,.6);
     s+=g(label(450,0,'把 60 张彩色手工纸，',43,ink,p(3,.08),n===3?1-p(3,2.40):0)+label(450,62,'平均分给 3 人，',43,blue,p(3,2.57),n===3?p(3,2.57):0)+label(450,124,'每人分得多少张？',43,ink,p(3,4.61)),(1-p(6,0,.28))*p(3),move(0,mix(153,105,p(4)),1));
     let flip=p(5,5.56,.65),y=mix(358,61,compact);
     s+=g(box(-235,-57,470,114,'#f4f8ff','#9bbfee',22)+text(0,0,'？',60,blue),p(4,.45)*(1-flip)*(1-compact),move(450,y,1-flip));
     s+=equation(60,flip,20,0,y);
     s+=label(450,155,'1 根小棒 = 1 张纸',39,blue,p(6,.91)*(1-hide));
   }else s+=equation(60,1,20,p(12,3.76));
   if(n>=6&&n<=12){
     let up=p(8,1.06,1.84),down=p(12,.25,.9);
     s+=g(cells(331,138,p(9,2.53),n>=11),1-down);
     for(let i=0;i<6;i++){
       let join=p(8,1.06+.15*i,1.25),fly=p(10,1.02+Math.floor(i/2)*.54,1.09);
       let x=mix(115+134*i,169+281*Math.floor(i/2)+(i%2?49:-49),fly);
       let y=mix(mix(259,157,up),331,fly);
       s+=g(bundle(1-join,p(8,2.43+.18*i,.38)),p(6,1.01+i*.12)*(1-down),move(x,y));
     }
     if(n===7)s+=label(490,403,'一张一张分太慢了',40,red,p(7,1.71));
     if(n===8)s+=label(450,314,'6 捆',48,blue,p(8,5.18))+label(450,404,'6 个十',46,green,p(8,6.69),p(8,6.69));
     if(n===9)s+=label(450,447,'每人分几捆？',39,blue,p(9,4.82));
     if(n>=10){
       let u=p(11,1.66),v=p(11,3.95);
       s+=g(label(450,447,'每人 2 捆',39,green,p(10,4.09)*(1-u))+list(3,i=>label(169+281*i,447,'2 个十',38,blue,u*(1-v))+label(169+281*i,447,20,40,green,v,v)),1-down);
     }
   }
   if(n===12){
     let a=p(12,1.07),b=p(12,3.76);
     s+=g(arrow(342,108)+label(342,201,'6 个十',38,blue),a)+g(arrow(608,108)+label(608,201,'2 个十',38,green),b);
     
   }
   if(n===13){
     s+=label(450,187,'6 ÷ 3 = 2',52,blue,p(13,4.14));
     s+=label(450,187,'6 ÷ 3 = ?',52,blue,p(13,2.2)*(1-p(13,4.14)));
     s+=label(233,320,'6 个十',46,blue,p(13,6.03),p(13,6.03))+label(450,320,'÷ 3 =',46,ink,p(13,6.55))+label(667,320,'2 个十',46,green,p(13,8.41),p(13,8.41));
   }
 }else if(n<=16){
   s=tag('想一想',1);
   for(let j=0;j<2;j++){
     let i=15+j,y=139+j*207,b=p(i,j?4.42:6.37),u=p(i,j?.02:1.92),v=p(i,j?2.56:4.45);
     s+=g(text(360,y,(j?'6000':'600')+' ÷ 3 =',55)+g(text(623,y,'?',55,blue),1-b)+label(623,y,j?'2000':'200',55,green,b,b),p(14,j?6.26:2.87));
     s+=label(300,y+78,'6 个'+(j?'千':'百'),36,blue,u)+label(450,y+78,'→',38,blue,v)+label(600,y+78,'2 个'+(j?'千':'百'),36,green,v);
   }
 }else if(n<=24){
   s=tag('例 2',1)+equation(69,p(17,5.26),23,p(23,4.72));
   const question=p(17,1.78)*(1-p(18,.12,.45)),moveUp=p(19,.25,1.05),fade=p(24,.15,.8);
   s+=g(label(450,143,'把 69 张彩色手工纸，',38)+label(450,201,'平均分给 3 人，',38,blue,p(17,5.26))+label(450,259,'每人得到多少张？',38,ink,p(17,7.51)),question);
   let mid=mix(mix(365,237,p(18,0,.68)),160,moveUp);
   if(n===18)s+=label(715,132,'多了 9 张！',45,red,p(18,2.86),p(18,2.86));
   if(n===19)s+=label(340,444,'先分整捆',36,blue,p(19,2.90))+label(560,444,'再分散根',36,green,p(19,4.75));
   s+=g('<path d="M611 100V222" stroke="#7ba7d8" stroke-width="4" stroke-dasharray="9 7"/>',p(19,2.90)*(1-p(20,.12)));
   s+=g(cells(303,132,p(19,3.01),n>=22),1-fade);
   for(let i=0;i<6;i++){
     let f=p(20,.27+.71*Math.floor(i/2),1.46);
     s+=g(bundle(),p(17,2.39+.12*i)*(1-fade),move(mix(83+94*i,169+281*Math.floor(i/2)-72+(i%2)*81,f),mix(mid,303,f),.91));
   }
   for(let i=0;i<9;i++){
     let f=p(21,.38+.22*i,1.72);
     s+=g(stick,p(17,3.2+.09*i)*(1-fade),move(mix(655+22*i,169+281*Math.floor(i/3)+67+i%3*20,f),mix(mid,303,f),1));
   }
   if(n===18)s+=g(box(638,172,213,130,'none','#ef8c1d',18,5),p(18,2.9));
   if(n===20||n===21){
     const a=n===20;
     s+=label(239,435,a?'6 个十 ÷ 3':'9 个一 ÷ 3',33,blue,p(n,a?2.08:2.63)*(1-p(n,a?4.84:5.52)));
     s+=label(239,435,a?'6 个十 ÷ 3 = 2 个十':'9 个一 ÷ 3 = 3 个一',33,blue,p(n,a?4.84:5.52));
     s+=label(674,435,a?'60 ÷ 3 = 20':'9 ÷ 3 = 3',39,green,p(n,a?6.47:7.21),p(n,a?6.47:7.21));
   }
   if(n===22||n===23){
     s+=label(450,435,'20 + 3 = ?',43,blue,p(22,3.22)*(1-p(22,5.25)))+label(450,435,'20 + 3 = 23',43,green,p(22,5.25),p(22,5.25));
   }
   if(n===24){
     [['① 拆开','60 和 9',2.98],['② 分开除','60 ÷ 3　 9 ÷ 3',6.09],['③ 合起来','20 + 3 = 23',7.21]].forEach(([title,math,a],j)=>{
       s+=g(box(80,115+j*121,740,102,'#eef5ff')+label(239,166+j*121,title,37,blue,1,1-p(24,[6.09,7.21,9][j]))+text(590,166+j*121,math,39),p(24,a));
     });
   }
 }else if(n<=33){
   s=tag('例 3',1)+equation(120,p(25,2.47),40,p(33,4.55));
   let split=p(29,3.1,1.98),align=p(30,.42,1.67),lift=p(27,1.26,.85),out=p(33,.39,.93);
   s+=g(cells(350,155,p(27,1.36)*(1-p(28,0,.35))+p(31,2.4),n>=33),1-out);
   const strip=c=>list(10,k=>box(-6.5,k*13-65,13,13,c,'#3573b9',.75,1.15));
   for(let i=0;i<12;i++){
     let orig=i<10,fly=p(32,.38+Math.floor(i/4)*.49+(i%4)*.085,1.19);
     let fromX=orig?mix(280+13*i,188+43*i,split):636+43*(i-10);
     let x=mix(mix(fromX,450+(i-5.5)*43,align),169+281*Math.floor(i/4)+(i%4-1.5)*39,fly);
     let y=mix(mix(221,171,lift),350,fly);
     s+=g(strip(orig?(n===27&&t<1.28?'#ffe98a':'#b5d9ff'):'#8ce0c5'),p(25,2.52+i*.07)*(1-out),move(x,y));
   }
   if(n===26||n===27)s+=g(label(338,353,'1 个百',40,blue,p(26,2.13))+label(660,353,'2 个十',40,green,p(26,3.80)),1-lift);
   if(n===27)s+=label(450,465,'每人能分到 1 个百吗？',34,blue,p(27,3.45));
   if(n===28)s+=label(485,465,'每人分不到 1 个百',34,red,p(28,3.15));
   if(n===29||n===30){
     s+=label(406,334,'1 个百 = 10 个十',44,blue,p(29,4.66)*(1-align));
     s+=label(450,334,'12 个十',52,blue,p(30,4.88),p(30,4.88));
   }
   if(n===31)s+=label(450,465,'每份是几个十？',35,blue,p(31,4.60));
   if(n===32||n===33)s+=label(450,465-195*out,'12 个十 ÷ 3 = 4 个十',36+12*out,green,p(32,2.3),p(32,3.4));
 }else if(n<=36){
   s=tag('试一试',1)+g(label(337,175,'18',54,ink,1,p(35,.36),58)+text(384,175,'0',54)+text(488,175,'÷ 3 =',54)+g(text(608,175,'?',54,blue),1-p(36,4.89))+label(633,175,60,54,green,p(36,4.89),p(36,4.89)),p(34,3.17));
   
   s+=g(line(309,210,365,210,'#f6bd33')+arrow(337,228),p(35,.36));
   s+=label(337,325,'18 个十',42,blue,p(35,2.42),p(35,2.42))+label(517,325,'÷ 3 =',42,ink,p(36,1.53))+label(707,325,'6 个十',42,green,p(36,3.03),p(36,3.03));
 }else if(n<=40){
   s=label(450,57,'今天学了 3 个办法',46,blue,1);
   [['① 看成几个十、百、千','60 ÷ 3 = 20'],['② 拆成几十和几','69 ÷ 3 = 23'],['③ 看成几十几个十','120 ÷ 3 = 40']].forEach(([a,b],j)=>{
     let y=153+j*120,on=p(38+j,.12),hot=on*(1-p(39+j));
     s+=g(box(35,y-49,830,98,on?'#eef5ff':'#f6f7f9',on?'#94bff1':'#e2e6eb')+g(label(276,y,a,35,blue,1,hot)+text(686,y,b,39),on),p(37,.84+j*.32));
   });
 }else if(n===41){
   s=label(450,169,'课本第 10 页和第 11 页',42,blue,1)+label(450,299,'去做一做吧！',67,ink,p(41,3.39),p(41,3.39));
 }
 return '<svg viewBox="0 0 900 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="第 '+n+' 幅">'+s+'</svg>';
}

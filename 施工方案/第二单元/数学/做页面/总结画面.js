// 笔算除法1 的“从头看一遍”和“再来一道 52÷2”，画法取自 kevin 12-27 同意的 样图_笔算除法1_总结.html
const recap=(()=>{
const N='#1f3557',R='#d0452e',G='#1f8a63',B='#2f62d0',YL='#ffe88a';
const T=(x,y,s,z=36,c=N,a='middle')=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="600" fill="${c}" text-anchor="${a}" dy=".34em">${s}</text>`;
const L=(a,b,c,d,w=4,k=N,e='')=>`<path d="M${a} ${b}L${c} ${d}" stroke="${k}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const bx=(x,y,w,h,on)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${on?'#fff7d6':'#f1f8ff'}" stroke="${on?'#f0b429':'#a6cbea'}" stroke-width="3"/>`;
const ten=(x,y,o=1)=>g(list(10,i=>`<rect x="${x-15+i*3.1}" y="${y-32}" width="2.3" height="64" fill="#c47b32"/>`)+`<rect x="${x-18}" y="${y-7}" width="36" height="14" rx="4" fill="#ec7a69"/>`,o);
const one=(x,y,c='#c47b32')=>`<rect x="${x-3}" y="${y-32}" width="6" height="64" rx="3" fill="${c}"/>`;
const A={n:'36',q:'18',m:2,r:1,w:['先分 3 个十','再分 16 个一']},C={n:'52',q:'26',m:4,r:1,w:['先分 5 个十','再分 12 个一']};
// [画面开始动, 写数, 旁边说明]
const CUE=[[],['每份','十位上写','十位上写'],['两份','下面写','下面写'],[0,'剩一','剩一'],['拆开','加','合起来'],['每份','个位上写','个位上写'],['两份','下面写','下面写'],['每份','等于零|全分完','等于零|全分完']];
return (n,t)=>{
 const i=n-61,{s,time,yes}=cues(n,t),find=c=>typeof c==='number'?c:time(c.split('|').find(v=>s.includes(v))??c);
 if(i===16){
  const key=['先分','看看','拆开','再分'],now=key.filter(yes).length-1;
  return put(0,14,T(500,60,'两位数除以一位数，四步',40,B)+[['1','先分几个十','写在十位'],['2','看看剩几捆','减一减'],['3','拆开剩下的','和个位合起来'],['4','再分几个一','写在个位']].map(([a,b,c],j)=>g(bx(40+j*235,150,215,250,j===now)+`<circle cx="${147+j*235}" cy="200" r="27" fill="${R}"/>`+T(147+j*235,200,a,34,'#fff')+T(147+j*235,275,b,32)+T(147+j*235,335,c,28,R),yes(key[j])?1:.22)).join(''),.9)
 }
 const p=i<8?A:C,k=i%8,[pc,wc,nc]=CUE[k].map(find),F=(a,d=.5)=>smooth((t-a)/d);
 const mv=k?F(pc,1.3):0,wr=k?F(wc,.35):0,nt=k?F(nc,.35):0,at=j=>k>j?1:k===j?wr:0;
 // 竖式
 const X=[640,705],Y=[128,184,240,302,358,424],tail=p.r+p.n[1];
 const cell=(j,x,y,w,body)=>g((k===j?`<rect x="${x-w/2}" y="${y-25}" width="${w}" height="50" rx="12" fill="${YL}"/>`:'')+body,at(j));
 let sh=T(X[0],72,'十',28,R)+T(X[1],72,'个',28,R)+L(672,56,672,450,2.5,R,'stroke-dasharray="2 8"')+`<path d="M606 157H745M606 157Q606 195 588 212" fill="none" stroke="${N}" stroke-width="4" stroke-linecap="round"/>`
 +T(568,Y[1],2,46,R)+T(X[0],Y[1],p.n[0],46,B)+T(X[1],Y[1],p.n[1],46,B);
 if(k===4)sh+=g(`<rect x="614" y="${Y[3]-25}" width="116" height="50" rx="12" fill="${YL}"/>`,nt);
 sh+=cell(1,X[0],Y[0],46,T(X[0],Y[0],p.q[0],46,G))+cell(2,X[0],Y[2],46,T(X[0],Y[2],p.m,46))+g(L(606,271,745,271),at(2))
 +cell(3,X[0],Y[3],46,T(X[0],Y[3],p.r,46))+g(T(X[1],mix(Y[1],Y[3],at(4)),p.n[1],46,B),at(4))
 +cell(5,X[1],Y[0],46,T(X[1],Y[0],p.q[1],46,G))+cell(6,672,Y[4],116,T(X[0],Y[4],p.r,46)+T(X[1],Y[4],p.n[1],46))+g(L(606,390,745,390),at(6))+cell(7,X[1],Y[5],46,T(X[1],Y[5],0,46));
 const say=[,[Y[0],`每份 ${p.q[0]} 个十`],[Y[2],`一共分掉 ${p.m} 个十`],[Y[3],`剩下 ${p.r} 个十`],[Y[3],`合起来 ${tail} 个一`],[Y[0],`每份 ${p.q[1]} 个一`],[Y[4],`又分掉 ${tail} 个一`],[Y[5],'全分完了']][k];
 if(say)sh+=g(T(764,say[0],'… '+say[1],27,R,'start'),nt);
 // 小棒
 const tens=+p.n[0],o=+p.n[1],q=+p.q[0],e=+p.q[1],m=e*2;
 let a=k?T(270,40,p.w[+(k>=4)],36,R):i?T(500,20,'52 根小棒，平均分成 2 份，每份多少根？',34,R):T(270,40,'从头看一遍',36,R);
 for(const j of [0,1])a+=bx(25+j*250,230,238,150,(k===1||k===5)&&mv>.9);
 for(let i=0;i<tens;i++){
  const go=i<q*2,x=90+i*48,f=!go||!k?0:k>1?1:smooth(mv*(q*2+1)-i);
  if(go&&f>0)a+=ten(x,120,k<4?.13:0);
  if(go)a+=ten(mix(x,58+(i%2)*250+(i>>1)*42,f),mix(120,305,f));
  else if(k<4)a+=ten(x,120)+(k===3&&nt?g(`<rect x="${x-27}" y="78" width="54" height="84" rx="14" fill="none" stroke="${R}" stroke-width="4"/>`,nt):'');
  else if(k===4&&mv<.5)a+=ten(x,120)
 }
 const lx=90+(tens-1)*48;
 for(let i=0;i<m;i++){
  const own=i<10;
  if(own&&(k<4||k===4&&mv<.5))continue;
  const x0=own?mix(lx,80+i*20,k===4?smooth(mv*2-1):1):mix(360+(i-10)*20,300+(i-10)*20,k<4?0:k===4?mv:1);
  const f=k<5?0:k>5?1:smooth((mv*(m+3)-i)/3);
  a+=one(mix(x0,70+q*42+(i%2)*250+(i>>1)*16,f),mix(120,305,f),own?undefined:B)
 }
 const tip=(y,s,v,c=N)=>g(T(270,y,s,30,c),v);
 if(k===2)a+=tip(420,`2 份，每份 ${q} 捆，分掉 ${p.m} 捆`,mv);
 if(k===3)a+=tip(420,`${tens} 捆 － ${p.m} 捆 ＝ ${p.r} 捆`,wr);
 if(k===4)a+=tip(190,`10 根 ＋ ${o} 根 ＝ ${tail} 根`,nt,B);
 if(k===6)a+=tip(420,`2 份，每份 ${e} 根，分掉 ${tail} 根`,mv);
 if(k===7)a+=tip(420,`每份 ${q} 捆 ${e} 根，就是 ${p.q}`,mv,G);
 const done=k===7&&t>=find('就是十八|等于二十六');
 return put(0,10,a+L(545,40,545,470,2,'#cfdcf2')+sh+T(270,490,`${p.n}÷2${done?'＝'+p.q:''}`,40,B),.9)
}
})();

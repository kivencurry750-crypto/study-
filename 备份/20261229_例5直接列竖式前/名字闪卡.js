// 课本词闪卡。刚讲到时连闪几下，随后保持放大；黄底红字只给正在讲的一处。
const flashAt=(x,y,w,h,body,t0,t,base=1.12,more=.13)=>{
 const u=t-t0,k=base+(u<1.8?more*Math.abs(Math.sin(u*5.2)):0);
 return put(x,y,box(-w/2,-h/2,w,h,'#ffe58a',sun,12,3)+body,k)
};
// 一张卡：未出现时 at 为 Infinity，讲到 end 后恢复本色。
function wordCard(x,y,w,s,c,at,end,t,z=42){
 if(t<at)return '';
 if(t<end)return flashAt(x,y,w,66,text(0,0,s,z,red),at,t,1.03,.07);
 return box(x-w/2,y-33,w,66,'#f3f8ff','#a9c8ea',12,3)+text(x,y,s,z,c)
}
const flashNumber=(x,y,v,c,at,end,t,z=68,w=0)=>t>=at&&t<end?
 flashAt(x,y,w||34+String(v).length*36,z+14,text(0,0,v,z,red),at,t):text(x,y,v,z,c);
// 被除数 ÷ 除数 ＝ 商。名字写在对应数的正下方，讲到才出来。
function namedEquation(y,num,div,q,when,t,xs=[215,415,615]){
 const part=(x,v,name,c,[at,end])=>flashNumber(x,y,v,c,at,end,t)+(t>=at?text(x,y+68,name,36,t<end?red:c):'');
 return part(xs[0],num,'被除数',blue,when.num)+text((xs[0]+xs[1])/2,y,'÷',60,navy)
  +part(xs[1],div,'除数',red,when.div)+text((xs[1]+xs[2])/2,y,'＝',60,navy)+part(xs[2],q,'商',green,when.q)
}
// 商 × 除数（＋ 余数）＝ 被除数，照读音逐张出来。
function productCards(n,t,y,rem=false,quiet=false){
 const r=D[n],i=r.s.indexOf('商乘除数'),at=k=>r.times[i+k];
 const a=[[0,'商',110,green],[1,'×'],[2,'除数',140,red],...(rem?[[5,'＋'],[7,'余数',140,'#a35400']]:[]),
  [rem?10:5,'＝'],[rem?12:7,'被除数',180,blue]];
 const xs=rem?[105,190,290,390,490,590,720]:[215,310,415,520,650];
 return a.map(([k,s,w,c],j)=>{
  if(!w)return t>=at(k)?text(xs[j],y,s,48,navy):'';
  const next=a.slice(j+1).find(v=>v[2]);
  return wordCard(xs[j],y,w,s,c,at(k),quiet?0:next?at(next[0]):r.times[r.s.indexOf('。',i)-1]+.4,t)
 }).join('')
}
const loneStick=(x,y,h=62)=>seg(x,y-h/2,x,y+h/2,'#c47a34',5);

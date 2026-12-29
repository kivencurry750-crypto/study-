// 算式里每个数、每个运算符号下面写上意思；讲到哪个，哪个跳一下、亮黄底。
// parts=[字,意思,颜色,什么时候出来(台词里的字，可不写)]；o.br=[从第几个,到第几个,意思,时刻]；o.say=[整句意思,时刻]
const lenOf=s=>[...String(s)].reduce((v,x)=>v+(/[a-zA-Z0-9 .×÷＝=]/.test(x)?.64:1),0);
function mk(c,y,parts,o={}){
 const z=o.z||44,q=o.q||25,x0=o.x??450,W=o.w||860,at=p=>p[3]?c.time(p[3]):-1;
 let ws=parts.map(([s,m])=>Math.max(lenOf(s)*z+4,m?lenOf(m)*q+14:0)),sum=ws.reduce((a,b)=>a+b,0),k=Math.min(1,W/sum),x=x0-sum*k/2,now=c.t;
 const xs=[],last=Math.max(...parts.map(at).filter(v=>v>=0&&v<=now),-1);let out='';
 parts.forEach((p,i)=>{
  const [s,m,col=blue]=p,w=ws[i]*k,X=x+w/2,a=at(p);xs.push([x,x+w]);x+=w;
  if(a>now)return;
  const on=a>=0&&a===last&&now<a+2.2&&parts.filter(p=>at(p)===a).length<3,age=a<0?9:now-a,pop=age<.45?1+.2*Math.sin(pi*age/.45):1,body=on?box(-w/2+2,-z*.62,w-4,z*1.24,'#ffe58a','none',10):'';
  out+=put(X,y,body)+put(X,y,text(0,0,s,z*k,col),pop)+(m?put(X,y+z*.5+q*.85,text(0,0,m,q*Math.min(1,k*1.08),col),on?Math.min(1.08,pop):1):'')
 });
 const y2=y+z*.5+q*1.65;
 (o.br||[]).forEach(([i,j,m,cue])=>{if(cue&&!c.yes(cue))return;const l=xs[i][0]+8,r=xs[j][1]-8;out+=pathD('M'+l+' '+y2+'v7H'+r+'v-7','none',green,3)+text((l+r)/2,y2+7+q*.8,m,q,green)});
 if(o.say&&(!o.say[1]||c.yes(o.say[1])))out+=text(x0,o.sy||y2+(o.br?q*2.6:q*.85),o.say[0],o.sz||29,o.sc||red);
 return out
}
// 东西一个个跳下来：f 从 0 到 1，第 j 个（共 m 个）
const hop=(f,j,m)=>{const p=Math.max(0,Math.min(1,f*(m+1)-j));return p<=0?null:p>=1?0:-(1-p)*95+(p>.7?-Math.sin((p-.7)/.3*pi)*16:0)};

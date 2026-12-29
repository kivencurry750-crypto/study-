// 算式只写数和符号，不标汉字；讲到哪个，哪个跳一下、亮黄底。
// parts=[字,(不再显示),颜色,什么时候出来,(一直在、只在讲到时亮)]；o.br=[从第几个,到第几个,结论,时刻]；o.say=[一句结论或问题,时刻,颜色]
const lenOf=s=>[...String(s)].reduce((v,x)=>v+(/[a-zA-Z0-9 .×÷＝=]/.test(x)?.64:/[()]/.test(x)?.4:1),0);
let LIT=0; // 图里已经亮了一处，算式就先不亮：一次只亮一处
function mk(c,y,parts,o={}){
 parts=parts.map(([s,...r])=>[s.replace('（','(').replace('）',')'),...r]);
 const z=o.z||54,x0=o.x??450,W=o.w||860,at=p=>p[3]?c.time(p[3]):-1,lt=p=>p[4]?c.time(p[4]):at(p);
 let ws=parts.map(([s])=>lenOf(s)*z+16),sum=ws.reduce((a,b)=>a+b,0),k=Math.min(1,W/sum),x=x0-sum*k/2,now=c.t;
 const xs=[],last=Math.max(...parts.map(lt).filter(v=>v>=0&&v<=now),-1);let out='';
 parts.forEach(p=>{
  const [s,,col=blue]=p,w=ws[xs.length]*k,X=x+w/2,a=at(p);xs.push([x,x+w]);x+=w;
  if(a>now)return;
  const b=lt(p),on=!LIT&&b>=0&&b===last&&now<b+(o.len||2.2)&&parts.filter(p=>lt(p)===b).length<4,age=a<0?9:now-a,pop=age<.45?1+.2*Math.sin(pi*age/.45):1;
  out+=(on?box(X-w/2+2,y-z*.62*k,w-4,z*1.24*k,'#ffe58a','none',10):'')+put(X,y,text(0,0,s,z*k,col),pop)
 });
 const y2=y+z*.5+10;
 (o.br||[]).forEach(([i,j,m,cue])=>{if(cue&&!c.yes(cue))return;const l=xs[i][0]+4,r=xs[j][1]-4;out+=pathD('M'+l+' '+y2+'v7H'+r+'v-7','none',green,3)+text((l+r)/2,y2+30,m,30,green)});
 if(o.say&&c.yes(o.say[1]))out+=text(x0,o.sy||y+z*.5+46,o.say[0],o.sz||36,o.say[2]||green);
 return out
}
// 东西一个个跳下来：f 从 0 到 1，第 j 个（共 m 个）
const hop=(f,j,m)=>{const p=Math.max(0,Math.min(1,f*(m+1)-j));return p<=0?null:p>=1?0:-(1-p)*95+(p>.7?-Math.sin((p-.7)/.3*pi)*16:0)};
// 题目信息：一直写在黑板最上面。[从第几句,到第几句,[每条信息…],{句号:[[第几条,讲到哪个词]…]}]；第一句里念到才出现
const INFO=[
 [2,16,['卖了2箱','每箱4个','每个50元','一共卖了多少钱？'],{2:[[0,'两箱'],[1,'每箱四'],[2,'每个保'],[3,'一共']],3:[[2,'价钱'],[3,'问题']],4:[[2,'五十元的'],[3,'问号']],5:[[2,'五十元']],6:[[1,'每箱四'],[0,'两箱是']],7:[[2,'每个五十']],9:[[1,'四乘二'],[0,'四乘二'],[2,'五十乘八']],11:[[2,'一个五十'],[1,'四个就是']],12:[[0,'两箱合']],13:[[2,'五十乘四'],[1,'五十乘四'],[0,'接着乘二']],14:[[2,'几个五十']],16:[[0,'两箱'],[1,'四个杯'],[2,'每个五十'],[3,'答']]}],
 [17,31,['一共60人','平均分成2队','每队平均分成3组','每组有多少人？'],{17:[[0,'六十人'],[1,'平均分成两队'],[2,'每队再'],[3,'每组有']],19:[[0,'六十人'],[1,'平均分成两队'],[2,'每队再'],[3,'每组有']],20:[[0,'六十人'],[1,'中间']],21:[[2,'左半条'],[2,'补完整']],22:[[0,'六十人'],[1,'平均分成两队']],23:[[1,'平均分给'],[0,'六十除']],24:[[2,'平均分成三组']],25:[[0,'六十除'],[1,'除以二'],[2,'再除以']],26:[[3,'每组有'],[0,'总人数']],27:[[1,'两队，每'],[2,'每队三']],28:[[0,'六十人']],29:[[1,'二乘三'],[2,'二乘三'],[0,'六十除']],31:[[2,'三组是'],[1,'两队就'],[0,'六十人'],[3,'答']]}],
 [33,36,['每个方阵5行','每行4人','3个方阵','一共有多少人？'],{33:[[0,'有五行'],[1,'每行有'],[2,'三个方阵'],[3,'一共有']],34:[[1,'每行四'],[0,'五行有']],35:[[2,'三个方阵']],36:[[0,'五乘三'],[2,'五乘三'],[1,'每行四']]}],
 [37,45,['6个装1盒','8盒装1箱','一共960个杯子','可以装多少箱？'],{37:[[0,'六个杯子'],[1,'八盒'],[2,'九百六十'],[3,'可以装']],38:[[0,'每六个'],[2,'用九百']],42:[[1,'每八盒']],45:[[2,'九百六十除'],[0,'除以六'],[1,'再除以'],[3,'可以装']]}],
 [46,49,['3盒彩笔','每盒6支','每支2元'],{46:[[0,'三盒'],[1,'每盒'],[2,'每支']],47:[[1,'六支']],48:[[1,'一盒有'],[2,'两元']],49:[[2,'二是'],[1,'六是']]}],
 [50,53,['48朵花','插在2排花瓶里','每排4个花瓶','每瓶几朵？'],{50:[[0,'四十八'],[1,'插在两排'],[2,'每排四'],[3,'每瓶几朵'],[9,'选哪']],51:[[1,'每一排']],52:[[1,'二乘四'],[2,'二乘四'],[0,'四十八']],53:[[2,'每排四'],[1,'两排是'],[0,'四十八'],[3,'每瓶六']]}]];
function infoBar(n,t,preview){
 const g=INFO.find(([a,b])=>n>=a&&n<=b);if(!g)return '';
 const [first,,items,cue]=g,c=cues(n,t),L=preview||n!==first?[]:(cue[n]||[]).map(([i,w])=>[i,c.time(w)]);
 const z=29,ws=items.map(s=>lenOf(s)*z+26),sum=ws.reduce((a,b)=>a+b+12,-12);let x=450-sum/2;
 return items.map((s,i)=>{
  const w=ws[i],X=x+w/2,q=s.endsWith('？');x+=w+12;
  if(n===first&&L.length&&!L.some(([j,a])=>j===i&&t>=a))return '';
  const on=L.some(([j,a])=>{const nx=Math.min(...L.map(v=>v[1]).filter(v=>v>a),1e9);return j===i&&t>=a&&t<Math.min(a+2.8,nx)});
  return put(X,-31,box(-w/2,-23,w,46,on?'#ffe58a':q?'#fff3ee':'#eef5ff',on?sun:q?'#efb39f':'#b9d6f0',12,on?4:2)+text(0,0,s,z,q?red:blue),on?1.05:1)
 }).join('')
}
// 图里讲到的那一块套一圈黄框；to 写秒数，或讲到哪个词为止
const span=(c,cue,to)=>{const a=c.time(cue),on=c.t>=a&&c.t<(typeof to==='string'?c.time(to):a+to);if(on)LIT=1;return on};
const glow=(c,cue,x,y,w,h,to=2.4)=>span(c,cue,to)?box(x,y,w,h,'none','#ffb300',18,7):'';
// 图里的字：讲到时垫黄底
const word=(c,cue,x,y,s,z,col,to=2.6)=>(span(c,cue,to)?box(x-lenOf(s)*z/2-8,y-z*.68,lenOf(s)*z+16,z*1.36,'#ffe58a','#efa525',10,3):'')+text(x,y,s,z,col);
// 一整行字一直在，讲到哪一段亮哪一段。parts=[字,讲到哪个词]
const hl=(c,y,parts,z,col)=>{const ws=parts.map(([s])=>lenOf(s)*z),k=Math.min(1,860/ws.reduce((a,b)=>a+b,0));let x=450-ws.reduce((a,b)=>a+b,0)*k/2;const T=parts.map(p=>p[1]?c.time(p[1]):-1);return parts.map(([s],i)=>{const w=ws[i]*k,X=x+w/2;x+=w;const nx=Math.min(...T.filter(v=>v>T[i]),T[i]+3);return (!LIT&&T[i]>=0&&c.t>=T[i]&&c.t<nx?box(X-w/2-2,y-z*.68,w+4,z*1.36,'#ffe58a','none',8):'')+text(X,y,s,z*k,col)}).join('')};
const HL=[62,196,392,60],HR=[446,196,392,60];
const CUP=[204,80,87,100],BOX1=[171,70,264,214],BOX2=[465,70,264,214],BOTH=[165,64,570,226];

// 线段图：线下面两条色带写 1队、2队；讲到分组时，线上面写 1组、2组……讲完就收
// o.bar=[1队,2队 几时出]，o.ren=色带里加“30人”，o.g=上面写组名的小段 [[第几段,字]…]，o.t=每队上面的“3组” [左,右]
function teams(mid,left,right,lit=0,answer=false,o={}){
 const b=o.bar??[mid,mid],hide=o.g||o.t;
 return seg(72,245,828,245)+list(7,i=>i===0||i===6||i===3&&mid||i<3&&left||i>3&&right?seg(72+i*126,i===3?205:219,72+i*126,245,i===3?red:blue,4,i>3&&i<6?'6 6':''):'')+list(lit,i=>seg(76+i*126,239,193+i*126,239,sun,8))
 +list(2,i=>b[i]?box(76+i*378,251,370,30,i?'#ffe6da':'#dcebff','none',9)+text(261+i*378,266,(i?'2队':'1队')+(o.ren?'　30人':''),29,i?red:blue):'')
 +brace(72,287,756,'60人')+(left&&!hide?brace(72,208,126,answer?'10人':'？人',true):'')
 +(o.g||[]).map(([i,s])=>text(135+i*126,206,s,27,i<3?blue:red)).join('')
 +(o.t||[]).map((v,i)=>v?brace(76+i*378,176,370,'3组',true):'').join('');
}
// 小棒分好组以后，在每一排下面写组名
const zu=(k)=>list(k,i=>text(135+i*126,108,(i+1)+'组',25,i<3?blue:red));

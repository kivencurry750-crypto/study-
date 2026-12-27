// 1000 × 560。版面先排原段，再用余下的矩形放图和板书。
const tx=(s,x,y,z=40,c=ink,a='middle',weight=500)=>`<text x="${x}" y="${y+z*.34}" font-size="${z}" fill="${c}" text-anchor="${a}" font-weight="${weight}">${s}</text>`;
const put=(a,x,y,s=1,r=0)=>g(a,xy(x,y,s,r)),ring=(x,y,w,h=w)=>e(x,y,w,h,'none',red,3);
const units=s=>[...s].reduce((v,c)=>v+(/[\x00-\xffāēīōūǐǎǒǔǚě]/.test(c)?.63:1),0);
const fit=(a,x,y,w,h,W=400,H=260)=>put(a,x,y,Math.min(w/W,h/H));
const point=(x,y)=>put(p('M0 0L19 -12V-5H48V5H19V12Z',red),x,y);
const wash=(x,y,w,h)=>e(x,y,w,h,'#e9f4e9','none',0,.68)+e(x-8,y+6,w*.85,h*.98,'#e0f1e6','none',0,.53);
// 课文标法照《燕子》《荷花》：读到哪一小句，或讲到哪一句，整句铺黄底、下面画红线，重点词标红；左上角写第几自然段。
const CL=/[，。；！？：…—\n]/,SE=/[。！？\n]/,QT=/[”’）》]/;
function around(text,a,b,END){
 while(a>0&&!END.test(text[a-1])&&!(QT.test(text[a-1])&&a>1&&END.test(text[a-2])))a--;
 while(/[　 ①-⑳]/.test(text[a]||''))a++;
 while(b<text.length&&!END.test(text[b-1]))b++;
 while(b<text.length&&(END.test(text[b])||QT.test(text[b]))&&text[b]!=='\n')b++;
 while(b>a&&text[b-1]==='\n')b--;
 return [a,b]
}
function lit(text,a,b){let r=around(text,a,b,SE);return r[1]-r[0]>46?around(text,a,b,CL):r}
function paraLabel(n,text){
 if(/口语|习作|园地|读书吧/.test(bookName))return '';
 const ms=[...text.matchAll(/(?:^|\n)([①-⑳])/g)].map(m=>m[1].charCodeAt(0)-9311);
 const all=typeof paragraphs!=='undefined'?paragraphs:typeof para!=='undefined'&&Array.isArray(para)?para:[],at=text?all.indexOf(text):-1;
 if(at>0)ms.push(at);
 if(!ms.length){const c=chapters.filter(c=>seq.indexOf(c[0])<=seq.indexOf(n)).at(-1),m=c&&/第\s*(\d+)\s*段/.exec(c[1]);if(!m||text.length<16)return '';ms.push(+m[1])}
 const sec=chapters.filter(c=>/^[一二三四五]　/.test(c[1])&&seq.indexOf(c[0])<=seq.indexOf(n)).at(-1);
 return '《'+bookName+(sec?'·'+sec[1].slice(2):'')+'》第 '+(ms.length>1?ms[0]+'～'+ms.at(-1):ms[0])+' 自然段'
}
const join=(...ids)=>ids.map(i=>D[i].s).join('');
function cues(n,t){
 const d=D[n],s=d.s,b=d.b.split('\n'),idx=d.c.findLastIndex(x=>x<=t);
 function time(k){
  if(typeof k==='number')return k;
  let [word,count]=k.split('#'),i=-1;for(let j=0;j<+(count||1);j++){i=s.indexOf(word,i+1);if(i<0)break}
  if(i<0)throw Error(d.file+' 未找到 '+k);
  return d.c[i]
 }
 const on=k=>t>=time(k),f=(k,span=.45)=>smooth((t-time(k))/span),show=(k,a)=>on(k)?a:'';
 const focus=links=>links.filter(([k])=>on(k)).at(-1)?.[1]||'';
 function paper(text,links=[],read=true,z=0){
  if(!text)return ['',12];
  let match=read?text.indexOf(s):-1,current=match<0||idx<0?-1:idx+match;
  if(read&&match<0&&text.length>5){const w=s.indexOf(text);if(w>=0&&idx>=w&&idx<w+text.length)current=idx-w}
  let key=focus(links);
  const ranges=[key].flat().filter(Boolean).map(k=>{
   const [v,num]=k.split('#');
   let pos=-1;
   for(let q=0;q<+(num||1);q++){pos=text.indexOf(v,pos+1);if(pos<0)break}
   return [pos,pos+v.length]
  });
  const label=paraLabel(n,text),pad=label?22:0;
  if(/^[①-⑳] /.test(text)&&label&&!/\n[①-⑳]/.test(text))text='　　'+text.slice(2);
  let bars=[];
  if(current>=0&&t<d.d-.05){let j=current;while(j>Math.max(0,match)&&(CL.test(text[j])||QT.test(text[j])))j--;bars=[around(text,j,j+1,CL)]}
  else if(match<0)bars=ranges.filter(([a])=>a>=0).map(([a,b])=>ranges.length>1?around(text,a,b,CL):lit(text,a,b));
  if(!z)z=text.length>105?31:text.length>72?34:text.length>52?36:39;
  let max=Math.floor(912/z),lines=[];
  for(let i=0;i<text.length;){
   let j=Math.min(i+max,text.length),nl=text.indexOf('\n',i);
   if(nl>=0&&nl<j)j=nl;
   else if(/[，！？。；、：”’…]/.test(text[j]||''))j--;
   if(/[“‘《]/.test(text[j-1]))j--;
   lines.push([i,text.slice(i,j)]);i=j+(j===nl?1:0)
  }
  const h=lines.length*z*1.36+36+pad;
  let a=box(18,10,964,h-10,'#fff9ed','#f1dfbc',17)+(label?tx(label,40,29,19,'#94602c','start'):'');
  for(let j=0;j<lines.length;j++){
   let [off,line]=lines[j],y=23+pad+(j+.5)*z*1.36;
   for(const [p0,p1] of bars){const u=Math.max(p0,off),v=Math.min(p1,off+line.length);if(v>u){const X=45+(u-off)*z,WD=(v-u)*z;a+=box(X-2,y-z*.6,WD+4,z*1.2,'#fff0b8','none',6)+p('M'+X+' '+(y+z*.6)+'H'+(X+WD),'none',red,z*.08)}}
   a+=[...line].map((ch,i)=>{
    let l=off+i,x=45+(i+.5)*z,hot=ranges.some(([a,b])=>a>=0&&l>=a&&l<b)&&(match<0&&current<0||bars.some(([a,b])=>l>=a&&l<b));
    return tx(ch,x,y,z,hot?red:/[①②③④⑤]/.test(ch)?green:ink,'middle',hot?700:500)
   }).join('')
  }return [a,h+5]
 }
 // 每行按触发词分片，隐藏的文字仍保留位置。
 function rows(spec,x=45,y=12,w=910,h=536,size=49,align='left'){
  const lines=spec.map((r,i)=>typeof r==='string'||typeof r==='number'?[[r,b[i]]]:r);
  let step=Math.min(118,h/lines.length),z=Math.min(size,step*.64,...lines.map(r=>w/Math.max(1,units(r.map(a=>a[1]).join('')))));
  const widest=Math.max(...lines.map(r=>units(r.map(a=>a[1]).join(''))));
  return lines.map((r,i)=>{
   const cy=y+h/2+(i-(lines.length-1)/2)*step;
   let cx=x+(align==='left'?0:(w-z*(align==='center'?units(r.map(a=>a[1]).join('')):widest))/2);
   return r.map(([k,v,c])=>{
    const out=show(k,tx(v,cx,cy,z,c||(v.includes('？')?green:ink),'start'));
    cx+=units(v)*z;return out
   }).join('')
  }).join('')
 }
 function layout([head,y],pic,spec=[],width=392,z=47,W=400,H=260){
  let h=548-y;
  if(!spec.length)width=982;
  const l=pic?width+22:42;
  return head+(pic?fit(pic,10+width/2,y+h/2,width-8,h-6,W,H):'')+(spec.length?rows(spec,l,y,970-l,h,z,'block'):'')
 }
 return {s,b,idx,time,on,f,show,focus,paper,rows,layout}
}
const line=(d,c=ink,w=3)=>p(d,'none',c,w);
const card=(a,x,y)=>{if(!a)return '';let [z,py,words]=a.split(' ');return g(put(box(-109,-110,218,220,'#fffaf0','#e9c990',18,3)+tx(py,0,-76,35,green)+tx(z,0,-6,93,red)+tx(words,0,71,Math.min(32,197/words.length)),x,y),'',1,'data-write="'+z+'"')};
const art=(a,x,y,w,h,W=500,H=300)=>put(put(a,-W/2,-H/2),x,y,Math.min(w/W,h/H));
const dash=(d,c=green,w=4)=>g(line(d,c,w),'',1,'stroke-dasharray="10 9"');
const done=()=>tx('看完啦！',500,273,96,green);

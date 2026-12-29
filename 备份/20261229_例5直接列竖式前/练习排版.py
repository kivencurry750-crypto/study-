"""从六份排版前备份生成做题卡。重跑仅更新标记内的内容，遇到其他修改先停。"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BACKUP = ROOT.parents[2] / '备份' / '20261227_练习排版前'
CSS = r"""
#work.tasks{display:block;padding:14px clamp(9px,2vw,24px);color:#23486f}
#work.tasks button{min-width:44px;min-height:44px;touch-action:manipulation}
#work.tasks .tabs{display:flex;gap:5px;flex-wrap:wrap;margin:10px auto;color:var(--ink)}
#work.tasks .tabs button{padding:5px 9px}
#work.tasks .tabs small{font-size:16px;margin:0 3px}
#work.tasks .tabs .on{color:white}
#work.tasks .spread{gap:6px}
#work.tasks #page{margin-left:auto}
#work.tasks .series{font-size:15px;min-height:32px;padding:4px 11px;color:#496786}
#work.tasks #question{margin:8px auto;font-size:clamp(19px,2.4vw,25px);font-weight:600;line-height:1.45;text-wrap:pretty}
#work.tasks #explain,#work.tasks #act{display:inline;font:inherit;margin:0;vertical-align:middle}
#work.tasks #act button{margin-left:10px;font-size:16px;padding:5px 12px;color:#1766d6;vertical-align:middle}
#work.tasks #sheet{font:500 28px/1.35 var(--ui);color:#23486f;max-width:966px;margin:10px auto 14px}
#work.tasks .answers{gap:12px;align-items:center}
#work.tasks .response,#work.tasks .written{min-width:0;padding:8px 10px;border-radius:16px}
#work.tasks .response{gap:7px}
#work.tasks .response label{max-width:100%;overflow-wrap:anywhere}
#work.tasks #sheet input{font-size:26px;width:3.05em;margin:0 4px;padding:4px 2px;vertical-align:middle;border-radius:10px}
#work.tasks #sheet textarea{font-size:21px;line-height:1.4;border-radius:12px;padding:7px 12px}
#work.tasks .response.wide label{font-size:21px}
#work.tasks #sheet button{font-size:21px;border-radius:13px;padding:5px 12px}
#work.tasks .solution:not(:empty){font-size:17px;line-height:1.35;overflow-wrap:anywhere}
#work.tasks .result,.tasks .tip{font-size:18px;margin:8px auto;color:#35526b}
#work.tasks #controls{color:var(--ink);gap:8px}
#work.tasks #controls button{padding:9px clamp(10px,2vw,24px);font-size:clamp(16px,2.3vw,20px)}
#controls .check{color:#0759bd;background:#e9f3ff;border-color:#99c7fa}
#work.tasks footer{color:var(--ink)}
.tasks .illustration{display:block;width:96%;height:auto;max-height:324px;margin:0 auto 9px;pointer-events:none}
.tasks .compact .illustration{max-height:215px}
.tasks .grid{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr))}
#work.tasks .grid>.response{height:100%}
#work.tasks .sums{display:flex;justify-content:space-around;width:90%;margin:14px auto}
#work.tasks .sums svg{width:36%;height:125px}
#work.tasks .bag{vertical-align:middle;width:43px;height:43px;margin-right:10px}
#work.tasks .places{display:grid;grid-template-columns:1fr 1fr;gap:4px;width:100%;max-width:177px}
#work.tasks .places .choices{display:grid;grid-template-columns:1fr 1fr;grid-column:1/-1}
#work.tasks .places .choices button:first-child{order:2}
#work.tasks .places .digitsRow{display:flex;grid-column:1/-1;align-items:center;justify-content:center;font-size:28px}
#work.tasks .digitsRow strong{border-left:2px solid;border-top:2px solid;border-bottom-left-radius:10px;display:flex;margin-left:5px;font-weight:500}
#work.tasks .digitsRow span{min-width:1.35em;padding:3px 0}
#work.tasks .digitsRow .pointed{color:#0759bd;background:#d5eafe;border-radius:7px}
@media(max-width:640px){
 #work.tasks .sums svg{height:85px;width:45%}
 #work.tasks .bag{height:32px;width:32px;margin-right:5px}
 #work.tasks #sheet .places .choices button{font-size:17px;padding:4px}
 #work.tasks .places .digitsRow{font-size:23px}
}
#work.tasks .estimate{grid-template-columns:repeat(3,minmax(0,1fr))}
@media(max-width:640px){
 #work.tasks #sheet .estimate input{display:block;margin:5px auto 0}
}
#work.tasks .mental{font-size:26px;font-variant-numeric:tabular-nums}
#work.tasks .mental>.response{padding:9px 3px}
#work.tasks .mental label{white-space:nowrap}
#work.tasks .mental input{width:2.95em;margin-right:0}
.tasks .stack{display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0}
.tasks .stack>.response{width:100%}
#work.tasks .stack .response{padding:6px}
.tasks .stack .response label{white-space:nowrap}
.tasks .division{display:grid;grid-template-columns:auto auto;align-items:center;justify-content:center;gap:4px}
.tasks .division label{grid-column:2}
.tasks .division strong{font-weight:500;border-top:2px solid;border-left:2px solid;border-bottom-left-radius:9px}
#work.tasks .written span{font-size:26px;width:39px;height:39px}
#work.tasks #sheet .written input{width:35px;height:35px;padding:0;margin:0;border-radius:7px}
#work.tasks .written .solution{max-width:190px}
#work.tasks .columns{align-items:start}
#work.tasks .columns .response label{font-size:clamp(18px,2.2vw,26px)}
#work.tasks .columns .response input{font-size:26px}
#work.tasks .correction{display:grid;grid-template-columns:auto auto;gap:5px;justify-content:center;align-items:start}
.tasks .correction>svg{height:233px;width:139px;max-width:100%}
.tasks .correction>.response{grid-column:1/-1}
.tasks .original{height:210px;width:100%}
#work.tasks .choices{gap:5px}
#work.tasks .digits button{min-width:37px;padding:5px 6px}
#work.tasks .digits .response{flex-direction:column}
.tasks .digits .response span{font-size:26px}
.tasks .statement{display:flex;flex-direction:column;align-items:stretch}
#work.tasks .statement .response{justify-content:space-between;text-align:left;width:100%;padding:14px}
.tasks .statement span{flex:1}
#work.tasks .comparison .response{flex-direction:column}
.tasks table{width:95%;border-collapse:separate;border-spacing:0;table-layout:fixed;margin:5px auto 10px;border:1px solid #a4c5e5;border-radius:14px;overflow:hidden}
.tasks td,.tasks th{padding:6px 1px;border:1px solid #d3e4f6;font-weight:500;overflow-wrap:anywhere}
.tasks th{background:#edf6ff}
#work.tasks td .response{padding:0;background:none}
#work.tasks td input{width:min(85%,3em);margin:0}
.tasks .pairs{display:grid;grid-template-columns:1fr 1fr;gap:28px}
.tasks .pair{display:grid;grid-template-columns:38% 36% 26%;align-items:stretch}
.tasks .pair>div{display:grid;grid-template-rows:repeat(3,1fr)}
.tasks .pair svg{width:100%;height:100%;min-height:0;contain:size}
#work.tasks .pair button{font-size:27px;margin:8px 0;padding:8px 1px;min-height:56px}
#work.tasks .pair button:disabled{color:#405775;background:#f4f7fa}
#work.tasks .pair .correct{color:#087d59;background:#dcf9ec}
#work.tasks .pair .incorrect{color:#aa321e;background:#fff1ea}
#work.tasks .digits .solution,#work.tasks .comparison .solution{flex-basis:auto;max-width:100%}
#work.tasks .digits .choices{min-width:0;max-width:100%}
#work.tasks .mental .stack .response{padding:6px 1px}
#work.tasks .mental .stack input{width:2.85em}
#work.tasks .mental .stack{align-self:start}
#work.tasks .pair{grid-template-rows:246px}
#work.tasks #sheet td label{display:block;width:100%}
#work.tasks #sheet td input{width:min(92%,3.1em);margin:0}
#work.tasks #sheet td .solution{max-width:100%}
#work.tasks .stack .illustration{height:171px;margin-bottom:4px}
#work.tasks .inlineText .wide label{display:flex;align-items:center;gap:8px;justify-content:center;flex-wrap:wrap}
#work.tasks .inlineText textarea{width:min(100%,630px);margin:0}
#work.tasks .inlineText .wide label{font-size:20px}
#work.tasks .inlineText .wide{padding:5px}
#work.tasks .animalRow{display:grid;grid-template-columns:repeat(3,1fr);margin:auto;width:96%}
#work.tasks .animalRow .response{padding:6px 0}
#work.tasks .animalRow label{font-size:22px}
#work.tasks .animalRow .illustration{height:auto;width:100%}
#work.tasks .animalRow .stack{align-self:start}
#work.tasks .animalRow .stack>span{font-size:23px;padding:10px 0}
#work.tasks .shuttle{display:grid;grid-template-columns:1fr 1fr}
#work.tasks .shuttle>:first-child{grid-column:1/-1;justify-self:center}
#work.tasks .shuttle .response{height:100%}
#work.tasks .shuttle textarea{font-size:19px}
#work.tasks .shuttle label{font-size:20px}
#work.tasks .twoTables{display:grid;grid-template-columns:1fr 1fr;align-items:start}
#work.tasks .twoTables table{width:100%}
#work.tasks .illustration text{font-family:"Kaiti SC",STKaiti,KaiTi,system-ui}
#work.tasks .stack .illustration text{font-size:44px}
.tasks .facts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 auto 12px}
.tasks .facts div{background:#edf6ff;border-radius:14px;padding:8px}
@media(max-width:1050px){
 #work.tasks #sheet{font-size:23px}
 #work.tasks .mental{font-size:21px}
 #work.tasks #sheet input{font-size:22px}
 #work.tasks .answers{gap:7px}
 #work.tasks .correction{grid-template-columns:1fr}
 #work.tasks .correction>svg{margin:auto}
 #work.tasks .digits button{min-width:32px;padding:5px}
}
@media(max-width:870px){
 .tasks .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 #work.tasks .wideMath,#work.tasks .digits,#work.tasks .correctGrid{grid-template-columns:1fr}
 #work.tasks .correction{grid-template-columns:auto auto}
 #work.tasks .pairs{gap:10px}
}
@media(max-width:640px){
 body:has(#work.tasks:not([hidden])) main{width:calc(100% - 16px)}
 #work.tasks{padding:10px 8px}
 #work.tasks h2{font-size:19px}
 #work.tasks #page,#work.tasks .tabs small{font-size:14px}
 #work.tasks .tabs{gap:4px}
 #work.tasks .tabs button{min-width:38px;min-height:40px;font-size:17px;padding:4px 6px}
 #work.tasks .series{min-height:32px;font-size:13px;padding:4px 7px}
 #work.tasks #sheet{font-size:20px}
 #work.tasks .response,#work.tasks .written{padding:6px 3px}
 #work.tasks #sheet input{font-size:20px;width:2.86em;margin:0 2px}
 #work.tasks #sheet button{font-size:18px;min-width:38px;padding:5px 8px}
 #work.tasks .mental{font-size:19px;gap:6px}
 #work.tasks .mental>.response{padding:8px 1px}
 #work.tasks .wideMath{font-size:22px}
 #work.tasks #sheet .digits button{min-width:27px;padding:4px}
 #work.tasks .written span{width:31px;height:35px;font-size:22px}
 #work.tasks #sheet .written input{width:29px;height:32px}
 #work.tasks .response.wide label,#work.tasks #sheet textarea{font-size:18px}
 #work.tasks .illustration{width:100%;max-height:none}
 #work.tasks #controls button{padding:8px 12px}
 #work.tasks .statement span{flex-basis:100%}
 #work.tasks .statement .response{justify-content:center}
 #work.tasks .pairs{grid-template-columns:1fr}
 #work.tasks .pair button{margin:5px 0;font-size:22px}
 #work.tasks table{width:100%;font-size:16px}
 #work.tasks .shuttle,#work.tasks .twoTables{grid-template-columns:1fr}
 #work.tasks .stack .illustration{height:125px}
 #work.tasks .animalRow{width:100%;gap:3px}
 #work.tasks .animalRow label,#work.tasks .animalRow .stack>span{font-size:16px}
 #work.tasks #sheet .animalRow input{display:block;margin:3px auto}
 #work.tasks .digits .response span{font-size:19px}
 #work.tasks .pair{grid-template-rows:200px}
 #work.tasks .mental .stack input{width:2.7em}
 #work.tasks .firstSet>:nth-child(3),#work.tasks .firstSet>:nth-child(4){order:2}
 #work.tasks .firstSet>:nth-child(n+7){order:3}
 #work.tasks .mental .stack label{white-space:normal}
 #work.tasks .mental .stack input{margin:0 1px}
 #work.tasks #sheet td input{font-size:17px}
 #work.tasks .inlineText textarea{width:100%}
 #work.tasks .columns .response label{font-size:17px}
 #work.tasks td input{width:95%;font-size:18px;margin:0}
 #work.tasks td .solution{font-size:13px}
 #work.tasks .facts{font-size:17px}
 #work.tasks .stack .response label{white-space:normal}
}
@media(min-width:1051px) and (max-height:820px){
 #work.tasks.dense{padding-block:8px;margin-bottom:0}
 #work.tasks.dense .tabs{margin:5px auto}
 #work.tasks.dense #question{margin:5px auto}
 #work.tasks.dense #sheet{margin:6px auto 8px}
 #work.tasks.dense footer{margin-top:8px;padding-top:7px}
 #work.tasks.dense footer button{padding-block:8px}
 #work.tasks.dense .answers{gap:7px}
 #work.tasks.dense #sheet textarea{line-height:1.26;padding:5px 10px}
 #work.tasks.dense .response{padding-block:5px}
 #work.tasks.dense .illustration{margin-bottom:5px}
 #work.tasks.dense #sheet:has(.shuttle) .illustration{max-height:189px}
 #work.tasks.dense #sheet .shuttle textarea{height:60px}
 #work.tasks.dense #sheet:has(.apple) textarea{height:60px}
 #work.tasks.dense #sheet:has(.apple) .illustration{max-height:201px}
 #work.tasks.dense .inlineText table{margin:0}
 #work.tasks.dense .inlineText td,#work.tasks.dense .inlineText th{padding:3px}
}
@media(min-width:810px) and (max-height:500px) and (orientation:landscape){
 #work.tasks .tabs button{min-width:36px;min-height:38px;font-size:17px}
 #work.tasks .correctGrid{grid-template-columns:repeat(3,minmax(0,1fr))}
 #work.tasks .correctGrid .correction{grid-template-columns:1fr}
 #work.tasks .wideMath{grid-template-columns:repeat(2,minmax(0,1fr))}
 #work.tasks .stack .illustration{height:140px}
 #work.tasks .columns:not(.correctGrid){grid-template-columns:repeat(var(--cols),minmax(0,1fr))}
 #work.tasks .written span{width:31px;height:34px;font-size:22px}
 #work.tasks #sheet .written input{width:29px;height:31px}
 #work.tasks .columns .response label{font-size:16px}
 #work.tasks .columns .response{padding:5px 2px}
 #work.tasks .firstSet>*{order:initial}
 #work.tasks #question{font-size:20px;margin:5px auto}
 #work.tasks .illustration{max-height:230px}
}
"""

# 复用原题的输入框、选择按钮和判题闭包。每种题只排一次，不再叠一张整页预览。
LAYOUT = r"""
 const id=lesson.key.slice(-1)+'-'+(practice+1),items=[...list.children];
 const label=(i,s)=>items[i].querySelector('label').firstChild.textContent=s;
 const grid=(cols,cls='')=>{
  list.className='answers grid '+cls;list.style.setProperty('--cols',cols)
 };
 const tip=s=>{const el=make(area,'div','tip',s);list.before(el);return el};
 const stack=(...nodes)=>{const box=make(list,'div','stack');box.append(...nodes);return box};
 const picture=(compact=false)=>{
  // 只取图形本体。去掉视频信息条和已显示在题干中的整行文字。
  const holder=document.createElement('div');
  holder.innerHTML=frame(n,0,'preview');
  const svg=holder.firstElementChild;
  for(const node of [...svg.children]){
   if(node.getAttribute('transform')?.includes(' -31)'))node.remove();
   if(node.tagName!=='text')continue;
   const s=node.textContent;
   if(s.includes('____')||(/^[67]-/.test(id)&&(/[，。？]$/.test(s)&&s!=='？'||s.includes('不能重合'))))node.remove()
  }
  // 拉开各组之间的距离，让图中物体保持原比例，留出写答案的空间。
  const shift=(node,x,y)=>node.setAttribute('transform','translate('+x+' '+y+') '+(node.getAttribute('transform')||''));
  const nodes=[...svg.children];
  if(id==='2-3'){
   svg.querySelectorAll('circle').forEach((dot,i)=>{
    dot.setAttribute('cx',34+i%18*49);dot.setAttribute('cy',48+Math.floor(i/18)*27)
   });
   svg.querySelectorAll('ellipse').forEach((ring,i)=>{
    ring.setAttribute('cx',136+i*314);ring.setAttribute('cy',250);ring.setAttribute('rx',67);ring.setAttribute('ry',67)
   })
  }
  if(id==='2-4'){
   for(const e of svg.querySelectorAll(':scope>rect'))if(Number(e.getAttribute('width'))>380){
    e.setAttribute('height',118);e.setAttribute('y',225)
   }
  }
  if(id==='3-8')svg.innerHTML=Array.from({length:5},(_,i)=>put(116+i*167,213,crate,1.36)).join('')+under(53,285,794)+line(353,'1个班',38,blue);
  if(id==='3-9'){
   nodes.slice(0,4).forEach((e,i)=>shift(e,(i-1.5)*82,0));
   svg.replaceChildren(...nodes.slice(0,4));
   svg.insertAdjacentHTML('beforeend',under(-24,230,950)+line(292,'272元',40,blue))
  }
  if(id==='3-15'||id==='6-3'){
   // 把两页摊开，页码位置和书页一起移动。
   const scale=id==='6-3'?1.77:1.46;
   svg.innerHTML=put(450,0,'<g transform="scale('+scale+' 1) translate(-450 0)">'+svg.innerHTML+'</g>')
  }
  if(id==='3-10')nodes.forEach((e,i)=>{
   shift(e,(i-1)*143,0);
   for(const child of [...e.children])if(child.textContent||child.tagName==='rect'&&+child.getAttribute('y')>95)shift(child,0,-14)
  });
  if(id==='3-13'){
   svg.innerHTML=seg(0,145,990,145)+Array.from({length:7},(_,j)=>seg(j*165,122,j*165,145)).join('')+
    under(0,157,990)+line(219,'72',42,blue,495)+put(0,112,scale(under(0,0,165),1,-1))+text(82,50,'？',43,blue)
  }
  if(id==='5-2')nodes.slice(4).forEach((e,j)=>shift(e,0,j?-48:-22));
  if(id==='5-4'||id==='5-8')nodes.forEach((e,j)=>shift(e,(j%4-1.5)*49,0));
  if(id==='6-7'){
   svg.innerHTML=brace(-150,130,800,'？元',true)+rowArt(4,221,400,()=>put(0,0,shuttle,1.1))+brace(-150,240,1200,'24 元')
  }
  if(id==='7-8')nodes.forEach((e,j)=>shift(e,(j-1.5)*62,0));
  if(id==='5-3'){nodes.slice(8).forEach(e=>shift(e,0,-47));shift(nodes.at(-1),0,-35)}
  if(id==='6-2')svg.innerHTML=put(795,207,snail,.94)+strips(56,302,740,2,'','8米',2,2);
  if(id==='7-7'){
   svg.innerHTML=put(135,210,bird,1.16)+put(620,210,frog,1.25)+
    tag(343,170,'每天',158)+tag(820,170,'8 天',158)+text(343,249,'645 只',40,blue)+text(820,249,'608 只',40,blue)
  }
  if(id==='3-14'){
   svg.innerHTML=storeItems();
   [...svg.children].forEach((e,i)=>shift(e,(i-1.5)*72,0));
  }
  svg.classList.add('illustration');svg.removeAttribute('width');svg.removeAttribute('height');
  list.before(svg);if(compact)area.classList.add('compact');
  const b=svg.getBBox(),pad=10;
  svg.setAttribute('viewBox',[b.x-pad,b.y-pad,b.width+pad*2,b.height+pad*2].join(' '))
 };
 function table(rows,firstWidth=''){
  const t=make(list,'table');
  for(const row of rows){
   const tr=make(t,'tr');
   row.forEach((v,k)=>{
    const td=make(tr,k?'td':'th');
    if(!k&&firstWidth)td.style.width=firstWidth;
    if(v instanceof Element){v.querySelector('label').replaceChildren(v.querySelector('input'));td.append(v)}
    else td.textContent=v
   })
  }
 }
 // 有余数的商和余数放在同一列。判断商的位数时也只出现一次算式。
 function arithmetic(places){
  grid(4);list.replaceChildren();
  for(let j=0;j<data.length;){
   const box=stack();
   if(places){
    const choice=items[j++];
    const [num,div]=data[j-1][0].split(' ')[0].split('÷');
    choice.querySelector('span').remove();
    const placesBox=make(choice,'div','places'),opts=choice.querySelector('.choices');
    placesBox.append(opts);
    const row=make(placesBox,'div','digitsRow',div),digits=make(row,'strong');
    [...num].forEach(d=>make(digits,'span','',d));
    function point(){
     [...digits.children].forEach((el,k)=>el.classList.toggle('pointed',k<2&&opts.children[1-k].getAttribute('aria-pressed')==='true'))
    }
    opts.addEventListener('click',point);point();
    box.append(choice);label(j,'商')
   }
   box.append(items[j++]);
   if(data[j]?.[0]?.endsWith(' 的余数')){label(j,'余数');box.append(items[j++])}
  }
 }
 // 示范线只读。用原选项的点击事件保存每条线，仍由原检查函数核对。
 function join(){
  tip('先点算式，再点得数。改线时重新点选。');
  list.className='answers pairs';
  const redraw=[];
  for(const [start,values] of [[-1,['62','132','181']],[2,['149','37','89']]]){
   const pair=make(list,'div','pair'),left=make(pair,'div');
   pair.insertAdjacentHTML('beforeend','<svg viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true"></svg>');
   const lines=pair.lastChild,right=make(pair,'div');
   let selected=null;
   const from=values.map((v,j)=>{
    const k=start+j,b=btn(k<0?'543÷3':data[k][0],()=>{
     selected=selected===k?null:k;clear();
     if(selected!==null)status.textContent='给 '+data[k][0]+' 选一个得数。'
    });
    b.disabled=k<0;left.append(b);return b
   });
   values.forEach(v=>{
    const b=btn(v,()=>{
     if(selected===null){status.textContent='先点同一组的算式。';return}
     const k=selected;selected=null;
     items[k].querySelectorAll('button')[data[k][2].indexOf(v)].click();
    });
    b.disabled=start<0&&v==='181';right.append(b)
   });
   redraw.push(()=>{
    lines.innerHTML=from.map((button,j)=>{
     const k=start+j,val=k<0?'181':saved[k],good=items[k]?.querySelector('.correct'),bad=items[k]?.querySelector('.incorrect');
     button.setAttribute('aria-pressed',String(k===selected));
     button.setAttribute('aria-label',button.textContent+(val?' 连到 '+val:''));
     button.classList.toggle('correct',!!good);button.classList.toggle('incorrect',!!bad);
     if(!val)return '';
     return seg(0,50+j*100,100,50+100*values.indexOf(val),k<0?'#46627d':bad?'#c84e24':good?'#087d59':'#1766d6',3)
    }).join('')
   })
  }
  const refs=make(area,'div','tip');
  refs.hidden=true;
  // 判题仍取原按钮组的状态，参考答案跟随原题顺序。
  items.forEach(e=>e.hidden=true);
  function refresh(){
   redraw.forEach(f=>f());
   refs.hidden=!items.some(e=>e.querySelector('.incorrect'));
   refs.textContent=refs.hidden?'':items.map((e,j)=>data[j][0]+' → '+data[j][1]).join('　')
  }
  refresh();list.addEventListener('click',refresh);
  return refresh
 }
 area.classList.remove('compact');
 if(id==='7-8')list.classList.add('apple');
 let afterCheck;
 switch(id){
 case '2-1':grid(4,'mental');break;
 case '2-2':grid(2,'mental');list.replaceChildren(...[0,4,1,5,2,6,3,7].map(j=>items[j]));break;
 case '2-6':{
  list.classList.add('twoTables');
  const pairs=data.map(d=>d[0].replace('＝','').split('÷'));
  list.replaceChildren();
  for(let j=0;j<6;j+=3){
   const group=pairs.slice(j,j+3);
   table([['被除数',...group.map(p=>p[0])],['除数',...group.map(p=>p[1])],['商',...items.slice(j,j+3)]],'22%')
  }
  break
 }
 case '2-5':{
  list.classList.add('animalRow');list.replaceChildren();
  for(let j=0;j<3;j++){
   const box=stack();
   box.innerHTML='<svg class="illustration" viewBox="-145 -155 290 256">'+animal(j)+'</svg>';
   if(j)box.append(items[j-1]);else make(box,'span','','老虎 240千克')
  }
  break
 }
 case '2-7':tip('价牌　3件共148元');picture();break;
 case '2-9':grid(3,'mental estimate');break;
 case '2-10':table(D[n].board.split('<br>').map(s=>s.split('　')));list.prepend(list.lastChild);break;
 case '2-11':case '7-2':grid(2,'mental wideMath');break;
 case '3-1':
  grid(4,'columns firstSet');
  items.forEach((el,j)=>{
   const [v,d]=firstSet[j],line=el.querySelector('label');
   line.replaceChildren(line.querySelector('input'));
   const div=make(el,'div','division');div.append(line);
   make(div,'span','',d);make(div,'strong','',v)
  });break;
 case '3-2':case '4-8':{
  const correcting=id==='4-8';
  grid(3,'columns '+(correcting?'correctGrid':''));
  list.replaceChildren();
  items.slice(0,3).forEach((choice,j)=>{
   const box=make(list,'div',correcting?'correction':'stack');
   const original=correcting?bad(j):oldProblem(j);
   box.innerHTML='<svg class="original" viewBox="'+(correcting?'-110 -39 220 336':'-86 -30 172 312')+'" aria-label="原式">'+original+'</svg>';
   choice.querySelector('span').remove();
   if(correcting)box.append(items[j+3],choice);
   else{label(j+3,'商');box.append(choice,items[j+3])}
  });break
 }
 case '3-4':case '7-1':
  tip(id==='3-4'?'在课本上列竖式并验算，再填得数。':'在课本上列竖式，再填得数。');
  arithmetic(false);list.classList.add('mental');break;
 case '3-6':arithmetic(true);list.classList.add('columns');break;
 case '3-7':afterCheck=join();break;
 case '3-12':
  grid(2,'digits');
  items.forEach((el,j)=>el.querySelector('span').textContent=data[j][0]+'　商是'+(j%2?'三':'两')+'位数（可多选）');break;
 case '3-16':grid(2,'columns');break;
 case '4-1':case '4-12':
  grid(4,'columns');
  if(id==='4-1')items[4].style.gridColumn='1/-1';break;
 case '4-4':
  grid(4,'columns');list.replaceChildren();
  items.slice(0,4).forEach((el,j)=>{
   const k=4+2*j;label(k,'商×除数＝');label(k+1,'再加余数');
   stack(el,items[k],items[k+1])
  });
  tip('验算时，整除的余数填0。');break;
 case '4-7':grid(3,'comparison');break;
 case '4-9':
  list.className='answers statement';
  D[n].board.split('<br>').forEach((s,j)=>items[j].querySelector('span').textContent=s.replace('（　）',''));break;
 case '4-10':{
  for(const el of items)el.querySelector('label').replaceChildren(el.querySelector('input'));
  list.replaceChildren(items[1],'÷',items[0],'＝3……3');break
 }
 case '4-11':
  list.classList.add('inlineText');table(D[n].board.split('<br>').map(s=>s.split('　')));list.prepend(list.lastChild);break;
 case '5-9':case '6-8':{
  const src=document.createElement('div');src.innerHTML=frame(n,0,'preview');
  grid(2,'wideMath');list.replaceChildren();
  for(let j=0;j<2;j++){
   const box=stack(items[j*2],items[j*2+1]),svg=src.firstChild.cloneNode(true);
   const top=id==='5-9'?j*222:j*208;
   svg.removeAttribute('width');svg.removeAttribute('height');
   svg.setAttribute('viewBox','65 '+(top-4)+' 770 '+(id==='5-9'?235:j?308:226));
   box.prepend(svg);
   for(const e of [...svg.children]){
    if(e.getAttribute('transform')?.includes(' -31)')||Number(e.getBBox().y>215)!==j)e.remove();
    else if(e.tagName==='text')e.setAttribute('dy',e.getBBox().y-top<110?'-6':'7')
   }
   svg.classList.add('illustration')
  }
  break
 }
 case '6-7':
  list.classList.add('shuttle');label(1,'（2）算式能解决的问题');label(2,'（3）提问并解答');picture(true);break;
 case '6-6':
  list.replaceChildren();
  table([['数量/个',5,items[0],items[1],11,12],['总价/元',45,54,72,items[2],items[3]]],'22%');
  table([['每小时行驶的路程/千米',items[4],84,items[5],items[6]],['时间/时',4,5,6,7]],'34%');break;
 case '7-5':{
  const h=document.createElement('div');h.innerHTML=frame(n,0,'preview');
  const rows=[...h.querySelectorAll('svg>text')].slice(1).map(e=>e.textContent);
  table([0,3,6,9].map(k=>rows.slice(k,k+3)));list.prepend(list.lastChild);
  const icons=h.querySelectorAll('svg>g[transform^="translate(597 "]');
  icons.forEach((icon,j)=>{
   const cell=list.querySelectorAll('th')[j+1];
   cell.insertAdjacentHTML('afterbegin','<svg class="bag" viewBox="-32 -35 64 68" aria-hidden="true">'+icon.innerHTML+'</svg>')
  });
  break
 }
 case '7-9':{
  const h=document.createElement('div');h.innerHTML=frame(n,0,'preview');
  const facts=make(area,'div','facts');list.before(facts);
  const info=[...h.querySelectorAll('text')].filter(e=>/^[①-⑥]/.test(e.textContent));
  for(const k of [0,3,1,4,2,5])make(facts,'div','',info[k].textContent);
  break
 }
 case '7-10':{
  tip('商是几位数？');
  const examples=tip('');examples.classList.add('sums');
  examples.innerHTML=[[906,3],[576,6]].map(([v,d])=>'<svg viewBox="-125 -35 255 135" aria-label="'+v+'÷'+d+'">'+vertical(v,d,-1)+'</svg>').join('');
  break
 }
 default:
  if(data.some(x=>x[1]===null))list.classList.add('inlineText');
  picture(data.some(x=>x[1]===null)||id==='3-14')
 }
"""

CARD = r"""
 const card=$('#work'),expr=$('#expr'),act=$('#act'),explain=$('#explain');
 card.classList.toggle('tasks',!done);
 card.querySelector('.series')?.remove();
 let question=$('#question'),controls=$('#controls');
 if(!question){
  question=document.createElement('div');question.id='question';expr.after(question);
  controls=document.createElement('div');controls.id='controls';controls.className='row';$('#sheet').after(controls)
 }
 question.replaceChildren(explain,act);
 expr.hidden=!done;
 expr.innerHTML=done?frame(b,D[b].d,'last'):'';
 if(done)controls.before(act);
"""

ACTIONS = r"""
 controls.replaceChildren();
 card.classList.remove('dense');
 if(done){
  act.replaceChildren(btn('再听一遍',()=>launch(),'pri'),btn('再做一次',()=>{drafts.delete(a);work(i)}))
 }else{
  // 听题播放器仍以 #act 的第一个按钮为控制键，字幕和答题节点相互独立。
  act.replaceChildren(btn('听题',()=>{
   if(phase==='voice'||phase==='gap'){
    toggle();act.firstChild.textContent=run?'暂停听题':'继续听';return
   }
   stop();listen(a)
  }));
  controls.append(btn('对答案',check,'check'),btn('重做',()=>{drafts.delete(a);work(i)}),btn('看讲解',()=>launch(),'pri'));
  $('#page').after(btn(series?'结束连看':'从本题连看',()=>{series=!series;if(series)launch();else work(i)},'series'))
  card.classList.toggle('dense',card.getBoundingClientRect().bottom+scrollY>750)
 }
"""

def replace_once(source, before, after):
    if source.count(before) != 1:
        raise ValueError('无法唯一定位 '+before[:50])
    return source.replace(before, after)


def build(original):
    page = replace_once(original, '</style></head>', '/* 练习排版 */\n'+CSS+'/* 排版结束 */\n</style></head>')
    start, end = page.index('function worksheet('), page.index('let series=')
    sheet = page[start:end]
    sheet = replace_once(sheet, ' return ()=>{\n  clear();', LAYOUT+'\n return ()=>{\n  clear();')
    sheet = replace_once(sheet, '  status.textContent=right?', '  afterCheck?.();\n  status.textContent=right?')
    page = page[:start]+sheet+page[end:]
    start, end = page.index('function work('), page.index('function init()')
    work = page[start:end]
    work = replace_once(work, "h2').textContent=lesson.topic", "h2').textContent='课本上的题'")
    work = work[:work.index(" $('#expr').innerHTML=")]+CARD+work[work.index(" let words="):]
    work = work[:work.index(' const buttons=done?')]+ACTIONS+work[work.index(" $('#count').textContent="):]
    return page[:start]+work+page[end:]


def outside_cards(page):
    if '/* 练习排版 */' in page:
        page = page[:page.index('/* 练习排版 */')]+page[page.index('/* 排版结束 */\n')+len('/* 排版结束 */\n'):]
    return (page[:page.index('function worksheet(')],
            page[page.index('let series='):page.index('function work(')],
            page[page.index('function init()'):])


def main():
    changes = {}
    for n in '二三四五六七':
        path = ROOT / ('数学_练习'+n+'.html')
        original = (BACKUP / path.name).read_bytes().decode()
        current = path.read_bytes().decode()
        updated = build(original)
        if outside_cards(updated) != outside_cards(original):
            raise ValueError('越过做题卡范围 '+path.name)
        if current == updated:
            continue
        if current != original and ('/* 练习排版 */' not in current or
                                    outside_cards(current) != outside_cards(original)):
            raise ValueError('页面与备份不一致，请先核对 '+path.name)
        changes[path] = updated
    for path, updated in changes.items():
        path.write_bytes(updated.encode())
    print('更新', len(changes), '页')


if __name__ == '__main__':
    main()

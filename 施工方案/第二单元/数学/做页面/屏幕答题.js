// 每道题在切换题卡、看讲解时保留本次填写的内容。
const drafts=new Map();
function quotients(pairs,places=false){
 return pairs.flatMap(([v,d])=>{
  const s=v+'÷'+d,q=Math.floor(v/d),r=v%d;
  return [...(places?[[s+' 的商',String(q).length+'位数',['2位数','3位数']]]:[]),
   [s+'＝',q],...(r?[[s+' 的余数',r]]:[])]
 })
}
function written(num,div){
 const width=String(num).length,align=(v,pos)=>String(v).padStart(pos+1).padEnd(width);
 const rows=[String(Math.floor(num/div)).padStart(width),String(num)];
 const parts=steps(num,div);
 parts.forEach(({i,prod,r},j)=>{
  rows.push(align(prod,i),parts[j+1]?align(parts[j+1].part,i+1):align(r,i))
 });
 return {div,rows,given:rows.map((s,i)=>i===1?s:s.replace(/\d/g,'□'))}
}
function worksheet(n){
 const area=$('#sheet'),data=tasks(n),checks=[],saved=drafts.get(n)||{};
 drafts.set(n,saved);area.replaceChildren();
 const make=(parent,tag,cls='',title='')=>{
  const el=document.createElement(tag);el.className=cls;el.textContent=title;parent.append(el);return el
 };
 const list=make(area,'div','answers'),status=make(area,'div','result');
 status.setAttribute('role','status');
 function clear(){
  status.replaceChildren();area.querySelectorAll('.correct,.incorrect').forEach(e=>e.classList.remove('correct','incorrect'));
  area.querySelectorAll('.solution').forEach(e=>e.textContent='')
 }
 function mark(el,ok){
  el.classList.toggle('correct',ok);el.classList.toggle('incorrect',!ok)
 }
 function field(parent,id,name,key,single=false){
  const el=make(parent,'input');el.inputMode='numeric';el.autocomplete='off';
  el.maxLength=single?1:5;el.setAttribute('aria-label',name);el.value=saved[id]||'';
  el.oninput=()=>{
   clear();saved[id]=el.value=el.value.normalize('NFKC').replace(/\D/g,'');
   if(single&&el.value){
    const boxes=[...parent.closest('.written').querySelectorAll('input')];
    boxes[boxes.indexOf(el)+1]?.focus()
   }
  };
  checks.push(()=>{const ok=el.value===String(key);mark(el,ok);return ok});
  return el
 }
 function column({rows,div,given},i){
  const wrap=make(list,'div','written'),name=(i?'右':'左')+'式';
  rows.forEach((s,j)=>{
   const row=make(wrap,'div',j===1?'dividend':j>1&&j%2===0?'product':'');
   make(row,'span','',j===1?div:'');
   [...s].forEach((v,k)=>{
    const cell=make(row,'span');
    if(given[j][k]==='□')field(cell,[i,j,k],name+'第'+(j+1)+'行第'+(k+1)+'格',v,true);
    else cell.textContent=v
   })
  });
  const ref=make(wrap,'small','solution');
  checks.push(()=>{ref.textContent='从上到下填 '+rows.map((s,j)=>[...s].filter((v,k)=>given[j][k]==='□').join('')).filter(Boolean).join('、');return true})
 }
 data.forEach((item,i)=>{
  if(item.rows)return column(item,i);
  const [name,key,kind='',multi=false]=item,options=Array.isArray(kind);
  const wrap=make(list,'div','response'+(multi||key===null?' wide':''));
  if(key===null){
   const label=make(wrap,'label','',name),el=make(label,'textarea');
   el.rows=2;el.placeholder='写出你的想法，也可以说一说';el.value=saved[i]||'';
   el.oninput=()=>{clear();saved[i]=el.value};
   const ref=make(wrap,'small','solution');
   checks.push(()=>{ref.textContent='示例　'+kind;return true});return
  }
  if(options){
   make(wrap,'span','',name+(multi?'（可多选）':''));
   const group=make(wrap,'div','choices');
   function paintChoices(){
    [...group.children].forEach((b,j)=>{
     const picked=multi?(saved[i]||'').includes(kind[j]):saved[i]===kind[j];
     b.setAttribute('aria-pressed',String(picked));
     b.textContent=(multi&&picked?(key.includes(kind[j])?'✓':'×'):'')+kind[j]
    })
   }
   for(const v of kind)group.append(btn(v,()=>{
    clear();
    if(multi){
     const set=new Set(saved[i]);if(set.has(v))set.delete(v);else set.add(v);
     saved[i]=[...set].sort().join('');
     if(set.has(v))status.textContent=key.includes(v)?'✓ 这个数可以填。':'这个数不合适，再点一下取消。'
    }else{
     saved[i]=v;const ok=v===key;
     mark(group,ok);status.textContent=ok?'✓ 答对了！':'再想一想，换一个试试。'
    }
    paintChoices()
   }));
   paintChoices();
   checks.push(()=>{const ok=saved[i]===key;mark(group,ok);return ok})
  }else{
   const [before,after='']=name.split('□'),label=make(wrap,'label','',before);
   field(label,i,name,key);label.append(after+kind)
  }
  const ref=make(wrap,'small','solution');
  checks.push(()=>{ref.textContent=(wrap.querySelector('.correct')?'✓ ':'参考答案 ')+(multi?[...key].join('、'):key)+(options?'':kind);return true})
 });
 return ()=>{
  clear();
  const right=checks.map(check=>check()).every(Boolean);
  status.textContent=right?(data.some(x=>x[1]===null)?'编题可以有不同的答案，和示例比一比。':'✓ 都答对了！'):'对照参考答案，看看哪些地方还能改。'
 }
}

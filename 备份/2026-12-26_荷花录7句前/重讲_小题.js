function ask(n){
 const pic=n===83,A=pic?1:1,hint=pic?30:89,T=['看见的','想象的'];
 const q=quiz={done:false,tries:[],ready:true};
 board.innerHTML=`<div class="v-q q2"><span class="t">课中小题 ${pic?1:2}</span><p><span>${pic?'课文里说，有一种荷花露出了嫩黄色的小莲蓬。<br>是下面哪一朵？点一点。':'小鱼讲梦，是看见的，还是想象的？点一点。'}</span></p><div class="o"></div><div class="fb" aria-live="polite"></div></div>`;
 const o=$('.v-q .o'),fb=$('.v-q .fb'),mark=(b,yes)=>{b.classList.add(yes?'right':'wrong');b.insertAdjacentHTML('beforeend','<strong>'+(yes?'✓':'×')+'</strong>')};
 (pic?[0,1,2]:[0,1]).forEach(j=>{const b=btn('',()=>{
   if(q.done||q.tries.includes(j))return;const ok=j===A;q.tries.push(j);
   if(q.tries.length===1){if(!(n in memo.marks)||retry)memo.marks[n]=ok;save()}
   mark(b,ok);b.disabled=true;
   if(!ok&&q.tries.length===1){fb.textContent='再想一想';speak(hint,()=>{ui();controls(false)},.1);return}
   q.done=true;[...o.children].forEach((x,i)=>{x.disabled=true;if(!ok&&i===A)mark(x,true)});fb.textContent=ok?'答对啦！':'看打勾的这个';stop();ui();
   setTimeout(()=>{if(quiz===q&&mode==='video')play(seq[seq.indexOf(n)+1])},1500);
 });
 b.innerHTML=pic?`<em>${'ABC'[j]}</em><svg viewBox="-138 -132 276 202" aria-label="第 ${j+1} 朵">${u(['half','empty','bud'][j],0,11,1.02)}</svg>`:`<span>${T[j]}</span>`;o.append(b)});
 speak(n,()=>{ui();controls(false)},.1);
}
function quizPaint(){}

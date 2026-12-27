function ask(n){
 const isPic=n===29;
 let q=quiz={done:false,tries:[],choice:null,ready:false,slots:[null,null],selected:null,order:shuffled(isPic?[0,1,2]:[0,1])};
 const texts=['小鱼游过','小鱼讲梦'],heads=['能看见的','想象的'];
 board.innerHTML=`<div class="v-q"><span class="t">课中小题 ${isPic?1:2}</span>${isPic?'<p><svg viewBox="-26 -35 52 40"><use href="#heart"/></svg><span>选图补全白荷花</span></p><div class="o"></div>':'<div class="pair"></div><div class="cards"></div>'}<button class="submit" disabled>确认</button></div>`;
 const submit=$('.submit'),cards=$(isPic?'.o':'.cards');
 const correct=x=>isPic?x===1:x.every((k,i)=>k===i);
 const mark=(b,yes)=>{b.classList.add(yes?'right':'wrong');b.insertAdjacentHTML('beforeend','<strong>'+(yes?'✓':'×')+'</strong>')};
 function render(){
   for(let b of cards.children){
     let j=+b.value;
     b.disabled=!q.ready||q.done||(!isPic&&q.slots.includes(j));b.classList.toggle('used',!isPic&&q.slots.includes(j));
     b.classList.toggle('sel',j===(isPic?q.choice:q.selected));
     b.setAttribute('aria-pressed',String(b.classList.contains('sel')));
     if(q.done&&isPic){if(j===1)mark(b,true);else if(q.tries.includes(j))mark(b,false)}
   }
   if(!isPic)for(let [i,b] of [...$('.pair').children].entries()){
     let j=q.slots[i];
     b.querySelector('i').textContent=texts[j]||'';
     b.disabled=!q.ready||q.done;
     b.classList.toggle('sel',q.selected!==null&&j===null);
     if(q.done)mark(b,i===j);
   }
   submit.disabled=!q.ready||q.done||(isPic?q.choice===null:q.slots.includes(null));
 }
 if(!isPic)heads.forEach((h,i)=>{
   let b=btn('',()=>{
    let old=q.slots[i];q.slots[i]=q.selected;q.selected=old;
    render();
   });
   b.innerHTML='<b>'+h+'</b><i></i>';$('.pair').append(b);
 });
 q.order.forEach(j=>{
   let b=btn(isPic?'':texts[j],()=>{
     if(isPic)q.choice=j;
     else q.selected=q.selected===j?null:j;
     render();
   });
   b.value=j;
   if(isPic){
    b.innerHTML=`<svg viewBox="-138 -132 276 202" aria-label="候选图 ${cards.children.length+1}">${u(['half','empty','bud'][j],0,11,1.02)}</svg>`;
   }
   cards.append(b);
 });
 const wait=()=>{q.ready=true;render();ui();controls(false)};
 submit.onclick=()=>{
   if(submit.disabled)return;
   q.ready=false;
   let choice=isPic?q.choice:[...q.slots],ok=correct(choice);
   q.tries.push(choice);controls(false);
   if(q.tries.length===1){if(!(n in memo.marks)||retry)memo.marks[n]=ok;save()}
   if(!ok&&q.tries.length===1){
     q.choice=q.selected=null;q.slots=[null,null];
     render();
     speak(n+1,wait,.25);
     return;
   }
   q.done=true;render();
   if(!isPic&&!ok){
    // 两次都错，先标出错误归类，再把卡片移回正确的框。
    setTimeout(()=>{if(quiz!==q)return;
     [...$('.pair').children].forEach((b,i)=>{b.classList.remove('wrong');b.innerHTML='<b>'+heads[i]+'</b><i>'+texts[i]+'</i>';mark(b,true)});
    },1350);
   }
   setTimeout(()=>{if(quiz===q)play(n+2)},!isPic&&!ok?2850:1650);
 };
 render();speak(n,wait,.2);
}
function quizPaint(n,t){
 if(!quiz)return;
 if(n===30){
   $('.v-q p span').innerHTML=t<3.4?'<span class="hint">小莲蓬</span>':'小莲蓬　<span class="hint">往前读</span>';
 }
 if(n===49){
   [...$('.pair').children].forEach((b,i)=>{
    if(t>=[1.3,4.81][i])b.querySelector('b').textContent=i?'想出来的？':'看得见？';
    b.classList.toggle('hint',i===(t>=4.81?1:0));
   });
 }
}
function paint(n,t,live=false){
 if(mode!=='video')return;
 if(!quiz){
   let svg=board.firstElementChild;
   let a=frame(n,t);
   if(a!==board._frame){svg.innerHTML=a;board._frame=a}
 }else quizPaint(n,t);
 let a=D[n],i=a.c.findLastIndex(x=>x<=t);
 let b=0;
 while(b+22<=i){
   let k=b+22;
   while(k>b+8&&!/[，。！？、]/.test(a.s[k-1]))k--;
   b=k<=b+8?b+22:k;
 }
 let html=i<0?'':'<span>'+a.s.slice(b,i)+'<mark>'+a.s[i]+'</mark></span>';
 if(sub.innerHTML!==html)sub.innerHTML=html;
 animate(n,t,live);progress();
}
function animate(n,t,live){
 const amp=live?+D[n].lip[Math.floor(t/.08)]||0:0;
 teacher.setAttribute('data-m',!amp?'rest':amp<3?'M':['E','A','H','O','I'][Math.floor(t*7)%5]);
 let greet=n===1||n===57;
 teacher.setAttribute('class','ty f-'+(greet?'happy':D[n].s.includes('？')?'think':'smile'));
 teacher.querySelector('.wave').style.transform='rotate('+(greet?12*Math.sin(7*t):0)+'deg)';
}

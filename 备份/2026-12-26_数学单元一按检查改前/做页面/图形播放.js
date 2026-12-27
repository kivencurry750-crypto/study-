let exercise=false,seq=[],at={},chapters=[],total=0,lastPaint=-1,waiting=null,queue=[],hold=$('#hold'),feedback=null;
const gap=n=>lesson.gaps?.[n]??.38,chapter=i=>chapters.filter(([k])=>at[k]<=at[i]).pop()||chapters[0];
function range(i=-1){
 exercise=i>=0;
 const [first,end,title]=exercise?lesson.ex[i]:[1,lesson.end,''];
 seq=Array.from({length:end-first+1},(_,j)=>first+j);
 chapters=exercise?[[first,title]]:lesson.ch;
 total=0;at={};
 for(let k of seq){at[k]=total;total+=D[k].d+gap(k)}
 bar.querySelectorAll('s').forEach(e=>e.remove());
 for(let [n] of chapters.slice(1))bar.insertAdjacentHTML('afterbegin','<s style="left:'+100*at[n]/total+'%"></s>');
 shot=first;
}
function resetHold(){
 queue=[];waiting=null;feedback=null;hold.hidden=true;board.classList.remove('compact','ask');vp.classList.remove('quiz','feedback');
}
function prepare(n,off){
 if(mode!=='video')return;
 queue=(lesson.mid?.[n]||[]).filter(([s])=>s>off);
}
function checkHold(){
 if(!queue.length||elapsed<queue[0][0])return;
 const [when,title]=queue.shift();
 if(phase==='voice'){aud.pause();aud.currentTime=when;elapsed=when}
 else{rest+=elapsed-when;elapsed=when}
 run=false;pauseFor(title,()=>{run=true;tick=performance.now();if(phase==='voice')aud.play().catch(()=>{run=false;controls(true);ui()});ui()});
}
function pauseFor(label,next){
 waiting=next;board.classList.add('compact');vp.classList.add('quiz');
 hold.hidden=false;hold.replaceChildren(btn(label,resumeHold,'pri'));
 animate(shot,elapsed,false);controls(false);ui();
}
function resumeHold(){
 if(!waiting)return;
 const go=waiting;waiting=null;hold.hidden=true;board.classList.remove('compact');vp.classList.remove('quiz');controls(false);go()
}
function caption(n,t){
 let {s,times}=D[n],j=0;
 while(j<s.length&&times[j]<=t+.015)j++;
 let a=Math.max(0,j-1);if(/[，。！？、]/.test(s[a]))a--;
 while(a>0&&!/[，。！？、]/.test(s[a-1])&&j-a<13)a--;
 a=Math.max(0,a);
 const limit=matchMedia('(max-width:600px) and (orientation:portrait)').matches?35:32;
 let start=Math.max(0,j-limit);
 if(start>0){let k=s.slice(start,a).search(/[，。！？、]/);if(k>=0)start+=k+1}
 return s.slice(start,a)+'<mark>'+s.slice(a,j)+'</mark>'
}
function paint(n,t,live=false){
 if(mode==='work'){$('#explain').innerHTML=caption(n,t);return}
 if(mode!=='video')return;
 const drawing=frame(n,t,feedback);
 if(board._frame!==drawing||!board.firstChild){board.innerHTML=drawing;board._frame=drawing}
 const html='<span>'+caption(n,t)+'</span>';if(sub.innerHTML!==html)sub.innerHTML=html;
 animate(n,t,live);progress()
}
function play(n,offset=0){
 if(!seq.includes(n))return;
 enter('video');shot=n;if(!exercise)memo.last=n;save();tell('act');quiz=null;
 board.innerHTML='';sub.textContent='';
 speak(n,()=>{
   if(lesson.q[n])ask(n);
   else if(lesson.wait[n])pauseFor(lesson.wait[n],()=>{if(lesson.after?.[n])showAfter(n);else advance()});
   else advance()
 },gap(n),offset)
}
function showAfter(n){
 board.innerHTML=frame(n,elapsed,'after');let id=token;setTimeout(()=>{if(id===token)advance()},1600)
}
function advance(){
 if(retry){if(retry.length)play(retry.shift());else home(true);return}
 if(shot<seq.at(-1))return play(shot+1);
 if(exercise){
   if(!memo.seen.includes(practice))memo.seen.push(practice);
   if(!lesson.end&&memo.seen.length===lesson.ex.length){memo.done=true;tell('done')}
   save();work(practice,false,true)
 }else{memo.done=true;save();home(true);tell('done')}
}
function ask(n){
 const [opts,key,yes,hint,no]=lesson.q[n];let count=0,choice=null;
 quiz={done:false};vp.classList.add('feedback');vp.classList.add('quiz');board.classList.add('ask');controls(false);ui();
 const row=document.createElement('div');row.className='quizrow';
 const options=shuffled(opts).map(x=>btn(x,()=>{choice=x;options.forEach(b=>b.classList.toggle('sel',x===b.textContent));submit.disabled=false}));
 const submit=btn('确认',()=>{
   if(choice===null||quiz.done)return;
   let ok=choice===key;count++;
   if(count===1&&(!(n in memo.marks)||retry)){memo.marks[n]=ok;save()}
   quiz.done=ok||count===2;feedback=quiz.done?'answer':'hint';
   for(let b of options){
     b.disabled=true;b.classList.remove('sel');
     b.classList.toggle('right',quiz.done&&b.textContent===key);
     b.classList.toggle('wrong',b.textContent===choice&&!ok);
   }
   submit.disabled=true;let words=ok?yes:quiz.done?no:hint;
   sub.innerHTML='<span>'+words+'</span>';
   board.firstElementChild.outerHTML=frame(n,elapsed,feedback);controls(false);
   const id=token;
   setTimeout(()=>{
     if(id!==token)return;
     if(quiz.done)return advance();
     choice=null;options.forEach(b=>{b.disabled=false;b.classList.remove('wrong')});
     submit.textContent='确认';ui()
   },quiz.done?Math.max(3200,words.length*215):1800)
 },'pri');
 submit.disabled=true;row.append(...options,submit);board.append(row)
}
function start(n=1,reset=false){
 retry=null;range();
 if(reset){memo.marks={};memo.last=1;memo.done=false;save()}
 if(location.hash!=='#video')history.pushState(null,'','#video');
 play(seq.includes(n)?n:1)
}
function leave(){if(exercise)work(practice);else home()}
function home(finished=false,push=true){
 stop();quiz=null;retry=null;if(full())fs(true);
 enter('home');if(push&&location.hash!=='#lesson')history.pushState(null,'','#lesson');
 const area=$('#actions');area.replaceChildren();
 $('#headline').textContent=lesson.title;
 $('#score').innerHTML=finished?'<div class="grade">看完啦！</div>':'<small>'+lesson.pages+'</small>';
 if(lesson.end){
   range();
   if(!finished)area.append(btn('继续播放',()=>start(memo.last),'pri'));
   area.append(btn('重新播放',()=>start(1,true)));
   let pending=Object.keys(lesson.q).map(Number).filter(k=>!memo.marks[k]);
   if((finished||memo.done)&&pending.length)area.append(btn('再做小题',()=>{retry=pending;play(retry.shift())}))
 }
 if(host)area.append(btn(finished?goName:'返回目录',()=>tell('exit',{p:memo.done?0:lesson.end?Math.round(100*(at[memo.last]||0)/total):Math.round(memo.seen.length/lesson.ex.length*100),fin:finished}), 'goout'));
 area.append(btn(lesson.end?'课本上的题 · '+lesson.topic:'选题',()=>work(0,true),'pri'));
}
function work(i,push=false,done=false){
 stop();quiz=null;retry=null;if(full())fs(true);enter('work');practice=i;
 if(push&&location.hash!=='#work')history.pushState(null,'','#work');
 const tabs=$('#tabs');tabs.replaceChildren();
 lesson.ex.forEach(([a,b,s,t],j)=>{let v=btn(t||j+1,()=>work(j),(memo.seen.includes(j)?'seen ':'')+(j===i?'on':''));v.setAttribute('aria-label',s);tabs.append(v)});
 let [a,b,s]=lesson.ex[i];
 $('#work h2').textContent=lesson.topic;$('#page').textContent='第 '+D[a].page+' 页 · '+s;
 $('#expr').innerHTML=frame(done?b:a,D[done?b:a].d,done?'last':'preview');
 $('#explain').textContent=done?'看完啦！':D[a].s;
 const launch=n=>{stop();range(i);if(location.hash!=='#video')history.pushState(null,'','#video');play(n)};
 const buttons=done?[btn('再听一遍',()=>launch(lesson.end?a:a+1),'pri'),btn('再做一次',()=>work(i))]:
 lesson.end?[btn('开始读题',()=>launch(a),'pri')]:
 [btn('听题',()=>{stop();speak(a,()=>{$('#explain').textContent=D[a].s})}),btn(a===43?'准备好了':a===54?'我写好了':'我做好了，看讲解',()=>launch(a+1),'pri')];
 $('#act').replaceChildren(...buttons);
 $('#count').textContent='已看讲解 '+memo.seen.length+' / '+lesson.ex.length;
 $('#prev').disabled=i===0;$('#next').textContent=i===lesson.ex.length-1?'完成':'下一题';
}
function init(){
 if(lesson.end)range();else range(0);
 $('#next').onclick=()=>practice===lesson.ex.length-1?home(memo.done):work(practice+1);
 $('#prev').onclick=()=>work(practice-1);$('#return').onclick=()=>home(memo.done);
 $('#v0').onclick=()=>{if(!full())fs();start(memo.done?1:memo.last,memo.done)};
 $('#vx').onclick=leave;$('#vrs').onclick=()=>exercise?work(practice):start(1,true);
 addEventListener('popstate',()=>{if(location.hash==='#work'||!lesson.end)work(practice);else if(location.hash==='#video'){stop();enter('cover')}else home(memo.done,false)});
 addEventListener('pagehide',stop);
 if(lesson.end){$('#vmin').textContent='约 '+Math.round(total/60)+' 分钟';ui();progress()}
 else work(0)
}

let exercise=false,seq=[],at={},chapters=[],total=0,lastPaint=-1,waiting=null,queue=[],hold=$('#hold'),feedback=null;
const gap=n=>lesson.gaps?.[n]??.38,chapter=i=>chapters.filter(([k])=>at[k]<=at[i]).pop()||chapters[0];
function range(i=-1){
 exercise=i>=0;
 const [start,end,title]=exercise?lesson.ex[i]:[1,lesson.end,''];
 // 练习一在题卡听题，视频和所有导航只用讲解序列。
 const first=exercise&&!lesson.end?start+1:start;
 seq=lesson.sequences?.[i]??Array.from({length:end-first+1},(_,j)=>first+j);
 chapters=exercise?[[seq[0],title]]:lesson.ch;
 total=0;at={};
 for(let k of seq){at[k]=total;total+=D[k].d+gap(k)}
 bar.querySelectorAll('s').forEach(e=>e.remove());
 for(let [n] of chapters.slice(1))bar.insertAdjacentHTML('afterbegin','<s style="left:'+100*at[n]/total+'%"></s>');
 shot=seq[0];
}
function resetHold(){
 queue=[];waiting=null;feedback=null;hold.hidden=true;board.classList.remove('compact','ask');vp.classList.remove('quiz','feedback');
}
function prepare(n,off){
 if(mode!=='video')return;
 queue=(lesson.mid?.[n]||[]).filter(([s])=>s>off);
}
function checkHold(){
 if(!queue.length||elapsed<queue[0][0]||phase==='voice'&&queue[0][0]>=D[shot].d)return;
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
 if(mode==='work'){
  $('#explain').innerHTML=caption(n,t);
  if(lesson.readFrames?.includes(n))$('#expr').innerHTML=frame(n,t);
  return
 }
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
 const next=seq.indexOf(shot)+1;
 if(next<seq.length)return play(seq[next]);
 if(exercise){
   if(!memo.seen.includes(practice))memo.seen.push(practice);
   if(!lesson.end&&memo.seen.length===lesson.ex.length){memo.done=true;tell('done')}
   save();work(practice,false,true)
 }else{memo.done=true;save();home(true);tell('done')}
}
// 不把反馈当成课文片段，也不把它加入进度条。可选录音缺失时仅计字幕阅读时间。
function playFeedback(n,kind,words,next){
 const id=token;
 phase='feedback';
 sub.textContent='';
 const line=document.createElement('span');line.textContent=words;sub.append(line);
 function finish(){
  if(id!==token||phase!=='feedback')return;
  aud.onended=aud.onerror=aud.ontimeupdate=null;
  teacher.setAttribute('data-m','rest');phase='idle';next()
 }
 function captionsOnly(){
  if(id!==token||phase!=='feedback'||!aud.onerror)return;
  aud.onended=aud.onerror=aud.ontimeupdate=null;
  teacher.setAttribute('data-m','rest');
  setTimeout(finish,Math.max(3200,words.length*215))
 }
 aud.onpause=aud.onloadedmetadata=null;
 aud.onended=finish;aud.onerror=captionsOnly;
 aud.ontimeupdate=()=>{
  if(id!==token)return;
  const t=aud.currentTime,live=!aud.paused&&t<aud.duration;
  teacher.setAttribute('data-m',live?['E','A','H','O','I'][Math.floor(t*7)%5]:'rest')
 };
 aud.src='录音/'+D[n].id+kind+'.mp3';
 aud.defaultPlaybackRate=aud.playbackRate=rate;
 aud.play().catch(captionsOnly)
}
function ask(n){
 const [opts,key,yes,hint,no]=lesson.q[n],wrong=new Set();
 let choice=null;
 const q=quiz={done:false};
 vp.classList.add('feedback','quiz');board.classList.add('ask');controls(false);ui();
 const row=document.createElement('div');row.className='quizrow';
 const options=shuffled(opts).map(x=>{
   const b=btn(x,()=>{
     choice=x;
     for(const opt of options)opt.classList.toggle('sel',opt.value===x);
     submit.textContent='确认';submit.disabled=false
   });
   b.value=x;return b
 });
 const submit=btn('确认',()=>{
   if(q!==quiz||q.done||phase!=='idle'||(!choice&&!wrong.size))return;
   const ok=choice===key;
   if(!wrong.size&&(!(n in memo.marks)||retry)){memo.marks[n]=ok;save()}
   // 二选一错过一次后只剩正确项。也可点“我还不会”直接听讲解。
   q.done=ok||wrong.size>0;
   if(choice&&!ok)wrong.add(choice);
   feedback=q.done?'answer':'hint';
   for(const b of options){
     b.disabled=true;b.classList.remove('sel');
     if(wrong.has(b.value)){b.classList.add('wrong');b.textContent='× '+b.value}
     if(q.done&&b.value===key){b.classList.add('right');b.textContent='✓ '+b.value}
   }
   submit.disabled=true;
   board.firstElementChild.outerHTML=frame(n,elapsed,feedback);controls(false);
   playFeedback(n,ok?'a':q.done?'c':'b',ok?yes:q.done?no:hint,()=>{
     if(q.done)return advance();
     choice=null;
     for(const b of options)b.disabled=wrong.has(b.value);
     submit.textContent='我还不会';submit.disabled=false;ui()
   })
 },'pri');
 submit.disabled=true;row.append(...options,submit);board.append(row)
}
function start(n=1,reset=false){
 retry=null;range();
 if(reset){memo.marks={};memo.last=1;memo.done=false;save()}
 enterVideo(seq.includes(n)?n:1)
}
function enterVideo(n){
 if(location.hash!=='#video')history.pushState(null,'','#video');
 play(n)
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
   if((finished||memo.done)&&pending.length)area.append(btn('再做小题',()=>{retry=pending;enterVideo(retry.shift())}))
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
 const launch=()=>{stop();range(i);enterVideo(seq[0])};
 const buttons=done?[btn('再听一遍',launch,'pri'),btn('再做一次',()=>work(i))]:
 lesson.end?[btn('开始读题',launch,'pri')]:
 [btn('听题',()=>{stop();speak(a,()=>{$('#explain').textContent=D[a].s})}),btn(a===43?'准备好了':a===54?'我写好了':'我做好了，看讲解',launch,'pri')];
 if(!lesson.end&&!done&&memo.seen.includes(i)){
   let stage=0,b=btn('给我提示',()=>{
    stop();$('#explain').textContent=retryText[i][stage];b.textContent=stage?'再看提示':'看解析';stage=1-stage
   });buttons.push(b)
 }
 $('#act').replaceChildren(...buttons);
 $('#count').textContent='已看讲解 '+memo.seen.length+' / '+lesson.ex.length;
 $('#prev').disabled=i===0;$('#next').textContent=i===lesson.ex.length-1?'完成':'下一题';
}
function init(){
 if(lesson.end)range();else range(0);
 $('#next').onclick=()=>practice===lesson.ex.length-1?home(memo.done):work(practice+1);
 $('#prev').onclick=()=>work(practice-1);$('#return').onclick=()=>home(memo.done);
 $('#v0').onclick=()=>{if(!full())fs();start(memo.done?1:memo.last,memo.done)};
 $('#vx').onclick=leave;$('#vrs').onclick=()=>exercise?play(seq[0]):start(1,true);
 addEventListener('popstate',()=>{if(location.hash==='#work'||!lesson.end)work(practice);else if(location.hash==='#video'){stop();enter('cover')}else home(memo.done,false)});
 addEventListener('pagehide',stop);
 if(lesson.end){$('#vmin').textContent='约 '+Math.round(total/60)+' 分钟';ui();progress()}
 else work(0)
}
function animate(n,t,speaking){
 let j=D[n].j,amp=speaking?+D[n].lip[Math.floor(t/.08)]||0:0;
 teacher.setAttribute('data-m',j||!amp?'rest':amp<3?'M':['E','A','H','O','I'][Math.floor(t*7)%5]);
 let greet=n===1||n===lesson.end;
 const face=greet?'happy':lesson.wait[n]?'think':j?'wow':'smile';
 teacher.setAttribute('class','ty f-'+face);
 teacher.querySelector('.wave').style.transform='rotate('+(greet?12*Math.sin(7*t):0)+'deg)';
 girl.classList.toggle('speak',j&&amp>1);
 const show=j?smooth(t/.32)*smooth((D[n].d+.26-t)/.4):0;
 girl.style.opacity=show;
 girl.style.transform='translateX('+(60*(1-show))+'%) scaleX(-1) rotate('+(show*Math.sin(6*t)*4)+'deg)';
 girl.querySelector('.brows').style.display='none';
 girl.querySelector('.left-hand').style.transform='';
 girl.querySelector('.point').style.transform='translate('+(show*6)+'px,'+(-show*22)+'px)';
}
function stop(){
 resetHold();++token;aud.ontimeupdate=aud.onpause=aud.onended=aud.onerror=aud.onloadedmetadata=null;aud.pause();phase='idle';run=false;rest=0;
 teacher.setAttribute('data-m','rest');girl.classList.remove('speak');$('#vtip').hidden=true;
}
function speak(n,end,delay=0,offset=0){
 stop();let id=token;clip=n;elapsed=offset;lastPaint=-1;phase='voice';run=true;
 aud.src=path(n);aud.defaultPlaybackRate=mode==='work'?1:rate;aud.playbackRate=mode==='work'?1:rate;
 const fail=()=>{
   if(id!==token)return;
   run=false;phase='failed';
   if(mode==='video'){$('#vtip').hidden=false;$('#vtip').innerHTML='原音还没录好　<button id="again">重试声音</button>';$('#again').onclick=()=>speak(n,end,delay);controls(true);ui()}
   else{$('#count').textContent='原音还没录好';$('#act').firstChild.textContent='重试声音'}
 };
 aud.onerror=fail;
 aud.onpause=()=>{
   if(id===token&&run&&phase==='voice'&&aud.paused&&!aud.ended&&aud.currentTime>0&&aud.duration-aud.currentTime>.05){
     run=false;if(mode==='video'){animate(n,elapsed,false);controls(true);ui()}else if(mode==='work')$('#act').firstChild.textContent='继续听';
   }
 };
 aud.onloadedmetadata=()=>{if(id===token&&offset)aud.currentTime=Math.min(offset,aud.duration-.03)};
 aud.onended=()=>{
   if(id!==token)return;
   elapsed=D[n].d;paint(n,elapsed,false);
   rest=delay;phase='gap';tick=performance.now();
 };
 prepare(n,offset);paint(n,elapsed);ui();
 function loop(){
   if(id!==token||phase==='failed')return;
   const now=performance.now();
   if(run&&phase==='voice'){
     elapsed=offset&&aud.readyState<2?offset:aud.currentTime;checkHold();paint(n,elapsed,!aud.paused&&!aud.ended);
   }else if(run&&phase==='gap'){
     rest-=Math.max(0,now-tick)*rate/1000;elapsed=D[n].d+delay-Math.max(0,rest);
     checkHold();paint(n,elapsed,false);
     if(run&&rest<=0){phase='idle';run=false;end();return}
   }
   tick=now;
   setTimeout(loop,38);
 }
 aud.play().catch(()=>{if(id===token&&run)fail()});loop();
}
function toggle(){
 if(waiting)return resumeHold();
 if(phase==='failed'){if(mode==='work')$('#act').firstChild.click();else $('#again').click();return}
 if(phase==='idle'||phase==='feedback')return;
 if(run){run=false;aud.pause();if(mode==='video')animate(clip,elapsed,false)}
 else{run=true;tick=performance.now();if(phase==='voice')aud.play().catch(()=>{run=false;ui()})}
 if(mode==='work')$('#act').firstChild.textContent=run?'暂停讲解':'继续听';
 else {controls(!run);ui()}
}
function openMenu(m){
 menu.innerHTML='<h4>'+({ch:'目录',sp:'播放速度',vx:'老师的声音'})[m]+'</h4>';
 const add=(s,on,action)=>menu.append(btn(s,()=>{controls(false);action();ui()},on?'on':''));
 if(m==='ch'&&!exercise)for(let [i,s] of chapters)add(s+'　'+clock(at[i]/rate),chapter(shot)[0]===i,()=>{retry=null;play(i)});
 if(m==='ch')lesson.ex.forEach((e,i)=>add(e[2],exercise&&practice===i,()=>work(i,true)));
 if(m==='sp')for(let v of RATES)add(v+' 倍',rate===v,()=>{aud.playbackRate=rate=v;progress()});
 if(m==='vx'){add('1 号声音',!aud.muted,()=>aud.muted=false);add('静音',aud.muted,()=>aud.muted=true)}
 menu.hidden=false;arm();
}

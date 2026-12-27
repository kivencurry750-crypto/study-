const $=q=>document.querySelector(q),vp=$('#vp'),board=$('#vb'),stage=$('#vs'),cover=$('#vc'),sub=$('#vsub'),bar=$('#vpg'),menu=$('#vmenu'),teacher=$('.vty .ty');
const aud=new Audio(),path=n=>(D[n].retake?'../../样课_配音/数学补录/A':'../../样课_配音/荷花录音/H')+String(n).padStart(2,'0')+'.mp3';
const keys='preview.codex.yw1.hehua.lesson3.v1';
let memo={last:1,seen:[],marks:{},done:false};
try{Object.assign(memo,JSON.parse(localStorage.getItem(keys)||'{}'))}catch{}
function save(){try{localStorage.setItem(keys,JSON.stringify(memo))}catch{}}

$('#collection').innerHTML=assets+masks;
const seq=Array.from({length:57},(_,i)=>i+1).filter(i=>i!==30&&i!==49);
const chapters=[[1,'开场'],[3,'会认字 · 易错拼音带读'],[7,'第 1 段 · 追着花香跑'],[11,'第 2 段 · 荷叶和白荷花'],[29,'课中小题 1'],[32,'第 2 段 · 看图背诵'],[36,'第 3 段 · 一池荷花像一幅画'],[42,'第 4 段 · 站到荷花中间'],[48,'课中小题 2'],[51,'第 4 段 · 默读想象'],[53,'第 5 段 · 回到池边'],[55,'形近字 · 看偏旁'],[57,'小结']];
const gap=n=>({2:1.2,3:1.25,4:1.25,5:1.25,6:1.5,7:1.6,9:1.5,11:1.6,12:1.3,15:2,16:1.7,17:2,20:1.5,22:3,23:1,24:1.6,25:1.5,28:1,32:5,34:4,35:2,36:2,39:2,41:4,44:1.8,45:1.7,47:2.5,51:4,53:1.5,57:1.4}[n]??.35);
const at={};let total=0;
for(let i of seq){at[i]=total;total+=D[i].d+gap(i)}
const chapter=i=>chapters.filter(([n])=>at[n]<=at[i]).pop();
const clock=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0');
const duration=()=>clock(total/rate);
const qa=i=>i===29||i===48;
let mode='cover',shot=1,clip=0,rate=1,run=false,token=0,drag=false,ctlT,elapsed=0,rest=0,tick=0,phase='idle',quiz=null,retry=null;
$('#vmin').textContent='约 '+Math.round(total/60)+' 分钟';
for(let [n] of chapters.slice(1))bar.insertAdjacentHTML('afterbegin','<s style="left:'+100*at[n]/total+'%"></s>');
$('#face').innerHTML=$('.vcty').innerHTML.replaceAll('tyg-c','tyg-h');
function btn(title,action,cls=''){
 const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=title;b.onclick=action;return b;
}
function arm(){clearTimeout(ctlT);if(!drag&&menu.hidden&&mode==='video'&&(run||quiz))ctlT=setTimeout(()=>controls(false),3000)}
function controls(on){vp.classList.toggle('ctl',on&&mode==='video');if(!on)menu.hidden=true;arm()}
function ui(){
 $('#vpp').innerHTML=run?I.pause:I.play;$('#vpp').disabled=phase==='loading'||!!quiz&&phase==='idle';
 $('#vsb').textContent=rate===1?'倍速':rate+' 倍';
 $('#vchn').textContent=chapter(shot)[1];
 $('#vnx').disabled=!!quiz&&!quiz.done;
 $('#vpp').setAttribute('aria-label',run?'暂停':'播放');
 $('#vfs').textContent=full()?'退出全屏':'全屏';
 arm();
}
function progress(){
 const now=Math.min(total,at[shot]+Math.min(D[shot].d+gap(shot),clip===shot?elapsed:D[shot].d));
 let percent=100*now/total;
 $('#vtm').textContent=clock(now/rate)+' / '+duration();
 if(!drag)bar.style.setProperty('--p',percent+'%');
 bar.setAttribute('aria-valuenow',Math.round(percent));
}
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
     b.classList.toggle('sel',!q.done&&j===(isPic?q.choice:q.selected));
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
   q.done=true;if(!isPic)for(let b of $('.pair').children)b.classList.remove('hint');render();
   if(!isPic&&!ok){
    // 两次都错，先标出错误归类，再把卡片移回正确的框。
    setTimeout(()=>{if(quiz!==q)return;
     [...$('.pair').children].forEach((b,i)=>{b.classList.remove('wrong');b.innerHTML='<b>'+heads[i]+'</b><i>'+texts[i]+'</i>';mark(b,true)});
    },1350);
   }
   setTimeout(()=>{if(quiz===q&&mode==='video')play(n+2)},!isPic&&!ok?2850:1650);
 };
 render();speak(n,wait,.2);
}
function quizPaint(n,t){
 if(!quiz)return;
 if(n===30){
   let hint=$('.v-q p span');
   if(t>=.52)hint.innerHTML=t<3.4?'<span class="hint ringword">小莲蓬</span>':'小莲蓬　<span class="hint">往前读</span>';
 }
 if(n===49){
   [...$('.pair').children].forEach((b,i)=>{
    if(t>=[1.3,4.81][i])b.querySelector('b').textContent=i?'想出来的？':'看得见？';
    b.classList.toggle('hint',t>=1.3&&i===(t>=4.81?1:0));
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
function stop(){
 ++token;aud.onended=aud.onerror=aud.onloadedmetadata=null;aud.pause();phase='idle';run=false;rest=0;
 teacher.setAttribute('data-m','rest');$('#vtip').hidden=true;
}
const seekSources=new Map();
function speak(n,end,delay=0,offset=0){
 stop();let id=token;clip=n;elapsed=offset;phase='voice';run=true;
 // 本机静态服务没有分段读取功能。拖进一句中间时，先把这一小段读到内存里。
 if(offset>0&&location.protocol!=='file:'&&!seekSources.has(n)){
   phase='loading';paint(n,offset);ui();
   fetch(path(n)).then(r=>{if(!r.ok)throw Error(r.status);return r.blob()}).then(b=>{
    if(!seekSources.has(n))seekSources.set(n,URL.createObjectURL(b));
    if(token===id)speak(n,end,delay,offset);
   }).catch(()=>{if(id===token)speak(n,end,delay,0)});
   return;
 }
 aud.src=seekSources.get(n)||path(n);aud.defaultPlaybackRate=rate;aud.playbackRate=rate;
 const fail=()=>{
   if(id!==token)return;
   run=false;phase='failed';
   if(mode==='video'){$('#vtip').hidden=false;$('#vtip').innerHTML='原音还没录好　<button id="again">重试声音</button>';$('#again').onclick=()=>speak(n,end,delay);controls(true);ui()}
   
 };
 aud.onerror=fail;
 // 系统暂停音频时，画面、口形和播放键也切到暂停。
 aud.onpause=()=>{
  if(id===token&&run&&phase==='voice'&&aud.paused&&!aud.ended&&aud.currentTime>0&&aud.duration-aud.currentTime>.05){
   run=false;animate(n,elapsed,false);controls(true);ui();
  }
 };
 aud.onloadedmetadata=()=>{if(id===token&&offset)aud.currentTime=Math.min(offset,aud.duration-.03)};
 aud.onended=()=>{
   if(id!==token)return;
   elapsed=D[n].d;paint(n,elapsed,false);
   rest=delay;phase='gap';tick=performance.now();
 };
 paint(n,elapsed);ui();
 function loop(){
   if(id!==token||phase==='failed')return;
   const now=performance.now();
   if(run&&phase==='voice'){
     if(!offset||aud.readyState>=2){elapsed=aud.currentTime;paint(n,elapsed,!aud.paused&&!aud.ended)}
   }else if(run&&phase==='gap'){
     rest-=Math.max(0,now-tick)*rate/1000;elapsed=D[n].d+delay-Math.max(0,rest);
     paint(n,elapsed,false);
     if(rest<=0){phase='idle';run=false;end();return}
   }
   tick=now;
   setTimeout(loop,38);
 }
 aud.play().catch(()=>{if(id===token&&run)fail()});loop();
}
function toggle(){
 if(phase==='failed'){$('#again').click();return}
 if(phase==='idle'||phase==='loading')return;
 if(run){run=false;aud.pause();if(mode==='video')animate(clip,elapsed,false)}
 else{run=true;tick=performance.now();if(phase==='voice')aud.play().catch(()=>{run=false;ui()})}
 
 controls(!run);ui()
}
function enter(view){
 mode=view;const video=view==='video'||view==='cover';
 vp.hidden=!video;cover.hidden=view!=='cover';$('#main').hidden=video;
 $('#home').hidden=view!=='home';
 controls(false);
}
function play(n,offset=0){
 if(!seq.includes(n))return;
 if((n===31||n===50)&&!(n-2 in memo.marks)){n-=2;offset=0}
 enter('video');shot=n;memo.last=n;save();quiz=null;
 vp.classList.toggle('quiz',qa(n));board._frame=null;board.innerHTML='<svg viewBox="0 0 1000 560"></svg>';sub.textContent='';
 if(qa(n))return ask(n);
 speak(n,()=>advance(),gap(n),offset);
}
function advance(){
 if(retry&&[31,50].includes(shot)){if(retry.length)play(retry.shift());else home(true);return}let i=seq.indexOf(shot)+1;
 if(i<seq.length)play(seq[i]);else{memo.done=true;save();home(true)}
}
function shuffled(a){
 const b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b;
}
function full(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function fs(leave=false){
 const target=full()?document:vp,fn=full()?document.exitFullscreen||document.webkitExitFullscreen:vp.requestFullscreen||vp.webkitRequestFullscreen;
 if(fn&&(!leave||full())){try{fn.call(target)?.catch(()=>{})}catch{}}
}
function start(n=1,reset=false){
 retry=null;
 if(reset){memo.marks={};memo.done=false;memo.last=1;save()}
 if(location.hash!=='#video')history.pushState(null,'','#video');
 play(n);
}
function home(finished=false,push=true){
 stop();quiz=null;retry=null;if(full())fs(true);
 enter('home');if(push&&location.hash!=='#lesson')history.pushState(null,'','#lesson');
 const missed=[29,48].filter(n=>memo.marks[n]===false),left=[29,48].filter(n=>!(n in memo.marks));

 $('#score').innerHTML=finished&&!left.length?'<div class="grade">'+(2-missed.length)*50+' 分</div><small>第一次就答对 '+(2-missed.length)+' 题，共 2 题</small>':'<small>第 6～7 页 · '+(finished?'还有 '+left.length+' 道课中小题未答':'学习视频 '+clock(total))+'</small>';
 const area=$('#actions');area.replaceChildren();
 if(!finished)area.append(btn('继续播放',()=>start(memo.last),'pri'));
 area.append(btn('重新播放',()=>start(1,true)));
 if((finished||memo.done)&&(left.length||missed.length))area.append(btn(left.length?'补做小题':'再做错题',()=>{
   retry=left.length?left:missed;
   history.pushState(null,'','#video');play(retry.shift());
 }));
}
$('#v0').onclick=()=>{if(!full())fs();start(memo.done?1:memo.last,memo.done)};
$('#vx').onclick=()=>home();
$('#vrs').onclick=()=>start(1,true);
$('#vpp').onclick=toggle;
function skip(d){retry=null;play(seq[Math.max(0,Math.min(seq.length-1,seq.indexOf(shot)+d))])}
$('#vpv').onclick=()=>skip(-1);$('#vnx').onclick=()=>skip(1);
$('#vcc').onclick=e=>e.currentTarget.classList.toggle('off',stage.classList.toggle('nocc'));
$('#vfs').onclick=()=>fs();
for(let ev of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(ev,ui);
document.addEventListener('fullscreenerror',()=>{
 if(mode!=='video'||phase==='failed')return;
 const tip=$('#vtip');tip.textContent='浏览器未允许全屏，已铺满窗口';tip.hidden=false;
 setTimeout(()=>{if(tip.textContent==='浏览器未允许全屏，已铺满窗口')tip.hidden=true},2200)
});
if(!vp.requestFullscreen&&!vp.webkitRequestFullscreen)$('#vfs').hidden=true;
function spot(x){
 const r=bar.getBoundingClientRect(),v=clamp((x-r.left)/r.width),time=total*v;
 let n=seq.filter(i=>at[i]<=time).pop();
 bar.style.setProperty('--p',v*100+'%');bar.querySelector('span').textContent=clock(time/rate)+'　'+chapter(n)[1];
 return [n,Math.min(D[n].d-.1,time-at[n])];
}
bar.onpointerdown=e=>{e.preventDefault();drag=true;bar.classList.add('dr');try{bar.setPointerCapture(e.pointerId)}catch{}spot(e.clientX);arm()};
bar.onpointermove=e=>{if(drag)spot(e.clientX)};
bar.onpointerup=e=>{if(drag){drag=false;bar.classList.remove('dr');retry=null;play(...spot(e.clientX))}};
bar.onpointercancel=()=>{drag=false;bar.classList.remove('dr');progress();arm()};
function openMenu(m){
 menu.innerHTML='<h4>'+({ch:'目录',sp:'播放速度',vx:'老师的声音'})[m]+'</h4>';
 const add=(s,on,action)=>menu.append(btn(s,()=>{controls(false);action();ui()},on?'on':''));
 if(m==='ch')for(let [i,s] of chapters)add(s+'　'+clock(at[i]/rate),chapter(shot)[0]===i,()=>{retry=null;play(i)});
 if(m==='sp')for(let v of RATES)add(v+' 倍',rate===v,()=>{aud.playbackRate=rate=v;progress()});
 if(m==='vx'){add('1 号声音',!aud.muted,()=>aud.muted=false);add('静音',aud.muted,()=>aud.muted=true)}
 menu.hidden=false;arm();
}
for(let b of document.querySelectorAll('[data-m]'))b.onclick=e=>{e.stopPropagation();openMenu(b.dataset.m)};
vp.addEventListener('click',e=>{
 if(mode!=='video'||e.composedPath().includes(menu))return;
 if(!menu.hidden){controls(false);return}
 if(e.composedPath().some(x=>x.matches?.('button,.v-q,.vscr,.vcover')))return;
 controls(!vp.classList.contains('ctl'));
});
vp.onpointermove=e=>{
 if(mode==='video'&&e.pointerType==='mouse'&&Math.abs(e.movementX)+Math.abs(e.movementY)>2&&(!quiz||e.clientY<95||e.clientY>innerHeight-95))controls(true)
};
addEventListener('keydown',e=>{
 if(mode!=='video')return;
 if(e.key==='Escape'){if(!menu.hidden)controls(false);else if(!full())home();return}
 if(e.key===' '&&!e.target.closest('button')){e.preventDefault();$('#vpp').click()}
 if(e.key==='ArrowLeft')$('#vpv').click();
 if(e.key==='ArrowRight')$('#vnx').click();
});

addEventListener('popstate',()=>{
 if(location.hash==='#video'){stop();quiz=null;enter('cover')}
 else home(memo.done,false);
});
addEventListener('pagehide',stop);
ui();progress();

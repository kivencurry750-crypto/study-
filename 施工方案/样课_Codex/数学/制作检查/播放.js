const $=q=>document.querySelector(q),vp=$('#vp'),board=$('#vb'),stage=$('#vs'),cover=$('#vc'),sub=$('#vsub'),bar=$('#vpg'),menu=$('#vmenu'),girl=$('.girl'),teacher=$('.vty .ty');
const aud=new Audio(),path=n=>(D[n].retake?'../../样课_配音/数学补录/A':'../../数学下一课/录音/A')+String(n).padStart(2,'0')+'.mp3';
const keys='preview.codex.sx2.oral.lesson1.v1';
let memo={last:1,seen:[],marks:{},done:false};
try{Object.assign(memo,JSON.parse(localStorage.getItem(keys)||'{}'))}catch{}
function save(){try{localStorage.setItem(keys,JSON.stringify(memo))}catch{}}
const seq=Array.from({length:41},(_,i)=>i+1);seq.splice(36,0,46);seq.splice(24,0,42);
const chapters=[[1,'开场'],[2,'例 1 · 分 60 张纸'],[14,'想一想'],[17,'例 2 · 分 69 张纸'],[42,'课中小题 1'],[25,'例 3 · 120 除以 3'],[34,'试一试'],[46,'课中小题 2'],[37,'小结']];
const gap=n=>({4:2,9:2,14:3,27:1.5,31:2,34:2.5}[n]??.35);
const at={};let total=0;
for(let i of seq){at[i]=total;total+=D[i].d+gap(i)}
const chapter=i=>chapters.filter(([n])=>at[n]<=at[i]).pop();
const clock=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0');
const duration=()=>clock(total/rate);
const qa=i=>i===42||i===46;
let mode='cover',shot=1,clip=0,rate=1,run=false,token=0,drag=false,ctlT,elapsed=0,rest=0,tick=0,phase='idle',quiz=null,practice=0,retry=null;
$('#vmin').textContent='约 '+Math.round(total/60)+' 分钟';
for(let [n] of chapters.slice(1))bar.insertAdjacentHTML('afterbegin','<s style="left:'+100*at[n]/total+'%"></s>');
$('#face').innerHTML=$('.vcty').innerHTML.replaceAll('tyg-c','tyg-h');
function btn(title,action,cls=''){
 const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=title;b.onclick=action;return b;
}
function arm(){clearTimeout(ctlT);if(!drag&&menu.hidden&&mode==='video'&&(run||quiz))ctlT=setTimeout(()=>controls(false),3000)}
function controls(on){vp.classList.toggle('ctl',on&&mode==='video');if(!on)menu.hidden=true;arm()}
function ui(){
 $('#vpp').innerHTML=run?I.pause:I.play;$('#vpp').disabled=!!quiz&&phase==='idle';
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
// 同一句里的数晚于起句才念到，要等到录音中的得数起音才放出。
const reveal={
 5:[5.56,'60 除以 3'],8:[5.18,'6 捆',6.69,'6 个十'],10:[4.09,'2 捆'],11:[1.66,'2 个十',3.95,'20'],
 12:[3.76,'20'],13:[4.14,'2。',8.40,'2 个十'],15:[4.45,'2 个百',6.37,'200'],16:[2.56,'2 个千',4.45,'2000'],
 20:[4.76,'2 个十',6.47,'20 张'],21:[5.55,'3 个一',7.21,'3 张'],22:[5.25,'23'],23:[4.72,'23'],
 29:[4.77,'10 个十'],30:[4.88,'12 个十'],32:[2.19,'4 个十',4.28,'40'],33:[4.55,'40'],35:[2.43,'18 个十'],36:[3.05,'6 个十',4.89,'60']
};
function caption(n,t,all=false){
 let a=cuts[n].filter(x=>x<=t).length;
 let lim=D[n].s.length,steps=reveal[n]||[];
 for(let k=0;k<steps.length;k+=2)if(t<steps[k])lim=Math.min(lim,D[n].s.lastIndexOf(steps[k+1]));
 let pos=0;
 return pieces[n].map((s,i)=>{let shown=s.slice(0,Math.max(0,lim-pos));pos+=s.length;return i===a?'<mark>'+shown+'</mark>':all||i<a?shown:''}).join('');
}
function animate(n,t,speaking){
 let j=D[n].j,amp=speaking?+D[n].lip[Math.floor(t/.08)]||0:0;
 teacher.setAttribute('data-m',j||!amp?'rest':amp<3?'M':['E','A','H','O','I'][Math.floor(t*7)%5]);
 let greet=n===1||n===41;
 const face=greet?'happy':[4,9,14,27,31,34,42,46].includes(n)?'think':j?'wow':'smile';
 teacher.setAttribute('class','ty f-'+face);
 teacher.querySelector('.wave').style.transform='rotate('+(greet?12*Math.sin(7*t):0)+'deg)';
 girl.classList.toggle('speak',j&&amp>1);
 const show=j?smooth((t-(n===7?0:.39))/.32)*smooth((D[n].d+.26-t)/.4):0;
 girl.style.opacity=show;
 girl.style.transform='translateX('+(-60*(1-show))+'%) rotate('+(n===18?0:show*Math.sin(6*t)*4)+'deg)';
 girl.querySelector('.brows').style.display=n===7?'inline':'none';
 girl.querySelector('.left-hand').style.transform=n===28?'translate(-5px,-18px)':'';
 girl.querySelector('.point').style.transform='translate('+(show*6)+'px,'+(-show*(n===28?18:22))+'px)';
}
let lastPaint=-1;
function paint(n,t,live=false){
 if(mode==='work'){
   const words=caption(n,t,true);if($('#explain').innerHTML!==words)$('#explain').innerHTML=words;
   return;
 }
 if(mode!=='video')return;
 if(n<=41){const drawing=frame(n,t);if(board._frame!==drawing||!board.firstChild){board.innerHTML=drawing;board._frame=drawing}}
 if(reveal[n]||n!==clip||lastPaint!==cuts[n].filter(x=>x<=t).length){
   sub.classList.toggle('long',D[n].s.length>=38);
   let html='<span>'+caption(n,t)+'</span>';if(sub.innerHTML!==html)sub.innerHTML=html;lastPaint=cuts[n].filter(x=>x<=t).length;
 }
 animate(n,t,live);progress();
}
function stop(){
 ++token;aud.onended=aud.onerror=aud.onloadedmetadata=null;aud.pause();phase='idle';run=false;rest=0;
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
     elapsed=aud.currentTime;paint(n,elapsed,!aud.paused&&!aud.ended);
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
 if(phase==='failed'){if(mode==='work')explain();else $('#again').click();return}
 if(phase==='idle')return;
 if(run){run=false;aud.pause();if(mode==='video')animate(clip,elapsed,false)}
 else{run=true;tick=performance.now();if(phase==='voice')aud.play().catch(()=>{run=false;ui()})}
 if(mode==='work')$('#act').firstChild.textContent=run?'暂停讲解':'继续听';
 else {controls(!run);ui()}
}
function enter(view){
 mode=view;const video=view==='video'||view==='cover';
 vp.hidden=!video;cover.hidden=view!=='cover';$('#main').hidden=video;
 $('#home').hidden=view!=='home';$('#work').hidden=view!=='work';
 $('#return').hidden=view==='home';controls(false);
}
function play(n,offset=0){
 if(!seq.includes(n))return;
 enter('video');shot=n;memo.last=n;save();quiz=null;
 vp.classList.toggle('quiz',qa(n));board.innerHTML='';sub.textContent='';
 if(qa(n))return ask(n);
 speak(n,()=>advance(),gap(n),offset);
}
function advance(){
 let i=seq.indexOf(shot)+1;
 if(i<seq.length)play(seq[i]);else{memo.done=true;save();home(true)}
}
function shuffled(a){
 const b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b;
}
function ask(n){
 board._frame=null;
 const [prompt,options,key]=Q[n===42?0:1],q=quiz={done:false,tries:[],choice:null};
 board.innerHTML='<div class="v-q"><span class="t">课中小题 '+(n===42?1:2)+'</span><p>'+prompt+'</p><div class="o"></div><div class="response"></div></div>';
 const row=$('.o'),response=$('.response');
 function select(x){
   if(q.done||q.tries.includes(x))return;
   q.choice=x;
   for(let b of row.children){b.classList.toggle('sel',b.value===x);b.setAttribute('aria-pressed',String(b.value===x))}
   confirm.disabled=false;
 }
 for(const x of shuffled(options)){let b=btn(x,()=>select(x));b.value=x;b.disabled=true;row.append(b)}
 const confirm=btn('确认',check,'submit');confirm.disabled=true;response.append(confirm);
 function ready(){
   for(let b of row.children)b.disabled=q.tries.includes(b.value);
   confirm.textContent=q.tries.length?'再答一次，确认':'确认';confirm.disabled=true;response.replaceChildren(confirm);controls(false);ui();
 }
 function check(){
   if(q!==quiz||q.done||!q.choice||phase!=='idle')return;
   let x=q.choice,ok=x===key;
   if(!q.tries.length && !(n in memo.marks)){memo.marks[n]=ok;save()}
   q.tries.push(x);q.choice=null;q.done=ok||q.tries.length===2;
   for(let b of row.children){
     b.disabled=true;b.classList.remove('sel');
     if(b.value===key&&q.done){b.classList.add('right');b.innerHTML='<strong>✓</strong>'+b.value}
     if(q.tries.includes(b.value)&&b.value!==key){b.classList.add('wrong');b.innerHTML='<strong>×</strong>'+b.value}
   }
   response.innerHTML='<div class="answer">'+(!q.done?'听提示，再想一想':ok?'答对了！':'听听怎么算')+'</div>';
   controls(false);
   speak(n+(ok?1:q.done?3:2),()=>{
     if(!q.done)return ready();
     if(retry){if(retry.length)play(retry.shift());else home(true)}
     else advance();
   },.55);
 }
 speak(n,ready,.12);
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
 const missed=[42,46].filter(n=>memo.marks[n]===false),left=[42,46].filter(n=>!(n in memo.marks));
 $('#headline').textContent=finished?'本课小结 · 课中小题':'口算除法';
 $('#score').innerHTML=finished&&!left.length?'<div class="grade">'+(2-missed.length)*50+' 分</div><small>第一次就答对 '+(2-missed.length)+' 题，共 2 题</small>':'<small>第 10～11 页 · '+(finished?'还有 '+left.length+' 道课中小题未答':'学习视频 '+clock(total))+'</small>';
 const area=$('#actions');area.replaceChildren();
 if(!finished)area.append(btn('继续播放',()=>start(memo.last),'pri'));
 area.append(btn('重新播放',()=>start(1,true)));
 if((finished||memo.done)&&(left.length||missed.length))area.append(btn(left.length?'补做小题':'再做错题',()=>{
   retry=left.length?left:missed;
   history.pushState(null,'','#video');play(retry.shift());
 }));
 area.append(btn('课本上的题 · 做一做',()=>work(0,true),finished?'pri':''));
}
function work(i,push=false){
 stop();enter('work');practice=i;
 if(push)history.pushState(null,'','#work');
 const tabs=$('#tabs');tabs.replaceChildren();
 EX.forEach(([s],j)=>{let b=btn(j+1,()=>work(j),(memo.seen.includes(j)?'seen ':'')+(j===i?'on':''));b.setAttribute('aria-label','第 '+(j+1)+' 题');tabs.append(b)});
 $('#page').textContent='第 '+(i<6?'10':'11')+' 页 · 第 '+(i<6?i+1:i-5)+' 题';
 $('#expr').textContent=EX[i][0]+'　　';$('#explain').textContent='先在课本上自己算一算。';
 $('#act').replaceChildren(btn('我做好了，看讲解',explain,'pri'));
 $('#count').textContent='已看讲解 '+memo.seen.length+' / 14';
 $('#prev').disabled=i===0;$('#next').textContent=i===13?'完成':'下一题';
}
function explain(){
 const i=practice;
 $('#expr').innerHTML=EX[i][0]+' <b>'+EX[i][1]+'</b>';
 const pause=btn('暂停讲解',toggle,'pri');
 $('#act').replaceChildren(pause,btn('再听一遍',explain));
 speak(i+50,()=>{
   if(!memo.seen.includes(i))memo.seen.push(i);save();
   $('#count').textContent='已看讲解 '+memo.seen.length+' / 14';
   $('#act').replaceChildren(btn('再听一遍',explain,'pri'));
   $('#explain').textContent=D[i+50].s;
 });
}
$('#next').onclick=()=>practice===13?home(memo.done):work(practice+1);
$('#prev').onclick=()=>work(practice-1);
$('#return').onclick=()=>home(memo.done);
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
 if(location.hash==='#work')work(practice);
 else if(location.hash==='#video'){stop();enter('cover');$('#vmin').textContent='约 '+Math.round(total/60)+' 分钟'}
 else home(memo.done,false)
});
addEventListener('pagehide',stop);
ui();progress();

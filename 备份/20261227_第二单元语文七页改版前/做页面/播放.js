const $=q=>document.querySelector(q),vp=$('#vp'),board=$('#vb'),stage=$('#vs'),cover=$('#vc'),sub=$('#vsub'),bar=$('#vpg'),menu=$('#vmenu'),teacher=$('.vty .ty');
const aud=new Audio(),path=n=>D[n].file,gap=n=>gaps[n]??.55,qa=n=>Object.hasOwn(questions,n);
let memo={last:1,seen:[],marks:{},done:false};
try{Object.assign(memo,JSON.parse(localStorage.getItem(keys)||'{}'))}catch{}
function save(){try{localStorage.setItem(keys,JSON.stringify(memo))}catch{}}

if(!seq.includes(memo.last))memo.last=seq[0];
const at={};let total=0;
for(let i of seq){at[i]=total;total+=D[i].d+D[i].extra+gap(i)}
const chapter=i=>chapters.filter(([n])=>at[n]<=at[i]).pop();
const clock=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0');
const duration=()=>clock(total/rate);
let mode='cover',shot=seq[0],clip=0,rate=1,run=false,token=0,drag=false,ctlT,elapsed=0,rest=0,tick=0,phase='idle',quiz=null;
$('#vmin').textContent='约 '+Math.round(total/60)+' 分钟';
for(let [n] of chapters.slice(1))bar.insertAdjacentHTML('afterbegin','<s style="left:'+100*at[n]/total+'%"></s>');
$('#face').innerHTML=$('.vcty').innerHTML.replaceAll('tyg-c','tyg-h');
function btn(title,action,cls=''){
 const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=title;b.onclick=action;return b;
}
function arm(){clearTimeout(ctlT);if(!drag&&menu.hidden&&mode==='video'&&(run||quiz&&quiz.ready))ctlT=setTimeout(()=>controls(false),3000)}
function controls(on){
 vp.classList.toggle('ctl',on&&mode==='video');
 if(!on)menu.hidden=true;
 arm()
}
function ui(){
 $('#vpp').innerHTML=run?I.pause:I.play;$('#vpp').disabled=phase==='loading'||!!quiz&&phase==='idle';
 $('#vsb').textContent=rate===1?'倍速':rate+' 倍';
 $('#vchn').textContent=chapter(shot)[1];
 $('#vnx').disabled=!!quiz&&!quiz.done;
 $('#vpp').setAttribute('aria-label',run?'暂停':'播放');
 $('#vfs').textContent=full()?'退出全屏':'全屏';
 arm();
}
let waited=0;
function progress(){
 const now=Math.min(total,at[shot]+Math.min(D[shot].d+D[shot].extra+gap(shot),clip===shot?elapsed+waited:D[shot].d));
 let percent=100*now/total;
 $('#vtm').textContent=clock(now/rate)+' / '+duration();
 if(!drag)bar.style.setProperty('--p',percent+'%');
 bar.setAttribute('aria-valuenow',Math.round(percent));
}

function ask(n,reading=false){
 const [hint,answer]=questions[n],q=quiz={done:false,tries:[],ready:true};
 const {title,options,pics,icon,defs=''}=problem(n,false);
 board.innerHTML='<div class="v-q task"><span class="t">课中小题 '+(Object.keys(questions).indexOf(String(n))+1)+'</span><p>'+title+'</p><div class="o '+(pics?'pics':'words')+'"></div><div class="fb" aria-live="polite"></div></div>';
 const o=$('.task .o'),fb=$('.task .fb');
 if(icon)board.querySelector('p').insertAdjacentHTML('afterbegin','<svg viewBox="0 0 120 100">'+icon+'</svg>');
 function mark(b,ok){b.querySelector('strong')?.remove();b.classList.remove('wrong');b.classList.add(ok?'right':'wrong');b.insertAdjacentHTML('beforeend',ok?'<strong>✓</strong>':'<strong>×</strong>')}
 function draw(h){const v=problem(n,h),fig=v.pics;if(v.icon)board.querySelector('p svg').innerHTML=v.icon;if(fig)fig.forEach((v,i)=>o.children[i].querySelector('svg').innerHTML=(i?'':'<defs>'+defs+'</defs>')+v)}
 function wait(){ui();controls(false)}
 options.forEach((label,i)=>{
  const b=btn('',()=>{
   if(q.done||q.hinting||quiz!==q)return;
   const ok=i===answer; q.tries.push(i); mark(b,ok);
   if(q.tries.length===1){
    if(!(n in memo.marks))memo.marks[n]=ok;save();
    if(!ok){fb.textContent=D[hint].b;draw(true);q.hinting=true;speak(hint,()=>{q.hinting=false;wait()},.1);return}
   }
   q.done=true;stop();draw(false);sub.textContent='';
   for(const x of o.children)x.disabled=true;
   if(!ok)mark(o.children[answer],true);
   fb.textContent=ok?'答对啦！':'看打勾的这个';ui();
   setTimeout(()=>{if(quiz===q&&mode==='video')advance()},1200);
  });
  b.innerHTML=(pics?'<svg viewBox="0 0 400 220"></svg>':'')+'<span>'+label+'</span>';o.append(b)
 });draw(false);if(!reading)speak(n,wait,.1)
}
function paint(n,t,live=false){
 if(mode!=='video')return;
 if(!quiz&&qa(n)&&t>=cues(n,t).time(questions[n][2]))ask(n,true);
 if(!quiz){
   let svg=board.firstElementChild;
   if(D[n].anchor)svg.setAttribute('preserveAspectRatio','xMidYMax meet');
   let a=frame(n,Math.min(D[n].d,t),live);
   if(a!==board._frame){svg.innerHTML=a;board._frame=a}
 }
 let a=D[n],i=a.c.findLastIndex(x=>x<=t);
 let b=0;
 while(b+19<=i&&a.s.length-b>21){
   let k=b+19;
   while(k>b+8&&!/[，。！？、]/.test(a.s[k-1]))k--;
   b=k<=b+8?b+19:k;
 }
 if(!live&&t>=a.d)i=a.s.length-1;
 let html=i<0||D[n].hideSub?'':'<span>'+a.s.slice(b,i)+'<mark>'+a.s[i]+'</mark></span>';
 if(sub.innerHTML!==html)sub.innerHTML=html;
 animate(n,t,live);progress();
}
function animate(n,t,live){
 const amp=live&&!board.querySelector("[data-voice]")?+D[n].lip[Math.floor(t/.08)]||0:0;
 teacher.setAttribute('data-m',!amp?'rest':amp<3?'M':['E','A','H','O','I'][Math.floor(t*7)%5]);
 let greet=n===seq[0]||n===seq.at(-1);
 teacher.setAttribute('class','ty f-'+(greet?'happy':D[n].s.includes('？')?'think':'smile'));
 teacher.querySelector('.wave').style.transform='rotate('+(greet?12*Math.sin(7*t):0)+'deg)';
}
function stop(){
 ++token;aud.onpause=aud.onended=aud.onerror=aud.onloadedmetadata=null;aud.pause();phase='idle';run=false;rest=0;
 teacher.setAttribute('data-m','rest');$('#vtip').hidden=true;
}
const seekSources=new Map();
let stuck=0;
function speak(n,end,delay=0,offset=0){
 stop();let id=token;clip=n;
 const holds=D[n].holds.filter(h=>h[0]>=offset);
 waited=D[n].extra-holds.reduce((sum,h)=>sum+h[2],0);
 elapsed=offset;phase='voice';run=true;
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
   waited=D[n].extra;elapsed=D[n].d;paint(n,elapsed,false);
   rest=delay;phase='gap';tick=performance.now();
 };
 paint(n,elapsed);ui();
 let seenAt=performance.now(),seen=-1;
 function loop(){
   if(id!==token||phase==='failed')return;
   const now=performance.now();
   if(!run||phase!=='voice'||document.hidden)seenAt=now;
   else if(aud.currentTime!==seen){if(seen>=0&&aud.currentTime>offset+.5)stuck=0;seen=aud.currentTime;seenAt=now}
   else if(now-seenAt>2500&&!aud.ended){if(++stuck>3){stuck=0;aud.pause();fail();return}speak(n,end,delay,Math.max(elapsed,.01));return}
   if(run&&phase==='voice'){
     if(!offset||aud.readyState>=2){
      elapsed=aud.currentTime;
      // 只在原音标点处的静音区暂停。后台定时器错过该区间就略过。
      while(holds.length&&elapsed>=holds[0][0]){
       const [,limit,seconds]=holds.shift();
       if(elapsed>limit){waited+=seconds;continue}
       phase='hold';rest=seconds;aud.pause();break
      }
      paint(n,elapsed,!aud.paused&&!aud.ended)
     }
   }else if(run&&phase==='hold'){
     const delta=Math.min(rest,Math.max(0,now-tick)*rate/1000);
     waited+=delta;rest-=delta;progress();
     if(rest<=0){phase='voice';aud.play().catch(()=>{if(id===token&&run)fail()})}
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
 if(run){run=false;aud.pause();if(mode==='video')paint(clip,elapsed,false)}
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
 if(!seq.includes(n))return;stop();
 const Q=seq[seq.indexOf(n)-1];if(qa(Q)&&!(Q in memo.marks)){n=Q;offset=0}
 enter('video');shot=n;memo.last=n;save();quiz=null;
 vp.classList.toggle('quiz',qa(n));board._frame=null;board.innerHTML='<svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid meet"></svg>';sub.textContent='';

 speak(n,()=>{if(quiz){ui();controls(false)}else advance()},gap(n),offset);
}
function advance(){
 if(!memo.seen.includes(shot)){memo.seen.push(shot);save()}
 let i=seq.indexOf(shot)+1;
 if(i<seq.length)play(seq[i]);else{memo.done=true;save();home(true)}
}
function full(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function fs(leave=false){
 const target=full()?document:vp,fn=full()?document.exitFullscreen||document.webkitExitFullscreen:vp.requestFullscreen||vp.webkitRequestFullscreen;
 if(fn&&(!leave||full())){try{fn.call(target)?.catch(()=>{})}catch{}}
}
function start(n=seq[0],reset=false){
 
 if(reset){memo.seen=[];memo.marks={};memo.done=false;memo.last=seq[0];save()}
 if(location.hash!=='#video')history.pushState(null,'','#video');
 play(n);
}
function home(finished=false,push=true){
 vp.querySelector('.copybook')?.remove();stop();quiz=null;if(full())fs(true);
 zoom(false);enter('home');if(push&&location.hash!=='#lesson')history.pushState(null,'','#lesson');


 $('#score').innerHTML=finished?'<div class="grade">看完啦！</div>':'<small>' + pages + ' · 学习视频 '+clock(total)+'</small>';
 const area=$('#actions');area.replaceChildren();
 if(!finished)area.append(btn('继续播放',()=>start(memo.last),'pri'));
 area.append(btn('重新播放',()=>start(seq[0],true)));

}
$('#v0').onclick=()=>{if(!full())fs();start(memo.done?seq[0]:memo.last,memo.done)};
$('#vx').onclick=()=>home();
$('#vrs').onclick=()=>start(seq[0],true);
$('#vpp').onclick=toggle;
function skip(d){play(seq[Math.max(0,Math.min(seq.length-1,seq.indexOf(shot)+d))])}
$('#vpv').onclick=()=>skip(-1);$('#vnx').onclick=()=>skip(1);
$('#vcc').onclick=e=>e.currentTarget.classList.toggle('off',stage.classList.toggle('nocc'));
$('#vfs').onclick=()=>{const want=!full();fs();if(want)setTimeout(()=>{if(full())return;const tip=$('#vtip'),m='这个小窗口不能全屏，用 Safari 或 Chrome 打开就可以';tip.textContent=m;tip.hidden=false;setTimeout(()=>{if(tip.textContent===m)tip.hidden=true},5000)},900)};
for(let ev of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(ev,ui);
document.addEventListener('fullscreenerror',()=>{
 if(mode!=='video'||phase==='failed')return;
 const tip=$('#vtip');tip.textContent='浏览器未允许全屏，已铺满窗口';tip.hidden=false;
 setTimeout(()=>{if(tip.textContent==='浏览器未允许全屏，已铺满窗口')tip.hidden=true},2200)
});
if(!vp.requestFullscreen&&!vp.webkitRequestFullscreen)$('#vfs').hidden=true;
function zoom(on){
 vp.classList.toggle('zoom',on);
 $('#zoom').textContent=on?'−':'＋';$('#zoom').setAttribute('aria-label',on?'缩小白板':'放大白板')
}
$('#zoom').onclick=()=>zoom(!vp.classList.contains('zoom'));
function spot(x){
 const r=bar.getBoundingClientRect(),v=clamp((x-r.left)/r.width),time=total*v;
 let n=seq.filter(i=>at[i]<=time).pop();
 bar.style.setProperty('--p',v*100+'%');bar.querySelector('span').textContent=clock(time/rate)+'　'+chapter(n)[1];
 let offset=time-at[n];
 for(const [start,,duration] of D[n].holds){
  if(offset<=start)break;
  offset=Math.max(start,offset-duration)
 }
 return [n,Math.min(D[n].d-.1,offset)];
}
bar.onpointerdown=e=>{e.preventDefault();drag=true;bar.classList.add('dr');try{bar.setPointerCapture(e.pointerId)}catch{}spot(e.clientX);arm()};
bar.onpointermove=e=>{if(drag)spot(e.clientX)};
bar.onpointerup=e=>{if(drag){drag=false;bar.classList.remove('dr');play(...spot(e.clientX))}};
bar.onpointercancel=()=>{drag=false;bar.classList.remove('dr');progress();arm()};
function openMenu(m){
 menu.innerHTML='<h4>'+({ch:'目录',sp:'播放速度',vx:'老师的声音'})[m]+'</h4>';
 const add=(s,on,action)=>menu.append(btn(s,()=>{controls(false);action();ui()},on?'on':''));
 if(m==='ch')for(let [i,s] of chapters)add(s+'　'+clock(at[i]/rate),chapter(shot)[0]===i,()=>{play(i)});
 if(m==='sp')for(let v of RATES)add(v+' 倍',rate===v,()=>{aud.playbackRate=rate=v;progress()});
 if(m==='vx'){add('1 号声音',!aud.muted,()=>aud.muted=false);add('静音',aud.muted,()=>aud.muted=true)}
 menu.hidden=false;arm();
}
for(let b of document.querySelectorAll('[data-m]'))b.onclick=e=>{e.stopPropagation();openMenu(b.dataset.m)};
vp.addEventListener('click',e=>{
 if(mode!=='video'||vp.querySelector('.copybook')||e.composedPath().includes(menu))return;
 if(!menu.hidden){controls(false);return}
 if(e.composedPath().some(x=>x.matches?.('button,.v-q,.vscr,.vcover')))return;
 controls(!vp.classList.contains('ctl'));
});
vp.onpointermove=e=>{
 if(mode==='video'&&e.pointerType==='mouse'&&Math.abs(e.movementX)+Math.abs(e.movementY)>2&&(!quiz||e.clientY<95||e.clientY>innerHeight-95))controls(true)
};
addEventListener('keydown',e=>{
 if(mode!=='video')return;
 if(vp.querySelector('.copybook'))return;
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

// 点开字卡后原地停课，描写仅保留在这一次练习里。
board.addEventListener('pointerdown',ev=>{
 const z=ev.target.closest('[data-write]')?.dataset.write;if(!z)return;
 ev.preventDefault();ev.stopPropagation();let resume=run;if(run)toggle();controls(false);
 let panel=document.createElement('div');panel.className='copybook';panel.onclick=e=>e.stopPropagation();
 panel.innerHTML='<div>笔顺　'+strokeNames[z]+'</div><canvas width="460" height="460"></canvas><div>沿浅色字描一遍，注意笔画的位置。</div><div></div>';
 vp.append(panel);let c=panel.querySelector('canvas'),ctx=c.getContext('2d');
 function clear(){ctx.clearRect(0,0,460,460);ctx.strokeStyle='#ecc5b0';ctx.lineWidth=2;ctx.setLineDash([7,5]);ctx.beginPath();ctx.moveTo(230,0);ctx.lineTo(230,460);ctx.moveTo(0,230);ctx.lineTo(460,230);ctx.stroke();ctx.setLineDash([]);ctx.font='390px Kaiti SC,STKaiti,serif';ctx.textAlign='center';ctx.fillStyle='#e1e1dc';ctx.fillText(z,230,365);ctx.lineWidth=14;ctx.strokeStyle='#284c41';ctx.lineCap='round'}
 clear();const pos=e=>{let r=c.getBoundingClientRect();return [(e.clientX-r.left)*460/r.width,(e.clientY-r.top)*460/r.height]};
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...pos(e))};
 c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId)){ctx.lineTo(...pos(e));ctx.stroke()}};
 panel.lastChild.append(btn('重写',clear),'　',btn('返回课堂',()=>{panel.remove();if(resume)toggle()}));
});

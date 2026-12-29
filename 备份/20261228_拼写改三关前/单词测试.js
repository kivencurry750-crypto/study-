// 单词入口、听力测试、拼写测试
let mode='home',stage=1,tq=[],bads=new Set,cur=-1,lock=false,typed=[],tile=[],tries=0,nx;
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cnOf=w=>'<div class="tcn">'+w.pre+'<em>'+w.pos+'</em>'+w.full+w.note+'</div>',spk='<button class="tsnd" aria-label="再听一遍">'+SP+'</button>';
function home(){mode='home';clearTimeout(nx);hush();au.pause();$('#home').hidden=true;done=new Set;list=[];Q=[];bar();ty=null;bot.innerHTML='';
 mid.innerHTML=CM+'<div class="hm"><button data-m="card">'+pic(W[0])+'<b>单词卡</b><small>看图，听一听，点一点</small></button><button data-m="listen"><span class="ic">'+SP+'</span><b>听力测试</b><small>听声音，选中文</small></button><button data-m="spell"><span class="ic sp"><i>t</i><i>a</i><i>f</i></span><b>拼写测试</b><small>先学一学，再拼出来</small></button></div>';ty=$('.cm');
 mid.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>enter(b.dataset.m))}
// 拼写先从哪里开始：还有没学过的词，先“学一学”；都学过了，直接第一关
const first=d=>(d==='book'?W.filter(inBook):W.filter(w=>w.part===d)).every(w=>REC.get(w.w,'learn').good||REC.get(w.w,'sp1').good)?1:0;
function enter(m,d=deck){mode=m;if(m==='spell')stage=first(d);$('#home').hidden=false;begin(d)}
function test(){clearTimeout(nx);bads=new Set;done=new Set;
 if(mode==='spell'&&stage===2){const all=list;list=all.filter(i=>REC.sp2(W[i].w,W[i].part));if(!list.length){Q=[];bar();return lockPage()}}
 tq=mode==='spell'&&!stage?[...list]:mix(list);ask()}
const seg=()=>'<div class="seg" role="group" aria-label="选哪一关"><button data-s="0" aria-pressed="'+(stage===0)+'">学一学</button><button data-s="1" aria-pressed="'+(stage===1)+'">第一关<span> 点字母</span></button><button data-s="2" aria-pressed="'+(stage===2)+'">第二关<span> 自己打</span></button></div>',segOn=()=>mid.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{stage=+b.dataset.s;begin()});
function lockPage(){ty=null;bot.innerHTML='';mid.innerHTML='<div class="t">'+seg()+'<h2>第二关还没开</h2><p>一个单词在第一关拼对两次，学到第 5 天，就能来这里自己打。</p><button class="pa">家长打开第二关</button></div>';segOn();$('.pa').onclick=()=>{REC.setOpen();begin()}}
function ask(){clearTimeout(nx);sq++;hush();lock=false;tries=0;if(!tq.length)return tend();cur=tq[0];Q=[cur];bar();const w=W[cur];bot.innerHTML='';ty=null;
 if(mode==='listen'){const o=mix([cur,...mix(W.map((_,i)=>i).filter(i=>i!==cur&&W[i].full!==w.full)).slice(0,3)]);
  mid.innerHTML='<div class="t"><div class="face">'+spk+'</div><div class="op">'+o.map(i=>'<button data-o="'+i+'">'+W[i].full+'</button>').join('')+'</div></div>';
  mid.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>pick(b))}
 else if(!stage)return learn(w);
 else{typed=[];tile=[...w.w];if(stage===1)do tile=mix(tile);while(tile.join('')===w.w&&new Set(w.w).size>1);
  mid.innerHTML='<div class="t sp'+stage+'">'+seg()+'<div class="face">'+pic(w)+spk+'</div>'+cnOf(w)+(stage===1?ipaOf(w):'<div class="tip"><button class="tp">提示</button></div>')+'<div class="slot"></div><div class="key"></div></div>';segOn();ipaOn(w);if(stage===2)$('.tp').onclick=()=>{$('.tip').innerHTML=ipaOf(w);ipaOn(w)};draw()}
 $('.tsnd').onclick=()=>say(w);say(w)}
// 音标：一音一格，点哪格读哪个音
const ipaOf=w=>'<div class="ipa">'+sounds(w)+'</div>',ipaOn=w=>mid.querySelectorAll('.t .ipa .p').forEach(b=>b.onclick=()=>tap(w,+b.dataset.p));
// 和读音对不上的字母（不出声，或者不读平常的音），标红提醒
const RED={has:[2],love:[1,3],right:[2,3],dance:[4],face:[3],talk:[2],all:[0]},chunk=(w,i)=>{const k=w.sp.slice(0,i).reduce((n,x)=>n+x[0].length,0);return [...w.sp[i][0]].map((l,j)=>(RED[w.w]||[]).includes(k+j)?'<u>'+l+'</u>':l).join('')};
// 学一学：听整词 → 一个音一个音写 → 听着音，把字母块放回去
let sq=0;
const wait=ms=>new Promise(r=>setTimeout(r,ms)),heard=()=>new Promise(r=>{const t=setTimeout(ok,4000);function ok(){clearTimeout(t);au.removeEventListener('ended',ok);r()}au.addEventListener('ended',ok)});
async function learn(w){const me=++sq,on=()=>me===sq&&!!$('.learn'),n=w.sp.length,tipn=t=>$('.say').textContent=t;
 mid.innerHTML='<div class="t learn">'+seg()+'<div class="face">'+pic(w)+spk+'</div>'+cnOf(w)+ipaOf(w)+'<div class="bxs">'+w.sp.map((x,i)=>'<div class="p bx" data-p="'+i+'" style="--n:'+x[0].length+'"></div>').join('')+'</div><div class="say"></div><div class="key"></div></div>';segOn();ipaOn(w);$('.tsnd').onclick=()=>say(w);
 bot.innerHTML='<button class="ag">再看一遍</button><button class="sk">会了，跳过</button>';$('.ag').onclick=()=>{hush();au.pause();learn(w)};$('.sk').onclick=()=>{au.pause();tq.shift();done.add(cur);ask()};
 const bx=[...mid.querySelectorAll('.bx')],fill=i=>{bx[i].innerHTML='<b>'+chunk(w,i)+'</b>'},all=c=>bx.forEach(b=>b.classList.add(c));
 tipn('先听一听');say(w);await heard();await wait(500);if(!on())return;
 tipn('一个音，一个音写');
 for(let i=0;i<n;i++){fill(i);tap(w,i);await heard();await wait(550);if(!on())return}
 all('full');say(w);await heard();await wait(1100);if(!on())return;
 bx.forEach(b=>{b.innerHTML='';b.classList.remove('full')});
 if(n===1)return fin1();
 let at=0,o=[...w.sp.keys()];do o=mix(o);while(o.every((x,i)=>x===i));
 tipn('听音，把字母放回去');$('.key').innerHTML=o.map(i=>'<button data-c="'+i+'">'+chunk(w,i)+'</button>').join('');
 const cue=()=>{bx.forEach((b,i)=>b.classList.toggle('at',i===at));tap(w,at)};cue();
 mid.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{if(!on()||at>=n)return;
  if(+b.dataset.c!==at){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');return cue()}
  b.disabled=true;fill(at);at++;if(at<n)cue();else fin1()});
 function fin1(){hush();bx.forEach((b,i)=>{fill(i);b.classList.remove('at')});all('good');$('.key').innerHTML='';tipn((RED[w.w]?'红色的字母，要特别记':''));say(w);
  REC.put(w.w,w.part,'learn',true);tq.shift();done.add(cur);bar();next(RED[w.w]?2800:2000)}}
const next=ms=>{bot.innerHTML='<button class="nx">下一个</button>';$('.nx').onclick=ask;if(ms)nx=setTimeout(ask,ms)};
// 答对：不再出现；答错：记成还不熟，隔两个再考一次
function mark(ok){const w=W[cur];REC.put(w.w,w.part,mode==='listen'?'hear':'sp'+stage,ok,!bads.has(cur));tq.shift();if(ok)done.add(cur);else{bads.add(cur);tq.splice(Math.min(2,tq.length),0,cur)}bar()}
function pick(b){if(lock)return;lock=true;const w=W[cur],ok=+b.dataset.o===cur;b.classList.add(ok?'ok':'no');$('[data-o="'+cur+'"]').classList.add('ok');mid.querySelectorAll('[data-o]').forEach(x=>x.disabled=true);
 $('.face').innerHTML=pic(w)+'<div class="tw">'+w.w+'</div>'+spk;$('.tsnd').onclick=()=>say(w);mark(ok);say(w);next(ok?1800:0)}
function draw(c=''){const w=W[cur],n=w.w.length,k=$('.key');
 $('.slot').className='slot '+c;$('.slot').innerHTML=stage===1?[...w.w].map((_,i)=>'<button data-x="'+i+'" class="'+(typed[i]===undefined?'':'fill')+(c==='no'&&tile[typed[i]]!==w.w[i]?' bad':'')+'" aria-label="第 '+(i+1)+' 个字母">'+(typed[i]===undefined?'':tile[typed[i]])+'</button>').join(''):'<div class="ln">'+typed.join('')+'<i></i></div>';
 k.innerHTML=stage===1?tile.map((l,i)=>'<button data-t="'+i+'"'+(typed.includes(i)?' disabled':'')+'>'+l+'</button>').join(''):['qwertyuiop','asdfghjkl','zxcvbnm'].map((r,i)=>'<div>'+[...r].map(l=>'<button data-k="'+l+'">'+l+'</button>').join('')+(i===2?'<button data-k="-" class="wd" aria-label="退回一个">⌫</button>':'')+'</div>').join('')+'<div><button data-k="ok" class="go"'+(typed.length?'':' disabled')+'>好了</button></div>';
 $('.slot').querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{if(!lock&&typed[b.dataset.x]!==undefined){typed[b.dataset.x]=undefined;draw()}});
 k.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{if(lock)return;let i=0;while(typed[i]!==undefined)i++;typed[i]=+b.dataset.t;draw();if([...w.w].every((_,j)=>typed[j]!==undefined))judge([...w.w].map((_,j)=>tile[typed[j]]).join(''))});
 k.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>key(b.dataset.k))}
function key(l){if(lock||mode!=='spell'||stage!==2||!$('.ln'))return;if(l==='ok'){if(typed.length)judge(typed.join(''))}else{if(l==='-')typed.pop();else if(typed.length<12)typed.push(l);draw()}}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(/^[a-z]$/i.test(e.key))key(e.key.toLowerCase());else if(e.key==='Backspace')key('-');else if(e.key==='Enter'&&$('.ln')&&!lock){e.preventDefault();key('ok')}});
// 第一次拼错，标红，再试一次；还错，给出正确的
function judge(s){const w=W[cur],ok=s===w.w;lock=true;
 if(ok){draw('ok');mark(tries===0);say(w);return next(1800)}
 if(tries++===0){draw('no');nx=setTimeout(()=>{lock=false;typed=stage===1?typed.map((t,i)=>tile[t]===w.w[i]?t:undefined):[];draw()},1300);return}
 mark(false);$('.slot').className='slot ok';$('.slot').innerHTML=[...w.w].map(l=>'<button class="fill" disabled>'+l+'</button>').join('');$('.key').innerHTML='';say(w);next()}
function tend(){const b=[...bads];ty=null;Q=[];bar();const g=b.length?b:list,add=b.filter(i=>!inBook(W[i]));
 mid.innerHTML='<div class="end"><h1>看完啦！</h1>'+(b.length?'<p>这些词还不熟，点一点，再听一听</p>':'')+'<div class="grid">'+g.map(i=>'<button data-i="'+i+'"><svg viewBox="0 0 520 290" aria-hidden="true">'+W[i].svg+'</svg>'+W[i].w+'<small>'+W[i].cn+'</small></button>').join('')+'</div>'+(add.length?'<button class="addb">＋ 都加到单词本</button>':'')+'</div>';
 mid.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>say(W[x.dataset.i]));
 if(add.length)$('.addb').onclick=e=>{book=[...book,...add.map(i=>W[i].w)];try{localStorage.setItem(KEY+'-book',JSON.stringify(book))}catch{}e.currentTarget.textContent='✓ 已在单词本';e.currentTarget.disabled=true;bar()};
 bot.innerHTML='<button class="all">再来一遍</button>'+(mode==='listen'?'<button class="yes">去拼一拼</button>':!stage?'<button class="yes">去第一关</button>':'<button class="yes">回到单词</button>');$('.all').onclick=()=>begin();$('.yes').onclick=()=>{if(mode==='listen')enter('spell');else if(!stage){stage=1;begin()}else home()}}
$('#home').onclick=home;

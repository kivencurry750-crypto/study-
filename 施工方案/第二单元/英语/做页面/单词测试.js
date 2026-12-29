// 单词入口、听力测试、拼写测试
let mode='home',stage=1,tq=[],bads=new Set,cur=-1,lock=false,typed=[],tile=[],tries=0,nx;
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cnOf=w=>'<div class="tcn">'+w.pre+'<em>'+w.pos+'</em>'+w.full+w.note+'</div>',spk='<button class="tsnd" aria-label="再听一遍">'+SP+'</button>';
const PT=[['card','单词卡','看图，听一听，点一点'],['listen','听力测试','听声音，选中文'],['sp','拼读测试','把打乱的单词拼出来'],['sp1','按音拼写','发一个音的字母连在一起，把几个音排好'],['sp2','字母拼写','字母全部打乱，一个一个排好']],DK={A:'Part A',B:'Part B',book:'单词本'};
const title=(a,b)=>{$('#ttl').innerHTML=a+'<span>'+b+'</span>'};
// sub 是 'sp' 时是“拼读测试”里面那一页：按音拼写、字母拼写二选一
function home(sub){sub=sub==='sp'?'sp':'';mode=sub?'menu':'home';clearTimeout(nx);sq++;hush();au.pause();document.body.classList.add('hom');title(sub?'拼读测试':'英语',sub?DK[deck]:'单词');done=new Set;list=[];Q=[];bar();ty=null;bot.innerHTML='';
 const n=d=>d==='book'?book.length:W.filter(w=>w.part===d).length,box=a=>'<span class="ic">'+a.map(x=>'<i>'+x+'</i>').join('')+'</span>',ic={card:pic(W.find(w=>w.part===deck)||W[0]),listen:'<span class="ic">'+SP+'</span>',sp:box(['f','a','t']),sp1:box(['or','sh','t']),sp2:box(['o','t','s'])};
 mid.innerHTML='<div class="toc"><nav id="tabs" aria-label="选一组">'+Object.keys(DK).map(d=>'<button data-d="'+d+'" aria-pressed="'+(d===deck)+'"><b>'+DK[d]+'</b><span>'+n(d)+' 个词</span></button>').join('')+'</nav><section><h1>'+(sub?'拼读测试':'Unit 2<span>单词</span>')+'</h1><div class="ptl">'+PT.filter(([m])=>sub?/^sp\d/.test(m):!/^sp\d/.test(m)).map(([m,t,x])=>'<button class="pt" data-m="'+m+'">'+ic[m]+'<span><b>'+t+'</b><small>'+x+'</small></span><span class="pl"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg></span></button>').join('')+'</div></section></div>';
 if(!sub)table();document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>b.dataset.m==='sp'?home('sp'):enter(b.dataset.m));mid.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{deck=b.dataset.d;home(sub)})}
// 单词表：选好一组，先看到全部单词。“全部播放”从头依次读，读到哪行亮哪行；点小喇叭只读这个词，点这一行别的地方进它的单词卡
const PLAY='<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>',STOP='<svg viewBox="0 0 24 24"><rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor"/></svg>';
let playing=false;
function table(){const L=deckOf(deck);
 $('.toc section').innerHTML='<div class="lh"><h1>Unit 2<span>单词表</span></h1>'+(L.length?'<button class="pall"></button>':'')+'</div>'+(L.length?'<div class="wl">'+L.map(i=>{const w=W[i];return '<div class="wr" data-i="'+i+'"><button class="wo" aria-label="'+w.w+' 的单词卡">'+pic(w)+'<span class="wt"><b>'+w.w+'</b><i>/'+w.py+'/</i><small>'+(w.pos?'<em>'+w.pos+'</em>':'')+w.full+'</small></span></button><button class="ws" aria-label="听 '+w.w+'">'+SP+'</button></div>'}).join('')+'</div>':'<p class="wn">单词本还是空的。看单词卡时，点图片左上角的“＋ 加到单词本”，就会收到这里。</p>');
 bot.innerHTML=L.length?'<button class="yes" data-m="listen">听力测试</button><button class="all" data-m="sp">拼读测试</button>':'';
 if(!L.length)return;playing=false;
 const row=i=>$('.wr[data-i="'+i+'"]'),lit=i=>mid.querySelectorAll('.wr').forEach(x=>x.classList.toggle('on',+x.dataset.i===i)),btn=()=>{$('.pall').innerHTML=playing?STOP+'停止':PLAY+'全部播放'},halt=()=>{playing=false;sq++;au.pause();lit(-1);btn()};
 const one=async i=>{const me=++sq;lit(i);say(W[i]);await heard();if(me!==sq)return false;await wait(250);return me===sq};
 btn();
 $('.pall').onclick=async()=>{if(playing)return halt();playing=true;btn();for(const i of L){row(i).scrollIntoView({block:'nearest',behavior:'smooth'});if(!await one(i))return;lit(-1);const me=sq;await wait(650);if(me!==sq)return}halt()};
 mid.querySelectorAll('.ws').forEach(b=>b.onclick=async()=>{playing=false;btn();if(await one(+b.parentNode.dataset.i))lit(-1)});
 mid.querySelectorAll('.wo').forEach(b=>b.onclick=()=>enter('card',deck,+b.parentNode.dataset.i))}
// 单词里只有两种拼写：sp1 按音拼写、sp2 字母拼写，随时都能练。第几关、隔几天只在每日打卡里管（REC.can），自己打（stage 3）也留给打卡用
function enter(m,d=deck,at=-1){sq++;mode=m[0]==='s'?'spell':m;if(mode==='spell')stage=+m[2];document.body.classList.remove('hom');title(PT.find(x=>x[0]===m)[1],DK[d]);begin(d,at)}
function test(){clearTimeout(nx);bads=new Set;done=new Set;seen=[];cur=-1;
 tq=mix(list);ask()}
function ask(back){clearTimeout(nx);sq++;hush();if(back!==true&&cur>=0)seen.push(cur);ans=false;lock=false;tries=0;if(!tq.length)return tend();cur=tq[0];Q=[cur];bar();const w=W[cur];bot.innerHTML='';ty=null;
 if(mode==='listen'){const o=mix([cur,...mix(W.map((_,i)=>i).filter(i=>i!==cur&&W[i].full!==w.full)).slice(0,3)]);
  mid.innerHTML='<div class="t"><div class="face">'+spk+'</div><div class="op">'+o.map(i=>'<button data-o="'+i+'">'+W[i].full+'</button>').join('')+'</div></div>';
  mid.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>pick(b))}

 else{typed=[];tile=[...unit(w)];if(stage<3)do tile=mix(tile);while(tile.join('')===w.w&&new Set(tile).size>1);
  mid.innerHTML='<div class="t sp'+(stage<3?1:2)+(stage===1?' blk':'')+'"><div class="face">'+pic(w)+spk+'</div>'+cnOf(w)+(stage<3?ipaOf(w):'<div class="tip"><button class="tp">提示</button></div>')+'<div class="slot"></div><div class="key"></div></div>';ipaOn(w);if(stage===3)$('.tp').onclick=()=>{$('.tip').innerHTML=ipaOf(w);ipaOn(w)};draw()}
 $('.tsnd').onclick=()=>say(w);arrows();say(w)}
// 音标：一音一格，点哪格读哪个音
const ipaOf=w=>'<div class="ipa">'+sounds(w)+'</div>',ipaOn=w=>mid.querySelectorAll('.t .ipa .p').forEach(b=>b.onclick=()=>tap(w,+b.dataset.p));
// 和读音对不上的字母（不出声，或者不读平常的音），标红提醒
const RED={has:[2],love:[1,3],right:[2,3],dance:[4],face:[3],talk:[2],all:[0]},chunk=(w,i)=>{const k=w.sp.slice(0,i).reduce((n,x)=>n+x[0].length,0);return [...w.sp[i][0]].map((l,j)=>(RED[w.w]||[]).includes(k+j)?'<u>'+l+'</u>':l).join('')};
// 这一关要放回去的：第一关是发同一个音的字母块，后面是一个个字母
const unit=w=>stage===1?w.sp.map(x=>x[0]):[...w.w];
let sq=0,seen=[],ans=false;
// 左右翻页：往后跳过这个词，过会儿再出现；往前回到上一个词。都不算对错
const AR=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function arrows(){mid.insertAdjacentHTML('beforeend','<button class="back" aria-label="上一个"'+(seen.length?'':' disabled')+'>'+AR('M15 4l-8 8 8 8')+'</button><button class="back next" aria-label="下一个">'+AR('M9 4l8 8-8 8')+'</button>');
 $('.back').onclick=()=>{const i=seen.pop();if(i===undefined)return;au.pause();tq=[i,...tq.filter(x=>x!==i)];ask(true)};
 $('.next').onclick=()=>{au.pause();if(!ans){const i=tq.shift();if(!done.has(i))tq.push(i)}ask()}}
const wait=ms=>new Promise(r=>setTimeout(r,ms)),heard=()=>new Promise(r=>{const t=setTimeout(ok,4000);function ok(){clearTimeout(t);au.removeEventListener('ended',ok);r()}au.addEventListener('ended',ok)});
// 写完：一个音一个音读，字母和音标一起亮，最后读整词
async function read(w,auto){const me=++sq,on=()=>me===sq&&!!$('.bxs');next(0);await wait(auto?600:200);if(me!==sq||!$('.slot'))return;
 if($('.tip')){$('.tip').innerHTML=ipaOf(w);ipaOn(w)}
 $('.slot').outerHTML='<div class="bxs">'+w.sp.map((x,i)=>'<div class="p bx good" data-p="'+i+'" style="--n:'+x[0].length+'"><b>'+chunk(w,i)+'</b></div>').join('')+'</div>';$('.key').innerHTML='';
 for(let i=0;i<w.sp.length;i++){tap(w,i);await heard();await wait(420);if(!on())return}
 mid.querySelectorAll('.bx').forEach(b=>b.classList.add('full'));say(w);await heard();await wait(900);if(on()&&auto)ask()}
const next=ms=>{bot.innerHTML='<button class="nx">下一个</button>';$('.nx').onclick=()=>ask();if(ms)nx=setTimeout(ask,ms)};
// 答对：不再出现；答错：记成还不熟，隔两个再考一次
function mark(ok){const w=W[cur];REC.put(w.w,w.part,mode==='listen'?'hear':'sp'+stage,ok,!bads.has(cur));ans=true;tq.shift();if(ok)done.add(cur);else{bads.add(cur);tq.splice(Math.min(2,tq.length),0,cur)}bar()}
function pick(b){if(lock)return;lock=true;const w=W[cur],ok=+b.dataset.o===cur;b.classList.add(ok?'ok':'no');$('[data-o="'+cur+'"]').classList.add('ok');mid.querySelectorAll('[data-o]').forEach(x=>x.disabled=true);
 $('.face').innerHTML=pic(w)+'<div class="tw">'+w.w+'</div>'+spk;$('.tsnd').onclick=()=>say(w);mark(ok);say(w);next(ok?1800:0)}
function draw(c=''){const w=W[cur],U=unit(w),k=$('.key'),sz=x=>' style="--n:'+x.length+'"';
 $('.slot').className='slot '+c;$('.slot').innerHTML=stage<3?U.map((x,i)=>'<button style="--n:2" data-x="'+i+'" class="'+(typed[i]===undefined?'':'fill')+(c==='no'&&tile[typed[i]]!==U[i]?' bad':'')+'" aria-label="第 '+(i+1)+' 格">'+(typed[i]===undefined?'':tile[typed[i]])+'</button>').join(''):'<div class="ln">'+typed.join('')+'<i></i></div>';
 k.innerHTML=stage<3?tile.map((l,i)=>'<button'+sz(l)+' data-t="'+i+'"'+(typed.includes(i)?' disabled':'')+'>'+l+'</button>').join(''):['qwertyuiop','asdfghjkl','zxcvbnm'].map((r,i)=>'<div>'+[...r].map(l=>'<button data-k="'+l+'">'+l+'</button>').join('')+(i===2?'<button data-k="-" class="wd" aria-label="退回一个">⌫</button>':'')+'</div>').join('')+'<div><button data-k="ok" class="go"'+(typed.length?'':' disabled')+'>好了</button></div>';
 $('.slot').querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{if(!lock&&typed[b.dataset.x]!==undefined){typed[b.dataset.x]=undefined;draw()}});
 k.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{if(lock)return;let i=0;while(typed[i]!==undefined)i++;typed[i]=+b.dataset.t;draw();if(U.every((_,j)=>typed[j]!==undefined))judge(U.map((_,j)=>tile[typed[j]]).join(''))});
 k.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>key(b.dataset.k))}
function key(l){if(lock||mode!=='spell'||stage!==3||!$('.ln'))return;if(l==='ok'){if(typed.length)judge(typed.join(''))}else{if(l==='-')typed.pop();else if(typed.length<12)typed.push(l);draw()}}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(/^[a-z]$/i.test(e.key))key(e.key.toLowerCase());else if(e.key==='Backspace')key('-');else if(e.key==='Enter'&&$('.ln')&&!lock){e.preventDefault();key('ok')}});
// 第一次拼错，标红，再试一次；还错，给出正确的
function judge(s){const w=W[cur],ok=s===w.w;lock=true;
 if(ok){draw('ok');mark(tries===0);if(tries)return read(w,true);say(w);return next(1800)}   // 一次写对只读整词，写错过才按音读一遍
 if(tries++===0){draw('no');nx=setTimeout(()=>{lock=false;typed=stage<3?typed.map((t,i)=>tile[t]===unit(w)[i]?t:undefined):[];draw()},1300);return}
 mark(false);read(w,false)}
function tend(){const b=[...bads];ty=null;Q=[];bar();const g=b.length?b:list,add=b.filter(i=>!inBook(W[i]));
 mid.innerHTML='<div class="end"><h1>看完啦！</h1>'+(b.length?'<p>这些词还不熟，点一点，再听一听</p>':'')+'<div class="grid">'+g.map(i=>'<button data-i="'+i+'"><svg viewBox="0 0 520 290" aria-hidden="true">'+W[i].svg+'</svg>'+W[i].w+'<small>'+W[i].cn+'</small></button>').join('')+'</div>'+(add.length?'<button class="addb">＋ 都加到单词本</button>':'')+'</div>';
 mid.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>say(W[x.dataset.i]));
 if(add.length)$('.addb').onclick=e=>{book=[...book,...add.map(i=>W[i].w)];try{localStorage.setItem(KEY+'-book',JSON.stringify(book))}catch{}e.currentTarget.textContent='✓ 已在单词本';e.currentTarget.disabled=true;bar()};
 bot.innerHTML='<button class="all">再来一遍</button>'+'<button class="yes">'+(mode==='listen'?'拼读测试':stage===1?'字母拼写':'回到单词')+'</button>';$('.all').onclick=()=>begin();$('.yes').onclick=()=>{if(mode==='listen')home('sp');else if(stage===1)enter('sp2');else home()}}
$('#home').onclick=()=>{if(mode==='home')location.href='../../../新界面预览/主页_全部课程.html#en2';else home(mode==='spell'?'sp':'')};
const FE=document.documentElement;$('#full').hidden=!(FE.requestFullscreen||FE.webkitRequestFullscreen);$('#full').onclick=()=>{const d=document;d.fullscreenElement||d.webkitFullscreenElement?(d.exitFullscreen||d.webkitExitFullscreen).call(d):(FE.requestFullscreen||FE.webkitRequestFullscreen).call(FE)};

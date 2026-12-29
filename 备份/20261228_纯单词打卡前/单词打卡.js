// 单词视频：教一个词，马上打卡一个词。由 单词教读打卡.py 放进网页
const MICP='<rect x="-17" y="-52" width="34" height="58" rx="17" fill="#fff"/><path d="M-29 -14v8a29 29 0 0 0 58 0v-8M0 24v22M-19 46h38" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>';
const micPic=(x,y,k=1)=>'<g class="flymic" transform="translate('+x+' '+y+') scale('+k+')"><circle r="74" fill="#e2574c" stroke="#fff" stroke-width="6"/>'+MICP+'</g>';
const bigWord=(w,y,z,on)=>{const W=wid(w.w,1)*z;return (on?box(450-W/2-22,y-z*.62,W+44,z*1.28,'#ffd75a',ORG,22,4):'')+en(450,y,w.w,z,{c:VIO,w:800})};
Object.assign(K,{
 // 老师读：读到时单词亮起来
 rd({w},r,t){const W=WORDS[w],on=t>=r.on[0]-.05&&t<=r.on[1]+.12;return frm([240,8,420,236])+art(W.pic[0],W.pic[1],[250,14,400,224])+bigWord(W,322,104,on)+zh(450,424,W.cn,38)},
 // 递话筒：话筒从老师手边飞过来
 mic({w},r,t){const W=WORDS[w],q=smooth((t-o_at(r,'话筒')+.1)/.7);return frm([60,24,300,190])+art(W.pic[0],W.pic[1],[68,30,284,178])+en(620,96,W.w,Math.min(104,440/wid(W.w,1)),{c:VIO,w:800})+zh(620,184,W.cn,34)+art('ng',[200,95,480,606],[704,276,186,226])+(q>0?micPic(-60+510*q,440-120*q-70*Math.sin(q*pi),.45+.55*q):'')},
 fin({},r,t){return t>=o_at(r,'去看')?zh(450,190,'看完啦！',84,VIO)+pill(450,300,'去看课文吧',36)+zh(450,452,CREDIT,17,'#8a8078'):K.cards({},r,t)+WORDS.map((w,i)=>{const row=i<4?0:i<8?1:2,n=[4,4,3][row],k=i-[0,4,8][row],x=450-n*104+k*208+6,y=8+row*164,v=smooth((t-.3-i*.13)/.25);return memo.mic?.[w.w]&&v?g('<circle cx="'+(x+176)+'" cy="'+(y+20)+'" r="19" fill="#1f8a45"/><path d="M'+(x+167)+' '+(y+20)+'l7 8 12 -15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',v):''}).join('')}
});
// 话筒：只录在网页里，马上放给孩子听；不保存，不上传
const MK=(()=>{let sm=null,cx=null,live=null,au=new Audio();
 const off=()=>{sm?.getTracks().forEach(t=>t.stop());sm=null};
 return{kill(){const m=live;live=null;if(m){m.dead=1;clearInterval(m.iv);try{m.rec?.stop()}catch{}}au.onended=au.onerror=null;au.pause();off()},
  play(u){au.pause();au.src=u;return new Promise(r=>{au.onended=()=>r(true);au.onerror=()=>r(false);au.play().catch(()=>r(false))})},
  stop(){live?.end?.()},
  async rec(level){this.kill();const m=live={bits:[]};
   if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return {err:1};
   try{const s=await navigator.mediaDevices.getUserMedia({audio:true});if(m.dead){s.getTracks().forEach(t=>t.stop());return {dead:1}}sm=s}catch{return m.dead?{dead:1}:{err:1}}
   cx=cx||new (window.AudioContext||window.webkitAudioContext)();cx.resume?.();
   const an=cx.createAnalyser(),src=cx.createMediaStreamSource(sm),b=new Float32Array(1024);an.fftSize=1024;src.connect(an);
   m.rec=new MediaRecorder(sm);m.rec.ondataavailable=e=>e.data.size&&m.bits.push(e.data);
   const done=new Promise(r=>m.rec.onstop=r);let heard=0,last=0,low=.006,t0=performance.now();
   m.end=()=>{clearInterval(m.iv);if(m.rec.state!=='inactive')m.rec.stop()};
   // 读完停 1.2 秒自动结束；一直没声音 6 秒结束；最长 8 秒
   m.iv=setInterval(()=>{an.getFloatTimeDomainData(b);const v=Math.sqrt(b.reduce((a,x)=>a+x*x,0)/1024),n=performance.now();if(n-t0<250)low=Math.min(.03,Math.max(low,v*2.2));if(v>low){heard++;last=n}level(Math.min(1,v*9));if(heard>2?n-last>1200:n-t0>6000)m.end();if(n-t0>8000)m.end()},50);
   m.rec.start();await done;src.disconnect();if(m.dead)return {dead:1};live=null;off();
   return {url:URL.createObjectURL(new Blob(m.bits,{type:m.rec.mimeType})),quiet:heard<3}
  }}})();
function micAsk(n){
 const W=WORDS[lesson.mic[n]],q=quiz={done:false};let mine=null,busy=0;
 vp.classList.add('quiz');controls(false);ui();board.querySelector('.flymic')?.remove();
 const box=document.createElement('div');box.className='micbox';
 box.innerHTML='<p></p><div><button type="button" class="mb" aria-label="话筒"><svg viewBox="-80 -80 160 160"><circle r="74" fill="#e2574c"/>'+MICP+'</svg></button></div><div class="mr"></div>';board.append(box);
 const P=box.querySelector('p'),M=box.querySelector('.mb'),R=box.querySelector('.mr'),ok=()=>q===quiz,say=s=>P.textContent=s;
 const teacherWord=()=>MK.play(W.snd);
 const buttons=()=>{R.replaceChildren(btn('听老师读',async()=>{if(busy)return;await teacherWord()}));if(mine)R.append(btn('听我读的',()=>{if(!busy)MK.play(mine)}));if(q.done)R.append(btn(n===lesson.last?'全部打卡完':'下一个词',()=>{if(busy)return;MK.kill();advance()},'pri'))};
 const good=()=>{q.done=true;memo.mic={...memo.mic,[W.w]:1};save();box.classList.add('ok');say('✓ '+W.w+' 打卡成功！想再读一次，就再点话筒');buttons();ui()};
 M.onclick=async()=>{
  if(busy===1)return MK.stop();if(busy)return;busy=1;tell('act');box.classList.remove('ok');box.classList.add('on');say('请读：'+W.w+'　（读完等一下，或再点一下话筒）');R.replaceChildren();
  const r=await MK.rec(v=>M.style.setProperty('--v',v));M.style.setProperty('--v',0);box.classList.remove('on');if(!ok()||r.dead)return;
  if(r.err){busy=0;say('话筒没有打开。先大声读一遍，读好了点绿色按钮');buttons();if(!q.done)R.append(btn('我读好了',good,'pri'));return}
  if(r.quiet){busy=0;say('没有听到声音，再点一次话筒，大声读');buttons();return}
  mine=r.url;busy=2;say('听听你读的……');await MK.play(mine);if(!ok())return;say('再听听老师读的……');await teacherWord();if(!ok())return;busy=0;good()
 };
 say('点一下话筒，读：'+W.w);buttons()
}

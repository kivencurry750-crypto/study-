H='/Users/yulan/测试/三下预习/备份/英语打卡生成脚本/环球旅行/'
import shutil,os
for n in('app.js','page.html'):
    b=H+n.replace('.','_改两遍和绘本录音前.')
    if not os.path.exists(b): shutil.copy(H+n,b)
rd=lambda n:open(H+n.replace('.','_改两遍和绘本录音前.'),encoding='utf8').read()
def sub(s,a,b):
    assert s.count(a)==1,(a[:70],s.count(a)); return s.replace(a,b)
s=rd('app.js')
# 1 听音选词：没选之前读两遍，一选一拖就停，选完不再读
s=sub(s,"const say=async()=>{const t=own;mic.classList.remove('pls');const ok=await play(W[STEP[p].k][3]);if(ok&&t===own&&!STEP[p].b)mic.classList.add('pls');};",
"""let sy=0;const quiet=()=>{sy++;hush();};
 // 听音选词没选之前读两遍；quiet() 一叫就停，后面不再读
 const say=async()=>{const t=own,y=++sy,live=()=>t===own&&y===sy&&pl.isConnected;mic.classList.remove('pls');const ok=await play(W[STEP[p].k][3]);if(!ok||!live())return;if(!STEP[p].b)return mic.classList.add('pls');await wait(1100);if(live()&&!busy&&!g)play(W[STEP[p].k][3]);};""")
s=sub(s,"if(busy||!STEP[p].b)return;busy=true;const t=own,E=","if(busy||!STEP[p].b)return;busy=true;quiet();const t=own,E=")
s=sub(s,"await play('_right');if(!live())return;await play(W[k][3]);if(!live())return;await wait(600);if(!live())return;","await play('_right');if(!live())return;await wait(900);if(!live())return;")
s=sub(s,"const at2=(ms,fn)=>{const t=own;later(ms,()=>t===own&&fn());};","const at2=(ms,fn)=>{const t=own;later(ms,()=>t===own&&!busy&&!g&&fn());};")
s=sub(s,"busy=false;at2(300,say);return;}","busy=false;at2(700,say);return;}")
s=sub(s,"sk.onclick=say;\n","sk.onclick=()=>{if(!busy)say();};\n")
s=sub(s,"let g=null;pl.onpointerdown","pl.onpointerdown"); s=sub(s,"let p=-1,busy=false,miss=0,own=0;","let p=-1,busy=false,miss=0,own=0,g=null;")
s=sub(s,"y=HY+(e.clientY-g.y)/g.k;pl.style.left","y=HY+(e.clientY-g.y)/g.k;if(!g.q&&Math.hypot(x-HX,y-HY)>5){g.q=1;quiet();}pl.style.left")
s=sub(s,"t?land(t):put(HX,HY);};\n $('#pv').onclick=()=>set(p-1)","t?land(t):put(HX,HY);};\n $('#pv').onclick=()=>set(p-1)")
# 2 绘本：一句一录
i=s.index("const walk=async(b,m)=>"); j=s.index(" $$('.bt .w').forEach(w=>w.onclick",i)
i=s.rindex('\n',0,i)+1; k=s.rindex(" const light=",0,i)
s=s[:k]+r""" // 一页一句：先听，再录这一句；录完能回听、能重录，然后才轮到下一页
 let pn=0,job=0;const REC=[];
 const lit=(n,m=-1)=>$$('.bt .l').forEach(e=>{const on=+e.dataset.n===n;[...e.querySelectorAll('.w')].forEach((w,i)=>w.classList.toggle('on',on&&i===m));});
 const btns=()=>{const r=REC[pn];$('#bar').innerHTML=`<button type="button" class="bb" id="li">${A.I.spk}先听</button><button type="button" class="bb main" id="rd">${A.step.s}<span>${r?'重录':'录这一句'}</span></button>`+(r?`<button type="button" class="bb" id="hb"><svg viewBox="0 0 28 28"><path d="M8 4L23 14L8 24Z"/></svg>听我读的</button><button type="button" class="bb main" id="ok">${pn?'去盖章':'下一句'}</button>`:`<button type="button" class="bb" id="sk2">先去盖章</button>`);
  $('#li').onclick=listen;$('#rd').onclick=rec;if(r){$('#hb').onclick=mine;$('#ok').onclick=()=>turn(pn+1);$('#rd').classList.remove('main');}else $('#sk2').onclick=()=>show(4);};
 const stop=()=>{job++;hush();MIC.stop();$('.str')?.remove();lit(-1);$$('#bar .bb').forEach(b=>b.classList.remove('on','rec'));$('.wav').classList.remove('on');return job;};
 const turn=n=>{if(n<0)return show(2,T.length-1);if(n>1)return show(4);stop();pn=n;$('#dm').style.left=n?'100px':'640px';$('#pg').textContent=n+1;$$('.bt').forEach((e,i)=>e.classList.toggle('cur',i===n));btns();};
 const listen=async()=>{const t=stop(),r=run,L=BOOK[pn][0].split(' ').length;$('#li').classList.add('on');tip('绘本的声音还没录，先看读到哪里亮哪里');for(let i=0;i<L;i++){lit(pn,i);await wait(480);if(t!==job||r!==run)return;}stop();};
 const rec=async()=>{if($('#rd').classList.contains('rec'))return MIC.stop();const t=stop(),r=run,n=pn,b=$('#rd');ctx();b.classList.add('rec');b.lastChild.textContent='读完点一下';
  const x=await MIC.start(v=>{if(t===job&&r===run)$('.wav').classList.toggle('on',v);});if(t!==job||r!==run)return;$('.wav').classList.remove('on');
  if(!x.url){btns();return tip(x.no?'麦克风没打开，请在浏览器里允许使用麦克风':'没听到声音，靠近一点再读一次');}
  REC[n]&&URL.revokeObjectURL(REC[n]);REC[n]=x.url;btns();const d=document.createElement('div');d.className='str';d.style.cssText=`left:${n?820:270}px;top:430px`;d.innerHTML=A.star.repeat(3);st.append(d);play('_right');};
 const mine=async()=>{const t=stop(),r=run;$('#hb').classList.add('on');await MIC.play(REC[pn]);if(t===job&&r===run)stop();};
"""+s[j:]
a=s.index(' <button type="button" class="bb" id="li" style'); b=s.index('`;',a)
s=s[:a]+' <div id="dm"></div><div class="cnt">绘本<b><span id="pg">1</span><i>/8</i></b></div><div id="bar"></div><div class="wav" style="left:1100px;top:642px">${WAV}</div>'+s[b:]
# 收尾：默认第一页，左右键先翻句子
a=s.index("book.t=setTimeout(()=>d.remove(),2600);});}"); L=len("book.t=setTimeout(()=>d.remove(),2600);});}")
s=s[:a+L-1]+"\n $('#dm').onclick=()=>turn(pn?0:1);$('#pv').onclick=()=>turn(pn-1);$('#nx').onclick=()=>turn(pn+1);turn(0);}"+s[a+L:]
s=sub(s,"// 4 绘本：一个跨页",r"""// 真的录音：说完停 1.4 秒自动结束，最长 10 秒；不存盘，离开页面就没了
const MIC=(()=>{let cur0=null,au=null,no=0;return{
 stop(){no++;au?.pause();au=null;cur0?.();},
 async start(on){const me=++no;let sm;try{sm=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});}catch(e){return{no:1};}
  const off=()=>sm.getTracks().forEach(t=>t.stop());if(me!==no){off();return{};}
  const m=new MediaRecorder(sm),ch=[],an=ctx().createAnalyser(),src=ctx().createMediaStreamSource(sm),bf=new Float32Array(1024);src.connect(an);an.fftSize=1024;m.ondataavailable=e=>e.data.size&&ch.push(e.data);
  let heard=0,last=0,t0=performance.now(),floor=.006;on(true);
  return new Promise(res=>{const iv=setInterval(()=>{an.getFloatTimeDomainData(bf);const v=Math.sqrt(bf.reduce((a,x)=>a+x*x,0)/1024),n=performance.now();if(n-t0<250)floor=Math.max(floor,v*2.2);floor=Math.min(floor,.03);if(v>floor){heard++;last=n;}if(heard>3&&n-last>1400||n-t0>10000)end();},50);
   const end=()=>{if(m.state!=='inactive')m.stop();};cur0=end;
   m.onstop=()=>{clearInterval(iv);cur0=null;src.disconnect();off();on(false);res(heard>3?{url:URL.createObjectURL(new Blob(ch,{type:m.mimeType}))}:{});};m.start();});},
 play(u){au=new Audio(u);const a=au;return new Promise(r=>{a.onended=a.onpause=a.onerror=r;a.play().catch(r);});}};})();
// 4 绘本：一个跨页""")
s=sub(s,"function show(i,arg){hush();run++;","function show(i,arg){hush();run++;if(MIC)MIC.stop();")
open(H+'app.js','w',encoding='utf8').write(s)
p=rd('page.html')
p=sub(p,".gl{position:absolute;",""".bt{z-index:3}.bt .w.on{background:#ffe08a}.bt:not(.cur) .nw{border-color:transparent}
#dm{position:absolute;top:97px;width:540px;height:523px;background:#fffdf6;opacity:.66;z-index:4;cursor:pointer;transition:left .25s}
#bar{position:absolute;left:0;right:0;top:640px;display:flex;justify-content:center;gap:22px}#bar .bb{position:static}.bb.main{background:var(--or);color:#fff}.bb.main svg path{stroke:#fff}.bb.rec{background:#e0533d!important;color:#fff}
#hb svg path{fill:var(--ink)}#hb.on svg path{fill:#fff}
.gl{position:absolute;""")
open(H+'page.html','w',encoding='utf8').write(p)

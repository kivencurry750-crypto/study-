import json,base64,re
R='/Users/yulan/测试/三下预习/'; L=R+'英语音库/'
b=lambda f:'data:audio/'+('mp4' if f.endswith('a') else 'mpeg')+';base64,'+base64.b64encode(open(f,'rb').read()).decode()
W={ # 每块：[字母, 音标, 音库编号, 要不要记住]
'where':[['wh','w','w'],['ere','er','air',1]],
'from':[['f','f','f'],['r','r','r'],['o','ʌ','u',1],['m','m','m']],
'about':[['a','ə','uh'],['b','b','b'],['ou','aʊ','ow'],['t','t','t']],
'China':[['Ch','tʃ','ch'],['i','aɪ','ai'],['n','n','n'],['a','ə','uh']],
'Canada':[['C','k','k'],['a','æ','ae'],['n','n','n'],['a','ə','uh'],['d','d','d'],['a','ə','uh']],
'today':[['t','t','t'],['o','ə','uh',1],['d','d','d'],['ay','eɪ','ei']],
'teacher':[['t','t','t'],['ea','iː','ee'],['ch','tʃ','ch'],['er','ər','er']],
'student':[['s','s','s'],['t','t','t'],['u','uː','oo'],['d','d','d'],['e','ə','uh'],['n','n','n'],['t','t','t']],
'UK':[['U','juː','zm-U'],['K','keɪ','zm-K']],
'USA':[['U','juː','zm-U'],['S','es','zm-S'],['A','eɪ','zm-A']]}
json.dump({'说明':'每块：[字母, 音标（美式）, 音库编号, 1=这块要记住]。UK、USA 按字母读。声音文件是同一文件夹里的“编号.m4a”。字母名的编号前面有 zm-。','words':W},open(L+'单词拆法.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
V=R+'英语视频新录/'
D={'teacher':{'zh':'老师','w':b('py/teacher0.mp3'),'b':W['teacher']},'from':{'zh':'来自，从……来','w':b(R+'英语新录/e48.mp3'),'b':W['from']}}
for k,z,f in (('where','在哪里',R+'英语新录/e66.mp3'),('about','关于；大约',R+'英语新录/e76.mp3'),('UK','英国',V+'v44.mp3'),('China','中国','py/China0.mp3'),('Canada','加拿大','py/Canada0.mp3'),('USA','美国',V+'v45.mp3'),('today','今天','py/today0.mp3'),('student','学生','py/student0.mp3')): D[k]={'zh':z,'w':b(f),'b':W[k]}
S={x[2]:b(L+x[2]+'.m4a') for d in D.values() for x in d['b']}
sv=open(R+'英语课本重画图/人物-teacher 老师.svg',encoding='utf-8').read()
sv=re.sub(r'<svg [^>]*?viewBox="[^"]*" width="\d+" height="\d+"','<svg xmlns="http://www.w3.org/2000/svg" viewBox="-160 24 1000 700"',sv,1)
D['teacher']['p']='<div class="bb">'+sv+'</div>'
D['from']['p']=open('py/from.svg',encoding='utf-8').read()
D['where']['p']='<svg viewBox="20 10 160 130"><path d="M24 100L74 84L126 104L176 86V124L126 138L74 120L24 134Z" fill="#a9d79a" stroke="#5f9a50" stroke-width="2"/><path d="M100 112C76 82 68 66 68 48A32 32 0 0 1 132 48C132 66 124 82 100 112Z" fill="#e0452b"/><circle cx="100" cy="46" r="21" fill="#fff"/><text x="100" y="59" font-size="36" font-weight="700" text-anchor="middle" fill="#e0452b">?</text></svg>'
for k in ('about','today'): D[k]['p']=open(f'py/{k}.svg',encoding='utf-8').read()
for k,f in (('UK','地标-UK 英国'),('China','地标-China 中国'),('Canada','地标-Canada 加拿大'),('USA','地标-USA 美国'),('student','人物-张鹏 侧身')):
    D[k]['p']=re.sub(r'(<svg [^>]*?viewBox="[^"]*") width="\d+" height="\d+"',r'\1',open(R+f'英语课本重画图/{f}.svg',encoding='utf-8').read(),1)
H='''<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>单词拼读样子</title><style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:#f1ebfc;color:#2b2438;font:18px/1.5 -apple-system,"PingFang SC",system-ui,sans-serif;font-feature-settings:"ss07";display:flex;flex-direction:column;align-items:center;padding:16px}
button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}button:focus-visible{outline:3px solid #1d4ed8;outline-offset:3px}
nav{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-bottom:14px}nav button{border:2px solid #7440c4;background:#fff;color:#7440c4;font-weight:700;padding:6px 16px;border-radius:999px;min-height:44px}nav button[aria-pressed=true]{background:#7440c4;color:#fff}
main{width:min(760px,100%);background:#fff;border:4px solid #7440c4;border-radius:24px;padding:18px;text-align:center}
.pic{height:clamp(130px,30vh,250px);display:flex;justify-content:center}.pic>svg{height:100%;max-width:100%}.bb{height:100%;aspect-ratio:10/7;background:#4e6659;border-radius:14px;overflow:hidden}.bb svg{width:100%;height:100%;display:block}
.r{display:flex;justify-content:center;align-items:flex-start}.w{margin-top:12px}.w button{border:0;background:none;position:relative;font-weight:700;font-size:clamp(46px,12vw,104px);line-height:1.15;color:#7440c4;padding:0 .05em;border-radius:14px}
.w .on{background:#ffd95c;color:#4a2391}.w .k{border-bottom:5px dotted #b45309;border-radius:14px 14px 0 0}
.i{gap:clamp(4px,1.4vw,10px);margin-top:22px;align-items:center;font-size:clamp(26px,6vw,40px)}.i button{border:0;background:#f6eedd;border-radius:12px;min-width:min(1.9em,9vw);min-height:1.7em;padding:0 .25em}.i .on{background:#ff8f3a;color:#2b1400}.i span{color:#6b6478}
.zh{font-size:26px;font-weight:700;margin:14px 0 2px}.n{min-height:28px;color:#8a4207;font-weight:600}
.c{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:10px}.c button{border:0;border-radius:999px;padding:10px 24px;font-weight:700;min-height:48px;background:#7440c4;color:#fff}.c #go{width:72px;height:72px;padding:0;display:grid;place-items:center;border-radius:50%}
p{max-width:760px;color:#574f66;text-align:center}</style></head><body><nav></nav><main><div class="pic"></div><div class="r w"></div><div class="r i"></div><div class="zh"></div><div class="n" aria-live="polite"></div><div class="c"><button id="go" aria-label="听老师拼一遍"><svg viewBox="0 0 24 24" width="36" height="36" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 5.8a9 9 0 0 1 0 12.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div></main><p>点喇叭，听老师从头拼一遍。点一块字母或音标，只听这一个音。</p><script>
const D=__D__,S=__S__,$=s=>document.querySelector(s);let cur=Object.keys(D)[0],run=0,au=null;
const wait=ms=>new Promise(r=>setTimeout(r,ms)),play=u=>new Promise(r=>{if(au){au.pause();au.fin()}const a=au=new Audio(u);a.fin=r;a.onended=r;a.onerror=r;a.play().catch(r)});
const lit=a=>document.querySelectorAll('[data-i]').forEach(e=>e.classList.toggle('on',a.includes(+e.dataset.i)));
const note=t=>$('.n').textContent=t||(D[cur].b.some(x=>x[3])?'虚线这一块要记住：'+D[cur].b.filter(x=>x[3]).map(x=>x[0]+' 在这里读 /'+x[1]+'/').join('，'):'');
const one=async i=>{const me=++run;lit([i]);note();await play(S[D[cur].b[i][2]]);if(me===run){await wait(250);if(me===run)lit([])}};
const whole=async()=>{const me=++run;lit(D[cur].b.map((_,i)=>i));note();await play(D[cur].w);if(me===run)lit([])};
const teach=async()=>{const me=++run,b=D[cur].b,all=b.map((_,i)=>i),ok=()=>me===run;note();for(let i=0;i<b.length;i++){lit([i]);await play(S[b[i][2]]);if(!ok())return;await wait(300);if(!ok())return}lit(all);await play(D[cur].w);if(!ok())return;lit([]);note('轮到你读');await wait(2500);if(!ok())return;note();lit(all);await play(D[cur].w);if(ok())lit([])};
const show=k=>{run++;if(au){au.pause();au.fin()}cur=k;const d=D[k];$('nav').innerHTML=Object.keys(D).map(x=>`<button aria-pressed="${x===k}" data-w="${x}">${x}</button>`).join('');$('.pic').innerHTML=d.p;$('.w').innerHTML=d.b.map((x,i)=>`<button data-i="${i}" class="${x[3]?'k':''}" aria-label="${x[0]} 的音">${x[0]}</button>`).join('');$('.i').innerHTML='<span>/</span>'+d.b.map((x,i)=>`<button data-i="${i}" aria-label="音标 ${x[1]}">${x[1]}</button>`).join('')+'<span>/</span>';$('.zh').textContent=d.zh;note()};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.w)show(b.dataset.w);else if(b.dataset.i)one(+b.dataset.i);else if(b.id==='go')teach()});show(cur);
</script></body></html>'''
open(R+'shikan-yingyu-pindu.html','w',encoding='utf-8').write(H.replace('__D__',json.dumps(D,ensure_ascii=False).replace('</','<\\/')).replace('__S__',json.dumps(S)))

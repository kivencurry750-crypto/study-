window.__say=()=>{const w=[...document.querySelectorAll('.walk.ckin')].pop();if(!w)return '';const t=x=>w.querySelector(x)?.textContent;
if(w.querySelector('.cdq'))return ({"My name's ...":"My name's Kevin.","I'm from ..., China.":"I'm from Beijing, China.","I'm ...":"I'm nine."})[t('.q2')]||'';
if(w.querySelector('.pks.say')){const x=(window.__pl||[]).at(-1)?.replace(/^张鹏：/,'').replace(/\u200d/g,'')||'';if(window.__wrong)return "I'm from China name";return /name\?$/.test(x)?"My name's Kevin.":/new here/.test(x)?'Me too!':/old/.test(x)?"I'm ten.":"I'm from Beijing, China."}
if(w.querySelector('.bks'))return [...w.querySelectorAll('.bks span')].map(x=>x.textContent).join(' ');
if(w.querySelector('.pht'))return ({'告诉他你几岁':"I'm nine.",'最后问她几岁了':'How old are you?','告诉他你的名字':"My name's Kevin.",'告诉他你是新来的':"I'm new here.",'告诉他你来自哪里':"I'm from Beijing, China.",'反问他：你呢？':'What about you?','问她叫什么名字':"What's your name?",'告诉她，你也是新来的':'Me too!','问她从哪里来':'Where are you from?','告诉她你来自哪里':"I'm from Beijing, China."})[t('.ph1')]||'';
return (w.querySelector('.tkn.on .tx')||w.querySelector('.we'))?.textContent||''};
if(!window.__nod){const s0=document.createElement('script');s0.src='d2.js?'+Date.now();document.head.append(s0)}
const u0=UNITS.find(x=>x.id==='en1');window.__run=id=>{__log.length=__of.length=0;window.__t0=Date.now();startNode(u0,u0.lessons[0].id+':'+id,true)};
window.__st=(n=5)=>({sec:Math.round((Date.now()-__t0)/1000),n:__log.length,last:__log.slice(-n),of:__of,err:__err});
// 假话筒：一段声音，前后留白，试录音拼接
{let ac;navigator.mediaDevices.getUserMedia=async()=>{ac=ac||new AudioContext();const d=ac.createMediaStreamDestination(),o=ac.createOscillator(),g=ac.createGain();g.gain.value=.05;o.connect(g).connect(d);o.start();return d.stream}}
window.__chain=async ids=>{window.__res=[];for(const id of ids){document.querySelectorAll('.walk').forEach(w=>w.remove());__run(id);const t=Date.now();while(Date.now()-t<170000){await new Promise(r=>setTimeout(r,500));if(document.querySelector('.walk.ckin .wend')&&Date.now()-t>3000)break}__res.push({id,sec:Math.round((Date.now()-t)/1000),n:__log.length,of:[...new Set(__of)].slice(0,6),end:__log.at(-1)?.slice(0,60)})}__res.push('ALL')};


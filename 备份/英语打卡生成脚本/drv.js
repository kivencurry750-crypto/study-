window.__log=[];window.__of=[];window.__drv&&clearInterval(__drv);
(()=>{let last='',same=0;const vis=b=>b&&b.offsetParent&&!b.disabled;
window.__drv=setInterval(()=>{if(window.__hold)return;const w=[...document.querySelectorAll('.walk')].pop();if(!w)return;
const s=w.innerText.replace(/\s+/g,' ').slice(0,260);
if(s!==last){last=s;same=0;__log.push(s);
 const big=[...w.querySelectorAll('*')].filter(e=>e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY)).map(e=>e.className+':'+e.scrollHeight+'>'+e.clientHeight);if(big.length)__of.push(big.join(',')+' @ '+s.slice(0,60));return}
if(++same<5)return;same=0;
if(w.classList.contains('fin'))return;
const cf=[...w.querySelectorAll('button')].filter(vis).find(b=>/^(确认|继续|下一题|知道了)$/.test(b.innerText.trim()));if(cf)return cf.click();const bs=[...w.querySelectorAll('.wact button, .wbtn button, #tn, #gn')].filter(vis);
const nx=bs.find(b=>/下一|说完了|看成绩|直接读|接着说|记好了|继续/.test(b.innerText));
if(nx)return nx.click();
const op=[...w.querySelectorAll('.q button, .opts button, [data-j]')].filter(vis);if(op.length){const o=op.find(b=>b.matches('[data-j]'))||op[Math.floor(Math.random()*op.length)];return o.click()}
if(bs.length)bs[0].click();
},250)})();

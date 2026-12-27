window.fitAll=async()=>{const u=UNITS.find(x=>x.id==='en1'),out=[];let n=0;
location.hash='#en1-map';await new Promise(r=>setTimeout(r,500));document.querySelectorAll('.walk').forEach(x=>0);
previewOn();startNode(u,'l2:gy',true);await new Promise(r=>setTimeout(r,5000));
const w=[...document.querySelectorAll('.walk')].pop(),p=w.querySelector('.wpap');stopSay();
const S=[...new Set(u.lessons.flatMap(l=>(l.data||[]).filter(d=>d.type==='dialog').flatMap(d=>d.lines.map(x=>x[1]+'|'+x[2]))))];
const res='<span class="stars pop"><i class="y"></i></span><p>读得很准</p><div class="row"><button class="cbtn wh">再录一次</button><button class="cbtn">下一句</button></div>';
for(const s of S){const[en,zh]=s.split('|');const k=w.querySelector('.kl');k.className='kl '+(en.length>48?'solo long':'solo');k.querySelector('.we').textContent=en;const z=k.querySelector('.wz');z.hidden=false;z.textContent=zh;n++;if(p.scrollHeight>p.clientHeight+2)out.push([en,p.scrollHeight-p.clientHeight])}
return JSON.stringify([innerWidth,innerHeight,n,out])}

import os,json,base64
D=os.path.dirname(os.path.abspath(__file__))+'/'; h=open(D+'人物新样.html',encoding='utf-8').read(); css=h[h.index('<style>')+7:h.index('</style>')]
im={k:'data:image/jpeg;base64,'+base64.b64encode(open(D+f'底图/{k}_空.jpg','rb').read()).decode() for k in('数学','物理')}
open(D+'包子一和饺子丙.html','w',encoding='utf-8').write('<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>包子一和饺子丙</title><style>'+css+'.sc{grid-template-columns:repeat(2,1fr)}.two{justify-content:center;gap:8%}.fc.two svg{width:min(42%,300px)}@media(max-width:700px){.sc{grid-template-columns:1fr}}</style></head><body><main><h1>包子一和饺子丙</h1><p>点图可以放大。上面两个并排看，下面放进同样的画面里比。现在的课还没有换。</p><div id="x"></div></main><script>'+open(D+'人物.js',encoding='utf-8').read()+open(D+'包子.js',encoding='utf-8').read()+'const IM='+json.dumps(im)+''';
const put=(h,x,y,w,c='')=>h.replace('<svg ',`<svg class="${c}" style="left:${x/12.8}%;top:${y/7.2}%;width:${w/12.8}%" `);
const B=m=>BZ('甲',1,m),J=m=>CH('丙','j',m),B3=m=>BZ('丙',1,m);
const sc=(f,v)=>`<div class="sc">${['数学','物理'].map(n=>`<button class="s" aria-label="${n}画面，点一下放大"><img src="${IM[n]}" alt="">${n==='数学'?put(CH(v,'t','think'),6,356,269)+put(f('talk'),1050,404,219,'tk'):put(f('talk'),24,434,188,'tk')+put(CH(v,'t','smile'),1068,434,188)}</button>`).join('')}</div>`;
const row=(f)=>['smile','talk','think','smile2'].map(f).join('');
const sec=(t,d,x)=>`<section><h2>${t}</h2><p>${d}</p>${x}</section>`;
document.querySelector('#x').innerHTML=sec('两个放在一起','左边包子一，右边饺子丙。',`<div class="fc two">${B('smile')}${J('smile')}</div>`)
+sec('包子一　配汤圆甲','深棕粗描边。',`<div class="fc">${CH('甲','t','smile')}${row(B)}</div>`+sc(B,'甲'))
+sec('饺子丙　配汤圆丙','浅棕细描边。',`<div class="fc">${CH('丙','t','smile')}${row(J)}</div>`+sc(J,'丙'))
+sec('包子一　也换成丙的淡色细线','线条和颜色一样，只比样子。',`<div class="fc">${CH('丙','t','smile')}${row(B3)}</div>`+sc(B3,'丙'));
document.querySelectorAll('.s').forEach(b=>b.onclick=()=>b.classList.toggle('big'));addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.big')?.classList.remove('big')});
</script></body></html>''')

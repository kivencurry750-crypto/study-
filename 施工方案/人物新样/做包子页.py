import os,json,base64
D=os.path.dirname(os.path.abspath(__file__))+'/'; h=open(D+'人物新样.html',encoding='utf-8').read(); css=h[h.index('<style>')+7:h.index('</style>')]
im={k:'data:image/jpeg;base64,'+base64.b64encode(open(D+f'底图/{k}_空.jpg','rb').read()).decode() for k in('数学','物理')}
open(D+'包子新样.html','w',encoding='utf-8').write('<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>把饺子换成包子</title><style>'+css+'.sc{grid-template-columns:repeat(2,1fr)}@media(max-width:700px){.sc{grid-template-columns:1fr}}</style></head><body><main><h1>把饺子换成包子</h1><p>点图可以放大。汤圆用的是甲的样子。现在的课还没有换。</p><div id="x"></div></main><script>'+open(D+'人物.js',encoding='utf-8').read()+open(D+'包子.js',encoding='utf-8').read()+'const IM='+json.dumps(im)+''';
const T=[[1,'包子一　小揪揪','头顶一个小揪揪，褶子从中间散开，有手有脚。'],[2,'包子二　坐在小蒸笼里','同一个包子，坐在小蒸笼里，没有手脚。'],[3,'馒头（对比）','光溜溜的，只靠蝴蝶结和汤圆区分。']];
const put=(h,x,y,s,c='')=>h.replace('<svg ',`<svg class="${c}" style="left:${x/12.8}%;top:${y/7.2}%;width:${s/12.8}%" `);
const A={数学:k=>put(CH('甲','t','think'),6,356,269)+put(BZ('甲',k,'talk'),1050,404,219,'tk'),物理:k=>put(BZ('甲',k,'talk'),24,434,188,'tk')+put(CH('甲','t','smile'),1068,434,188)};
document.querySelector('#x').innerHTML=T.map(([k,t,d])=>`<section><h2>${t}</h2><p>${d}</p><div class="fc">${CH('甲','t','smile')}${['smile','talk','think','smile2'].map(m=>BZ('甲',k,m)).join('')}</div><div class="sc">${Object.keys(A).map(n=>`<button class="s" aria-label="${n}画面，点一下放大"><img src="${IM[n]}" alt="">${A[n](k)}</button>`).join('')}</div></section>`).join('');
document.querySelectorAll('.s').forEach(b=>b.onclick=()=>b.classList.toggle('big'));addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.big')?.classList.remove('big')});
</script></body></html>''')

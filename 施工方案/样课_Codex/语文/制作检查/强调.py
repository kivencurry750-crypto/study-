from pathlib import Path
exec(Path('修图.py').read_text().split("edit('淡彩")[0])
edit('分镜.js',[
 ("const word=(k,v,x,y,z=48,c=ink,end=null,lit=v)=>show(k,line(v,x,y,z,on(k)?lit:'',c),end);","""// 前后两次读词很近时，前一个高亮在下一个词起音前结束。
 const nextCue=({9:{书上:'赶紧',赶紧:'跑去'},16:{荷叶:'比作'},20:{冒出来:'换成'},40:{画家:'大自然'},41:{姿势:'再看'},42:{仿佛:'跟着'}}[n]||{});
 const word=(k,v,x,y,z=48,c=ink,end=null,lit=v)=>show(k,line(v,x,y,z,on(k)&&(!nextCue[k]||t<time(nextCue[k]))?lit:'',c),end);"""),
 ("on(time('后鼻音')+.8,.78)","on(time('后鼻音')+.62,.55)"),("on('后鼻音',.78)","on('后鼻音',.61)"),
 ("if(n===11){\n   o=art(pond(),376,117,.75)+word('头一句','开了不少了',200,220,52)","if(n===11){\n   o=show('不少',art(pond(),376,117,.75))+show(0,line('开了不少了',200,220,52,on('不少')?'不少':''))"),
 ("if(n===15)o+=title","if(n===15)o+=title"),
 ("word('书上','课文',190,115,35,red)","word('书上','课文',190,115,35,red,null,'')"),
 ("'H22'","'H22'") if False else ("'M410 93 Q174 355 500 292'","'M410 93 C148 240 305 344 500 292'"),
 ("if(n===22)o+=word('小泡泡'","if(n===22)o+=word('小泡泡'"),
 ("on('两条线'","on('两条线'") if False else ("'M198 92 Q91 226 232 413'","'M198 92 Q91 226 232 413'"),
 ("if(n===6&&on(i?'骨在':'儿跟'))lit=i?'骨':'儿';","if(n===6&&on(i?'骨在':'儿跟',i?1.4:.77))lit=i?'骨':'儿';if(n===6&&i&&on(time('儿跟')+.77,.85))lit='儿';")
])
edit('分镜下.js',[
 ("let x=267+466*i,txt=i?'涨':'胀',hl=i?on('三点水')||on('区别',3):both?on('区别',3):on('月字旁',3);","""let x=267+466*i,txt=i?'涨':'胀';
     const hl=both?(i?on('三点水',1.22)||on(time('区别')+.85,1.5):on('区别',.85)):on('月字旁',3);
     let rhs=both&&on(time('右边')+.87*i,.86);"""),
 ("let glyph=tx(txt,x,242,201);","let glyph=tx(txt,x,242,201);"),
 ("+g(glyph,'',1)+g(box(x-97","+g(box(x+(i?3:-25),147,i?97:125,193,'#ffe066','none',10),'',+rhs)+glyph+g(box(x-97"),
 ("word('也很美','也很美',699,52,54,ink,null,'也')","show('也很美',line('也很美',699,52,54,on('也很美',1.33)||on('也”稍稍')?'也':''))"),
 ("if(n===23)o+=show(0,g(P(),' ',1-f('有的',.8)))","if(n===23)o+=g(pic(g(u('water')+u('lowPads')+lotus(413,156,1.27,2,'open')+u('highPads'),xy(-107,-28,1.24))),'',1-f('有的',.8))"),
 ("'闻到','看见','想象','最后'","0,'看见','想象','最后'"),
 ("o=art(g(scenery,'',1-far)+g(pond({frame:border,zoom:z}),'',far),100,n===39||n===40?18:95,1);","""let pos=n===39?95-77*f(0,.82):n===40?18:n===41?18+77*f(0,.82):95;
   o=art(g(scenery,'',1-far)+g(pond({frame:border,zoom:z}),'',far),100,pos,1);"""),
 ("if(n===41)o+=word","if(n===41)o+=show('再看',outline(303,234,178,118),'那一朵')+show('那一朵',outline(708,244,168,141),'最后')+word"),
 ("o=P({wind:f('微风',1),solo:true,t,zoom:","o=P({over:g(rep(7,i=>u('petal',408,442,2.25,i*26-78,3.28)),'',1-f(0,.98)),wind:f('微风',1),solo:true,t,zoom:"),
 ("if(n===45)o=P({wind:1-f('风过去',2.9),t:t+D[44].d+gap(44)})+word(0,'一池的荷花',326,54,50)+word('静静地','静静地',702,54,53,green);","if(n===45)o=P({wind:1-f('风过去',2.9),t:t+D[44].d+gap(44)})+word(0,'一池的荷花',326,54,50)+show('静静地',tx('静静地',702,54,53,green,on('静静地')||on('~静静地')));"),
 ("o=P({rise:f('冒出来',4.4),wind:w,t})","o=P({rise:f('冒出来',4.4),wind:w,t})"),
 ("line('也很美',699,52,54,on('也很美',1.33)||on('也”稍稍')","line('也很美',699,52,54,on('也很美',1.33)||on('也”稍稍')")
])
edit('播放.js',[
 ("b.classList.toggle('sel',j===(isPic?q.choice:q.selected))","b.classList.toggle('sel',!q.done&&j===(isPic?q.choice:q.selected))"),
 ("q.done=true;render();","q.done=true;if(!isPic)for(let b of $('.pair').children)b.classList.remove('hint');render();"),
 ("if(q.done)mark(b,i===j);","if(q.done)mark(b,i===j);"),
 ("""if(n===30){
   $('.v-q p span').innerHTML=t<3.4?'<span class="hint">小莲蓬</span>':'小莲蓬　<span class="hint">往前读</span>';""","""if(n===30){
   let hint=$('.v-q p span');
   if(t>=.52)hint.innerHTML=t<3.4?'<span class="hint ringword">小莲蓬</span>':'小莲蓬　<span class="hint">往前读</span>';"""),
 ("b.classList.toggle('hint',i===(t>=4.81?1:0));","b.classList.toggle('hint',t>=1.3&&i===(t>=4.81?1:0));")
])
edit('外壳.html',[('.hint{color:#b44128}', '.hint{color:#b44128}.ringword{padding:.05em .35em;border:.08em solid currentColor;border-radius:50%}')])
exec(Path('构建.py').read_text())

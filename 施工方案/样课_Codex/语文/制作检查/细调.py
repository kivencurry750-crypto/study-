from pathlib import Path
exec(Path('修图.py').read_text().split("edit('淡彩")[0])
edit('组装.py',[
 ('exec(Path(\'构建.py\').read_text())','''exec(Path('构建.py').read_text())'''),
 ("Path('播放.js').write_text(src)",'''src=src.replace("aud.onerror=fail;","""aud.onerror=fail;
 // 系统暂停音频时，画面、口形和播放键也切到暂停。
 aud.onpause=()=>{
  if(id===token&&run&&phase==='voice'&&aud.paused&&!aud.ended&&aud.currentTime>0&&aud.duration-aud.currentTime>.05){
   run=false;animate(n,elapsed,false);controls(true);ui();
  }
 };""").replace("if(!seq.includes(n))return;","""if(!seq.includes(n))return;
 if((n===31||n===50)&&!(n-2 in memo.marks)){n-=2;offset=0}""")
src=src.replace("q.done=true;render();","q.done=true;render();").replace("if(quiz===q)play(n+2)","if(quiz===q&&mode==='video')play(n+2)")
src=src.replace("if(location.hash==='#video'){stop();enter('cover')}","if(location.hash==='#video'){stop();quiz=null;enter('cover')}")
Path('播放.js').write_text(src)''')])
edit('分镜.js',[
 ("xy(-107,-52,1.24)","xy(-107,-28,1.24)"),("Q221 349 492 281","Q174 355 500 292"),("e(492,281,6,6,red)","e(500,292,6,6,red)"),
 ("rise=n===20?0:n===21?.16*f('长着花',.9)+.84*f('冒出来',3.6):1","rise=n===20?0:n===21?.28*f('长着花',.9)+.72*f('冒出来',3.6):1"),
 ("let scene=u('water')+u('lowPads')+(no?'':part)+u('highPads')+over;","let scene=u('water')+u('lowPads')+(no?'':part)+u('highPads')+over;"),
 ("if(n===3&&on(h,2.2))lit=i?'胀':'挨';","if(n===3&&on(h,2.2))lit=i?'胀':'挨';")
])
edit('分镜下.js',[
 ("u('fish',-85+965*b,388+19*Math.sin(b*8),1.8,10*Math.cos(b*9))","g(p('M-30 350 Q160 320 387 363 T840 345 V465 H-30Z',pigment('pondWash'))+p('M89 389 h82 M300 413 h155 M670 402 h80','none','#f4ffff',3)+u('fish',-85+1040*b,397+8*Math.sin(b*8),1.47,9*Math.cos(b*9)),'',f('小鱼',.51)*(1-f('小鱼',.6,3.12)))"),
 ("if(n===23)o+=show(0,g(P(),' ',1-f('有的',.8)))","if(n===23)o+=show(0,g(P(),' ',1-f('有的',.8)))"),
 ("if(i===0&&n<=25)","if(i===0&&n<=25)"),
 ("o=rep(both?2:1,i=>{","o=rep(both?2:1,i=>{"),
 ("let glyph=tx(txt,x,242,201);","let glyph=tx(txt,x,242,201);"),
 ("x-97,147,i?56:74,193","x-97,147,i?56:74,193"),
 ("word('两手'","word('两手'") if False else ("on('区别',3)","on('区别',3)")
])
edit('验证.cjs',[
 ("await snap('封面');await click('#v0');let prior=0;","await snap('封面');await ev(()=>{aud.muted=true});await click('#v0');let prior=0;"),
 ("if(prior!==n)","if(b==='video'&&a==='voice'&&await ev(()=>aud.paused&&!aud.ended&&aud.currentTime>0)){console.log('外部暂停',n,k);await ev(()=>{if(!run)toggle();else aud.play()})}\n   if(prior!==n)")
])
exec(Path('组装.py').read_text())

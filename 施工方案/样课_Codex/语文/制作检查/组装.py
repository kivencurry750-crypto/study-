from pathlib import Path
p=Path('../../数学/制作检查/播放.js').read_text()
def cut(a,b):return p[p.index(a):p.index(b,p.index(a)+1)]
src=cut('const $','const seq').replace("girl=$('.girl'),","").replace("数学下一课/录音/A","样课_配音/荷花录音/H").replace('sx2.oral.lesson1','yw1.hehua.lesson3')
src+="""
$('#collection').innerHTML=assets+masks;
const seq=Array.from({length:57},(_,i)=>i+1).filter(i=>i!==30&&i!==49);
const chapters=[[1,'开场'],[3,'会认字 · 易错拼音带读'],[7,'第 1 段 · 追着花香跑'],[11,'第 2 段 · 荷叶和白荷花'],[29,'课中小题 1'],[32,'第 2 段 · 看图背诵'],[36,'第 3 段 · 一池荷花像一幅画'],[42,'第 4 段 · 站到荷花中间'],[48,'课中小题 2'],[51,'第 4 段 · 默读想象'],[53,'第 5 段 · 回到池边'],[55,'形近字 · 看偏旁'],[57,'小结']];
const gap=n=>({2:1.2,3:1.25,4:1.25,5:1.25,6:1.5,7:1.6,9:1.5,11:1.6,12:1.3,15:2,16:1.7,17:2,20:1.5,22:3,23:1,24:1.6,25:1.5,28:1,32:5,34:4,35:2,36:2,39:2,41:4,44:1.8,45:1.7,47:2.5,51:4,53:1.5,57:1.4}[n]??.35);
"""
src+=cut('const at=', '// 同一句').replace('i===42||i===46','i===29||i===48').replace(',practice=0','')
src+=Path('互动.js').read_text()
src+=cut('function stop','function ask').replace('lastPaint=-1;','').replace("girl.classList.remove('speak');","").replace("$('#work').hidden=view!=='work';","").replace("$('#return').hidden=view==='home';","").replace("board.innerHTML='';","board._frame=null;board.innerHTML='<svg viewBox=\"0 0 1000 560\"></svg>';").replace("let i=seq.indexOf(shot)+1;","if(retry&&[31,50].includes(shot)){if(retry.length)play(retry.shift());else home(true);return}let i=seq.indexOf(shot)+1;")
src+=cut('function full','function work').replace('[42,46]','[29,48]').replace(" $('#headline').textContent=finished?'本课小结 · 课中小题':'口算除法';","").replace('第 10～11 页','第 6～7 页').split(" area.append(btn('课本上的题")[0]+'}\n'
src+=cut("$('#v0').onclick","addEventListener('popstate'")
src+="""
addEventListener('popstate',()=>{
 if(location.hash==='#video'){stop();enter('cover')}
 else home(memo.done,false);
});
addEventListener('pagehide',stop);
ui();progress();
"""
src=src.replace("if(mode==='work')explain();else ","").replace("if(mode==='work')$('#act').firstChild.textContent=run?'暂停讲解':'继续听';","").replace('else {controls(!run);ui()}','controls(!run);ui()').replace("mode==='work'?1:rate","rate").replace("else{$('#count').textContent='原音还没录好';$('#act').firstChild.textContent='重试声音'}","")
src=src.replace("aud.onerror=fail;","""aud.onerror=fail;
 // 系统暂停音频时，画面、口形和播放键也切到暂停。
 aud.onpause=()=>{
  if(id===token&&run&&phase==='voice'&&aud.paused&&!aud.ended&&aud.currentTime>0&&aud.duration-aud.currentTime>.05){
   run=false;animate(n,elapsed,false);controls(true);ui();
  }
 };""").replace("if(!seq.includes(n))return;","""if(!seq.includes(n))return;
 if((n===31||n===50)&&!(n-2 in memo.marks)){n-=2;offset=0}""")
src=src.replace("q.done=true;render();","q.done=true;render();").replace("if(quiz===q)play(n+2)","if(quiz===q&&mode==='video')play(n+2)")
src=src.replace("if(location.hash==='#video'){stop();enter('cover')}","if(location.hash==='#video'){stop();quiz=null;enter('cover')}")
Path('播放.js').write_text(src)
exec(Path('构建.py').read_text())

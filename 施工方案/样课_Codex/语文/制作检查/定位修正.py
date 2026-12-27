from pathlib import Path
exec(Path('修图.py').read_text().split("edit('淡彩")[0])
edit('外壳.html',[("media-src 'self' file:;","media-src 'self' file: blob:; connect-src 'self';")])
edit('播放.js',[
 ("function speak(n,end,delay=0,offset=0){","""const seekSources=new Map();
function speak(n,end,delay=0,offset=0){"""),
 (" aud.src=path(n);aud.defaultPlaybackRate=rate;aud.playbackRate=rate;",""" // 本机静态服务没有分段读取功能。拖进一句中间时，先把这一小段读到内存里。
 if(offset>0&&location.protocol!=='file:'&&!seekSources.has(n)){
   phase='loading';paint(n,offset);ui();
   fetch(path(n)).then(r=>{if(!r.ok)throw Error(r.status);return r.blob()}).then(b=>{
    if(!seekSources.has(n))seekSources.set(n,URL.createObjectURL(b));
    if(token===id)speak(n,end,delay,offset);
   }).catch(()=>{if(id===token)speak(n,end,delay,0)});
   return;
 }
 aud.src=seekSources.get(n)||path(n);aud.defaultPlaybackRate=rate;aud.playbackRate=rate;"""),
 ("if(phase==='idle')return;","if(phase==='idle'||phase==='loading')return;"),
 ("$('#vpp').disabled=!!quiz&&phase==='idle';","$('#vpp').disabled=phase==='loading'||!!quiz&&phase==='idle';"),
 ("elapsed=aud.currentTime;paint(n,elapsed,!aud.paused&&!aud.ended);","if(!offset||aud.readyState>=2){elapsed=aud.currentTime;paint(n,elapsed,!aud.paused&&!aud.ended)}"),
 ("if(phase==='idle'||phase==='loading')return;","if(phase==='idle'||phase==='loading')return;")
])
edit('互动检查.js',[
 ("await ev(()=>aud.currentTime=aud.duration-.21);await expect(()=>quiz?.ready,4000)","await expect(()=>quiz?.ready,13500)"),
 ("await ev(()=>aud.currentTime=aud.duration-.25);await expect(()=>mode==='home')","await expect(()=>mode==='home',16600)"),
 ("aud.currentTime>.2","aud.currentTime>1.0"),
 ("console.log('拖动',await state())","console.log('拖动',await state(),await ev(()=>[aud.currentTime,total*.28-at[shot]]))")
])
edit('静检.sh',[('python3 组装.py','python3 构建.py')])
exec(Path('构建.py').read_text())

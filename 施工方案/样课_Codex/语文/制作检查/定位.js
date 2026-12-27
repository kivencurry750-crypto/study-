await ev(()=>aud.muted=true);await click('#v0');await wait(400);
let data=()=>ev(()=>[shot,phase,aud.currentTime,aud.duration,aud.paused,aud.readyState,aud.seekable.length,aud.seekable.length&&aud.seekable.end(0),aud.buffered.length&&aud.buffered.end(0),run,quiz?.ready]);
await ev(()=>play(16,6.3));await wait(500);console.log('定位',await data());
await ev(()=>play(29));await wait(460);console.log('题目',await data());
await ev(()=>aud.currentTime=aud.duration-.21);for(let i=0;i<7;i++){await wait(400);console.log(await data())}

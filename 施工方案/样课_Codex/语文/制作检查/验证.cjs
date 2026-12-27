const {chromium}=require('playwright'),fs=require('fs');
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--disable-sync','--no-first-run','--mute-audio','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost']});
try{
const page=await browser.newPage({viewport:{width:1440,height:780}});
const ev=(fn,arg)=>page.evaluate(fn,arg);
const wait=ms=>page.waitForTimeout(ms), click=s=>page.locator(s).first().click({timeout:4500});
await page.route('**/*',r=>new URL(r.request().url()).origin==='http://localhost:18765'?r.continue():r.abort());
page.on('pageerror',e=>console.log('ERROR',e.message,e.stack)); page.on('console',msg=>{if(msg.type()==='error')console.log('ERROR',msg.text().slice(0,240))});
page.on('response',r=>{if(!r.ok())console.log('FAIL',r.status(),r.url())});
let r=await page.goto('http://localhost:18765/施工方案/样课_Codex/语文/语文荷花_Codex.html');
console.log(r.status(),await ev(()=>[total,keys,document.title]));
let snap=async name=>page.screenshot({path:name+'.jpg',quality:86});
if(process.argv[2]==='play'){
 await snap('封面');await ev(()=>{aud.muted=true});await click('#v0');let prior=0;
 for(let j=0;j<3400;j++){
   let [n,a,b,c,d,k,r,m]=await ev(()=>[clip,phase,mode,quiz?.ready,quiz?.tries.length,elapsed,aud.playbackRate,memo]);
   if(j%24===0)console.log("tick",Date.now(),n,a,k,await ev(()=>[aud.currentTime,aud.duration,aud.paused,aud.readyState,run,document.visibilityState]));
   if(b==='video'&&a==='voice'&&await ev(()=>aud.paused&&!aud.ended&&aud.currentTime>0)){console.log('外部暂停',n,k);await ev(()=>{if(!run)toggle();else aud.play()})}
   if(prior!==n){console.log(Date.now(),n,a,b,k,r);prior=n}
   if(b==='video'&&a==='idle'&&!c&&!d||a==='failed')throw Error('录音失败');
   if(b==='home'){console.log('完成',m);await snap('成绩');break}
   if(c){
    await snap('通播题'+n);
    if(n===29||n===30)await click('.o button[value="'+(d?1:2)+'"]');
    else{for(let i=0;i<2;i++){await click('.cards button[value="'+(1-i)+'"]');await click('.pair button:nth-child('+(i+1)+')')}}
    await click('.submit');await wait(350);await snap('通播反馈'+n)
   }
   await wait(350);
 }
}else{
 await eval('(async()=>{'+fs.readFileSync(process.argv[2],'utf8')+'})()')
}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

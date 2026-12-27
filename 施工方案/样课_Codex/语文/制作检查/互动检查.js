const assert=require('node:assert/strict');
const state=()=>ev(()=>[mode,shot,clip,phase,run,rate,full(),document.querySelectorAll('.wrong').length,document.querySelectorAll('.right').length]);
const wake=async()=>{await page.mouse.move(1330,120);await page.mouse.move(1100,20);await wait(240)};
const expect=async(fn,t=5000)=>page.waitForFunction(fn,null,{timeout:t});
const endClip=async()=>{await expect(()=>aud.readyState>=2&&phase==='voice'&&!aud.paused);await expect(()=>quiz?.ready,13500)};
const pic=async n=>{await click('.o button[value="'+n+'"]');await click('.submit')};
const pair=async flip=>{for(let i=0;i<2;i++){await click('.cards button[value="'+(flip?1-i:i)+'"]');await click('.pair button:nth-child('+(i+1)+')')}await click('.submit')};
const go=async n=>{await ev(n=>play(n),n);await endClip();await wait(270)};
await ev(()=>{aud.muted=true;window.played=[];aud.addEventListener('play',()=>played.push(clip))});
await click('#v0');await wait(880);console.log('播放',await state());assert(await ev(()=>aud.currentTime>.1));
await wake();await click('#vpp');await wait(200);console.log('暂停',await state());assert(await ev(()=>!run&&aud.paused));
await snap('按钮');await click('#vfs');await wait(370);console.log('退出全屏',await state());await click('#vfs');await wait(300);console.log('全屏',await state());await click('#vfs');
await click('#vcc');assert(await ev(()=>stage.classList.contains('nocc')));await click('#vcc');
await click('#vsb');await page.locator('#vmenu button').filter({hasText:'1.5 倍'}).first().click();assert(await ev(()=>rate===1.5));
await wake();await click('[data-m="ch"]');await snap('目录');await page.locator('#vmenu button').filter({hasText:'第 4 段'}).first().click();await wait(400);console.log('目录',await state());
assert(await ev(()=>shot===42));await wake();await click('#vpv');await wait(300);assert(await ev(()=>shot===41));await wake();await click('#vnx');await wait(300);assert(await ev(()=>shot===42));
await wake();let r=await page.locator('#vpg').boundingBox();await page.mouse.move(r.x+r.width*.75,r.y+14);await page.mouse.down();await page.mouse.move(r.x+r.width*.28,r.y+14,{steps:8});await page.mouse.up();await wait(550);console.log('拖动',await state(),await ev(()=>[aud.currentTime,total*.28-at[shot]]));assert(await ev(()=>shot>10&&shot<22&&aud.currentTime>1.0));
await wake();await click('#vx');assert(await ev(()=>mode==='home'&&aud.paused));await snap('返回');await click('#actions .pri');await wait(520);console.log('继续',await state());await wake();await click('#vrs');await wait(380);assert(await ev(()=>shot===1));await page.goBack();await wait(260);console.log('浏览器后退',await state());await page.locator('#actions button').filter({hasText:'重新播放'}).first().click();await wait(490);assert(await ev(()=>shot===1&&run));
console.log('按钮通过。存储键',await ev(()=>Object.keys(localStorage)));
for(let n of [29,48]){
 for(let trial=0;trial<3;trial++){
  await ev(()=>{played.length=0});await go(n);
  let order=await ev(()=>quiz.order);
  console.log('题号、首错次数、选项顺序',n,trial,order);
  const answer=ok=>n===29?pic(ok?1:0):pair(!ok);
  await answer(!trial);
  if(trial){
   await wait(200);assert(await ev(()=>!quiz.done&&!document.querySelector('.right,.wrong')&&clip===shot+1));
   await endClip();await wait(250);assert.deepEqual(await ev(()=>quiz.order),order);
   await snap('重试'+n);await answer(trial===1);
  }
  await wait(180);await snap('确认'+n+'-'+trial);console.log('结果',await state());
  assert(await ev(()=>quiz.done));
  if(trial===2&&n===48){await wait(1470);await snap('归位');assert(await ev(()=>document.querySelectorAll('.right').length===2))}
  await expect(()=>clip===shot&&[31,50].includes(shot)&&phase==='voice');await wait(320);
  let played=await ev(()=>window.played);console.log('实播',played);assert.deepEqual(played,trial?[n,n+1,n+2]:[n,n+2]);
 }
}
await ev(()=>play(57));await expect(()=>aud.readyState>=2&&!aud.paused);await expect(()=>mode==='home',16600);console.log('成绩',await ev(()=>$('#score').innerText));await snap('首答全对');await page.locator('#actions button').filter({hasText:'重新播放'}).first().click();await wait(320);assert(await ev(()=>shot===1&&Object.keys(memo.marks).length===0));console.log('完成');

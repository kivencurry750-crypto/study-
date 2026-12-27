// 用本机 Chrome 离线查看指定的少量画面。以文件地址打开，无需启动服务器。
const {chromium}=require('playwright'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{
const [name,...list]=process.argv.slice(2);
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--disable-background-networking','--disable-component-update','--no-first-run','--disable-sync','--disable-crash-reporter']});
try{
 const tab=await browser.newPage({offline:true,viewport:{width:1200,height:Math.ceil(list.length/3)*225}});
 tab.on('pageerror',err=>console.error(err));
 await tab.goto(pathToFileURL(path.resolve(__dirname,'../语文_'+name+'.html')).href);
 if(list[0]==='手机'){
  for(const [width,height,n] of [[844,390,28],[390,844,39]]){
   await tab.setViewportSize({width,height});
   await tab.evaluate(n=>{play(n);stop();paint(n,D[n].d*.91);controls(n===39)},n);
   await tab.waitForTimeout(300);
   await tab.screenshot({path:path.resolve(__dirname,name+'_'+width+'.png')})
  }
  return
 }
 await tab.evaluate(list=>{
  let a=[];
  for(let id of list){
   let [n,k]=id.split(':');n=+n;
   if(n===practice){
    enter('video');shot=n;board.innerHTML='<svg viewBox="0 0 1000 560" style="width:100%;height:100%">'+frame(n,D[n].d)+'</svg>';
    waitForPractice();a.push(board.innerHTML)
   }else if(qa(n)){play(n);stop();a.push(board.innerHTML);quiz=null}
   else a.push('<svg viewBox="0 0 1000 560" style="width:100%;height:100%;stroke-linecap:round;stroke-linejoin:round">'+frame(n,k?D[n].c[D[n].s.indexOf(k)]+.2:D[n].d)+'</svg>')
  }
  vp.hidden=true;
  document.body.insertAdjacentHTML('beforeend','<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0">'+a.map(v=>'<div class="preview-board" style="background:white;position:relative;border:2px solid #eed8be;container-type:size;height:225px;display:grid;place-items:center">'+v+'</div>').join('')+'</div>');
  document.body.lastElementChild.style.fontFamily=getComputedStyle(vp).fontFamily;
 },list);
 await tab.waitForTimeout(200);
 await tab.screenshot({path:path.resolve(__dirname,name+(list.length<=3?'_改版闪卡.png':'_改版关键帧.png'))});
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

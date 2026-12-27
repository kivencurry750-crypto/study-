await ev(()=>{
 window.preview=(n,t)=>{
  stop();enter('video');shot=[30,49].includes(n)?n-1:n;quiz=null;
  vp.classList.toggle('quiz',qa(shot));board._frame=null;board.innerHTML='<svg viewBox="0 0 1000 560"></svg>';
  if(qa(shot)){ask(shot);stop()}
  clip=n;elapsed=t;paint(n,t,true);controls(false);
 };
 let errors=[];
 for(let n=1;n<=57;n++)if(![29,30,48,49].includes(n)){
  for(let i=0;i<=100;i++){
   try{let str=frame(n,D[n].d*i/100);if(/NaN|undefined/.test(str))throw Error('NaN')}catch(e){errors.push(n+': '+e.message);break}
  }
 }
 if(errors.length)throw Error(errors.join('\n'));
});
for(let n=1;n<=57;n++){
 for(let [k,ratio] of [[0,.055],[1,.52],[2,.988]]){
  let issue=await ev(([n,ratio])=>{
    preview(n,D[n].d*ratio);
    let B=board.getBoundingClientRect(),issues=[];
    for(let x of board.querySelectorAll('text,button')){
     let r=x.getBoundingClientRect();
     if(r.x<B.x-1||r.right>B.right+1||r.top<B.y-1||r.bottom>B.bottom+1)issues.push(x.textContent)
    }
    return issues;
  },[n,ratio]);
  if(issue.length)console.log(n,k,issue);
  await snap('H'+n+'-'+k);
 }
}
console.log('171 帧完成');

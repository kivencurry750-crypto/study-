window.affected=[1,8,10,19,22,23,34,36,43,47,48];
window.issues=[];
window.checks=0;
window.assertOk=(v,msg)=>{if(!v)issues.push(msg)};
window.pose=(n,t)=>{
 enter('video');controls(false);
 clip=n;shot=n;elapsed=t;lastPaint=-1;paint(n,t,true);
 return true
};
window.testTime=(n,t)=>{
 if(n<42)pose(n,t);else{clip=n;lastPaint=-1;paint(n,t,true)}
 let root=board.querySelector('svg'),rect=board.getBoundingClientRect();
 checks++;
 if(n<=41){
  assertOk(root&&root.children.length>0&&!/NaN|undefined|Infinity/.test(board.innerHTML),[n,t,'图形']);
  let seen=[];
  for(let el of root.querySelectorAll('text')){
    let r=el.getBoundingClientRect();
    assertOk(r.left>=rect.left&&r.right<=rect.right&&r.top>=rect.top&&r.bottom<=rect.bottom,[n,t,'越界',el.textContent]);
    for(let [o,v] of seen)assertOk(Math.min(r.right,o.right)-Math.max(r.left,o.left)<4||Math.min(r.bottom,o.bottom)-Math.max(r.top,o.top)<4,[n,t,'相碰',v,el.textContent]);
    seen.push([r,el.textContent])
  }
 }
 assertOk(sub.scrollHeight<=sub.clientHeight+2 && sub.firstChild.scrollWidth<=sub.firstChild.clientWidth+1,[n,t,'字幕越界']);
 assertOk(D[n].s.startsWith(sub.textContent)&&sub.textContent.length>0,[n,t,'文字']);
 if(t>D[n].d-.03)assertOk(sub.textContent===D[n].s,[n,t,'字幕不全']);
};
window.testOne=n=>{
 for(let t of [0,D[n].d/2,D[n].d-.01])testTime(n,t);
 assertOk(cuts[n].length===pieces[n].length-1,[n,'停顿数']);
 for(let [i,t] of cuts[n].entries()){
   let check=caption(n,t+.005);
   assertOk(check.includes('<mark>'+pieces[n][i+1].slice(0,2)),[n,t,check]);
 }
};
window.spacing=()=>{
 const dist=[];
 for(let n of [22,23])for(let t of [0,D[n].d/2,D[n].d-.01]){
  pose(n,t);
  const svg=board.querySelector('svg'),k=svg.getScreenCTM().a;
  const bundles=[...svg.querySelectorAll('rect[fill="#36b998"]')],rods=[...svg.querySelectorAll('rect[fill="#ffda75"]')].slice(-9);
  assertOk(bundles.length===6&&rods.length===9,[n,t,'小棒数']);
  for(let j=0;j<3;j++){
    let d=(rods[j*3].getBoundingClientRect().left-bundles[j*2+1].getBoundingClientRect().right)/k;
    assertOk(Math.abs(d-(67-3.6-9-41*.91))<.15,[n,t,'整捆、散根间隔',d]);dist.push(d);
  }
 }
 pose(36,5.6);
 const svg=board.querySelector('svg'),tx=[...svg.querySelectorAll('text')];
 let eq=tx.find(v=>v.textContent==='÷ 3 ='&&v.getAttribute('y')==='175'),answer=tx.find(v=>v.textContent==='60'),k=svg.getScreenCTM().a;
 let space=(answer.parentNode.querySelector('rect').getBoundingClientRect().left-eq.getBoundingClientRect().right)/k;
 assertOk(space>10,['等号到60底色',space]);
 return [innerWidth,innerHeight,Math.min(...dist),Math.max(...dist),space];
};
window.testVideo=()=>{affected.filter(n=>n<42).forEach(testOne);return JSON.stringify([spacing(),checks,issues,errors])};

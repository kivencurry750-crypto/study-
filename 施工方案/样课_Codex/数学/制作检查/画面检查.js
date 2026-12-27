window.report={};window.inspectFrames=()=>{
 let issues=[],checks=0;enter('video');controls(false);
 for(let n=1;n<=41;n++){
  for(let t of [0,D[n].d/2,D[n].d-.02]){
   clip=shot=n;lastPaint=-1;elapsed=t;paint(n,t,true);checks++;
   const svg=board.querySelector('svg'),b=board.getBoundingClientRect();
   if(!svg||!svg.children.length||/NaN|undefined|Infinity/.test(board.innerHTML))issues.push([n,t,'svg']);
   if(sub.scrollHeight>sub.clientHeight+2||sub.firstChild.scrollWidth>sub.firstChild.clientWidth+1)issues.push([n,t,'字幕',sub.clientHeight,sub.scrollHeight]);
   if(t>D[n].d-.03&&sub.textContent!==D[n].s)issues.push([n,t,'缺字']);
   const seen=[];
   for(let el of svg.querySelectorAll('text')){
    const r=el.getBoundingClientRect();
    if(r.x<b.x-1||r.y<b.y-1||r.right>b.right+1||r.bottom>b.bottom+1)issues.push([n,t,'边界',el.textContent]);
    for(let [o,v] of seen)if(Math.min(o.right,r.right)-Math.max(o.left,r.left)>4&&Math.min(o.bottom,r.bottom)-Math.max(o.top,r.top)>5)issues.push([n,t,'碰字',v,el.textContent]);
    seen.push([r,el.textContent])
   }
  }
 }
 return JSON.stringify(report[innerWidth]=[checks,issues,errors])
}

// 三课预览专用。在同一个音频时刻设置两张嘴，暂停、停顿和换句都闭嘴。
function pose(svg,m,delay=0){
 if(!svg)return;
 if(svg._mouth!==m){
   svg._mouth=m;
   for(const k of [1,2,3])svg.querySelector('.tm'+k).setAttribute('opacity',k===m?1:0)
 }
 const now=performance.now()+delay;
 svg.querySelector('.tb').setAttribute('opacity',now%3900<140?1:0);
 svg.style.transform='translateY('+(Math.sin(now*.0016)*.5)+'%)'
}
function animate(n,t,live){
 const a=D[n],kid=a.who==='年糕',m=live?+a.m[Math.floor((t+.03)*25)]||0:0;
 const [left='',right='']=typeof roles==='function'?roles(n,t):[];
 const duo=kid||!!right;
 vp.classList.toggle('duo',duo);
 if(student){
   student.parentNode.hidden=!duo;
   student.parentNode.querySelector('b').textContent=right
 }
 const label=teacher.parentNode.querySelector('b');
 label.textContent=left;label.classList.toggle('narrator',left==='讲故事的人');
 if(typeof props==='function')props(n,t);
 pose(teacher,kid?0:m);pose(student,kid?m:0,1700)
}

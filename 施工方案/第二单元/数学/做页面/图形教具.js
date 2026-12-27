const navy='#284465',sun='#efa525',sky='#eaf5ff',aqua='#11a599',paper='#fa766b',pi=Math.PI;
const pathD=(d,f='none',c=navy,w=3,dash='')=>'<path d="'+d+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="'+(dash||'none')+'" fill-rule="evenodd"/>';
const dot=(x,y,r,f,c='none',w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>';
const oval=(x,y,rx,ry,f,c=navy,w=3)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>';
const seg=(x,y,u,v,c=navy,w=4,d='')=>pathD('M'+x+' '+y+'L'+u+' '+v,'none',c,w,d);
const put=(x,y,a,k=1,o=1)=>g(a,o,move(x,y,k));
const rotate=(a,v,x=0,y=0)=>g(a,1,'rotate('+v+' '+x+' '+y+')');
const scale=(a,x,y=1)=>g(a,1,'scale('+x+' '+y+')');
const rad=d=>d*pi/180,point=(r,d)=>[Math.sin(rad(d))*r,-Math.cos(rad(d))*r];
function arc(r,a,b,c=red,w=6,arrow=true){
 if(Math.abs(b-a)<.01)return '';
 let delta=Math.sign(b-a)*Math.min(359.99,Math.abs(b-a)),[x,y]=point(r,a),[u,v]=point(r,a+delta);
 return pathD('M'+x+' '+y+'A'+r+' '+r+' 0 '+(Math.abs(delta)>180?1:0)+' '+(delta>0?1:0)+' '+u+' '+v,'none',c,w)+(arrow?put(u,v,rotate(pathD('M5 0L-14 -9V9Z',c,c,1),b+(delta<0?180:0)),Math.min(1,Math.abs(delta)/12)):'')
}
function arrow(x,y,u,v,c=blue,w=5){
 return seg(x,y,u,v,c,w)+put(u,v,rotate(pathD('M3 0L-14 -9V9Z',c,c),Math.atan2(v-y,u-x)*180/pi))
}
const ring=(x,y,r=19,c=sun)=>dot(x,y,r,'none',c,6);
function digits(mark=[],size=30,r=145){
 return list(12,i=>{let n=i||12,[x,y]=point(r,30*i);return (mark.includes(n)?dot(x,y,size*.78,gold):'')+text(x,y,n,size,mark.includes(n)?red:ink)})
}
function scene(n,t){
 const row=D[n],d=row.d;
 function at(v){if(typeof v==='number')return v;let i=row.s.indexOf(v);return i<0?0:row.times[i]}
 const p=(a=0,b=at(a)+.25)=>smooth((t-at(a))/Math.max(.03,at(b)-at(a)));
 const on=a=>t>=at(a)?1:0;
 const during=(a,b=d)=>on(a)*(1-on(b));
 return {at,p,on,during,d,B:row.board}
}
function title(s,y=46,size=41,c=blue){
 let z=String(s).replaceAll('｜','　'),len=[...z].reduce((v,x)=>v+(/[a-zA-Z0-9 .]/.test(x)?.62:1),0);
 return text(450,y,z,Math.min(size,830/Math.max(1,len)),c)
}
function terms(arr,y=48,size=39){
 const len=s=>[...s].reduce((v,x)=>v+(/[a-zA-Z0-9 .]/.test(x)?.62:1),0);
 let total=arr.reduce((a,[s])=>a+len(s),0),z=Math.min(size,810/total),x=450-z*total/2;
 // 先画读到的那块（带黄底），再画旁边的字，黄底不会盖住旁边的数
 const A=arr.map(([s,v=1,c=blue,h=0])=>{let w=len(s)*z;x+=w;return [h,label(x-w/2,y,s,z,c,v,h)]});
 return A.filter(q=>q[0]).concat(A.filter(q=>!q[0])).map(q=>q[1]).join('')
}
function svg(s,n){
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 500" width="900" height="500" role="img" aria-label="'+D[n].id+'">'+s+'</svg>'
}

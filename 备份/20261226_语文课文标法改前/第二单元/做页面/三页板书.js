// 保留原文标点和换行。颜色按原串定位，不因分行丢失后半句。
const B=i=>D[i].b;
function words(str,x,y,w,z=42,hot=[],align='middle',read=-1){
 let out='',i=0,limit=Math.floor(w/z),mask=new Set;
 for(let q of [hot].flat().filter(Boolean)){
   let [s,k]=q.split('#'),pos=-1;for(let j=0;j<+(k||1);j++)pos=str.indexOf(s,pos+1);
   if(pos>=0)for(let j=pos;j<pos+s.length;j++)mask.add(j)
 }
 while(i<str.length){
   let nl=str.indexOf('\n',i),j=Math.min(i+limit,str.length,nl<0?Infinity:nl);
   while(j>i+1&&(/[。；、？！，”：……]/.test(str[j]||'')||/[“《]/.test(str[j-1])))j--;
   let start=x+(align==='middle'?(w-(j-i)*z)/2:0);
   for(let l=i;l<j;l++){
    let X=start+(l-i+.5)*z;
    if(l===read)out+=box(X-z/2,y-z*.58,z,z*1.16,'#ffdf8d','none',7);
    out+=tx(str[l],X,y,l===read?z*1.06:z,mask.has(l)?red:ink);
   }
   i=j+(j===nl?1:0);y+=z*1.34;
 }return out
}
const center=(s,y,z=46,c=ink,x=500,w=914)=>tx(s,x,y,Math.min(z,w/units(s)),c);
const panel=(x,y,w,h,fill='#fffaef',edge='#ebd8b9')=>box(x,y,w,h,fill,edge,20,2.5);
const pointer=(x,y,r=0)=>put(point(0,0),x,y,.77,r);
const arrowLine=(d,x,y,r,c=red)=>line(d,c,5)+put(p('M0 0L-20 -10L-16 0L-20 10Z',c),x,y,1,r);
function pageTitle(name,num,showPage,focus=0){
 return panel(105,40,790,473,'#fffdf7')+box(159,96,310,90,'#ffe8be','#d89565',6)+tx(name[0],314,140,54,focus===1?red:ink)+center(name[1],288,72,focus===2?red:ink,500,712)+tx(num,814,455,44,showPage?red:ink)+(focus===1?pointer(480,139):focus===2?pointer(500,350,90):showPage?pointer(779,455,180):'')
}
function problem(n){let [title,...options]=B(n).split('\n');if(options.length===1)options=options[0].split('　');return {title,options}}

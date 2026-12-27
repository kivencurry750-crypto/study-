// 下标从 0 开始。第 4 题的位分别代表平移、旋转、轴对称。
const movement=['平移','旋转','轴对称'];
const reasons=[
 ['','花瓣绕圆心转一格就和下一瓣重合。','沿上下两瓣的中心线对折，两边重合。'],
 ['','方框里的折线转半圈能对上。','沿方框中线对折，左右两边重合。'],
 ['','带圆点的细条绕圆心旋转一圈，排成了花纹。','沿一对相对的细条对折，左右两边重合。'],
 ['左边的小长框向右平移，就和右边的重合。','','沿两个喜字之间的竖线对折，左右重合。']
];
const targets=[[1,0,1,1],[2,1,1,2],[1,0,0,1,1,0],[6,6,6,5],[9],[2,2],[2,1]];
function judgeTask(i,values){
 return targets[i].map((key,j)=>{
   const v=values[j];
   if(i===3)return v===0?'先选一种':(v&key)===v?'✓':'再想想';
   return v===key?'✓':'再试试'
 })
}
const taskTitles=[
 '哪些图形是轴对称图形？点括号画“√”。',
 '平移画 △，旋转画 ○。点括号切换符号。',
 '点小鱼涂色，找出平移后能和红鱼重合的小鱼。',
 '这些图案可以怎样设计？每幅至少选一种，可以多选。',
 '找规律，在最后一个钟面上拖动短针，或点整点数字。',
 '接下来是哪个图形？每行在方框里圈出一个。',
 '先点剪法，再点展开后的图案，把它们连起来。',
 '我的收获是……'
];
const answers=targets.map((key,i)=>key.map(()=>i===4?12:0));
const checked=targets.map(()=>false);
const icon=(body,r=128)=>'<svg viewBox="'+[-r,-r,r*2,r*2].join(' ')+'" aria-hidden="true">'+body+'</svg>';
let reflection=null,linkFrom=-1;
lesson.task=function(i,launch){
 const workArea=$('#work'),area=$('#expr'),actions=$('#act'),status=$('#explain');
 workArea.classList.add('tasks');
 status.setAttribute('aria-live','polite');
 const [start]=lesson.ex[i],v=answers[i];
 let header=$('#question');
 if(!header){
   header=document.createElement('div');header.id='question';area.before(header)
 }
 // 保留课本题干原声，听题不重置已经做的选择。
 header.replaceChildren(document.createTextNode(taskTitles[i]),btn('听题',()=>{
   stop();const finish=()=>status.textContent=taskTitles[i];
   speak(start,i===5?()=>speak(39,finish):finish)
 }));
 function render(){
   status.textContent='';
   const result=checked[i]?judgeTask(i,v):[];
   const state=j=>!result[j]?'':result[j]==='✓'?' good':' fix';
   const badge=j=>!result[j]?'':'<span class="flag">'+result[j]+'</span>';
   function key(j,body,name,extra='',active=false,code=''){
    return '<button type="button" data-j="'+j+'" data-code="'+code+'" class="pick '+extra+(active?' chosen':'')+'" aria-pressed="'+!!active+'" aria-label="'+name+'">'+body+'</button>'
   }
   let html='';
   if(i<2){
    html='<div class="four">'+list(4,j=>{
     const shape=i?[fan,drawers,cargo,cube][j](.48,0):symmetry(j,0,0,0);
     const token=(i?['　','△','○']:['　','√'])[v[j]];
     const name=(i?['电扇','抽屉','传送带','魔方']:['五角星','箭头','球拍','飞机'])[j];
     return '<div class="unit'+state(j)+'">'+icon(shape)+key(j,'（'+token+'）',name+token,'bracket',v[j])+badge(j)+'</div>'
    })+'</div>'
   }else if(i===2){
    const names=['左上','左下','竖着','竖鱼右上','竖鱼右下','右上'];
    html='<div class="pond">'+list(7,j=>{
     let figure=icon(fish(j,j===6?'#ff795e':v[j]?'#ffbe4a':'white'),76);
     if(j===6)return '<div class="sample">'+figure+'</div>';
     return '<div class="unit'+state(j)+'">'+key(j,figure,names[j]+'的小鱼','swim',v[j])+badge(j)+'</div>'
    })+'</div>'
   }else if(i===3){
    html='<div class="four prints">'+list(4,j=>{
     let textWhy='';
     if(result[j]){
       let k=reasons[j].findIndex((msg,m)=>msg&&(v[j]&(1<<m)));
       textWhy='<p>'+(result[j]==='✓'?reasons[j][k]:reasons[j].find(Boolean))+'</p>'
     }
     return '<div class="unit'+state(j)+'">'+icon(motif(j),114)+'<div class="ways">'+movement.map((name,m)=>key(j,name,'图'+(j+1)+name,'',v[j]&(1<<m),m)).join('')+'</div>'+badge(j)+textWhy+'</div>'
    })+'</div>'
   }else if(i===4){
    html='<div class="clocks">'+[12,3,6].map(h=>icon(watch(h),111)).join('')+
      '<div class="unit'+state(0)+'"><div id="dial" tabindex="0" role="slider" aria-label="拨短针" aria-valuemin="1" aria-valuemax="12"></div>'+badge(0)+'</div></div>'
   }else if(i===5){
    html=list(2,j=>{
     let known=list(3,m=>icon(sequenceShape(j,m*(j?-90:90)),46)+'<span>→</span>');
     let box=list(3,m=>{
       let body=j?sequenceShape(true,90*m):m===2?pathD('M-37 25L0 -12L37 25Z','white',ink,2.6):sequenceShape(false,m===1?270:0);
       return key(j,icon(body,48),'第'+(j+1)+'行第'+(m+1)+'个','circle',v[j]===m+1,m+1)
     });
     return '<div class="pattern"><div class="known">'+known+'<b>？</b></div><div class="unit options'+state(j)+'">'+box+badge(j)+'</div></div>'
    })
   }else if(i===6){
    const cutNames=['剪法一','剪法二'],picNames=['图一','图二'];
    const lines=v.map((dest,j)=>dest?seg(0,50+j*100,100,50+(dest-1)*100,result[j]?state(j)===' good'?green:'#d65c12':[blue,'#8648bd'][j],3):'').join('');
    html='<div class="join"><div>'+list(2,j=>{
     let card=put(60,-60,cutSheet(j+1,0)+put(14,j?48:73,rotate(scissorsL(),j?-133:-45),.68));
     return '<div class="unit'+state(j)+'">'+key(j,icon(card,108)+cutNames[j]+(v[j]?' → '+picNames[v[j]-1]:''),cutNames[j],'',linkFrom===j)+badge(j)+'</div>'
    })+'</div><svg viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true">'+lines+'</svg><div>'+
     list(2,j=>key(j,icon(cutSheet(2-j,1,1,1),142)+picNames[j],picNames[j],'',false,1))+'</div></div>'
   }else{
    const field=document.createElement('textarea');
    field.rows=5;field.placeholder='我做了什么？我发现了什么？';field.setAttribute('aria-label','我的收获');
    if(reflection===null){
     try{reflection=localStorage.getItem(keys+'-reflection')||''}catch{reflection=''}
    }
    field.value=reflection;
    field.oninput=()=>{
     reflection=field.value;
     try{localStorage.setItem(keys+'-reflection',reflection);status.textContent='已保存在本机浏览器里。'}
     catch{status.textContent='浏览器无法保存，离开页面前请先复制。'}
    };
    area.replaceChildren(field);return
   }
   area.innerHTML=html;
   if(i===4)bindDial(v);
   if(result.length)status.textContent=result.every(r=>r==='✓')?'都对了！':result.includes('先选一种')?'每幅图先选一种，再对答案。':'橙色的地方再试试，改好后可以再对答案。';
   if(i===6&&linkFrom>=0)status.textContent='给剪法'+(linkFrom?'二':'一')+'选一幅图。'
 }
 function bindDial(v){
   const dial=$('#dial');
   function update(h){
     v[0]=h;dial.innerHTML=icon(watch(h,1,true),111);dial.setAttribute('aria-valuenow',h);
   }
   update(v[0]);
   function change(h){
     checked[i]=false;dial.parentNode.className='unit';dial.parentNode.querySelector('.flag')?.remove();
     update(h);status.textContent='短针指向 '+h+'。'
   }
   function turn(e){
     const r=dial.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
     if(Math.hypot(x,y)>r.width*.10)change((Math.round(Math.atan2(x,-y)*6/pi)+12)%12||12)
   }
   dial.onpointerdown=e=>{dial.setPointerCapture(e.pointerId);turn(e)};
   dial.onpointermove=e=>{if(dial.hasPointerCapture(e.pointerId))turn(e)};
   dial.onkeydown=e=>{
     if(!/^Arrow/.test(e.key))return;
     e.preventDefault();change((v[0]+(/Right|Up/.test(e.key)?1:11))%12||12)
   }
 }
 area.onclick=e=>{
   const b=e.target.closest('button[data-j]');if(!b)return;
   const j=+b.dataset.j,k=+b.dataset.code;
   if(i===6){
     if(!k)linkFrom=linkFrom===j?-1:j;
     else if(linkFrom<0){status.textContent='先点左边的一种剪法。';return}
     else{v[linkFrom]=j+1;linkFrom=-1}
   }else if(i===5)v[j]=k;
   else if(i===3)v[j]^=1<<k;
   else v[j]=(v[j]+1)%(i===1?3:2);
   checked[i]=false;render()
 };
 const explain=btn('看讲解',launch,'pri');
 if(i===7)actions.replaceChildren(explain);
 else actions.replaceChildren(btn('对答案',()=>{stop();linkFrom=-1;checked[i]=true;render()},'check'),btn('重做',()=>{stop();linkFrom=-1;checked[i]=false;v.fill(i===4?12:0);render()}),explain);
 render()
}

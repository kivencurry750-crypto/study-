// 复习日子统一从这里算，不在各天手写（kevin 2026-12-29：新学的都要按第 1、2、3、5、7、15、30、60 天复习，不能漏）
// 第一单元是总第 1～7 天，第二单元是总第 8～14 天，第 15 天起只复习。加新单元：在 组 里加一行。
const 复习日=[1,2,3,5,7,15,30,60];
(()=>{ // 同一天学的句子合成一张卡，重复的句子只留一次
 const 合=(...ls)=>{const s=new Set;return ls.flat().filter(x=>!s.has(x.en)&&s.add(x.en))};
 S1.u1a=合(S1.ac1,S1.al1);
 S1.u1b=合(S1.bl1,S1.br1);
 S1.u1c=合(REVIEW_LINES.map(x=>({...x,pic:`做页面/打卡/复习图/${x.pic}.jpg`})),S1.c1b,S1.c1c);
 S1.u2b=合(SENTS.bsong,SENTS.bread);
 S1.u2c=合(SENTS.cmap,SENTS.cread);
})();
// 学：总第几天学的；类：词、背（对话）、句、拼
const 组=[
 {id:'1Aw',学:1,类:'词',src:'U1A',名:'一单元 A'},{id:'1At',学:1,类:'背',src:'at1',名:'一单元 A'},{id:'1As',学:1,类:'句',src:'u1a',名:'一单元 A 句子'},
 {id:'1Ls',学:2,类:'拼',src:'ls1',名:'一单元拼读'},
 {id:'1Bw',学:3,类:'词',src:'U1B',名:'一单元 B'},{id:'1Bt',学:3,类:'背',src:'bt1',名:'一单元 B'},
 {id:'1Bs',学:4,类:'句',src:'u1b',名:'一单元 B 句子'},
 {id:'1Cs',学:6,类:'句',src:'u1c',名:'一单元 C 句子'},
 {id:'2Aw',学:8,类:'词',src:'A',名:'二单元 A'},{id:'2At',学:8,类:'背',src:'TALK',名:'二单元 A'},{id:'2Ac',学:8,类:'句',src:'CHANT',名:'二单元 A 歌谣'},
 {id:'2Ls',学:9,类:'拼',src:'spell',名:'二单元拼读'},
 {id:'2Bw',学:10,类:'词',src:'B',名:'二单元 B'},{id:'2Bt',学:10,类:'背',src:'btalk',名:'二单元 B'},
 {id:'2Bs',学:11,类:'句',src:'u2b',名:'二单元 B 歌谣短文'},
 {id:'2Cs',学:13,类:'句',src:'u2c',名:'二单元 C 句子'}];
const 词练={2:[['wread','跟读'],['whear','听选']],3:[['sp1','按音拼']],5:[['sp1','按音拼']],7:[['sp2','拼写']],15:[['sp2','拼写']],30:[['whear','听选']],60:[['whear','听选']]};
const 背法={3:'cn',5:'pic',7:'all',15:'all',30:'all',60:'all'};
function 当天复习(总){
 const out=[];
 for(const g of 组){
  const n=总-g.学+1;if(n<2||!复习日.includes(n))continue;
  const b={组:g.id,第:n,src:g.src,tag:'复习'};
  if(g.类==='词')for(const [k,t] of 词练[n])out.push({...b,key:'r'+g.id+k,kind:k,title:`${t}${g.名}`});
  else if(g.类==='背'&&背法[n])out.push({...b,key:'r'+g.id,kind:'recite',mode:背法[n],seg:g.id,title:`背${g.名}对话`});
  else if(g.类==='背')out.push({...b,key:'r'+g.id,kind:'follow',title:`${g.名}对话`});
  else if(g.类==='拼')out.push({...b,key:'r'+g.id,kind:'spell',title:g.名});
  else out.push({...b,key:'r'+g.id,kind:'follow',title:g.名});
 }
 return out;
}
const 末日=Math.max(...组.map(g=>g.学))+59;
(()=>{
 const 新=d=>(d?.steps||[]).filter(s=>s.tag!=='复习');
 DAYS['1']={steps:[
  {key:'ar',title:'跟读 Part A',kind:'wread',src:'A',tag:'今天新学'},{key:'as',title:'看词选中文',kind:'wsee',src:'A',tag:'今天新学'},
  {key:'at',title:"Let's talk A",kind:'follow',src:'TALK',tag:'今天新学'},{key:'ac',title:'歌谣',kind:'follow',src:'CHANT',tag:'今天新学'}],chat:DAYS['2'].chat};
 if(typeof U1_DAYS!=='undefined')for(let d=1;d<=7;d++)U1_DAYS[d].steps=[...当天复习(d),...新(U1_DAYS[d])];
 const 问=[2,3,4,5,6,7].map(d=>DAYS[d].chat);
 for(let t=8;t<=末日;t++){const d=t-7,r=当天复习(t);
  if(d<=7)DAYS[d].steps=[...r,...新(DAYS[d])];
  else if(r.length)DAYS[d]={steps:r,chat:问[(t-15)%6],chatDay:(t-15)%6+2,复习:true};}
})();
